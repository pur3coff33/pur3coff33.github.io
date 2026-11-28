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
        gap: 32px;
        & > div {
            padding-top: 14px;
            border-top: 1px solid var(--line);
        }
    }
    h3 {
        margin: 0 0 8px;
        font-size: 12.5px;
        font-weight: 500;
        color: var(--ink-3);
    }
    li {
        font-size: 15px;
        line-height: 1.8;
    }

    @media (max-width: 860px) {
        .tools {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px 24px;
        }
    }
</style>
