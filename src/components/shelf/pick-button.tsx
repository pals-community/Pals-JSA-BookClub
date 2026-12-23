import type { PickButtonProps } from '../../types/components'
import { canViewVotes } from '../../utils/rating-rules'
import styles from './shelf.module.css'

export function PickButton({
    member,
    onOpen,
    onHideFocused,
}: PickButtonProps) {
    const paintPickButton = ($button: HTMLButtonElement) => {
        const current = member.get()
        const hidden = !(current?.code && canViewVotes(current.name))
        if (hidden && document.activeElement === $button) onHideFocused()
        $button.hidden = hidden
    }

    return (
        <button
            className={styles.control}
            type="button"
            aria-haspopup="dialog"
            onClick={onOpen}
            trigger={[
                {
                    subscriber: member.subscribe,
                    triggerFunction: paintPickButton,
                    runOnMount: true,
                },
            ]}
        >
            Pick weekly issues
        </button>
    )
}
