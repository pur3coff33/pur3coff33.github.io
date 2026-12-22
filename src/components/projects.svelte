<!-- 02 / things I made: one card per project, screenshots fanned out on top.
     Hovering a card spreads the screenshots and tilts the card toward the pointer (effects.ts). -->
<script lang="ts">
    import AppIcon from './app-icon.svelte'
    import type { Project } from '../lib/types'

    let { projects }: { projects: Project[] } = $props()
</script>

<section class="wrap section" id="made">
    <p class="label"><span>02</span> / things I made</p>
    <h2 class="head">Things I made</h2>

    <div class="grid">
        {#each projects as project}
            {@const mid = (project.shots.length - 1) / 2}
            <article class="card glass" data-tilt style:--c1={project.colors[0]} style:--c2={project.colors[1]}>
                <div class="stage">
                    {#each project.shots as shot, i}
                        <img
                            class:phone={shot.phone}
                            src={shot.src}
                            alt={shot.alt}
                            loading="lazy"
                            decoding="async"
                            style:--o={i - mid}
                            style:--a={Math.abs(i - mid)}
                            style:z-index={10 - Math.abs(i - mid) * 2}
                        />
                    {/each}
                </div>
                <div class="body">
                    <div class="title">
                        <span class="icon"><AppIcon name={project.icon} /></span>
                        <div>
                            <h3>{project.name}</h3>
                            <p class="kind">{project.kind}</p>
                        </div>
                        <span class="place">{project.place}</span>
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
        height: 250px;
        /* The card itself can't clip (see .glass in app.css), so the stage rounds its own top corners */
        overflow: hidden;
        border-radius: calc(var(--radius-lg) - 1px) calc(var(--radius-lg) - 1px) 0 0;
        background:
            radial-gradient(120% 90% at 50% 110%, color-mix(in oklab, var(--c1) 55%, transparent), transparent 70%),
            linear-gradient(160deg, color-mix(in oklab, var(--c2) 22%, var(--stage)), var(--stage));
        border-bottom: 1px solid var(--line);
    }
    img {
        position: absolute;
        left: 50%;
        bottom: -18px;
        width: 260px;
        aspect-ratio: 16 / 10;
        object-fit: cover;
        object-position: top;
        border-radius: 10px;
        background: var(--bg);
        box-shadow:
            0 0 0 1px rgb(0 0 0 / 0.08),
            0 18px 40px -16px rgb(0 0 0 / 0.55);
        transform: translateX(calc(-50% + var(--o) * var(--spread, 70px))) translateY(calc(var(--a) * 14px)) rotate(calc(var(--o) * var(--turn, 4deg)));
        transition:
            transform 0.6s var(--spring),
            translate 0.6s var(--spring);
        &.phone {
            width: 104px;
            aspect-ratio: 9 / 19;
            border-radius: 16px;
            bottom: -26px;
        }
    }
    .card:hover img {
        --spread: 104px;
        --turn: 7deg;
        translate: 0 -10px;
    }
    .body {
        display: grid;
        gap: var(--space-4);
        padding: var(--space-5) var(--space-5) var(--space-5);
        flex: 1;
        align-content: start;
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
        margin-left: auto;
        align-self: start;
        padding: 3px 10px;
        border-radius: 99px;
        font-family: var(--mono);
        font-size: var(--text-xs);
        color: var(--ink-2);
        border: 1px solid var(--line);
        white-space: nowrap;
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
            grid-template-columns: 1fr;
        }
        .stage {
            height: 220px;
        }
    }
</style>
