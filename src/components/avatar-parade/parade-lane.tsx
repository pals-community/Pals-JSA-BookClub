import { ultraState } from 'ultra-light-js'
import {
    PARADE_COLUMN_COPIES,
    PARADE_COLUMN_GAP_PX,
    PARADE_PORTRAIT_PX,
    PARADE_SPEED_PX_PER_SECOND,
    PARADE_STRIP_COPIES,
    PARADE_STRIP_GAP_PX,
} from '../../constants'
import type { ActivePortrait, ParadeLaneProps } from '../../types/components'
import styles from './avatar-parade.module.css'
import { ParadePortrait } from './parade-portrait'

const TAG_SCREEN_MARGIN_PX = 4

const clamp = (
    value: number,
    min: number,
    max: number,
) => Math.min(Math.max(value, min), max)

export function ParadeLane({
    marchers,
    direction,
    stopped,
}: ParadeLaneProps) {
    const vertical = direction !== 'left'
    const gap = vertical ? PARADE_COLUMN_GAP_PX : PARADE_STRIP_GAP_PX
    const copies = vertical ? PARADE_COLUMN_COPIES : PARADE_STRIP_COPIES
    const loopPx = marchers.length * (PARADE_PORTRAIT_PX + gap)
    const loopSeconds = loopPx / PARADE_SPEED_PX_PER_SECOND

    const [active, setActive, subscribeActive] = ultraState<ActivePortrait | null>(null)
    const activePortrait = { get: active, set: setActive, subscribe: subscribeActive }
    const keyboard: { current: ActivePortrait | null } = { current: null }

    const bringIntoView = (
        $portrait: HTMLElement,
        index: number,
    ) => {
        const march = $track.getAnimations()[0]
        if (!march) return
        const view = $viewport.getBoundingClientRect()
        const box = $portrait.getBoundingClientRect()
        const inSight =
            box.top >= view.top &&
            box.bottom <= view.bottom &&
            box.left >= view.left &&
            box.right <= view.right
        if (inSight) return
        const progress = index / marchers.length
        const played = direction === 'down' ? Math.min(1 - progress, 0.99) : progress
        march.currentTime = played * loopSeconds * 1000
    }

    const $track = (
        <div className={styles.track}>
            {Array.from(
                { length: copies },
                (
                    _,
                    copy,
                ) => (
                    <div
                        className={copy === 0 ? styles.copy : `${styles.copy} ${styles.repeat}`}
                        aria-hidden={copy === 0 ? undefined : 'true'}
                    >
                        {marchers.map(
                            (
                                marcher,
                                index,
                            ) => (
                                <ParadePortrait
                                    marcher={marcher}
                                    repeat={copy > 0}
                                    active={activePortrait}
                                    keyboard={keyboard}
                                    onReveal={($portrait) => bringIntoView($portrait, index)}
                                />
                            ),
                        )}
                    </div>
                ),
            )}
        </div>
    )

    const repositionTag = () => {
        if (active()) setActive(active())
    }

    const $viewport = (
        <div
            className={styles.viewport}
            onScroll={repositionTag}
        >
            {$track}
        </div>
    )

    const paintTag = ($tag: HTMLElement) => {
        const current = active()
        $tag.hidden = !current
        if (!current) return
        $tag.textContent = current.name
        const lane = $tag.parentElement!.getBoundingClientRect()
        const box = current.$portrait.getBoundingClientRect()
        const left = clamp(
            box.left + box.width / 2 - $tag.offsetWidth / 2,
            TAG_SCREEN_MARGIN_PX,
            document.documentElement.clientWidth - $tag.offsetWidth - TAG_SCREEN_MARGIN_PX,
        )
        const top = clamp(
            box.bottom - $tag.offsetHeight / 2,
            lane.top,
            lane.bottom - $tag.offsetHeight,
        )
        $tag.style.left = `${left - lane.left}px`
        $tag.style.top = `${top - lane.top}px`
    }

    const paintPause = ($lane: HTMLElement) => {
        $lane.classList.toggle(styles.paused!, stopped.get() || active() !== null)
    }

    const dismissOnOutsidePress = () => {
        const dismiss = (event: PointerEvent) => {
            const current = active()
            if (current && !current.$portrait.contains(event.target as Node)) setActive(null)
        }
        document.addEventListener('pointerdown', dismiss)
        return () => document.removeEventListener('pointerdown', dismiss)
    }

    const cssVariables = `--loop-length: ${loopPx}px; --loop-time: ${loopSeconds}s; --gap: ${gap}px`

    return (
        <div
            className={`${styles.lane} ${styles[direction]}`}
            style={cssVariables}
            trigger={[
                { subscriber: [subscribeActive, stopped.subscribe], triggerFunction: paintPause },
            ]}
            onMount={[paintPause, dismissOnOutsidePress]}
        >
            {$viewport}
            <span
                className={styles.tag}
                aria-hidden="true"
                hidden
                trigger={[{ subscriber: subscribeActive, triggerFunction: paintTag }]}
                onMount={[paintTag]}
            />
        </div>
    )
}
