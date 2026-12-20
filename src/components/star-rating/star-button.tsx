import { MAX_SCORE, SCORES } from '../../constants'
import type { StarButtonProps } from '../../types/components'
import styles from './star-rating.module.css'

export function StarButton({
    score,
    label,
    subscribe,
    value,
    disabled,
    onRate,
    onPreview,
    onKeydown,
}: StarButtonProps) {
    const paintStar = ($button: HTMLButtonElement) => {
        $button.disabled = disabled()
        $button.setAttribute('aria-pressed', String(value() === score))
        $button.tabIndex = score === (value() ?? SCORES[0]) ? 0 : -1
    }

    return (
        <button
            className={styles.step}
            type="button"
            aria-label={`Rate ${label}: ${score} of ${MAX_SCORE} stars`}
            onClick={onRate}
            onPointerenter={onPreview}
            onKeydown={onKeydown}
            trigger={[{ subscriber: subscribe, triggerFunction: paintStar }]}
            onMount={[paintStar]}
        />
    )
}
