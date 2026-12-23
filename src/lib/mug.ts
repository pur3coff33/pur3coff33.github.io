// The glass mug of ube latte in the about section, in 3D. Plain WebGL, no library.
// The shapes are lathed and swept from the same outline and paths as the flat logo.
// The latte is one bowl-shaped mesh cut by a plane: where the cut lets you see inside, the shader
// draws the flat surface, so it stays level when the mug tips and can slosh by tilting the plane.

import type { Theme } from './latte'

const VERTEX = `attribute vec3 p,n;uniform mat4 V,M;varying vec3 w,m;void main(){vec4 q=M*vec4(p,1.);w=q.xyz;m=(M*vec4(n,0.)).xyz;gl_Position=V*q;}`

const FRAGMENT = /* glsl */ `
precision highp float;
varying vec3 w, m;            // position and normal in the world
uniform vec3 E, P, U;         // eye, middle of the latte's surface, the surface's up
uniform vec3 T, A, D, B, F;   // glass, accent, then the drink: deep, middle, foam
uniform float K, a, t, s, y;  // which part, opacity, seconds, how far the latte has turned, 1 in the light theme

float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { return n(p) * .55 + n(p * 2.1 + 3.) * .3 + n(p * 4.3 + 7.) * .15; }

// Two soft window lights for the glass to reflect
float windows(vec3 d) {
    float l = smoothstep(.17, .1, abs(d.x + .52)) * smoothstep(-.35, -.1, d.y) * smoothstep(.85, .6, d.y);
    float r = smoothstep(.06, .02, abs(d.x - .74)) * smoothstep(-.5, -.2, d.y) * smoothstep(.7, .4, d.y);
    return (l + r * .7) * step(0., d.z);
}

void main() {
    vec3 N = normalize(m), v = normalize(E - w);

    // Steam
    if (K > 1.5) {
        float l = .72 + .28 * dot(N, normalize(vec3(-.4, .7, .7)));
        gl_FragColor = vec4(A * l + pow(max(dot(reflect(-v, N), normalize(vec3(-.4, .7, .6))), 0.), 24.) * .35, 1.) * a;
        return;
    }

    // Latte
    if (K > .5) {
        float d = dot(w - P, U);
        if (d > 0.) discard;
        if (gl_FrontFacing) {
            // The side, seen through the glass: deep ube at the bottom, milk near the top
            float k = clamp(1. + d / 1.35, 0., 1.);
            k += (fbm(vec2(atan(w.z, w.x) * 1.6, w.y * 2. - t * .05)) - .5) * .28;
            vec3 c = mix(D, B, smoothstep(.05, .62, k));
            c = mix(c, F, smoothstep(.72, 1.02, k) * .8);
            c *= .62 + .5 * smoothstep(-.5, 1., dot(N, normalize(vec3(-.55, .45, .7))));
            c += B * pow(1. - max(dot(N, v), 0.), 2.5) * .5;
            gl_FragColor = vec4(mix(c, F * 1.05, smoothstep(-.045, -.01, d) * .75), 1.);
            return;
        }
        // The far inside wall means we're looking through the open top: draw the surface there
        vec3 r = w - E, x = E + r * (dot(P - E, U) / dot(r, U)) - P;
        float q = length(x.xz), z = s + 1.5 * exp(-q * 1.6);
        vec2 u = mat2(cos(z), -sin(z), sin(z), cos(z)) * x.xz * 1.7;
        vec2 g = vec2(fbm(u + t * .03), fbm(u + 5.2 - t * .02));
        float f = fbm(u + 2.6 * g);
        vec3 c = mix(B * .95, F, smoothstep(.3, .62, f));
        c = mix(c, vec3(1.), smoothstep(.55, .8, f + g.x * .22) * .85);
        c = mix(c, F * 1.06, smoothstep(.86, 1., q));
        vec3 H = normalize(U + vec3(-(g - .5) * .22, 0.).xzy);
        c += pow(max(dot(reflect(-v, H), normalize(vec3(-.5, .75, -.35))), 0.), 28.) * .35;
        gl_FragColor = vec4(c * (.86 + .14 * smoothstep(1.05, .3, q)), 1.);
        return;
    }

    // Glass: nearly clear face on, stronger at the edges
    if (!gl_FrontFacing) N = -N;
    float f = pow(1. - max(dot(N, v), 0.), 2.2), q = windows(reflect(-v, N)) * (gl_FrontFacing ? .85 : .22);
    q = min(q + smoothstep(.72, .98, N.y) * smoothstep(.7, .78, w.y) * .55, 1.); // light on the rim
    float o = .04 + f * mix(.55, .6, y);
    vec3 c = mix(T, vec3(1.), .3 + .45 * f * (1. - y));
    gl_FragColor = vec4(c * o * (1. - q) + q, o * (1. - q) + q) * a;
}`

