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
        <div class="cta">
            <a class="btn primary" href={`mailto:${email}`} data-umami-event="mail">Email me</a>
            <a class="btn" href={github} target="_blank" rel="noopener">GitHub ↗</a>
            <a class="btn" href={linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
    </div>

    <dl class="facts">
        {#each facts as fact}
            <div>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
            </div>
        {/each}
    </dl>
</div>

<style>
    .hero {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 300px;
        gap: 72px;
        padding: 96px 0 112px;
        align-items: end;
    }
    .role {
        font-size: 15px;
        color: var(--ink-2);
        margin-bottom: 16px;
    }
    h1 {
        font-size: 46px;
        line-height: 1.1;
        letter-spacing: -0.025em;
        margin: 0 0 22px;
        font-weight: 650;
        max-width: 680px;
        text-wrap: balance;
    }
    .lead {
        font-size: 17.5px;
        line-height: 1.6;
        color: var(--ink-2);
        max-width: 600px;
    }
    .cta {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 30px;
    }

    .facts {
        font-size: 14px;
        & div {
            padding: 11px 0;
            border-top: 1px solid var(--line);
        }
        & div:last-child {
            border-bottom: 1px solid var(--line);
        }
    }
    dt {
        color: var(--ink-3);
        font-size: 12.5px;
        margin-bottom: 1px;
    }

    @media (max-width: 860px) {
        .hero {
            grid-template-columns: minmax(0, 1fr);
            gap: 40px;
            padding: 56px 0 72px;
        }
        h1 {
            font-size: 34px;
        }
        .lead {
            font-size: 16.5px;
        }
    }
</style>
