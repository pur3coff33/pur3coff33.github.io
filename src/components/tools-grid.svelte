<script lang="ts">
    let { groups }: { groups: { group: string; items: string[] }[] } = $props()
</script>

<div class="tools">
    {#each groups as g}
        <div>
            <h3>{g.group}</h3>
            <ul class="items">
                {#each g.items as item}<li>{item}</li>{/each}
            </ul>
        </div>
    {/each}
</div>

<style>
    .tools {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--space-6);
        & > div {
            padding-top: var(--space-4);
            border-top: 1px solid var(--line);
        }
    }
    h3 {
        margin-bottom: var(--space-3);
        font-size: var(--text-md);
        font-weight: 600;
        letter-spacing: 0;
    }
    li {
        color: var(--ink-2);
        line-height: 1.8;
    }

    @media (max-width: 860px) {
        .tools {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: var(--space-6) var(--space-5);
        }
    }
</style>
