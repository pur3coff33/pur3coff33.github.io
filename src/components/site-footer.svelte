<!-- 04 / say hi: a big, plain invitation, then the small print -->
<script lang="ts">
    interface Props {
        email: string
        cv: string
        github: string
        linkedin: string
        updated: string
    }

    let { email, cv, github, linkedin, updated }: Props = $props()
</script>

<footer class="wrap section" id="contact">
    <div class="card glass">
        <div class="glows" aria-hidden="true">
            <div class="glow a"></div>
            <div class="glow b"></div>
        </div>
        <h2>If something here made you curious, say hi.</h2>
        <p>Questions, ideas, or a small problem that needs a tool.</p>
        <div class="actions">
            <!-- Pulls toward the pointer (effects.ts) and fills with ube latte on hover -->
            <a class="btn pour" href={`mailto:${email}`} data-magnet data-umami-event="mail">
                <span class="fill" aria-hidden="true"></span>
                <span class="text">Email me</span>
            </a>
            <a class="btn glass" href={cv} download data-umami-event="download-cv">Download CV</a>
            <a class="btn plain" href={github} target="_blank" rel="noopener">GitHub</a>
            <a class="btn plain" href={linkedin} target="_blank" rel="noopener">LinkedIn</a>
        </div>
    </div>
    <p class="small">Updated {updated}</p>
</footer>

<style>
    footer {
        padding-bottom: var(--space-7);
    }
    .card {
        padding: var(--space-7) var(--space-6);
        border-radius: var(--radius-lg);
        text-align: center;
        h2 {
            max-width: 20ch;
            margin: 0 auto;
            font-size: clamp(1.75rem, 1.2rem + 2vw, 2.75rem);
        }
        p {
            max-width: 46ch;
            margin: var(--space-4) auto 0;
            color: var(--ink-2);
        }
    }
    /* Clips the glows to the card, so the card itself doesn't have to (see .glass in app.css) */
    .glows {
        position: absolute;
        inset: 0;
        z-index: -1;
        overflow: hidden;
        border-radius: inherit;
        pointer-events: none;
    }
    .glow {
        width: 340px;
        height: 340px;
        opacity: 0.5;
        &.a {
            left: -120px;
            bottom: -200px;
            background: var(--accent);
        }
        &.b {
            right: -100px;
            top: -220px;
            background: var(--glow-2);
        }
    }
    .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-3);
        margin-top: var(--space-6);
    }
    .pour {
        background: var(--accent);
        color: var(--on-accent);
        translate: var(--mx, 0) var(--my, 0);
        transition:
            translate 0.3s var(--spring),
            color 0.3s;
    }
    .text {
        position: relative;
        z-index: 1;
    }
    /* The drink, with a little wave on top, rises from below the button */
    .fill {
        position: absolute;
        left: -10%;
        right: -10%;
        top: calc(100% + 14px);
        height: 160%;
        background: var(--drink);
        transition: top 0.6s cubic-bezier(0.3, 1, 0.4, 1);
        &::before {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: -10px;
            height: 12px;
            background: radial-gradient(circle at 10px -2px, transparent 10px, var(--drink) 11px) 0 0 / 20px 12px repeat-x;
            animation: wave 1.2s linear infinite;
        }
    }
    @keyframes wave {
        to {
            background-position: 20px 0;
        }
    }
    @media (hover: hover) {
        .pour:hover {
            color: #fff;
            & .fill {
                top: -20%;
            }
        }
    }
    .plain {
        color: var(--ink-2);
        transition: color 0.2s;
        &:hover {
            color: var(--ink);
        }
    }
    .small {
        margin-top: var(--space-5);
        text-align: center;
        font-size: var(--text-xs);
        color: var(--ink-3);
    }

    /* Room for the bar of section links at the bottom (site-nav.svelte) */
    @media (max-width: 760px) {
        footer {
            padding-bottom: calc(var(--space-8) + var(--space-5) + env(safe-area-inset-bottom, 0px));
        }
    }
    @media (max-width: 560px) {
        .card {
            padding: var(--space-6) var(--space-5);
        }
    }
</style>
