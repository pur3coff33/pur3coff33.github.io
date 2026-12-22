// The live background behind the name: milk swirling into an ube latte.
// Plain WebGL, one full-screen triangle and a domain-warped noise shader.
// The pointer stirs it, and the colours follow the page theme (light by day, deep purple at night).

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

// The /* glsl */ marker lets the build strip comments and spaces (vite.config.ts).
// highp matters: on many phones mediump is half precision, which breaks the noise hash
// into blocks and makes the motion step. Without highp the shader fails to compile and
// the canvas keeps its CSS gradient.
const FRAGMENT = /* glsl */ `
precision highp float;
uniform vec2 R;   // canvas size in pixels
uniform float T;  // seconds
uniform vec2 M;   // pointer, 0..1, y up
uniform float S;  // how hard it's being stirred
uniform vec3 C0, C1, C2, C3; // darkest to lightest

float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y);
}
float fbm(vec2 p) {
    float v = 0., a = .5;
    mat2 r = mat2(.8, .6, -.6, .8);
    for (int i = 0; i < 5; i++) { v += a * n(p); p = r * p * 2.; a *= .5; }
    return v;
}
void main() {
    float k = R.x / R.y;
    vec2 p = gl_FragCoord.xy / R.y * 1.8;
    vec2 m = M * vec2(k, 1.) * 1.8;

    // Stir: twist the liquid around the pointer, harder while it's moving
    vec2 d = p - m;
    float a = exp(-dot(d, d) * .9) * (.35 + S * 2.6);
    p = m + mat2(cos(a), -sin(a), sin(a), cos(a)) * d;

    float t = T * .04;
    vec2 q = vec2(fbm(p + vec2(0, t)), fbm(p + vec2(5.2, 1.3) - t));
    vec2 w = vec2(fbm(p + 3.6 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p + 3.6 * q + vec2(8.3, 2.8) - t));
    float f = fbm(p + 3.4 * w);

    vec3 c = mix(C0, C1, smoothstep(.15, .6, f));
    c = mix(c, C2, smoothstep(.45, .85, length(q) * f * 1.6));
    // Thin streaks of milk where the warp folds over itself
    c = mix(c, C3, smoothstep(.6, .95, f + w.x * .35) * .9);
    gl_FragColor = vec4(c, 1.);
}`

type RGB = [number, number, number]
export type Theme = 'light' | 'dark'

