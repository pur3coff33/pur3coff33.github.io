import { createServer, defineConfig, transformWithEsbuild, type Plugin } from 'vite'
import { minify } from 'html-minifier-terser'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { readdir, readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'

// The page has no client-side state, so the build renders it to plain HTML with its CSS
// inlined and ships no JavaScript bundle. `npm run dev` still mounts it normally.
// The theme button is the one interactive part; its script is inline in index.html.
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

                    return await minify(page, {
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

// Everything in dist, media and CV included, should stay under 100 kB.
function sizeBudget(limit = 100_000): Plugin {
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
    plugins: [svelte(), prerender(), sizeBudget()],
})
