<!-- 03 / where I've worked: one line per place. The CV has the rest. -->
<script lang="ts">
    import type { Job } from '../lib/types'

    let { jobs, cv }: { jobs: Job[]; cv: string } = $props()
</script>

<section class="wrap section" id="work">
    <p class="label"><span>03</span> / where I've worked</p>
    <h2>Where I've worked</h2>
    <ol>
        {#each jobs as job}
            <li>
                <span class="years">{job.years}</span>
                <div class="who">
                    <h3>
                        {#if job.link}
                            <a href={job.link} target="_blank" rel="noopener">{job.company}</a>
                        {:else}
                            {job.company}
                        {/if}
                    </h3>
                    <p class="role">{job.role}, {job.where}</p>
                </div>
                <p class="line">{job.line}</p>
            </li>
        {/each}
    </ol>
    <p class="more">
        More details in
        <a href={cv} download data-umami-event="cv-work">my CV (PDF)</a>.
    </p>
</section>

<style>
    h2 {
        margin-bottom: var(--space-5);
    }
    ol {
        list-style: none;
        margin: 0;
        padding: 0;
    }
    li {
        position: relative;
        display: grid;
        grid-template-columns: 8rem minmax(0, 17rem) minmax(0, 1fr);
        gap: var(--space-2) var(--space-6);
        align-items: baseline;
        padding: var(--space-5) var(--space-4);
        margin: 0 calc(-1 * var(--space-4));
        border-top: 1px solid var(--line);
        transition: background-color 0.25s;
        &:last-child {
            border-bottom: 1px solid var(--line);
        }
        &:hover {
            background: var(--hover);
        }
        /* A short accent bar slides in on hover */
        &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            width: 3px;
            height: 0;
            border-radius: 3px;
            background: var(--accent);
            translate: 0 -50%;
            transition: height 0.35s var(--spring);
        }
        &:hover::before {
            height: 44%;
        }
    }
    .years {
        font-family: var(--mono);
        font-size: var(--text-xs);
        color: var(--accent);
        white-space: nowrap;
    }
    h3 {
        font-size: var(--text-lg);
        a:hover {
            color: var(--accent);
        }
    }
    .role {
        font-size: var(--text-sm);
        color: var(--ink-3);
    }
    .line {
        color: var(--ink-2);
    }
    .more {
        margin-top: var(--space-5);
        color: var(--ink-3);
        a {
            color: var(--ink);
            text-decoration: underline;
            text-decoration-color: var(--accent);
            text-underline-offset: 4px;
            &:hover {
                color: var(--accent);
            }
        }
    }

    @media (max-width: 860px) {
        li {
            grid-template-columns: 1fr;
        }
    }
</style>