const hex = (value: string): RGB => {
    const n = parseInt(value.slice(1), 16)
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
// Ube latte, darkest to lightest
const PALETTES: Record<Theme, RGB[]> = {
    light: ['#8e6cbb', '#bba3dc', '#e3d6f2', '#fbf8fe'].map(hex),
    dark: ['#0c0812', '#24173a', '#56387f', '#c7a7e6'].map(hex),
}

/** Most pixels drawn per frame. Half resolution, and never more than this on big screens. */
const MAX_PIXELS = 900_000
/** The noise drifts slowly; after this many seconds the clock starts over (a small jump, about once an hour) */
const LOOP_SECONDS = 3600

export function startLatte(canvas: HTMLCanvasElement, { animate, theme }: { animate: boolean; theme: Theme }) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false })
    if (!gl) return null

    type Uniforms = { R: WebGLUniformLocation | null; T: WebGLUniformLocation | null; M: WebGLUniformLocation | null; S: WebGLUniformLocation | null; C: (WebGLUniformLocation | null)[] }
    let u: Uniforms | null = null

    // Compiles the shader and uploads the triangle. Runs again if the GPU drops the context.
    function setup(): boolean {
        const compile = (type: number, source: string) => {
            const s = gl!.createShader(type)!
            gl!.shaderSource(s, source)
            gl!.compileShader(s)
            return s
        }
        const program = gl!.createProgram()!
        gl!.attachShader(program, compile(gl!.VERTEX_SHADER, VERTEX))
        gl!.attachShader(program, compile(gl!.FRAGMENT_SHADER, FRAGMENT))
        gl!.linkProgram(program)
        if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
            if (import.meta.env.DEV) console.warn('latte shader failed', gl!.getProgramInfoLog(program))
            return false
        }
        gl!.useProgram(program)
        gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer())
        gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl!.STATIC_DRAW)
        gl!.enableVertexAttribArray(0)
        gl!.vertexAttribPointer(0, 2, gl!.FLOAT, false, 0, 0)
        const at = (name: string) => gl!.getUniformLocation(program, name)
        u = { R: at('R'), T: at('T'), M: at('M'), S: at('S'), C: ['C0', 'C1', 'C2', 'C3'].map(at) }
        // A new context starts at 0×0; force resize() to set the viewport again
        canvas.width = canvas.height = 0
        return true
    }
    if (!setup()) return null

    // Pointer and stir eased toward their targets, so the liquid lags like a real one
    const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 }
    let stir = 0
    let stirTarget = 0
    let colors = PALETTES[theme].map((c) => [...c] as RGB)
    let colorTarget = PALETTES[theme]
    let running = false
    let wanted = false
    let lost = false
    let frame = 0
    let last = 0
    let time = 20

    function resize() {
        const w0 = canvas.clientWidth
        const h0 = canvas.clientHeight
        const scale = Math.min(Math.min(devicePixelRatio, 2) * 0.5, Math.sqrt(MAX_PIXELS / Math.max(w0 * h0, 1)))
        const w = Math.max(1, Math.round(w0 * scale))
        const h = Math.max(1, Math.round(h0 * scale))
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w
            canvas.height = h
            gl!.viewport(0, 0, w, h)
        }
    }

    function draw() {
        if (lost || !u) return
        resize()
        gl!.uniform2f(u.R, canvas.width, canvas.height)
        gl!.uniform1f(u.T, time)
        gl!.uniform2f(u.M, pointer.x, pointer.y)
        gl!.uniform1f(u.S, stir)
        colors.forEach((c, i) => gl!.uniform3fv(u!.C[i], c))
        gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }

    function loop(now: number) {
        const dt = Math.min((now - last) / 1000, 0.05)
        last = now
        time = (time + dt) % LOOP_SECONDS
        pointer.x += (pointer.tx - pointer.x) * dt * 2.5
        pointer.y += (pointer.ty - pointer.y) * dt * 2.5
        stir += (stirTarget - stir) * dt * 3
        stirTarget *= 1 - dt * 1.2
        const ease = Math.min(dt * 3, 1)
        colors = colors.map((c, i) => c.map((v, j) => v + (colorTarget[i][j] - v) * ease) as RGB)
        draw()
        frame = requestAnimationFrame(loop)
    }

    function play() {
        wanted = true
        if (running || !animate || lost) return
        running = true
        last = performance.now()
        frame = requestAnimationFrame(loop)
    }
    function pause() {
        wanted = false
        running = false
        cancelAnimationFrame(frame)
    }

    // Phones can drop the GPU context while the tab is in the background. Ask for it
    // back, show the CSS gradient meanwhile, and pick up where it left off.
    canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault()
        lost = true
        running = false
        cancelAnimationFrame(frame)
    })
    canvas.addEventListener('webglcontextrestored', () => {
        lost = !setup()
        if (lost) return
        draw()
        if (wanted) play()
    })

    draw()
    play()
    addEventListener('resize', () => running || draw())

    return {
        play,
        pause,
        /** Pointer position over the canvas, 0..1 from the bottom left, and how far it just moved in px */
        point(x: number, y: number, moved: number) {
            pointer.tx = x
            pointer.ty = y
            stirTarget = Math.min(stirTarget + Math.min(moved, 80) * 0.002, 1.2)
        },
        theme(name: Theme) {
            colorTarget = PALETTES[name]
            if (!running) {
                colors = colorTarget.map((c) => [...c] as RGB)
                draw()
            }
        },
    }
}
