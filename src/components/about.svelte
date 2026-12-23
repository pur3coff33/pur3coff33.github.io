<!-- 01 / about: a few honest paragraphs, the mug as a stand-in portrait, and a card with
     where Jon is and what he's probably doing right now (effects.ts keeps it live). -->
<script lang="ts">
    import Mug from './mug.svelte'

    let { about, stack, email }: { about: string[]; stack: string[]; email: string } = $props()
</script>

<section class="wrap section" id="about">
    <div class="grid">
        <div class="story">
            <h2><span class="num" aria-hidden="true">01</span>Hello from Naga City.</h2>
            {#each about as paragraph}
                <p>{paragraph}</p>
            {/each}
            <p>
                I work with
                {#each stack as item, i}<span class="tech">{item}</span>{i < stack.length - 2 ? ', ' : i === stack.length - 2 ? ' and ' : '.'}{/each}
            </p>
        </div>

        <aside>
            <div class="portrait">
                <div class="halo" aria-hidden="true"></div>
                <div class="oval" aria-hidden="true"></div>
                <Mug />
            </div>
            <dl class="card glass">
                <div>
                    <dt>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                        based in
                    </dt>
                    <dd>Naga City, PH</dd>
                </div>
                <div>
                    <dt>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                        time there
                    </dt>
                    <!-- Filled in by effects.ts. The built page can't know the time, so it shows a dash. -->
                    <dd data-now-time>–</dd>
                </div>
                <div>
                    <dt>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h12v4a6 6 0 0 1-6 6h0a6 6 0 0 1-6-6zM17 10h1.5a2.5 2.5 0 0 1 0 5H17" /></svg>
                        right now
                    </dt>
                    <dd class="status" data-now-status>–</dd>
                </div>
                <div>
                    <dt>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                        email
                    </dt>
                    <dd><a href={`mailto:${email}`} data-umami-event="mail-about">{email}</a></dd>
                </div>
            </dl>
        </aside>
    </div>
</section>

<style>
    .grid {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
        gap: var(--space-8);
        align-items: start;
    }
    .story {
        display: grid;
        gap: var(--space-4);
        max-width: 60ch;
        color: var(--ink-2);
        font-size: var(--text-lg);
        h2 {
            margin-bottom: var(--space-2);
            color: var(--ink);
        }
    }
    .tech {
        color: var(--accent);
        font-weight: 500;
    }
    aside {
        display: grid;
        gap: var(--space-6);
        justify-items: center;
    }
    .portrait {
        position: relative;
        isolation: isolate;
        width: min(300px, 80%);
        aspect-ratio: 1 / 1.1;
        /* The steam rises out of the top */
        margin-top: var(--space-7);
    }
    .oval {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 38%, var(--portrait-1), var(--portrait-2));
        box-shadow:
            0 0 0 1px var(--line),
            0 30px 80px -30px var(--accent);
        /* The mug's shadow */
        &::after {
            content: '';
            position: absolute;
            left: 21%;
            right: 24%;
            bottom: 12%;
            height: 8%;
            border-radius: 50%;
            background: radial-gradient(closest-side, rgb(61 39 96 / 0.55), transparent);
        }
    }
    .halo {
        position: absolute;
        inset: -10%;
        z-index: -1;
        border-radius: 50%;
        background: radial-gradient(closest-side, var(--accent), transparent);
        opacity: 0.35;
        filter: blur(30px);
    }
    .card {
        width: 100%;
        max-width: 360px;
        margin: 0;
        padding: var(--space-2) var(--space-4);
        border-radius: var(--radius);
        font-size: var(--text-sm);
        div {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--space-4);
            padding: var(--space-3) 0;
        }
        div + div {
            border-top: 1px solid var(--line);
        }
    }
    dt {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        color: var(--ink-3);
        svg {
            width: 16px;
            height: 16px;
            fill: none;
            stroke: var(--accent);
            stroke-width: 1.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }
    }
    dd {
        margin: 0;
        text-align: right;
        font-weight: 500;
        a:hover {
            color: var(--accent);
        }
    }
    /* effects.ts sets data-phase, so Svelte can't see it in the markup */
    .status:global([data-phase='working']) {
        color: var(--ok);
    }
    .status:global([data-phase='offline']) {
        color: var(--ink-3);
    }

    @media (max-width: 860px) {
        .grid {
            grid-template-columns: 1fr;
            gap: var(--space-7);
        }
        .portrait {
            margin-top: var(--space-8);
        }
    }
</style>
