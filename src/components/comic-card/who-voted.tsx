import styles from './comic-card.module.css'
import type { WhoVotedButtonProps } from '../../types/components'
import { canViewVotes } from '../../utils/rating-rules'

export function WhoVotedButton({
    comic,
    shelf,
    onShowVotes,
    onHideFocused,
}: WhoVotedButtonProps) {
    const paintVotesButton = ($button: HTMLButtonElement) => {
        const member = shelf.member.get()
        const hidden = !(member?.code && canViewVotes(member.name))
        if (hidden && document.activeElement === $button) onHideFocused()
        $button.hidden = hidden
    }

    return (
        <button
            className={styles.votes}
            type="button"
            aria-haspopup="dialog"
            aria-label={`Who voted on ${comic.title}`}
            onClick={onShowVotes}
            trigger={[{ subscriber: shelf.member.subscribe, triggerFunction: paintVotesButton }]}
            onMount={[paintVotesButton]}
        >
            Who voted
        </button>
    )
}
