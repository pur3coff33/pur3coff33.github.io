<script lang="ts">
    interface Props {
        name: string
        handle: string
        cv: string
    }

    let { name, handle, cv }: Props = $props()
</script>

<header>
    <div class="wrap">
        <a class="brand" href="#top">{name}<span>{handle}</span></a>
        <nav aria-label="Sections">
            <a class="section-link" href="#work">Work</a>
            <a class="section-link" href="#side-projects">Side projects</a>
            <a class="section-link" href="#tools">Tools</a>
            <a class="section-link" href="#contact">Contact</a>
            <!-- index.html holds the click handler; the CSS below picks the icon from data-theme. -->
            <button class="theme" type="button" aria-label="Change theme" title="Change theme">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path class="system" d="M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4" />
                    <path class="light" d="M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    <path class="dark" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
                </svg>
            </button>
            <a class="btn" href={cv} target="_blank" data-umami-event="download-cv">CV (PDF)</a>
        </nav>
    </div>
</header>

<style>
    header {
        border-bottom: 1px solid var(--line);
    }
    .wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 60px;
        gap: var(--space-5);
    }
    .brand {
        font-weight: 600;
        white-space: nowrap;
        & span {
            font-weight: 400;
            color: var(--ink-3);
            margin-left: var(--space-2);
        }
    }
    nav {
        display: flex;
        gap: var(--space-5);
        font-size: var(--text-sm);
        color: var(--ink-2);
        align-items: center;
    }
    .section-link:hover {
        color: var(--ink);
    }
    .theme {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        margin-right: calc(-1 * var(--space-4)); /* pairs it with the CV button */
        color: var(--ink-2);
        background: none;
        border: 1px solid transparent;
        border-radius: var(--radius);
        cursor: pointer;
        &:hover {
            color: var(--ink);
            border-color: var(--line);
        }
    }
    .light,
    .dark,
    :global([data-theme]) .system {
        display: none;
    }
    :global([data-theme='light']) .light,
    :global([data-theme='dark']) .dark {
        display: inline;
    }

    @media (max-width: 860px) {
        .brand span {
            display: none;
        }
    }
    @media (max-width: 720px) {
        .section-link {
            display: none;
        }
    }
</style>
