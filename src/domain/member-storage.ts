import { MEMBER_STORAGE_KEY } from '../constants'
import type { Member } from '../types/types'
import { sanitizeName } from '../utils/rating-rules'

export function loadMember(): Member | null {
    try {
        const stored = JSON.parse(localStorage.getItem(MEMBER_STORAGE_KEY) ?? 'null')
        const name = sanitizeName(stored?.name)
        if (!name) return null
        return { name, code: typeof stored.code === 'string' ? stored.code : '' }
    } catch {
        return null
    }
}

export function storeMember(member: Member) {
    try {
        localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(member))
    } catch (err) {
        console.warn('Could not remember the member:', err)
    }
}
