<!-- The opening screen: the name over a live ube-latte swirl (src/lib/latte.ts).
     Without WebGL the canvas keeps its CSS gradient. -->
<script lang="ts">
    let { name, role, tagline, cv }: { name: string; role: string; tagline: string; cv: string } = $props()
</script>

<section class="hero" id="top">
    <canvas data-latte aria-hidden="true"></canvas>
    <div class="wrap inner">
        <h1>{name}</h1>
        <p class="lead">{role} I build <strong>{tagline}</strong></p>
        <div class="actions">
            <a class="btn primary" href="#made" data-magnet>
                See what I made
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </a>
            <a class="btn glass frost" href={cv} download data-umami-event="cv-hero">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                Download CV
            </a>
        </div>
    </div>
</section>

<style>
    .hero {
        position: relative;
        isolation: isolate;
        display: flex;
        align-items: center;
        min-height: min(92svh, 820px);
        padding: calc(var(--space-8) + var(--space-5)) 0 var(--space-8);
        overflow: hidden;
    }
    canvas {
        position: absolute;
        inset: 0;
        z-index: -2;
        width: 100%;
        height: 100%;
        background:
            radial-gradient(60% 80% at 70% 30%, var(--swirl-3), transparent 70%),
            radial-gradient(50% 60% at 20% 80%, var(--swirl-2), transparent 70%),
            var(--swirl-1);
    }
    /* Shade the left side for the text, and melt the bottom into the page */
    .hero::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background:
            linear-gradient(to bottom, transparent 55%, var(--bg) 99%),
            linear-gradient(100deg, var(--hero-shade) 0%, transparent 65%);
    }
    .inner {
        position: relative;
    }
    h1 {
        font-size: var(--text-hero);
        font-weight: 700;
        letter-spacing: -0.045em;
        line-height: 0.95;
        color: var(--hero-ink);
    }
    .lead {
        max-width: 30ch;
        margin-top: var(--space-5);
        font-size: var(--text-xl);
        line-height: 1.3;
        letter-spacing: -0.01em;
        color: var(--hero-ink-2);
        strong {
            font-weight: 650;
            color: var(--hero-ink);
        }
    }
    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
        margin-top: var(--space-6);
    }
    .primary {
        background: var(--accent);
        color: var(--on-accent);
        box-shadow: 0 10px 30px -10px var(--accent);
        translate: var(--mx, 0) var(--my, 0);
        transition:
            translate 0.35s var(--spring),
            box-shadow 0.3s;
        &:hover {
            box-shadow: 0 14px 36px -8px var(--accent);
        }
        svg {
            transition: transform 0.3s var(--spring);
        }
        &:hover svg {
            transform: translateY(3px);
        }
    }
</style>
