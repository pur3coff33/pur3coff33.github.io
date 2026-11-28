<script lang="ts">
    import type { FeaturedBuild } from '../lib/types'

    let { build }: { build: FeaturedBuild } = $props()
</script>

<article class="feature">
    <div class="txt">
        <span class="kind">{build.kind}</span>
        <h3>{build.title}</h3>
        <p class="what">{build.description}</p>
        <p class="why"><span>Why I built it</span>{build.why}</p>
        <dl>
            {#each build.facts as fact}
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
            {/each}
        </dl>
        <div class="links">
            {#if build.links.live}
                <a class="btn primary" href={build.links.live} target="_blank" rel="noopener">Open the app ↗</a>
            {/if}
            {#if build.links.source}
                <a class={build.links.live ? 'btn' : 'btn primary'} href={build.links.source} target="_blank" rel="noopener">Source on GitHub ↗</a>
            {/if}
        </div>
    </div>
    <div class="art">
        {#each build.images as image}
            <img src={image.src} alt={image.alt} loading="lazy" />
        {/each}
    </div>
</article>

<style>
    .feature {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 16px;
        overflow: hidden;
        margin-bottom: 20px;
    }
    .txt {
        padding: 34px 34px 30px;
        display: flex;
        flex-direction: column;
        & p {
            color: var(--ink-2);
        }
    }
    .txt .what {
        color: var(--ink);
        font-size: 16px;
        margin-bottom: 18px;
    }
    .txt .why {
        border-left: 2px solid var(--accent);
        padding: 1px 0 1px 14px;
        margin-bottom: 6px;
        & span {
            display: block;
            font-size: 12.5px;
            color: var(--ink-3);
            margin-bottom: 2px;
        }
    }
    .kind {
        font-size: 13px;
        color: var(--ink-3);
    }
    h3 {
        font-size: 24px;
        margin: 4px 0 12px;
        letter-spacing: -0.015em;
    }
    dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 6px 14px;
        margin: 18px 0 24px;
        font-size: 14px;
    }
    dt {
        color: var(--ink-3);
    }
    .links {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: auto;
    }
    .art {
        background: var(--tint);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        padding: 32px 24px;
        & img {
            width: 31%;
            max-width: 180px;
            border-radius: 16px;
            box-shadow: 0 0 0 1px var(--line), var(--shadow);
        }
    }

    @media (max-width: 860px) {
        .feature {
            grid-template-columns: minmax(0, 1fr);
        }
        .txt {
            padding: 26px 22px 24px;
        }
        .art {
            order: -1;
            padding: 24px 16px;
            gap: 10px;
        }
    }
</style>
