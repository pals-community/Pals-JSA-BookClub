import { REQUEST_TIMEOUT_MS } from '../constants'
import type { Member, Rating, Vote } from '../types/types'
import { ApiError } from '../utils/api-errors'

async function request(
    url: string,
    init: RequestInit = {},
): Promise<Response> {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
    if (!res.ok) throw new ApiError(res.status)
    return res
}

function post(
    url: string,
    body: unknown,
): Promise<Response> {
    return request(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })
}

export async function fetchRatings(name: string): Promise<
    Record<
        string,
        Rating
    >
> {
    const res = await request(`/api/ratings?${new URLSearchParams({ name })}`)
    const { ratings } = await res.json()
    return ratings
}

export async function postRating(entry: {
    code: string
    name: string
    comic: string
    score: number
}): Promise<Rating> {
    const res = await post('/api/ratings', entry)
    const { rating } = await res.json()
    return rating
}

export async function fetchVotes(
    member: Member,
    comic: string,
): Promise<Vote[]> {
    const res = await post('/api/votes', { ...member, comic })
    const { votes } = await res.json()
    return votes
}

export async function checkClubCode(code: string): Promise<void> {
    await post('/api/club', { code })
}
