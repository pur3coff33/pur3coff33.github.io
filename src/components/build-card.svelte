<script lang="ts">
    import type { Build } from '../lib/types'

    let { build }: { build: Build } = $props()
</script>

<article class="card">
    {#if build.media.type === 'video'}
        <div class="art">
            <video
                poster={build.media.poster}
                aria-label={build.media.alt}
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
            >
                <!-- Browsers without AV1 keep showing the poster. -->
                <source src={build.media.src} type={'video/mp4; codecs="av01.0.00M.08"'} />
            </video>
        </div>
    {:else}
        <div class="art screens">
            <img class="wide" src={build.media.wide.src} alt={build.media.wide.alt} loading="lazy" />
            <img class="phone" src={build.media.phone.src} alt={build.media.phone.alt} loading="lazy" />
        </div>
    {/if}
    <div class="txt">
        <span class="label">{build.kind}</span>
        <h3>{build.title}</h3>
        <p>{build.description}</p>
        <p class="callout"><span class="label">Why I built it</span>{build.why}</p>
        <p class="tech">{build.tech.join(' · ')}</p>
        <div class="actions">
            {#if build.links.live}
                <a class="btn" href={build.links.live} target="_blank" data-umami-event={`demo-${build.title}`}>Live demo ↗</a>
            {/if}
            {#if build.links.source}
                <a class="btn" href={build.links.source} target="_blank">Source ↗</a>
            {/if}
        </div>
    </div>
</article>

<style>
    .card {
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }
    .art {
        height: 310px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-bottom: 1px solid var(--line);
        background: #0e0e0e;
        overflow: hidden;
    }
    video {
        height: 270px;
        aspect-ratio: 9 / 16;
        border-radius: var(--radius);
        background: #000;
    }

    /* TV screen with the guest's phone overlapping its corner */
    .screens {
        position: relative;
        justify-content: flex-start;
        padding-left: var(--space-5);
    }
    .screens img {
        max-width: none;
    }
    .wide {
        width: 360px;
        border-radius: var(--radius);
        box-shadow: 0 0 0 1px #ffffff1a;
    }
    .phone {
        position: absolute;
        right: var(--space-5);
        top: 81px; /* runs off the bottom of the card */
        width: 128px;
        border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        border: solid #2a2a2e;
        border-width: 4px 4px 0;
        box-shadow: 0 16px 32px -12px #000;
    }

    .txt {
        padding: var(--space-5);
        display: flex;
        flex-direction: column;
        flex: 1;
    }
    h3 {
        margin: var(--space-1) 0 var(--space-2);
    }
    .callout {
        color: var(--ink-2);
        margin: var(--space-4) 0 var(--space-5);
        & .label {
            display: block;
        }
    }
    /* Tech and links line up along the bottom of both cards */
    .txt .tech {
        margin: auto 0 var(--space-4);
    }

    @media (max-width: 1060px) {
        .wide {
            width: 300px;
        }
        .phone {
            top: 110px;
            width: 112px;
        }
    }
    @media (max-width: 860px) {
        .wide {
            width: min(420px, 72vw);
        }
    }
    @media (max-width: 520px) {
        .art {
            height: 280px;
        }
        video {
            height: 232px;
        }
        .screens {
            padding-left: var(--space-4);
        }
        .phone {
            top: 104px;
            right: var(--space-4);
            width: 100px;
        }
    }
</style>
