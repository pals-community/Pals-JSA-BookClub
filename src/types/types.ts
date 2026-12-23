export type Subscribe = (fn: (value: unknown) => void) => () => void

export interface Signal<T> {
    get: () => T
    subscribe: Subscribe
}

export interface Comic {
    id: string
    title: string
    cover: string
}

export interface Rating {
    average: number | null
    count: number
    mine: number | null
}

export interface Vote {
    member: string
    score: number
}

export interface ScheduledPicks {
    week: string
    weeks: Weeks
}

export interface Member {
    name: string
    code: string
}

export type RecapGrade = 'golden' | 'silver' | 'bronze' | 'crisis' | 'zero'

export interface RecapBeat {
    year: string
    caption: string
    cover: string
    series: string
    issue: string
    published: string
    story: string
    writers: string[]
    artists: string[]
    coverBy: string[]
}

export interface RecapEra {
    name: string
    grade: RecapGrade
    beats: RecapBeat[]
}

export type Weeks = Record<
    string,
    Comic['id'][]
>
