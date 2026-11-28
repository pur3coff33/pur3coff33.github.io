<script lang="ts">
    import profile from './data/profile.json'
    import activity from './data/activity.json'
    import builds from './data/builds.json'
    import work from './data/work.json'
    import tools from './data/tools.json'
    import type { Build, FeaturedBuild, Job } from './lib/types'

    import SiteHeader from './components/site-header.svelte'
    import Hero from './components/hero.svelte'
    import Activity from './components/activity.svelte'
    import FeaturedBuildView from './components/featured-build.svelte'
    import BuildCard from './components/build-card.svelte'
    import JobEntry from './components/job-entry.svelte'
    import ToolsGrid from './components/tools-grid.svelte'
    import SiteFooter from './components/site-footer.svelte'

    const featured = builds.featured as FeaturedBuild
    const others = builds.others as Build[]
    const jobs = work.jobs as Job[]
</script>

<SiteHeader name={profile.name} handle={profile.handle} cv={profile.cv} />

<main class="wrap">
    <Hero
        role={profile.role}
        headline={profile.headline}
        lead={profile.lead}
        facts={profile.facts}
        email={profile.email}
        github={profile.github}
        linkedin={profile.linkedin}
    />

    <section id="work">
        <div class="section-head">
            <h2>Work</h2>
            <p>Client and employer work. The code is private, so here's what I built and what with.</p>
        </div>
        <Activity
            months={activity.months}
            from={activity.from}
            to={activity.to}
            caption={activity.caption}
            gapLabel={activity.gapLabel}
        />
        {#each jobs as job}
            <JobEntry {job} />
        {/each}
        <p class="earlier">
            Before that:
            {#each work.earlier as item, i}
                {#if item.link}
                    <a class="link" href={item.link} target="_blank" rel="noopener">{item.name}</a>,
                {:else}
                    <span class="name">{item.name}</span>,
                {/if}
                {item.what}{i < work.earlier.length - 2 ? ', ' : i === work.earlier.length - 2 ? ', and ' : '.'}
            {/each}
        </p>
    </section>

    <section id="side-projects">
        <div class="section-head">
            <h2>Side projects</h2>
            <p>Things I built for my family and friends, start to finish. All open source.</p>
        </div>
        <FeaturedBuildView build={featured} />
        <div class="two">
            {#each others as build}
                <BuildCard {build} />
            {/each}
        </div>
    </section>

    <section id="tools">
        <div class="section-head">
            <h2>Tools</h2>
            <p>Sorted by how often I actually use them.</p>
        </div>
        <ToolsGrid groups={tools} />
    </section>
</main>

<SiteFooter email={profile.email} cv={profile.cv} github={profile.github} updated={profile.updated} />

<style>
    section {
        margin-bottom: 120px;
        scroll-margin-top: 24px;
    }
    .two {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 20px;
    }
    .earlier {
        font-size: 14px;
        color: var(--ink-2);
        padding-top: 24px;
        border-top: 1px solid var(--line);
        & .name {
            color: var(--ink);
        }
    }

    @media (max-width: 860px) {
        .two {
            grid-template-columns: minmax(0, 1fr);
        }
        section {
            margin-bottom: 88px;
        }
    }
</style>
