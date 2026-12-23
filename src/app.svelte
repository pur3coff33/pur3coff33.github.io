<script lang="ts">
    import profile from './data/profile.json'
    import projectData from './data/projects.json'
    import jobData from './data/work.json'
    import type { Job, Project } from './lib/types'

    import SiteNav from './components/site-nav.svelte'
    import Hero from './components/hero.svelte'
    import About from './components/about.svelte'
    import Projects from './components/projects.svelte'
    import WorkList from './components/work-list.svelte'
    import SiteFooter from './components/site-footer.svelte'

    const projects = projectData as Project[]
    const jobs = jobData as Job[]
</script>

<SiteNav name={profile.short} email={profile.email} cv={profile.cv} github={profile.github} />

<main>
    <Hero name={profile.short} role={profile.role} tagline={profile.tagline} cv={profile.cv} />
    <About about={profile.about} stack={profile.stack} email={profile.email} />
    <Projects {projects} />
    <WorkList {jobs} cv={profile.cv} />
</main>

<SiteFooter email={profile.email} cv={profile.cv} github={profile.github} linkedin={profile.linkedin} updated={profile.updated} />
