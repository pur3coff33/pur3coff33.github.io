<!-- Top bar. Clear over the latte swirl, frosted once the page scrolls (effects.ts adds .scrolled).
     Phones get the section links in a second bar at the bottom, where a thumb can reach them. -->
<script lang="ts">
    let { name, email, cv, github }: { name: string; email: string; cv: string; github: string } = $props()
</script>

<header data-nav>
    <nav class="wrap bar" aria-label="Main">
        <!-- "Jon Maravilla" as an autograph, written out when the page loads: the name, then the underline and dashes -->
        <a class="brand" href="#top" aria-label={name}>
            <svg viewBox="-136 -238 826 360" aria-hidden="true">
                <path class="pen" pathLength="1" d="M17-94c6-6 21-27 34-41s35-33 42-38 11-3 6 11-23 47-35 73-25 54-39 81-29 63-42 82-28 31-35 33-10-11-4-23 23-34 37-49 36-33 48-44 18-13 26-20 22-16 25-19-7-4-12 0-12 15-13 22 0 14 3 15 13-8 18-13 8-15 9-19-7-5-5-5 10 4 15 3 11-9 11-5-12 28-11 29 11-17 16-22 11-11 13-10-1 11-2 16-5 16-3 16 8 1 18-13 27-39 44-66 46-78 55-91 9-8 1 11-34 73-48 103-38 76-35 72 36-65 55-95 47-75 57-86 6 0-2 18-32 67-41 89-13 37-12 42 13-10 21-15 23-17 26-20-6-6-11-3-12 14-15 20-2 17 2 16 15-13 20-19 10-17 10-15-9 20-10 25 1 8 6 5 14-17 19-23 8-12 11-14 8 1 8 5-9 19-9 23 4 6 8 3 13-15 19-21 17-10 18-13-7-3-11 0-12 13-14 18-1 14 2 14 13-11 17-17 10-17 10-15-9 20-10 25 3 6 7 3 12-15 17-20 9-14 10-12-5 18-5 23 1 8 5 5 14-18 18-23 5-8 7-9 5 5 8 5 7-8 7-5-6 18-7 22 1 9 7 3 12-12 26-33 43-70 55-92 15-34 14-38-7-1-16 15-29 54-39 77-20 52-22 63 3 8 11 0 22-30 36-51 38-62 47-79 9-24 7-25-8 3-18 19-29 55-39 77-16 48-17 56 5 1 13-4 28-22 32-27-6-5-10-2-14 15-15 20 0 14 4 13 15-13 20-19 10-17 10-15-11 22-11 27 2 8 10 5 21-14 36-22 45-22 54-26" />
                <g class="under">
                    <path d="M-127 105c2-2 5-5 8-7s8-3 14-4 12 0 23-2 15-1 46-8 75-15 135-29 156-37 225-54 136-37 186-51 92-26 111-31l0 1c-18 6-61 19-110 34s-117 35-186 53-164 41-224 55-106 23-136 29-33 8-44 11-16 6-22 8-10 2-14 2-9-2-10-3z" />
                    <path class="pen" d="M425-127l14-8m181-30l38-12m16-3l6-3" />
                </g>
            </svg>
        </a>
        <div class="links">
            <a href="#about">About</a>
            <a href="#made">Things I made</a>
            <a href="#work">Work</a>
            <a href={cv} download data-umami-event="cv-nav">CV</a>
            <a href={github} target="_blank" rel="noopener" data-umami-event="github-nav">GitHub</a>
        </div>
        <!-- index.html holds the click handler; the CSS below picks the icon. -->
        <button class="theme" type="button" aria-label="Theme: follows the time in Naga City. Click to change." title="Theme: follows the time in Naga City">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path class="auto" d="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2" />
                <path class="light" d="M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                <path class="dark" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
            </svg>
        </button>
        <a class="email" href={`mailto:${email}`} data-umami-event="mail-nav">Email<span class="me">me</span></a>
    </nav>
</header>

<!-- Outside the header, because the header's blur would pin it to the top bar -->
<nav class="tabs" aria-label="Sections">
    <a href="#about">About</a>
    <a href="#made">Made</a>
    <a href="#work">Work</a>
    <a href={cv} download data-umami-event="cv-tabs">CV</a>
</nav>

