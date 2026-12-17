<script lang="ts">
    import type { Job } from '../lib/types'

    let { job }: { job: Job } = $props()
</script>

<article class="job">
    <div class="tech">
        {#each job.years.split('\n') as stint}<div>{stint}</div>{/each}
    </div>
    <div class="body">
        <header>
            <h3>
                {#if job.link}
                    <a class="link" href={job.link} target="_blank">{job.company}</a>
                {:else}
                    {job.company}
                {/if}
            </h3>
            <span class="role">{job.role}</span>
        </header>

        <p class="summary">{job.summary}</p>
        {#if job.highlight}<p class="callout">{job.highlight}</p>{/if}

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
                    <img src={image.src} alt={image.alt} loading="lazy" />
                {/each}
            </div>
        {/if}
    </div>
</article>

<style>
    .job {
        display: grid;
        grid-template-columns: var(--rail) minmax(0, 1fr);
        align-items: baseline; /* dates sit on the company name's line */
        gap: var(--space-2) var(--space-6);
        padding: var(--space-6) 0;
        border-top: 1px solid var(--line);
    }
    .body {
        display: grid;
        gap: var(--space-4);
    }
    header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 var(--space-3);
        margin-bottom: calc(-1 * var(--space-2)); /* title stays close to its summary */
    }
    .role {
        color: var(--ink-2);
        font-size: var(--text-sm);
    }
    .summary,
    .callout {
        max-width: 44rem;
    }
    .summary {
        color: var(--ink-2);
    }
    .products {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-5) var(--space-6);
        margin: var(--space-2) 0;
        font-size: var(--text-sm);
        & li {
            display: flex;
            flex-direction: column;
            gap: var(--space-1);
        }
        & b {
            font-size: var(--text-md);
            font-weight: 600;
            line-height: 1.4;
        }
        & span:not(.tech) {
            color: var(--ink-2);
        }
    }
    .shots {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: var(--space-4);
        & img {
            width: 100%;
            aspect-ratio: 2 / 1;
            object-fit: cover;
            object-position: top;
            border-radius: var(--radius);
            border: 1px solid var(--line);
        }
    }

    @media (max-width: 860px) {
        .job {
            grid-template-columns: minmax(0, 1fr);
        }
    }
    @media (max-width: 640px) {
        .products {
            grid-template-columns: minmax(0, 1fr);
        }
        .shots {
            gap: var(--space-2);
        }
    }
</style>
