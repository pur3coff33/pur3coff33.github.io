import { createServer, defineConfig, transformWithEsbuild, type Plugin } from 'vite'
import { minify } from 'html-minifier-terser'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { readdir, readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { WORK_START, WORK_END } from './src/lib/naga-time'

// The page has no client-side state, so the build renders it to plain HTML with its CSS
// inlined and drops the Svelte bundle. `npm run dev` still mounts it normally.
// What moves on the page lives in src/effects.ts, which index.html loads on its own.
function prerender(): Plugin {
    // One short class per component instead of Svelte's longer default hash
    const ids = new Map<string, number>()
    const shortId = (filename: string) => {
        if (!ids.has(filename)) ids.set(filename, ids.size)
        return `_${ids.get(filename)}`
    }

    return {
        name: 'prerender',
        apply: 'build',
        transformIndexHtml: {
            order: 'pre',
            async handler(html) {
                const server = await createServer({
                    configFile: false,
                    appType: 'custom',
                    logLevel: 'error',
                    server: { middlewareMode: true, hmr: false, ws: false },
                    optimizeDeps: { noDiscovery: true },
                    plugins: [
                        svelte({
                            emitCss: false,
                            compilerOptions: { css: 'injected', cssHash: ({ filename }) => shortId(filename) },
                        }),
                    ],
                })
                try {
                    const { default: App } = await server.ssrLoadModule('/src/app.svelte')
                    const { render } = await server.ssrLoadModule('svelte/server')
                    const { head, body } = render(App)

                    const componentCss = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
                    const reset = await readFile('src/reset.css', 'utf8')
                    const app = (await readFile('src/app.css', 'utf8')).replace("@import url('./reset.css');", '')
                    const css = await transformWithEsbuild(inlineConstants([reset, app, ...componentCss].join('\n')), 'page.css', {
                        loader: 'css',
                        minify: true,
                        legalComments: 'none',
                    })

                    const page = html
                        .replace(/\s*<script type="module" src="\/src\/main\.ts"><\/script>/, '')
                        .replace('<div id="app"></div>', () => `<div id="app">${body}</div>`)
                        .replace('</head>', () => `<style>${css.code.trim()}</style></head>`)

                    return await minify(shortenTokens(page, app), {
                        collapseWhitespace: true,
                        minifyJS: true,
                        removeAttributeQuotes: true,
                        removeComments: true,
                        removeOptionalTags: true,
                    })
                } finally {
                    await server.close()
                }
            },
        },
    }
}

// Writes the value of every token that never changes (spacing, type sizes, radii) straight
// into the rules that use it. Colors stay as
// custom properties.
function inlineConstants(css: string): string {
    const defined = [...css.matchAll(/(--(?:space|text|radius|rail)[\w-]*):\s*([^;]+);/g)]
    const values = new Map(defined.map(([, name, value]) => [name, value]))
    return css
        .replace(/--(?:space|text|radius|rail)[\w-]*:\s*[^;]+;/g, '')
        .replace(/var\((--(?:space|text|radius|rail)[\w-]*)\)/g, (_, name) => {
            const value = values.get(name)
            if (!value) throw new Error(`Unknown token ${name}`)
            return value
        })
}

// The colour tokens at the top of app.css get one or two characters each instead of their names.
// Capitals and digits, so they can't clash with short names the components use, like --x.
function shortenTokens(page: string, app: string): string {
    const names = [...app.matchAll(/^ {4}(--[\w-]+):/gm)].map(([, name]) => name)
    const short = new Map(names.filter((name) => page.includes(name)).map((name, i) => [name, `--${i.toString(36).toUpperCase()}`]))
    return page.replace(/--[\w-]+/g, (name) => short.get(name) ?? name)
}

// The theme script in index.html runs before anything loads, so it can't import the
// working hours. This writes them in, so naga-time.ts stays the only place they're set.
function nagaHours(): Plugin {
    return {
        name: 'naga-hours',
        transformIndexHtml: {
            order: 'pre',
            handler: (html) => html.replaceAll('__WORK_START__', String(WORK_START)).replaceAll('__WORK_END__', String(WORK_END)),
        },
    }
}

// Shader source marked /* glsl */ keeps its comments and spacing in the repo and loses them in the build.
function minifyGlsl(): Plugin {
    return {
        name: 'minify-glsl',
        apply: 'build',
        transform(code, id) {
            if (!id.endsWith('.ts') || !code.includes('/* glsl */')) return
            return code.replace(/\/\* glsl \*\/\s*`([^`]*)`/g, (_, source: string) => {
                const tighten = (chunk: string) => chunk.replace(/\s+/g, ' ').replace(/\s*([{}()[\];,=+\-*/<>])\s*/g, '$1').trim()
                // Preprocessor lines (#ifdef, #define…) must stay on lines of their own
                const parts: string[] = []
                let chunk = ''
                for (const line of source.replace(/\/\/[^\n]*/g, '').split('\n')) {
                    if (line.trim().startsWith('#')) {
                        if (chunk.trim()) parts.push(tighten(chunk))
                        parts.push(line.trim())
                        chunk = ''
                    } else chunk += ` ${line}`
                }
                if (chunk.trim()) parts.push(tighten(chunk))
                return `\`${parts.join('\n')}\``
            })
        },
    }
}

// Everything in dist, media and CV included, should stay under 140 kB.
function sizeBudget(limit = 140_000): Plugin {
    return {
        name: 'size-budget',
        apply: 'build',
        async closeBundle() {
            const files = await readdir('dist', { recursive: true, withFileTypes: true })
            const sizes = await Promise.all(
                files.filter((f) => f.isFile()).map(async (f) => (await stat(join(f.parentPath, f.name))).size),
            )
            const total = sizes.reduce((sum, size) => sum + size, 0)
            const message = `dist total: ${(total / 1000).toFixed(1)} kB of ${limit / 1000} kB`
            if (total > limit) this.warn(`${message}, over budget`)
            else console.log(message)
        },
    }
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [svelte(), nagaHours(), minifyGlsl(), prerender(), sizeBudget()],
    // The mug is the only code loaded later, and it has nothing to preload
    build: { modulePreload: false },
})
