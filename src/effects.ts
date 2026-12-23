// Everything on the page that moves or reacts. The page itself is prerendered HTML,
// so this file only finds elements by their data-* hooks and never builds markup,
// except for the cup rings.

import { nagaNow, type NagaNow } from './lib/naga-time'
import { startLatte, type Theme } from './lib/latte'

declare global {
    interface Window {
        applyTheme?: () => void
    }
}

const root = document.documentElement
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches
const canHover = matchMedia('(hover: hover)').matches
const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T & Element>(selector)
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const theme = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark')

// ---------- The ube latte behind the name ----------

const canvas = $<HTMLCanvasElement>('[data-latte]')
const latte = canvas ? startLatte(canvas, { animate: motionOK, theme: theme() }) : null

if (canvas && latte) {
    // Follow theme changes, whether from the button or the clock
    new MutationObserver(() => latte.theme(theme())).observe(root, { attributeFilter: ['data-theme'] })

    if (motionOK) {
        // Only run while the hero is on screen and the tab is visible
        let visible = true
        const update = () => (visible && !document.hidden ? latte.play() : latte.pause())
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            update()
        }).observe(canvas)
        document.addEventListener('visibilitychange', update)

        canvas.parentElement!.addEventListener('pointermove', (event) => {
            const r = canvas.getBoundingClientRect()
            // movementX/Y is how far this move went, so entering the hero doesn't count as a jump
            latte.point((event.clientX - r.left) / r.width, 1 - (event.clientY - r.top) / r.height, Math.hypot(event.movementX, event.movementY))
        })
        canvas.parentElement!.addEventListener('pointerdown', (event) => {
            const r = canvas.getBoundingClientRect()
            latte.ripple((event.clientX - r.left) / r.width, 1 - (event.clientY - r.top) / r.height)
        })
    }
}

// ---------- The menu bar frosts over once the page scrolls ----------

const nav = $('[data-nav]')
const frost = () => nav?.classList.toggle('scrolled', scrollY > 24)
frost()
addEventListener('scroll', frost, { passive: true })

// Marks the section in the middle of the screen in both menus
const spy = new IntersectionObserver(
    (entries) => {
        for (const { target, isIntersecting } of entries) {
            for (const link of document.querySelectorAll(`nav a[href="#${target.id}"]`)) {
                if (isIntersecting) link.setAttribute('aria-current', 'true')
                else link.removeAttribute('aria-current')
            }
        }
    },
    { rootMargin: '-45% 0px -54%' }
)
document.querySelectorAll('main section[id]').forEach((section) => spy.observe(section))

// ---------- The clock, and how full the mug is ----------

const mug = $('[data-mug]')
const sipNote = $('[data-sip]')
let mug3d: ReturnType<typeof import('./lib/mug').startMug> = null
let level = 0.7
let now: NagaNow | null = null

function pour(to: number) {
    level = clamp(to)
    mug3d?.pour(level)
}

function tick() {
    const next = nagaNow()
    const time = $('[data-now-time]')
    const status = $('[data-now-status]')
    if (time) time.textContent = next.time
    if (status) {
        status.textContent = next.status
        status.dataset.phase = next.phase
    }
    // A new part of the day: fresh cup, and the auto theme may need to flip
    if (now?.phase !== next.phase) {
        pour(next.level)
        window.applyTheme?.()
    }
    now = next
}
tick()
setInterval(tick, 30_000)

// ---------- The mug ----------

// Its code loads when the about section is close, and it only draws while it's on screen
if (mug) {
    let visible = false
    const update = () => (visible && !document.hidden ? mug3d?.play() : mug3d?.pause())
    new IntersectionObserver(([entry], near) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        import('./lib/mug').then(({ startMug }) => {
            mug3d = startMug(mug.querySelector('canvas')!, mug, { animate: motionOK, theme: theme(), level })
            if (!mug3d) return
            new MutationObserver(() => mug3d?.theme(theme())).observe(root, { attributeFilter: ['data-theme'] })
            // The margin skips the empty top of its canvas, which can peek in below the hero
            new IntersectionObserver(
                ([entry]) => {
                    visible = entry.isIntersecting
                    update()
                },
                { rootMargin: '-60px' }
            ).observe(mug)
            document.addEventListener('visibilitychange', update)
        })
    }, { rootMargin: '400px' }).observe(mug)
}

const SIPS = ['Sip.', 'Another sip.', 'Careful, it’s hot.', 'Mm.']
let sips = 0
mug?.addEventListener('click', () => {
    if (!sipNote || mug3d?.wasDragged()) return
    if (level <= 0.05) {
        pour(0.92)
        sips = 0
        sipNote.textContent = 'Refilled.'
        return
    }
    level = clamp(level - 0.22)
    mug3d?.sip(level)
    sipNote.textContent = level <= 0.05 ? 'Empty. Click again for a refill.' : SIPS[sips++ % SIPS.length]
})

// ---------- The reel on the reelkit card ----------

