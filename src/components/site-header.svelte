<script lang="ts">
    import { onMount } from 'svelte'

    type Theme = 'system' | 'light' | 'dark'
    const ORDER: Theme[] = ['system', 'light', 'dark']
    const LABEL: Record<Theme, string> = {
        system: 'Theme: matches your device',
        light: 'Theme: light',
        dark: 'Theme: dark',
    }

    interface Props {
        name: string
        handle: string
        cv: string
    }

    let { name, handle, cv }: Props = $props()
    let theme = $state<Theme>('system')

    onMount(() => {
        const saved = document.documentElement.dataset.theme
        if (saved === 'light' || saved === 'dark') theme = saved
    })

    function cycleTheme() {
        theme = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]
        const root = document.documentElement
        if (theme === 'system') {
            delete root.dataset.theme
            localStorage.removeItem('theme')
        } else {
            root.dataset.theme = theme
            localStorage.setItem('theme', theme)
        }
    }
</script>

<header>
    <div class="wrap">
        <a class="brand" href="#top">{name}<span>{handle}</span></a>
        <nav aria-label="Sections">
            <a class="section-link" href="#work">Work</a>
            <a class="section-link" href="#side-projects">Side projects</a>
            <a class="section-link" href="#contact">Contact</a>
            <button class="theme" onclick={cycleTheme} aria-label={`${LABEL[theme]}. Click to change.`} title={LABEL[theme]}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    {#if theme === 'system'}
                        <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" />
                    {:else if theme === 'light'}
                        <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    {:else}
                        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
                    {/if}
                </svg>
            </button>
            <a class="btn" href={cv} target="_blank" rel="noopener" data-umami-event="download-cv">CV (PDF)</a>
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
        height: 60px;
        gap: 24px;
    }
    .brand {
        font-weight: 600;
        white-space: nowrap;
        & span {
            font-weight: 400;
            color: var(--ink-3);
            margin-left: 8px;
        }
    }
    nav {
        display: flex;
        gap: 24px;
        font-size: 14px;
        color: var(--ink-2);
        align-items: center;
    }
    .section-link:hover {
        color: var(--ink);
    }
    .theme {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        color: var(--ink-2);
        background: none;
        border: 1px solid transparent;
        border-radius: 8px;
        cursor: pointer;
        &:hover {
            color: var(--ink);
            border-color: var(--line);
        }
    }

    @media (max-width: 860px) {
        .section-link {
            display: none;
        }
        nav {
            gap: 8px;
        }
    }
    @media (max-width: 480px) {
        .brand span {
            display: none;
        }
    }
</style>
