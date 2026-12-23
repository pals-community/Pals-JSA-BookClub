import type { ShowAllToggleProps } from '../../types/components'
import styles from './shelf.module.css'

export function ShowAllToggle({
    picks,
    showAll,
    onToggle,
}: ShowAllToggleProps) {
    return (
        <button
            className={styles.control}
            type="button"
            onClick={onToggle}
            trigger={[
                {
                    subscriber: [picks.subscribe, showAll.subscribe],
                    triggerFunction: ($button: HTMLButtonElement) => {
                        $button.hidden = !picks.get().length
                        $button.setAttribute('aria-pressed', String(showAll.get()))
                    },
                    runOnMount: true,
                },
            ]}
        >
            Show all comics
        </button>
    )
}
