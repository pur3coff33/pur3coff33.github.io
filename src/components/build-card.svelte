<script lang="ts">
    import type { Build } from '../lib/types'

    let { build }: { build: Build } = $props()
</script>

<article class="card">
    {#if build.media.type === 'video'}
        <div class="art dark">
            <video
                src={build.media.src}
                poster={build.media.poster}
                aria-label={build.media.alt}
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
            ></video>
        </div>
    {:else}
        <div class="art dark screens">
            <a class="wide" href={build.media.wide.src} target="_blank" rel="noopener" title="Open full size">
                <img src={build.media.wide.src} alt={build.media.wide.alt} loading="lazy" />
            </a>
            <a class="phone" href={build.media.phone.src} target="_blank" rel="noopener" title="Open full size">
                <img src={build.media.phone.src} alt={build.media.phone.alt} loading="lazy" />
            </a>
        </div>
    {/if}
    <div class="txt">
        <span class="kind">{build.kind}</span>
        <h3>{build.title}</h3>
        <p class="what">{build.description}</p>
        <p class="why"><span>Why I built it</span>{build.why}</p>
        <div class="foot">
            <span class="tech">{build.tech.join(' · ')}</span>
            <div class="links">
                {#if build.links.live}
                    <a class="link" href={build.links.live} target="_blank" rel="noopener" data-umami-event={`demo-${build.title}`}>live demo ↗</a>
                {/if}
                {#if build.links.source}
                    <a class="link" href={build.links.source} target="_blank" rel="noopener">source</a>
                {/if}
            </div>
        </div>
    </div>
</article>

<style>
    .card {
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 16px;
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
        background: var(--tint);
        overflow: hidden;
    }
    .art.dark {
        background: #0e0e0e;
    }
    video {
        height: 270px;
        aspect-ratio: 9 / 16;
        border-radius: 10px;
        background: #000;
    }

    /* TV screen with the guest's phone overlapping its corner */
    .screens {
        position: relative;
        justify-content: flex-start;
        padding: 0 0 0 24px;
    }
    .screens img {
        max-width: none;
        border-radius: 8px;
    }
    .wide img {
        width: 360px;
        height: auto;
        box-shadow: 0 0 0 1px #ffffff1a;
    }
    .phone {
        position: absolute;
        right: 22px;
        bottom: -40px;
        & img {
            width: 128px;
            border-radius: 16px;
            border: 4px solid #2a2a2e;
            box-shadow: 0 16px 32px -12px #000;
        }
    }
    .screens a:hover img {
        filter: brightness(1.08);
    }

    .txt {
        padding: 24px 26px;
        display: flex;
        flex-direction: column;
        flex: 1;
        & p {
            color: var(--ink-2);
            font-size: 14.5px;
            margin-bottom: 16px;
        }
        & .what {
            color: var(--ink);
            font-size: 15px;
        }
        & .why {
            border-left: 2px solid var(--accent);
            padding: 1px 0 1px 14px;
            margin-bottom: 20px;
            & span {
                display: block;
                font-size: 12.5px;
                color: var(--ink-3);
                margin-bottom: 2px;
            }
        }
    }
    .kind {
        font-size: 13px;
        color: var(--ink-3);
    }
    h3 {
        font-size: 19px;
        margin: 4px 0 10px;
    }
    .foot {
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: 12px;
        margin-top: auto;
    }
    .links {
        display: flex;
        gap: 14px;
        font-size: 14px;
        white-space: nowrap;
    }

    @media (max-width: 1060px) {
        .wide img {
            width: 300px;
        }
        .phone img {
            width: 112px;
        }
    }
    @media (max-width: 860px) {
        .wide img {
            width: min(420px, 72vw);
        }
    }
    @media (max-width: 520px) {
        .art {
            height: 280px;
        }
        .screens {
            padding-left: 16px;
        }
        .wide img {
            width: 76vw;
        }
        .phone {
            right: 14px;
            & img {
                width: 100px;
            }
        }
    }
</style>
