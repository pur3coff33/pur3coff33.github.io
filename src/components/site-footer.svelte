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
        <div class="section-head">
            <h2>Hiring, or have something you want built?</h2>
            <p>Email is the fastest way to reach me.</p>
        </div>
        <div class="actions">
            <a class="btn primary" href={`mailto:${email}`} data-umami-event="mail">{email}</a>
            <a class="btn" href={cv} target="_blank" data-umami-event="download-cv">CV (PDF)</a>
        </div>
    </div>
    <div class="wrap label">
        Made with Svelte ·
        <a class="link" href={`${github}/pur3coff33.github.io`} target="_blank">Source</a> ·
        Updated {updated}
    </div>
</footer>

<style>
    footer {
        border-top: 1px solid var(--line);
        padding: var(--space-7) 0;
    }
    .top {
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: var(--space-5);
        flex-wrap: wrap;
        margin-bottom: var(--space-7);
    }
    .section-head {
        margin-bottom: 0;
    }
</style>
