<script lang="ts">
    interface Props {
        role: string
        headline: string
        lead: string
        facts: { label: string; value: string }[]
        email: string
        github: string
        linkedin: string
    }

    let { role, headline, lead, facts, email, github, linkedin }: Props = $props()
</script>

<div class="hero" id="top">
    <div class="main">
        <p class="role">{role}</p>
        <h1>{headline}</h1>
        <p class="lead">{lead}</p>
        <div class="actions">
            <a class="btn primary" href={`mailto:${email}`} data-umami-event="mail">Email me</a>
            <a class="btn" href={github} target="_blank">GitHub ↗</a>
            <a class="btn" href={linkedin} target="_blank">LinkedIn ↗</a>
        </div>
    </div>

    <dl class="facts">
        {#each facts as fact}
            <div>
                <dt class="label">{fact.label}</dt>
                <dd>{fact.value}</dd>
            </div>
        {/each}
    </dl>
</div>

<style>
    .hero {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 300px;
        gap: var(--space-7) 4.5rem;
        padding: clamp(3.5rem, 2rem + 5vw, 6rem) 0 var(--space-section);
        align-items: end;
    }
    .role {
        color: var(--ink-2);
        margin-bottom: var(--space-3);
    }
    h1 {
        font-size: var(--text-4xl);
        line-height: 1.1;
        letter-spacing: -0.025em;
    }
    .lead {
        font-size: var(--text-lg);
        color: var(--ink-2);
        max-width: 36rem;
        margin: var(--space-5) 0 var(--space-6);
    }

    .facts {
        font-size: var(--text-sm);
        & div {
            padding: var(--space-3) 0;
            border-top: 1px solid var(--line);
        }
        & div:last-child {
            border-bottom: 1px solid var(--line);
        }
    }

    @media (max-width: 860px) {
        .hero {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>
