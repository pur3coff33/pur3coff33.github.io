<script lang="ts">
    interface Props {
        email: string
        cv: string
        github: string
        updated: string
    }

    let { email, cv, github, updated }: Props = $props()
</script>

<footer id="contact">
    <div class="wrap top">
        <div>
            <h2>Hiring, or have something you want built?</h2>
            <p>Email is the fastest way to reach me.</p>
        </div>
        <div class="cta">
            <a class="btn primary" href={`mailto:${email}`} data-umami-event="mail">{email}</a>
            <a class="btn" href={cv} target="_blank" rel="noopener" data-umami-event="download-cv">CV (PDF)</a>
        </div>
    </div>
    <div class="wrap small">
        Made with Svelte, hosted on GitHub Pages ·
        <a class="link" href={`${github}/pur3coff33.github.io`} target="_blank" rel="noopener">source</a> ·
        updated {updated}
    </div>
</footer>

<style>
    footer {
        border-top: 1px solid var(--line);
        padding: 44px 0 60px;
    }
    .top {
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: 24px;
        flex-wrap: wrap;
    }
    h2 {
        font-size: 22px;
        margin: 0 0 6px;
        font-weight: 600;
    }
    p {
        color: var(--ink-2);
    }
    .cta {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
    }
    .small {
        font-size: 13px;
        color: var(--ink-3);
        margin-top: 28px;
    }
</style>