type Vec3 = [number, number, number]
type Mat4 = number[]
/** Where a shape's triangles start in the index buffer, and how many indices it has */
type Part = [start: number, count: number]

const hex = (value: string) => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255)
// Named after the shader's uniforms
const COLORS = {
    light: { T: '#7d62a6', A: '#b87209', D: '#4a2f78', B: '#8a66bd', F: '#e2d3f4' },
    dark: { T: '#cdb9ea', A: '#f7b844', D: '#46296f', B: '#8560ba', F: '#d9c6ef' },
}

// The same paths as the flat mug in mug.svelte
const HANDLE = 'M306 214h26a40 40 0 0 1 0 80h-34'
const STEAM = [
    'M168 46c-14 0-19 7-19 19v24c0 10-5 15-14 15 9 0 14 5 14 15v24c0 12 5 19 19 19',
    'M240 46c14 0 19 7 19 19v24c0 10 5 15 14 15-9 0-14 5-14 15v24c0 12-5 19-19 19',
]

// ---------- Shapes ----------

function buildShapes() {
    const vertices: number[] = [] // x, y, z, then the normal
    const indices: number[] = []

    // A sheet of points wrapped around in a circle, joined up with triangles
    function wrap(rows: number, columns: number, at: (row: number, angle: number) => number[]): Part {
        const base = vertices.length / 6
        const start = indices.length
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j <= columns; j++) vertices.push(...at(i, (j / columns) * Math.PI * 2))
        }
        for (let i = 0; i < rows - 1; i++) {
            for (let j = 0; j < columns; j++) {
                const a = base + i * (columns + 1) + j
                const b = a + columns + 1
                indices.push(a, b, a + 1, a + 1, b, b + 1)
            }
        }
        return [start, indices.length - start]
    }

    // Spins an outline of [radius, height] points around the mug's axis
    const lathe = (outline: number[][]) =>
        wrap(outline.length, 56, (i, angle) => {
            const [r, y] = outline[i]
            const from = outline[Math.max(i - 1, 0)]
            const to = outline[Math.min(i + 1, outline.length - 1)]
            const dr = to[0] - from[0]
            const dy = to[1] - from[1]
            const length = Math.hypot(dr, dy) || 1
            const c = Math.cos(angle)
            const s = Math.sin(angle)
            return [r * c, y, r * s, (dy / length) * c, -dr / length, (dy / length) * s]
        })

    // Flat foot, then a quarter circle up to where the straight wall starts
    const bowl = (foot: number, center: number, radius: number) => {
        const outline = [
            [0, center - radius],
            [foot * 0.6, center - radius],
        ]
        for (let i = 0; i <= 14; i++) {
            const angle = (i / 14) * (Math.PI / 2)
            outline.push([foot + Math.sin(angle) * radius, center - Math.cos(angle) * radius])
        }
        return outline
    }

    // A round tube along an SVG path, with rounded ends
    function tube(d: string, radius: number): Part {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttribute('d', d)
        const total = path.getTotalLength()
        const at = (k: number) => {
            const p = path.getPointAtLength(clamp(k, 0, 1) * total)
            return [(p.x - 202) / 100, (275 - p.y) / 100]
        }
        // x, y, direction x and y, radius, and how far the normal leans along the path (for the ends)
        const rings: number[][] = []
        for (let i = 0; i <= 44; i++) {
            const [x, y] = at(i / 44)
            const [x0, y0] = at(i / 44 - 0.01)
            const [x1, y1] = at(i / 44 + 0.01)
            const length = Math.hypot(x1 - x0, y1 - y0)
            rings.push([x, y, (x1 - x0) / length, (y1 - y0) / length, radius, 0])
        }
        const cap = ([x, y, dx, dy]: number[], side: number) =>
            [0.35, 0.7, 0.95, 1].map((k) => [
                x + dx * radius * k * side,
                y + dy * radius * k * side,
                dx,
                dy,
                radius * Math.sqrt(1 - k * k),
                k * side,
            ])
        const all = [...cap(rings[0], -1).reverse(), ...rings, ...cap(rings[44], 1)]
        return wrap(all.length, 14, (i, angle) => {
            const [x, y, dx, dy, r, lean] = all[i]
            const c = Math.cos(angle)
            const s = Math.sin(angle)
            const flat = Math.sqrt(1 - lean * lean)
            return [x - dy * r * c, y + dx * r * c, -r * s, -dy * c * flat + dx * lean, dx * c * flat + dy * lean, -s * flat]
        })
    }

    const outside = [...bowl(0.14, 0.17, 0.96), [1.1, 0.45], [1.1, 0.74]]
    const inside = [...bowl(0.16, 0.18, 0.86), [1.02, 0.45], [1.02, 0.74]]
    const rim = [0.2, 0.5, 0.8].map((k) => [1.06 + 0.04 * Math.cos(k * Math.PI), 0.74 + 0.045 * Math.sin(k * Math.PI)])
    return {
        glass: lathe([...outside, ...rim, ...inside.reverse()]),
        latte: lathe([...bowl(0.16, 0.18, 0.845), [1.005, 0.4], [1.005, 0.73]]),
        handle: tube(HANDLE, 0.095),
        steam: STEAM.map((d) => tube(d, 0.042)),
        vertices: new Float32Array(vertices),
        indices: new Uint16Array(indices),
    }
}

