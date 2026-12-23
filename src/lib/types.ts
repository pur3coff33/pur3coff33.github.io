export interface Shot {
    src: string
    alt: string
    /** The device it's shown on. A reel is a phone cut to the video's 9:16. */
    shape: 'phone' | 'reel' | 'screen'
    /** Plays in place of the picture, which is then its poster and should match the last frame */
    video?: string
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
    /** Three phones, or a screen and then a phone */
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
