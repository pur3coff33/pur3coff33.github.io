<script lang="ts">
    import type { FeaturedBuild } from '../lib/types'

    let { build }: { build: FeaturedBuild } = $props()
</script>

<article class="feature">
    <div class="txt">
        <span class="label">{build.kind}</span>
        <h3>{build.title}</h3>
        <p>{build.description}</p>
        <p class="callout"><span class="label">Why I built it</span>{build.why}</p>
        <dl>
            {#each build.facts as fact}
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
            {/each}
        </dl>
        <div class="actions">
            {#if build.links.live}
                <a class="btn" href={build.links.live} target="_blank">Live demo ↗</a>
            {/if}
            {#if build.links.source}
                <a class="btn" href={build.links.source} target="_blank">Source ↗</a>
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
        border-radius: var(--radius-lg);
        overflow: hidden;
        margin-bottom: var(--space-5);
    }
    .txt {
        padding: var(--space-6);
        display: flex;
        flex-direction: column;
    }
    h3 {
        font-size: var(--text-2xl);
        margin: var(--space-1) 0 var(--space-3);
    }
    .callout {
        color: var(--ink-2);
        margin: var(--space-4) 0 var(--space-5);
        & .label {
            display: block;
        }
    }
    dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: var(--space-2) var(--space-4);
        margin-bottom: var(--space-5);
        font-size: var(--text-sm);
    }
    dt {
        color: var(--ink-3);
    }
    .actions {
        margin-top: auto;
    }
    .art {
        background: var(--tint);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-4);
        padding: var(--space-6) var(--space-5);
        & img {
            width: 31%;
            max-width: 180px;
            border-radius: var(--radius-lg);
            box-shadow: 0 0 0 1px var(--line), var(--shadow);
        }
    }

    @media (max-width: 860px) {
        .feature {
            grid-template-columns: minmax(0, 1fr);
        }
        .art {
            order: -1;
            border-bottom: 1px solid var(--line);
        }
    }
    @media (max-width: 640px) {
        .txt {
            padding: var(--space-5);
        }
        .art {
            gap: var(--space-2);
            padding: var(--space-5) var(--space-4);
            & img {
                border-radius: 10px;
            }
        }
    }
</style>
