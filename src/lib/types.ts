export interface Image {
    src: string
    alt: string
}

export interface Links {
    live: string | null
    source: string | null
}

export interface FeaturedBuild {
    title: string
    kind: string
    why: string
    description: string
    facts: { label: string; value: string }[]
    images: Image[]
    links: Links
}

export type BuildMedia =
    | { type: 'video'; src: string; poster: string; alt: string }
    | { type: 'screens'; wide: Image; phone: Image }

export interface Build {
    title: string
    kind: string
    why: string
    description: string
    tech: string[]
    media: BuildMedia
    links: Links
}

export interface Product {
    name: string
    what: string
    tech: string
}

export interface Job {
    company: string
    role: string
    years: string
    summary: string
    highlight: string | null
    products: Product[]
    tech: string | null
    link: string | null
    images: Image[]
}
