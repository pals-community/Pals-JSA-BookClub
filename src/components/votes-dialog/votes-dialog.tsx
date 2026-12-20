import { ultraReplaceChildren, ultraState } from 'ultra-light-js'
import type { VotesDialogProps } from '../../types/components'
import type { Comic, Vote } from '../../types/types'
import { failureMessage } from '../../utils/api-errors'
import { describeClubScore } from '../../utils/rating-rules'
import { VoteRow } from './vote-row'
import styles from './votes-dialog.module.css'

type VotesResult =
    | { status: 'loading' }
    | { status: 'ready'; votes: Vote[] }
    | { status: 'error'; message: string }

export function VotesDialog({
    viewing,
    load,
    onClose,
}: VotesDialogProps) {
    let latestLoad = 0

    const [result, setResult, subscribeResult] = ultraState({ status: 'loading' } as VotesResult)

    const summary = (votes: Vote[]) => {
        if (!votes.length) return 'No votes yet'
        const average =
            votes.reduce(
                (
                    total,
                    vote,
                ) => total + vote.score,
                0,
            ) / votes.length
        return describeClubScore(average, votes.length)
    }

    const paintTitle = ($title: HTMLElement) => {
        $title.textContent = viewing.get()?.title ?? ''
    }

    const paintStatus = ($status: HTMLElement) => {
        const current = result()
        $status.classList.toggle(styles.loading!, current.status === 'loading')
        const text =
            current.status === 'loading'
                ? 'Loading votes…'
                : current.status === 'error'
                  ? current.message
                  : summary(current.votes)
        if ($status.textContent !== text) $status.textContent = text
    }

    const paintList = ($list: HTMLElement) => {
        const current = result()
        const votes = current.status === 'ready' ? current.votes : []
        ultraReplaceChildren(
            $list,
            ...votes.map(
                ({
                    member,
                    score,
                }) => (
                    <VoteRow
                        member={member}
                        score={score}
                    />
                ),
            ),
        )
        $list.hidden = !votes.length
    }

    const show = async (comic: Comic) => {
        const id = ++latestLoad
        setResult({ status: 'loading' })
        try {
            const votes = await load(comic)
            if (id === latestLoad) setResult({ status: 'ready', votes })
        } catch (err) {
            console.warn('Could not load the votes:', err)
            if (id === latestLoad)
                setResult({
                    status: 'error',
                    message: failureMessage(err, 'Could not load the votes. Close and try again.'),
                })
        }
    }

    const paintDialog = ($dialog: HTMLDialogElement) => {
        const comic = viewing.get()
        if (!comic) {
            if ($dialog.open) $dialog.close()
            return
        }
        show(comic)
        if (!$dialog.open) $dialog.showModal()
    }

    return (
        <dialog
            className={styles.dialog}
            aria-labelledby="votes-dialog-title"
            onClose={onClose}
            trigger={[{ subscriber: viewing.subscribe, triggerFunction: paintDialog }]}
            onMount={[paintDialog]}
        >
            <h2
                id="votes-dialog-title"
                className={styles.title}
                trigger={[{ subscriber: viewing.subscribe, triggerFunction: paintTitle }]}
                onMount={[paintTitle]}
            />
            <p
                className={styles.status}
                role="status"
                trigger={[{ subscriber: subscribeResult, triggerFunction: paintStatus }]}
                onMount={[paintStatus]}
            />
            <ul
                className={styles.list}
                aria-label="Votes"
                tabIndex="0"
                trigger={[{ subscriber: subscribeResult, triggerFunction: paintList }]}
                onMount={[paintList]}
            />
            <form
                className={styles.actions}
                method="dialog"
            >
                <button
                    type="submit"
                    autofocus
                >
                    Close
                </button>
            </form>
        </dialog>
    )
}
