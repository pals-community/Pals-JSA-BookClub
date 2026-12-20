import { NAME_MAX_LENGTH, SCORES, VOTES_VIEWER_KEYS } from '../constants.ts'

export function sanitizeName(raw: unknown): string {
    if (typeof raw !== 'string') return ''
    const clean = raw
        .normalize('NFC')
        .replace(/[^\p{L}\p{M}\p{N} _.-]/gu, '')
        .replace(/\s+/g, ' ')
        .trim()
    return Array.from(clean).slice(0, NAME_MAX_LENGTH).join('').trim()
}

export function memberKey(name: unknown): string {
    return sanitizeName(name).toLowerCase()
}

export function canViewVotes(name: unknown): boolean {
    return VOTES_VIEWER_KEYS.includes(memberKey(name))
}

export function countVotes(count: number): string {
    return `${count} ${count === 1 ? 'vote' : 'votes'}`
}

export function describeClubScore(
    average: number,
    count: number,
): string {
    return `Club ${average.toFixed(1)} from ${countVotes(count)}`
}

export function isScore(value: unknown): value is number {
    return typeof value === 'number' && SCORES.includes(value)
}