<style>
    header {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 50;
        /* The blur switches on at once; only the tint fades, which is much cheaper */
        transition:
            background-color 0.3s,
            box-shadow 0.3s;
    }
    header:global(.scrolled) {
        background: var(--nav-bg);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        box-shadow: 0 1px 0 var(--line);
    }
    .bar {
        display: flex;
        align-items: center;
        gap: var(--space-5);
        height: 66px;
        font-size: var(--text-sm);
    }
    .brand {
        margin-right: auto;
        color: var(--hero-ink);
        transition: color 0.3s;
        &:hover {
            color: var(--accent);
        }
        svg {
            display: block;
            height: 56px;
            aspect-ratio: 413 / 180;
            fill: currentColor;
        }
    }
    .pen {
        fill: none;
        stroke: currentColor;
        stroke-width: 7.2;
        stroke-linecap: round;
        stroke-linejoin: round;
        animation: write 1.8s cubic-bezier(0.45, 0, 0.4, 1) 0.2s backwards;
    }
    .under {
        animation: underline 0.5s cubic-bezier(0.4, 0, 0.3, 1) 2s backwards;
        .pen {
            animation: none;
        }
    }
    @keyframes write {
        from {
            stroke-dasharray: 1 2;
            stroke-dashoffset: 1.01;
        }
        to {
            stroke-dasharray: 1 2;
            stroke-dashoffset: 0;
        }
    }
    @keyframes underline {
        from {
            clip-path: inset(-10% 105% -10% -5%);
        }
        to {
            clip-path: inset(-10% -5% -10% -5%);
        }
    }
    .links {
        display: flex;
        gap: var(--space-5);
        a {
            color: var(--hero-ink-2);
            transition: color 0.2s;
            &:hover,
            &:global([aria-current]) {
                color: var(--hero-ink);
            }
        }
    }
    /* Once off the swirl, the bar uses the page colours */
    header:global(.scrolled) .brand {
        color: var(--ink);
    }
    header:global(.scrolled) .links a,
    header:global(.scrolled) .theme {
        color: var(--ink-2);
    }
    header:global(.scrolled) .links a:hover,
    header:global(.scrolled) .links a:global([aria-current]),
    header:global(.scrolled) .theme:hover {
        color: var(--ink);
    }
    .theme {
        flex: none;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        color: var(--hero-ink-2);
        background: var(--hero-chip);
        transition:
            color 0.2s,
            background-color 0.2s;
        &:hover {
            color: var(--hero-ink);
        }
    }
    .auto,
    .light,
    .dark {
        display: none;
    }
    :global([data-auto]) .auto,
    :global([data-theme='light']:not([data-auto])) .light,
    :global([data-theme='dark']:not([data-auto])) .dark {
        display: inline;
    }
    .email {
        display: inline-flex;
        gap: 0.25em;
        padding: 8px 16px;
        white-space: nowrap;
        border-radius: 99px;
        background: var(--accent);
        color: var(--on-accent);
        font-weight: 600;
        box-shadow: 0 8px 22px -10px var(--accent);
        transition: transform 0.3s var(--spring);
        &:hover {
            transform: translateY(-1px);
        }
    }

    .tabs {
        display: none;
    }

    @media (max-width: 760px) {
        .links,
        .me {
            display: none;
        }
        .bar {
            gap: var(--space-3);
            height: 60px;
        }
        .brand svg {
            height: 48px;
        }
        .tabs {
            position: fixed;
            z-index: 50;
            left: 50%;
            bottom: calc(14px + env(safe-area-inset-bottom, 0px));
            translate: -50% 0;
            display: flex;
            padding: 5px;
            border-radius: 99px;
            font-size: var(--text-sm);
            font-weight: 600;
            color: var(--ink-2);
            background: var(--nav-bg);
            backdrop-filter: blur(18px) saturate(170%);
            -webkit-backdrop-filter: blur(18px) saturate(170%);
            box-shadow:
                inset 0 1px 0 var(--glass-shine),
                0 0 0 1px var(--glass-edge),
                0 14px 34px -12px var(--glass-shadow);
            a {
                display: grid;
                place-items: center;
                min-height: 44px;
                padding: 0 17px;
                border-radius: 99px;
                transition:
                    background-color 0.3s,
                    color 0.3s;
                &:global([aria-current]) {
                    background: light-dark(rgb(107 74 153 / 0.13), rgb(255 255 255 / 0.12));
                    color: var(--ink);
                }
            }
        }
    }
</style>
