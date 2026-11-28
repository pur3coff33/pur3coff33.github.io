<script lang="ts">
    import type { Job } from '../lib/types'

    let { job }: { job: Job } = $props()
</script>

<article class="job">
    <div class="when">{job.years}</div>
    <div class="body">
        <header>
            <h3>
                {#if job.link}
                    <a class="link" href={job.link} target="_blank" rel="noopener">{job.company}</a>
                {:else}
                    {job.company}
                {/if}
            </h3>
            <span class="role">{job.role}</span>
        </header>

        <p class="summary">{job.summary}</p>
        {#if job.highlight}<p class="highlight">{job.highlight}</p>{/if}

        {#if job.products.length}
            <ul class="products">
                {#each job.products as product}
                    <li>
                        <b>{product.name}</b>
                        <span>{product.what}</span>
                        <span class="tech">{product.tech}</span>
                    </li>
                {/each}
            </ul>
        {/if}

        {#if job.tech}<p class="tech">{job.tech}</p>{/if}

        {#if job.images.length}
            <div class="shots">
                {#each job.images as image}
                    <a href={image.src} target="_blank" rel="noopener" title="Open full size">
                        <img src={image.src} alt={image.alt} loading="lazy" />
                    </a>
                {/each}
            </div>
        {/if}
    </div>
</article>

<style>
    .job {
        display: grid;
        grid-template-columns: 160px minmax(0, 1fr);
        gap: 0 32px;
        padding: 32px 0;
        border-top: 1px solid var(--line);
    }
    .when {
        font: 13px/1.9 var(--mono);
        color: var(--ink-3);
        white-space: pre-line; /* one line per stint */
    }
    .body {
        max-width: 760px;
    }
    header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
        margin-bottom: 8px;
    }
    h3 {
        font-size: 18px;
        font-weight: 600;
    }
    .role {
        color: var(--ink-2);
        font-size: 14.5px;
    }
    .summary {
        color: var(--ink-2);
        margin-bottom: 14px;
    }
    .highlight {
        border-left: 2px solid var(--accent);
        padding: 1px 0 1px 14px;
        margin-bottom: 18px;
    }
    .products {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px 32px;
        margin: 22px 0 22px;
        & li {
            display: flex;
            flex-direction: column;
            gap: 1px;
            font-size: 14px;
        }
        & b {
            font-weight: 600;
            font-size: 14.5px;
        }
        & span:not(.tech) {
            color: var(--ink-2);
        }
    }
    .shots {
        display: flex;
        gap: 10px;
        margin-top: 4px;
        overflow-x: auto;
        & a {
            flex: none;
        }
        & img {
            height: 110px;
            width: auto;
            max-width: none;
            border-radius: 8px;
            border: 1px solid var(--line);
            transition: border-color 0.15s;
        }
        & a:hover img {
            border-color: var(--ink-3);
        }
    }

    @media (max-width: 860px) {
        .job {
            grid-template-columns: minmax(0, 1fr);
            padding: 26px 0;
        }
        .when {
            margin-bottom: 4px;
        }
        .products {
            grid-template-columns: minmax(0, 1fr);
        }
        .shots img {
            height: 96px;
        }
    }
</style>