// ---------- Matrices, column by column ----------

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function multiply(a: Mat4, b: Mat4): Mat4 {
    const out: Mat4 = []
    for (let c = 0; c < 16; c += 4) {
        for (let r = 0; r < 4; r++) out.push(a[r] * b[c] + a[r + 4] * b[c + 1] + a[r + 8] * b[c + 2] + a[r + 12] * b[c + 3])
    }
    return out
}

function rotateX(angle: number): Mat4 {
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]
}

/** Turn around the mug's own axis, lean sideways, tip toward the viewer, and lift */
function pose(yaw: number, pitch: number, roll: number, lift = 0): Mat4 {
    const cy = Math.cos(yaw)
    const sy = Math.sin(yaw)
    const cr = Math.cos(roll)
    const sr = Math.sin(roll)
    const turned = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]
    const leaned = [cr, sr, 0, 0, -sr, cr, 0, 0, 0, 0, 1, 0, 0, lift, 0, 1]
    return multiply(rotateX(pitch), multiply(leaned, turned))
}

const EYE: Vec3 = [0.14, 2.75, 6.1]

function camera(aspect: number): Mat4 {
    const zoom = 1 / Math.tan(0.32)
    const near = 1
    const far = 20
    const lens = [zoom / aspect, 0, 0, 0, 0, zoom, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]
    return multiply(lens, multiply(rotateX(0.345), [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -EYE[0], -EYE[1], -EYE[2], 1]))
}

