import { ultraCompState } from 'ultra-light-js'
import { loadMember, storeMember } from '../../domain/member-storage'
import { checkClubCode, fetchRatings, fetchVotes, postRating } from '../../domain/ratings-api'
import type { DialogRequest, PendingRating, ShelfCells, ShelfStatus } from '../../types/components'
import type { Comic, Member, Rating } from '../../types/types'
import { failureMessage, isRefusedCode, isWrongCode } from '../../utils/api-errors'
import { memberKey } from '../../utils/rating-rules'

export function createShelfState() {
    let latestLoad = 0
    let loading = false

    const load = async (shelf: ShelfCells) => {
        const id = ++latestLoad
        loading = true
        try {
            const ratings = await fetchRatings(shelf.member.get()?.name ?? '')
            if (id !== latestLoad) return
            shelf.ratings.set(ratings)
            shelf.status.set('ready')
        } catch (err) {
            console.warn('Could not load ratings:', err)
            if (id === latestLoad) shelf.status.set('unavailable')
        } finally {
            if (id === latestLoad) loading = false
        }
    }

    const setError = (
        shelf: ShelfCells,
        comic: string,
        message: string,
    ) => {
        shelf.errors.set({ ...shelf.errors.get(), [comic]: message })
    }

    const isCurrentMember = (
        shelf: ShelfCells,
        name: string,
    ) => {
        return memberKey(name) === memberKey(shelf.member.get()?.name)
    }

    const applySaved = (
        shelf: ShelfCells,
        comic: string,
        rating: Rating,
        name: string,
    ) => {
        if (!isCurrentMember(shelf, name)) {
            load(shelf)
            return
        }
        shelf.ratings.set({ ...shelf.ratings.get(), [comic]: rating })
        if (loading) load(shelf)
    }

    const remember = (
        shelf: ShelfCells,
        member: Member,
    ) => {
        const changed = !isCurrentMember(shelf, member.name)
        storeMember(member)
        if (!changed) {
            shelf.member.set(member)
            return false
        }
        shelf.ratings.set(
            Object.fromEntries(
                Object.entries(shelf.ratings.get()).map(([id, rating]) => [
                    id,
                    { ...rating, mine: null },
                ]),
            ),
        )
        shelf.errors.set({})
        shelf.member.set(member)
        load(shelf)
        return true
    }

    const signIn = async (
        shelf: ShelfCells,
        member: Member,
    ) => {
        try {
            await checkClubCode(member.code)
        } catch (err) {
            if (isRefusedCode(err)) throw err
            console.warn('Could not check the club code:', err)
        }
        if (!remember(shelf, member)) load(shelf)
    }

    const submitMember = async (
        shelf: ShelfCells,
        member: Member,
        pending: PendingRating | null,
    ) => {
        if (!pending) {
            await checkClubCode(member.code)
            remember(shelf, member)
            return
        }
        const { comic, score } = pending
        const rating = await postRating({ ...member, comic: comic.id, score })
        remember(shelf, member)
        applySaved(shelf, comic.id, rating, member.name)
    }

    const rate = async (
        shelf: ShelfCells,
        comic: Comic,
        score: number,
    ) => {
        if (comic.id in shelf.saving.get()) return
        const member = shelf.member.get()
        setError(shelf, comic.id, '')
        const pending = { comic, score }
        if (!member?.code) {
            shelf.request.set({ name: member?.name ?? '', code: '', error: '', pending })
            return
        }
        shelf.saving.set({ ...shelf.saving.get(), [comic.id]: score })
        try {
            const rating = await postRating({ ...member, comic: comic.id, score })
            applySaved(shelf, comic.id, rating, member.name)
        } catch (err) {
            if (
                isWrongCode(err) &&
                !shelf.request.get() &&
                shelf.member.get()?.code === member.code
            ) {
                remember(shelf, { name: member.name, code: '' })
                shelf.request.set({
                    name: member.name,
                    code: '',
                    error: failureMessage(err),
                    pending,
                })
            } else {
                setError(shelf, comic.id, failureMessage(err))
            }
        } finally {
            const { [comic.id]: _done, ...stillSaving } = shelf.saving.get()
            shelf.saving.set(stillSaving)
        }
    }

    const changeMember = (shelf: ShelfCells) => {
        const member = shelf.member.get()
        if (member) shelf.request.set({ ...member, error: '', pending: null })
    }

    const closeDialog = (shelf: ShelfCells) => {
        shelf.request.set(null)
    }

    const showVotes = (
        shelf: ShelfCells,
        comic: Comic,
    ) => {
        shelf.viewing.set(comic)
    }

    const closeVotes = (shelf: ShelfCells) => {
        shelf.viewing.set(null)
    }

    const loadVotes = async (
        shelf: ShelfCells,
        comic: Comic,
    ) => {
        const member = shelf.member.get()!
        try {
            return await fetchVotes(member, comic.id)
        } catch (err) {
            const stillViewing = shelf.viewing.get()?.id === comic.id
            if (isWrongCode(err) && stillViewing && shelf.member.get()?.code === member.code) {
                closeVotes(shelf)
                remember(shelf, { name: member.name, code: '' })
                shelf.request.set({
                    name: member.name,
                    code: '',
                    error: failureMessage(err),
                    pending: null,
                })
            }
            throw err
        }
    }

    return ultraCompState({
        status: 'loading' as ShelfStatus,
        member: loadMember(),
        ratings: {} as Record<
            string,
            Rating
        >,
        saving: {} as Record<
            string,
            number
        >,
        errors: {} as Record<
            string,
            string
        >,
        request: null as DialogRequest | null,
        viewing: null as Comic | null,
        signIn,
        rate,
        submitMember,
        changeMember,
        closeDialog,
        showVotes,
        closeVotes,
        loadVotes,
    })
}

export type ShelfState = ReturnType<typeof createShelfState>
