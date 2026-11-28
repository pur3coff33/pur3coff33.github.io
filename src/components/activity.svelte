<script lang="ts">
    interface Props {
        months: Record<string, number>
        from: string
        to: string
        caption: string
        gapLabel: string
    }

    let { months, from, to, caption, gapLabel }: Props = $props()

    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    // Every month from `from` to `to`, including months with no commits.
    const series = $derived.by(() => {
        const [fy, fm] = from.split('-').map(Number)
        const [ty, tm] = to.split('-').map(Number)
        const out: { key: string; year: number; label: string; count: number }[] = []
        let y = fy
        let m = fm
        while (y < ty || (y === ty && m <= tm)) {
            const key = `${y}-${String(m).padStart(2, '0')}`
            out.push({ key, year: y, label: `${MONTH_NAMES[m - 1]} ${y}`, count: months[key] ?? 0 })
            m++
            if (m > 12) {
                m = 1
                y++
            }
        }
        return out
    })

    const max = $derived(Math.max(...series.map((s) => s.count)))
    const total = $derived(series.reduce((sum, s) => sum + s.count, 0))
    const years = $derived(
        [...new Set(series.map((s) => s.year))].map((year) => ({
            year,
            span: series.filter((s) => s.year === year).length,
        })),
    )
</script>

<figure>
    <div class="head">
        <b>{total.toLocaleString('en-US')} commits</b>
        <span>since {series[0].label}</span>
    </div>
    <div class="bars" role="img" aria-label={`Commits per month, ${series[0].label} to ${series[series.length - 1].label}`}>
        {#each series as s}
            <i
                class:gap={s.count === 0}
                style:height={s.count ? `${(s.count / max) * 100}%` : null}
                title={s.count ? `${s.label}: ${s.count} commits` : `${s.label}: ${gapLabel}`}
            ></i>
        {/each}
    </div>
    <div class="years" aria-hidden="true">
        {#each years as y}
            <span style:flex={y.span}>{y.year}</span>
        {/each}
    </div>
    <figcaption>{caption}</figcaption>
</figure>

<style>
    figure {
        margin: 0 0 48px;
    }
    .head {
        display: flex;
        gap: 8px;
        align-items: baseline;
        font-size: 14px;
        margin-bottom: 12px;
        & b {
            font-weight: 600;
        }
        & span {
            color: var(--ink-3);
        }
    }
    .bars {
        display: flex;
        align-items: flex-end;
        gap: 3px;
        height: 56px;
    }
    .bars i {
        flex: 1;
        background: var(--bar);
        opacity: 0.75;
        border-radius: 1px;
        min-height: 2px;
        transition: background 0.15s, opacity 0.15s;
        &:hover {
            background: var(--accent);
            opacity: 1;
        }
    }
    .bars i.gap {
        background: none;
        border-bottom: 1px dotted var(--ink-3);
        opacity: 1;
        height: 100%;
    }
    .years {
        display: flex;
        margin-top: 8px;
        font: 11.5px var(--mono);
        color: var(--ink-3);
    }
    figcaption {
        font-size: 13px;
        color: var(--ink-3);
        margin-top: 8px;
    }

    @media (max-width: 860px) {
        .bars {
            gap: 2px;
        }
    }
</style>