/** Draws on `canvas`. `hold` is the button around it, which gets the drags and arrow keys. */
export function startMug(canvas: HTMLCanvasElement, hold: HTMLElement, options: { animate: boolean; theme: Theme; level: number }) {
    const { animate } = options
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true })
    if (!gl) return null

    const shapes = buildShapes()
    let at: Record<string, WebGLUniformLocation | null> = {}
    let colors = COLORS[options.theme]

    // Runs again if the GPU drops the context
    function setup(): boolean {
        const program = gl!.createProgram()!
        const sources = [
            [gl!.VERTEX_SHADER, VERTEX],
            [gl!.FRAGMENT_SHADER, FRAGMENT],
        ] as const
        for (const [type, source] of sources) {
            const shader = gl!.createShader(type)!
            gl!.shaderSource(shader, source)
            gl!.compileShader(shader)
            gl!.attachShader(program, shader)
        }
        gl!.linkProgram(program)
        if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
            if (import.meta.env.DEV) console.warn('mug shader failed', gl!.getProgramInfoLog(program))
            return false
        }
        gl!.useProgram(program)
        at = Object.fromEntries([...'VMEPUTADBFKatsy'].map((name) => [name, gl!.getUniformLocation(program, name)]))
        gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer())
        gl!.bufferData(gl!.ARRAY_BUFFER, shapes.vertices, gl!.STATIC_DRAW)
        gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, gl!.createBuffer())
        gl!.bufferData(gl!.ELEMENT_ARRAY_BUFFER, shapes.indices, gl!.STATIC_DRAW)
        for (const name of ['p', 'n']) {
            const location = gl!.getAttribLocation(program, name)
            gl!.enableVertexAttribArray(location)
            gl!.vertexAttribPointer(location, 3, gl!.FLOAT, false, 24, name === 'n' ? 12 : 0)
        }
        gl!.enable(gl!.DEPTH_TEST)
        gl!.enable(gl!.BLEND)
        gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA)
        return true
    }
    if (!setup()) return null

    // ---------- Motion ----------

    let grip: { x: number; y: number; time: number; moved: number } | null = null
    let dragged = false
    let time = 6
    // The mug: how it's turned, and how fast it's turning
    let yaw = 0
    let spin = 0
    let pitch = 0
    let roll = 0
    let tip = 0 // from dragging up or down
    const lean = { x: 0, y: 0 } // toward the pointer
    // The latte: its surface's tilt on a spring, how far it has swirled, and how full the mug is
    const tilt = { x: 0, z: 0, vx: 0, vz: 0 }
    let swirl = 0
    let swirling = 0.12
    let level = options.level
    let levelTarget = level
    let sipping = 1 // 0 when a sip starts, 1 when it's done

    function step(dt: number) {
        time += dt
        if (!grip) {
            // Coasts after a flick, then settles with the handle on the right
            spin += (-Math.sin(yaw) * 2.2 - spin * 1.5) * dt
            yaw += spin * dt
            tip *= Math.exp(-dt * 3)
        }
        sipping = Math.min(1, sipping + dt / 1.1)
        const rollTarget = clamp(-spin * 0.035, -0.3, 0.3) - lean.x * 0.1 + Math.sin(sipping * Math.PI) ** 2 * 0.5
        const pitchTarget = lean.y * 0.1 + tip + Math.sin(time * 0.7) * 0.012
        const ease = 1 - Math.exp(-dt * 7)
        const rolled = (rollTarget - roll) * ease
        const pitched = (pitchTarget - pitch) * ease
        roll += rolled
        pitch += pitched
        // The latte lags behind the mug, then rocks back to level
        tilt.vx += rolled * 5 - (tilt.x * 70 + tilt.vx * 2.4) * dt
        tilt.vz -= pitched * 5 + (tilt.z * 70 + tilt.vz * 2.4) * dt
        tilt.x = clamp(tilt.x + tilt.vx * dt, -0.3, 0.3)
        tilt.z = clamp(tilt.z + tilt.vz * dt, -0.3, 0.3)
        swirling += (0.12 + spin * 0.9 - swirling) * dt * 0.9
        swirl += swirling * dt
        level += (levelTarget - level) * (1 - Math.exp(-dt * 3.2))
    }

    // ---------- Drawing ----------

    let lost = false
    let detail = 1 // drops when frames come in slowly

    function draw() {
        if (lost) return
        const scale = Math.max(Math.min(devicePixelRatio, 2) * detail, 0.75)
        const width = Math.max(1, Math.round(canvas.clientWidth * scale))
        const height = Math.max(1, Math.round(canvas.clientHeight * scale))
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width
            canvas.height = height
        }
        gl!.viewport(0, 0, width, height)
        gl!.depthMask(true)
        gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)

        const mug = pose(yaw, pitch, roll)
        const surface = -0.6 + level * 1.25
        const length = Math.hypot(tilt.x, 1, tilt.z)
        gl!.uniformMatrix4fv(at.V, false, camera(width / height))
        gl!.uniform3fv(at.E, EYE)
        gl!.uniform3f(at.P, mug[4] * surface, mug[5] * surface, mug[6] * surface)
        gl!.uniform3f(at.U, tilt.x / length, 1 / length, tilt.z / length)
        for (const [name, color] of Object.entries(colors)) gl!.uniform3fv(at[name], hex(color))
        gl!.uniform1f(at.t, time)
        gl!.uniform1f(at.s, swirl)
        gl!.uniform1f(at.y, colors === COLORS.light ? 1 : 0)

        const part = (kind: number, [start, count]: Part, matrix: Mat4, opacity = 1) => {
            gl!.uniform1f(at.K, kind)
            gl!.uniform1f(at.a, opacity)
            gl!.uniformMatrix4fv(at.M, false, matrix)
            gl!.drawElements(gl!.TRIANGLES, count, gl!.UNSIGNED_SHORT, start * 2)
        }
        // Back to front, so the glass blends over what's behind it
        gl!.enable(gl!.CULL_FACE)
        gl!.cullFace(gl!.FRONT)
        gl!.depthMask(false)
        part(0, shapes.glass, mug)
        gl!.depthMask(true)
        gl!.disable(gl!.CULL_FACE)
        part(1, shapes.latte, mug)
        gl!.enable(gl!.CULL_FACE)
        gl!.cullFace(gl!.BACK)
        part(0, shapes.handle, mug)
        gl!.depthMask(false)
        part(0, shapes.glass, mug)
        gl!.depthMask(true)
        shapes.steam.forEach((brace, i) => {
            // Rises and fades, one brace half a breath behind the other
            const rise = animate ? (time / 4.2 + i / 2) % 1 : 0.4
            const fade = Math.min(rise * 4, 1, (1 - rise) / 0.3)
            part(2, brace, pose(yaw * 0.3 + lean.x * 0.25, 0, -lean.x * 0.08, rise * 0.42 - 0.12), fade * fade * (3 - 2 * fade))
        })
    }

    let running = false
    let wanted = false
    let frame = 0
    let last = 0
    let pace = 16 // average ms between frames

    function loop(now: number) {
        const ms = now - last
        last = now
        // On a slow GPU, draw fewer pixels
        pace += (Math.min(ms, 100) - pace) * 0.05
        if (pace > 26 && detail > 0.5) {
            detail -= 0.25
            pace = 16
        }
        step(Math.min(ms / 1000, 0.04))
        draw()
        frame = requestAnimationFrame(loop)
    }
    /** Without the loop (reduced motion, or off screen), show the result of a change right away */
    function settle() {
        if (running) return
        level = levelTarget
        draw()
    }
    function play() {
        wanted = true
        if (!animate) return settle()
        if (running || lost) return
        running = true
        last = performance.now()
        pace = 16
        frame = requestAnimationFrame(loop)
    }
    function pause() {
        wanted = false
        running = false
        cancelAnimationFrame(frame)
    }

    // The flat mug in mug.svelte shows whenever data-live is missing
    canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault()
        lost = true
        running = false
        cancelAnimationFrame(frame)
        delete hold.dataset.live
    })
    canvas.addEventListener('webglcontextrestored', () => {
        lost = !setup()
        if (lost) return
        hold.dataset.live = ''
        if (wanted) play()
    })

    // ---------- Turning it by hand ----------

    hold.addEventListener('pointerdown', (event) => {
        if (event.button) return
        grip = { x: event.clientX, y: event.clientY, time: event.timeStamp, moved: 0 }
        dragged = false
        spin = 0
        hold.setPointerCapture(event.pointerId)
    })
    hold.addEventListener('pointermove', (event) => {
        if (!grip) return
        const dx = event.clientX - grip.x
        const dy = event.clientY - grip.y
        const dt = Math.max((event.timeStamp - grip.time) / 1000, 0.008)
        grip = { x: event.clientX, y: event.clientY, time: event.timeStamp, moved: grip.moved + Math.abs(dx) + Math.abs(dy) }
        if (grip.moved > 6) dragged = true
        yaw += dx * 0.011
        spin += (clamp((dx * 0.011) / dt, -9, 9) - spin) * 0.5
        tilt.vx += dx * 0.012
        // A finger moving up or down is scrolling the page
        if (event.pointerType === 'mouse') tip = clamp(tip + dy * 0.004, -0.3, 0.45)
        settle()
    })
    const release = () => {
        grip = null
    }
    hold.addEventListener('pointerup', release)
    hold.addEventListener('pointercancel', release)
    hold.addEventListener('keydown', (event) => {
        const way = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
        if (!way) return
        event.preventDefault()
        if (animate) spin += way * 4
        else yaw += way * 0.4
        settle()
    })

    draw()
    hold.dataset.live = ''

    /** How full the mug is, 0 to 1 */
    function pour(to: number) {
        levelTarget = to
        settle()
    }

    return {
        play,
        pause,
        pour,
        /** Tips the mug and leaves it at this level */
        sip(to: number) {
            sipping = 0
            pour(to)
        },
        /** Leans toward the pointer, -1 to 1 each way */
        lean(x: number, y: number) {
            lean.x = clamp(x, -1, 1)
            lean.y = clamp(y, -1, 1)
        },
        theme(name: Theme) {
            colors = COLORS[name]
            settle()
        },
        /** True when the last press turned the mug, so the click that follows isn't a sip */
        wasDragged: () => dragged,
    }
}
