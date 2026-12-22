export interface Shot {
    src: string
    alt: string
    /** Tall phone screenshot, shown narrower than a desktop one */
    phone: boolean
}

export interface Link {
    label: string
    href: string
}

export type IconName = 'plant' | 'film' | 'mic' | 'wrench'

export interface Project {
    id: string
    name: string
    /** Small tag next to the name, like "at home" */
    place: string
    kind: string
    story: string
    icon: IconName
    /** The two colours of the icon and of the card's backdrop */
    colors: [string, string]
    shots: Shot[]
    links: Link[]
}

export interface Job {
    company: string
    where: string
    role: string
    years: string
    line: string
    link: string | null
}
