// The live background behind the name: milk swirling into an ube latte.
// Plain WebGL, one full-screen triangle and a domain-warped noise shader.
// A light sits near the pointer so the surface looks wet, and moving across it leaves ripples.
// The pointer stirs it, and the colours follow the page theme (light by day, deep purple at night).

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

// The /* glsl */ marker lets the build strip comments and spaces (vite.config.ts).
// highp matters: on many phones mediump is half precision, which breaks the noise hash
// into blocks and makes the motion step. Without highp the shader fails to compile and
// the canvas keeps its CSS gradient.
const FRAGMENT = /* glsl */ `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 R;   // canvas size in pixels
uniform float T;  // seconds
uniform vec2 M;   // pointer, 0..1, y up
uniform float S;  // how hard it's being stirred
uniform vec3 C0, C1, C2, C3; // darkest to lightest
uniform vec3 P[6]; // ripples: x, y (like M) and age in seconds, or an age below 0 when unused

float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y);
}
// Smoother noise for the shape of the surface, so the light rolls over it without grain
float g(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6. - 15.) + 10.);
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
    vec2 o = gl_FragCoord.xy / R.y * 1.8;
    vec2 m = M * vec2(k, 1.) * 1.8;

    // Ripples: rings that grow and fade, and push the milk around a little
    float H = 0.;
    for (int i = 0; i < 6; i++) {
        float age = P[i].z, r = length(o - P[i].xy * vec2(k, 1.) * 1.8) - age * .36;
        H += sin(r * 42.) * exp(-abs(r) * 11.) * exp(-age * 1.7) * step(0., age);
    }
    vec2 p = o + H * .01;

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

#ifdef GL_OES_standard_derivatives
    // Light on the surface. Shadows go toward the drink's own purple, never toward grey.
    vec2 e = o * 1.4 + 1.2 * vec2(g(o * 1.2 + t * 2.), g(o * 1.2 + 9.1 - t * 2.)) + q * .5;
    float z = g(e + t * 3.) * .3 + H * .011;
    vec3 N = normalize(vec3(-vec2(dFdx(z), dFdy(z)) * R.y / 1.8, 1.));
    vec3 L = normalize(vec3(m + vec2(-.35, .45) - o, .9));
    float b = dot(N, L) - L.z, s = pow(max(dot(N, normalize(L + vec3(0, 0, 1))), 0.), 36.);
    c = mix(c, C0, clamp(-b * 1.1, 0., .42));
    c += clamp(b, 0., 1.) * .16 * C2 + s * .2 * mix(C3, vec3(1.), .5) * smoothstep(.04, .3, length(N.xy));
#endif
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
/** Must match the size of P in the shader */
const RIPPLES = 6
/** How far the pointer goes, in px, before it leaves another ripple */
const RIPPLE_GAP = 90
/** The noise drifts slowly; after this many seconds the clock starts over (a small jump, about once an hour) */
const LOOP_SECONDS = 3600

export function startLatte(canvas: HTMLCanvasElement, { animate, theme }: { animate: boolean; theme: Theme }) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false })
    if (!gl) return null

    type Uniforms = { R: WebGLUniformLocation | null; T: WebGLUniformLocation | null; M: WebGLUniformLocation | null; S: WebGLUniformLocation | null; C: (WebGLUniformLocation | null)[]; P: WebGLUniformLocation | null }
    let u: Uniforms | null = null

    // Compiles the shader and uploads the triangle. Runs again if the GPU drops the context.
    function setup(): boolean {
        gl!.getExtension('OES_standard_derivatives')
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
        u = { R: at('R'), T: at('T'), M: at('M'), S: at('S'), C: ['C0', 'C1', 'C2', 'C3'].map(at), P: at('P') }
        // A new context starts at 0×0; force resize() to set the viewport again
        canvas.width = canvas.height = 0
        return true
    }
    if (!setup()) return null

    // Pointer and stir eased toward their targets, so the liquid lags like a real one
    const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 }
    let ripples: { x: number; y: number; age: number }[] = [] // newest first
    let dropped = { x: pointer.x, y: pointer.y }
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
        const rings = Array.from({ length: RIPPLES }, (_, i) => ripples[i] ?? { x: 0, y: 0, age: -1 })
        gl!.uniform3fv(u.P, rings.flatMap((r) => [r.x, r.y, r.age]))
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
        ripples = ripples.map((r) => ({ ...r, age: r.age + dt })).filter((r) => r.age < 2.6)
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

    /** Drops a ripple at a point, 0..1 from the bottom left */
    function ripple(x: number, y: number) {
        if (!running) return
        ripples = [{ x, y, age: 0 }, ...ripples].slice(0, RIPPLES)
        dropped = { x, y }
    }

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
            if (Math.hypot((x - dropped.x) * canvas.clientWidth, (y - dropped.y) * canvas.clientHeight) > RIPPLE_GAP) ripple(x, y)
        },
        ripple,
        theme(name: Theme) {
            colorTarget = PALETTES[name]
            if (!running) {
                colors = colorTarget.map((c) => [...c] as RGB)
                draw()
            }
        },
    }
}