// Plays once each time it scrolls into view, then rests on its last frame. Hovering the card replays it.
if (motionOK) {
    for (const video of document.querySelectorAll('video')) {
        const replay = () => {
            video.currentTime = 0
            video.muted = true
            video.play().catch(() => {}) // the browser may refuse, for example to save power; the poster stays
        }
        new IntersectionObserver(([entry]) => (entry.isIntersecting ? replay() : video.pause()), { threshold: 0.6 }).observe(video)
        video.closest('article')?.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse' && video.ended) replay()
        })
    }
}

// ---------- Pointer effects: glass glint, magnet, card tilt, and the mug leaning ----------

const magnets = [...document.querySelectorAll<HTMLElement>('[data-magnet]')]
const pulled = new Map<HTMLElement, readonly [number, number]>()
let litGlass: HTMLElement | null = null
let tilted: HTMLElement | null = null
// Where the pointer last was. Scrolling moves the page under a still pointer,
// so the effects are worked out again from here on scroll, not only on pointermove.
let pointer: { x: number; y: number } | null = null
let queued = false

function onPointer() {
    queued = false
    if (!pointer) return
    const { x, y } = pointer
    const target = document.elementFromPoint(x, y)
    const glass = target?.closest<HTMLElement>('.glass') ?? null
    const card = motionOK ? (target?.closest<HTMLElement>('[data-tilt]') ?? null) : null

    // Read every position first, then write, so the browser lays out the page once per frame
    const glassBox = glass?.getBoundingClientRect()
    const cardBox = card?.getBoundingClientRect()
    const mugBox = motionOK ? mug?.getBoundingClientRect() : undefined
    // Magnets are measured where they sit at rest, without the pull they already have
    const pulls = motionOK
        ? magnets.map((el) => {
              const r = el.getBoundingClientRect()
              const [mx, my] = pulled.get(el) ?? [0, 0]
              const dx = x - (r.left - mx + r.width / 2)
              const dy = y - (r.top - my + r.height / 2)
              return Math.hypot(dx, dy) < 110 ? ([dx * 0.22, dy * 0.22] as const) : ([0, 0] as const)
          })
        : []

    // The glass under the pointer lights up where the pointer is
    if (glass !== litGlass) {
        litGlass?.classList.remove('lit')
        glass?.classList.add('lit')
        litGlass = glass
    }
    if (glass && glassBox) {
        glass.style.setProperty('--gx', `${x - glassBox.left}px`)
        glass.style.setProperty('--gy', `${y - glassBox.top}px`)
    }

    if (!motionOK) return

    // The mug leans toward the pointer
    if (mugBox) mug3d?.lean((x - (mugBox.left + mugBox.width / 2)) / 500, (y - (mugBox.top + mugBox.height / 2)) / 400)

    // Buttons that pull toward a nearby pointer
    magnets.forEach((el, i) => {
        const [mx, my] = pulls[i]
        pulled.set(el, [mx, my])
        el.style.setProperty('--mx', `${mx}px`)
        el.style.setProperty('--my', `${my}px`)
    })

    // The hovered project card tilts a little toward the pointer
    if (card !== tilted) {
        tilted?.style.removeProperty('--rx')
        tilted?.style.removeProperty('--ry')
        tilted = card
    }
    if (card && cardBox) {
        card.style.setProperty('--rx', `${(0.5 - clamp((y - cardBox.top) / cardBox.height)) * 5}deg`)
        card.style.setProperty('--ry', `${(clamp((x - cardBox.left) / cardBox.width) - 0.5) * 5}deg`)
    }
}

if (canHover) {
    const queue = () => {
        if (!queued && pointer) {
            queued = true
            requestAnimationFrame(onPointer)
        }
    }
    addEventListener('pointermove', (event) => {
        pointer = { x: event.clientX, y: event.clientY }
        queue()
    })
    addEventListener('scroll', queue, { passive: true })
    document.addEventListener('pointerleave', () => {
        pointer = null
        litGlass?.classList.remove('lit')
        litGlass = null
        tilted?.style.removeProperty('--rx')
        tilted?.style.removeProperty('--ry')
        tilted = null
        mug3d?.lean(0, 0)
    })
}

// ---------- Cup rings, a hidden extra ----------

if (motionOK) {
    document.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null
        if (!target || target.closest('a, button, input, label, img, .glass, .hero, h1, h2, h3, p, li')) return
        if (getSelection()?.toString()) return
        const ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        ring.setAttribute('viewBox', '0 0 90 90')
        ring.setAttribute('aria-hidden', 'true')
        ring.classList.add('ring')
        // Kept inside the window, or a ring near the edge would make the page scroll sideways.
        // 64px is half the diagonal of the 90px ring, since it's drawn turned.
        ring.style.left = `${clamp(event.pageX, 64, root.clientWidth - 64) - 45}px`
        ring.style.top = `${event.pageY - 45}px`
        ring.style.setProperty('--turn', `${Math.random() * 360}deg`)
        ring.innerHTML =
            '<circle cx="45" cy="45" r="34" fill="none" stroke-width="5" stroke-dasharray="190 8 20 6"/>' +
            '<circle cx="45" cy="45" r="30" fill="none" stroke-width="2" opacity=".35"/>'
        document.body.append(ring)
        ring.addEventListener('animationend', () => ring.remove())
    })
}
