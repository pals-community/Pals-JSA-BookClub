import { ultraState } from 'ultra-light-js'
import { MAX_SCORE, SCORES } from '../../constants'
import type { StarRatingProps } from '../../types/components'
import { StarButton } from './star-button'
import styles from './star-rating.module.css'

export function StarRating({
    label,
    subscribe,
    value,
    disabled,
    onRate,
}: StarRatingProps) {
    const [preview, setPreview, subscribePreview] = ultraState(0)

    const move = (
        event: KeyboardEvent,
        index: number,
    ) => {
        const targets: Record<
            string,
            number
        > = {
            ArrowLeft: index - 1,
            ArrowDown: index - 1,
            ArrowRight: index + 1,
            ArrowUp: index + 1,
            Home: 0,
            End: SCORES.length - 1,
        }
        const target = targets[event.key]
        if (target === undefined) return
        event.preventDefault()
        const next = Math.min(Math.max(target, 0), SCORES.length - 1)
        $buttons[index]!.tabIndex = -1
        $buttons[next]!.tabIndex = 0
        $buttons[next]!.focus()
        setPreview(SCORES[next]!)
    }

    const $buttons = SCORES.map(
        (
            score,
            index,
        ) =>
            (
                <StarButton
                    score={score}
                    label={label}
                    subscribe={subscribe}
                    value={value}
                    disabled={disabled}
                    onRate={() => {
                        setPreview(0)
                        onRate(score)
                    }}
                    onPreview={() => setPreview(score)}
                    onKeydown={(event) => move(event, index)}
                />
            ) as HTMLButtonElement,
    )

    const paintFill = ($group: HTMLElement) => {
        const shown = (!disabled() && preview()) || value() || 0
        $group.style.setProperty('--stars-fill', `${(shown / MAX_SCORE) * 100}%`)
        $group.classList.toggle(styles.disabled!, disabled())
    }

    const clearPreviewOnLeave = (event: FocusEvent & { currentTarget: HTMLDivElement }) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPreview(0)
    }

    return (
        <div
            className={styles.stars}
            role="group"
            aria-label={`Your rating for ${label}`}
            onPointerleave={() => setPreview(0)}
            onFocusout={clearPreviewOnLeave}
            trigger={[{ subscriber: [...subscribe, subscribePreview], triggerFunction: paintFill }]}
            onMount={[paintFill]}
        >
            <span
                className={styles.track}
                aria-hidden="true"
            />
            <span
                className={styles.fill}
                aria-hidden="true"
            />
            {$buttons}
        </div>
    )
}
