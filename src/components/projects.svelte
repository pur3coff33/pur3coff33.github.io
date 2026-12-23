<!-- 02 / things I made: one card per project, its screenshots on little 3D phones and screens.
     Hovering a card lifts the devices and turns them toward the pointer (effects.ts sets --rx and --ry). -->
<script lang="ts">
    import AppIcon from './app-icon.svelte'
    import type { Project } from '../lib/types'

    let { projects }: { projects: Project[] } = $props()

    // Where each device stands: sideways, toward the viewer, and how far it's turned in degrees
    const TRIO = [
        [-104, -46, 34],
        [0, 26, 0],
        [104, -46, -34],
    ]
    const PAIR = [
        [-34, -40, 14],
        [112, 50, -20],
    ]
</script>

<section class="wrap section" id="made">
    <h2 class="head"><span class="num" aria-hidden="true">02</span>Things I made</h2>

    <div class="grid">
        {#each projects as project}
            {@const places = project.shots.length === 3 ? TRIO : PAIR}
            <article class="card glass" data-tilt style:--c1={project.colors[0]} style:--c2={project.colors[1]}>
                <div class="stage">
                    <span class="place">{project.place}</span>
                    <div class="scene">
                        {#each project.shots as shot, i}
                            <div class="device {shot.shape}" style:--x={places[i][0]} style:--z={places[i][1]} style:--turn="{places[i][2]}deg">
                                <!-- Four sheets behind the picture give it its thickness -->
                                <i></i><i></i><i></i><i></i>
                                {#if shot.video}
                                    <video src={shot.video} poster={shot.src} aria-label={shot.alt} muted playsinline preload="none"></video>
                                {:else}
                                    <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
                                {/if}
                            </div>
                        {/each}
                    </div>
                </div>
                <div class="body">
                    <div class="title">
                        <span class="icon"><AppIcon name={project.icon} /></span>
                        <div>
                            <h3>{project.name}</h3>
                            <p class="kind">{project.kind}</p>
                        </div>
                    </div>
                    <p class="story">{project.story}</p>
                    <div class="links">
                        {#each project.links as link}
                            <a href={link.href} target="_blank" rel="noopener" data-umami-event={`${project.id}-${link.label.toLowerCase().replace(/\W+/g, '-')}`}>
                                {link.label}
                            </a>
                        {/each}
                    </div>
                </div>
            </article>
        {/each}
    </div>
</section>

<style>
    .head {
        margin-bottom: var(--space-6);
    }
    .grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-5);
        perspective: 1400px;
        --side: light-dark(#a9a2b5, #2b2633);
        --side-edge: light-dark(#d9d4e0, #57505f);
    }
    .card {
        display: flex;
        flex-direction: column;
        border-radius: var(--radius-lg);
        transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        transition: transform 0.5s var(--spring);
    }
    .stage {
        position: relative;
        /* The devices are sized from the stage's width */
        container-type: inline-size;
        height: clamp(250px, 27vw, 310px);
        border-radius: calc(var(--radius-lg) - 1px) calc(var(--radius-lg) - 1px) 0 0;
        background:
            radial-gradient(75% 60% at 50% 100%, color-mix(in oklab, var(--c1) 60%, transparent), transparent 72%),
            linear-gradient(160deg, color-mix(in oklab, var(--c2) 24%, var(--stage)), var(--stage));
        border-bottom: 1px solid var(--line);
    }
    .scene {
        --u: min(100cqw / 410, 1.1px);
        position: absolute;
        inset: 0;
        perspective: calc(820 * var(--u));
        perspective-origin: 50% 38%;
    }
    .device {
        --w: 104;
        --h: 219;
        --round: 15;
        position: absolute;
        left: 50%;
        top: 50%;
        width: calc(var(--w) * var(--u));
        height: calc(var(--h) * var(--u));
        margin: calc(var(--h) * var(--u) / -2 + 12px) 0 0 calc(var(--w) * var(--u) / -2);
        transform-style: preserve-3d;
        transform: translate3d(calc(var(--x) * var(--u)), 0, calc(var(--z) * var(--u))) rotateX(calc(4deg + var(--rx, 0deg) * 5)) rotateY(calc(var(--turn) + var(--ry, 0deg) * 5));
        transition: transform 0.7s var(--spring);
        &.reel {
            --w: 110;
            --h: 196;
        }
        &.screen {
            --w: 252;
            --h: 158;
            --round: 9;
        }
        /* The phone next to a screen */
        .screen + & {
            --w: 92;
            --h: 194;
            --round: 13;
        }
        > * {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            border-radius: calc(var(--round) * var(--u));
        }
        i {
            background: var(--side);
            transform: translateZ(-6px);
            &:nth-child(2) {
                transform: translateZ(-4px);
            }
            &:nth-child(3) {
                transform: translateZ(-2px);
            }
            /* The back, and the shadow it throws */
            &:nth-child(4) {
                background: var(--side-edge);
                transform: translateZ(-8px);
                box-shadow: 0 26px 34px -8px light-dark(rgb(60 40 80 / 0.34), rgb(0 0 0 / 0.7));
            }
        }
    }
    img,
    video {
        object-fit: cover;
        object-position: top;
        background: var(--bg);
        box-shadow: 0 0 0 calc(2 * var(--u)) #17131d;
    }
    @media (hover: hover) {
        .card:hover .device {
            transform: translate3d(calc(var(--x) * 1.1 * var(--u)), -10px, calc((var(--z) + 34) * var(--u))) rotateX(calc(2deg + var(--rx, 0deg) * 5))
                rotateY(calc(var(--turn) * 0.55 + var(--ry, 0deg) * 5));
        }
    }
    .body {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
        padding: var(--space-5);
        flex: 1;
    }
    .title {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        h3 {
            font-size: var(--text-xl);
        }
    }
    .icon {
        flex: none;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: linear-gradient(160deg, var(--c1), var(--c2));
        box-shadow:
            inset 0 1px 0 rgb(255 255 255 / 0.35),
            0 8px 18px -8px var(--c2);
        :global(svg) {
            width: 28px;
            height: 28px;
        }
    }
    .kind {
        font-size: var(--text-sm);
        color: var(--ink-3);
    }
    .place {
        position: absolute;
        z-index: 1;
        top: var(--space-4);
        left: var(--space-4);
        padding: 3px 11px;
        border-radius: 99px;
        font-size: var(--text-xs);
        font-weight: 500;
        color: var(--ink-2);
        background: color-mix(in srgb, var(--bg) 75%, transparent);
    }
    .story {
        color: var(--ink-2);
    }
    .links {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
        margin-top: auto;
        a {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 7px 14px;
            border-radius: 99px;
            font-size: var(--text-sm);
            font-weight: 600;
            background: var(--line);
            transition:
                background-color 0.2s,
                color 0.2s;
            &:hover {
                background: var(--accent);
                color: var(--on-accent);
            }
            /* A small arrow, drawn as text so the page doesn't repeat an SVG per link */
            &::after {
                content: '↗' / '';
                display: inline-block;
                font-size: 0.85em;
                transition: transform 0.3s var(--spring);
            }
            &:hover::after {
                transform: translate(2px, -2px);
            }
        }
    }

    @media (max-width: 760px) {
        .grid {
            grid-template-columns: minmax(0, 1fr);
        }
        .stage {
            height: clamp(250px, 60vw, 310px);
        }
    }
</style>
