<!-- The glyph inside a project's app icon -->
<script lang="ts">
    import type { IconName } from '../lib/types'

    let { name }: { name: IconName } = $props()
</script>

<svg viewBox="0 0 46 46" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    {#if name === 'plant'}
        <path d="M23 38V20M15 38h16" />
        <path d="M23 26c-7 0-11-5-11-11 7 0 11 4 11 11z" fill="#fff" />
        <path d="M23 22c0-6 4-10 11-10 0 6-4 10-11 10z" fill="#fff" opacity=".85" />
    {:else if name === 'film'}
        <rect x="9" y="16" width="28" height="20" rx="3" />
        <path d="M9 16l4-7 6 1.5-4 6.5M19 11l6 1.5-4 4M29 13l6 1.5-2 1.5" />
        <path d="M20 22v8l7-4z" fill="#fff" />
    {:else if name === 'mic'}
        <rect x="17" y="7" width="12" height="20" rx="6" fill="#fff" />
        <path d="M12 22a11 11 0 0 0 22 0M23 33v6M17 39h12" />
    {:else}
        <path d="M30 9a8 8 0 0 0-9 10L10 30a3 3 0 0 0 4 4l11-11a8 8 0 0 0 10-9l-5 4-4-1-1-4z" />
    {/if}
</svg>
