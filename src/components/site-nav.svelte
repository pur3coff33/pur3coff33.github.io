<!-- Top bar. Clear over the latte swirl, frosted once the page scrolls (effects.ts adds .scrolled). -->
<script lang="ts">
    let { name, cv, github }: { name: string; cv: string; github: string } = $props()
</script>

<header data-nav>
    <nav class="wrap bar" aria-label="Main">
        <!-- Written out like a signature when the page loads -->
        <a class="brand" href="#top">{name}</a>
        <div class="links">
            <a href="#about">About</a>
            <a href="#made">Things I made</a>
            <a href="#work">Work</a>
            <a href={cv} download data-umami-event="cv-nav">CV</a>
        </div>
        <!-- index.html holds the click handler; the CSS below picks the icon. -->
        <button class="theme" type="button" aria-label="Theme: follows the time in Naga City. Click to change." title="Theme: follows the time in Naga City">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path class="auto" d="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2" />
                <path class="light" d="M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                <path class="dark" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
            </svg>
        </button>
        <a class="gh" href={github} target="_blank" rel="noopener" data-umami-event="github-nav">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>
            GitHub
        </a>
    </nav>
</header>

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
        padding: 0 4px;
        font-family: 'Great Vibes', 'Segoe Script', 'Snell Roundhand', cursive;
        font-size: 2rem;
        line-height: 1;
        white-space: nowrap;
        color: var(--hero-ink);
        animation: sign 1.6s cubic-bezier(0.5, 0, 0.2, 1) 0.2s both;
        transition: color 0.3s;
        &:hover {
            color: var(--accent);
        }
    }
    @keyframes sign {
        from {
            clip-path: inset(-20% 100% -20% 0);
        }
        to {
            clip-path: inset(-20% -5% -20% 0);
        }
    }
    .links {
        display: flex;
        gap: var(--space-5);
        a {
            color: var(--hero-ink-2);
            transition: color 0.2s;
            &:hover {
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
    header:global(.scrolled) .theme:hover {
        color: var(--ink);
    }
    .theme {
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
    .gh {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        padding: 8px 16px;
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

    @media (max-width: 760px) {
        .links {
            display: none;
        }
        .bar {
            gap: var(--space-3);
            height: 60px;
        }
    }
</style>
