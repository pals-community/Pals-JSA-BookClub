import type { ActivePortrait, ParadePortraitProps } from '../../types/components'
import styles from './avatar-parade.module.css'

export function ParadePortrait({
    marcher: { name, file },
    repeat,
    active,
    keyboard,
    onReveal,
}: ParadePortraitProps) {
    const Tag = repeat ? 'span' : 'button'
    const named = ($portrait: HTMLElement): ActivePortrait => ({ $portrait, name })
    const isActive = ($portrait: HTMLElement) => active.get()?.$portrait === $portrait

    const paintPortrait = ($portrait: HTMLElement) => {
        $portrait.classList.toggle(styles.active!, isActive($portrait))
    }

    return (
        <Tag
            className={styles.portrait}
            type={repeat ? undefined : 'button'}
            aria-label={repeat ? undefined : name}
            onPointerenter={(event: PointerEvent & { currentTarget: HTMLElement }) => {
                if (event.pointerType !== 'touch') active.set(named(event.currentTarget))
            }}
            onPointerleave={(event: PointerEvent & { currentTarget: HTMLElement }) => {
                if (event.pointerType === 'touch') return
                if (isActive(event.currentTarget)) active.set(keyboard.current)
            }}
            onClick={(event: MouseEvent & { currentTarget: HTMLElement }) => {
                active.set(named(event.currentTarget))
            }}
            onFocus={(event: FocusEvent & { currentTarget: HTMLElement }) => {
                const $portrait = event.currentTarget
                if (!$portrait.matches(':focus-visible')) return
                keyboard.current = named($portrait)
                onReveal($portrait)
                active.set(keyboard.current)
            }}
            onBlur={(event: FocusEvent & { currentTarget: HTMLElement }) => {
                if (keyboard.current?.$portrait === event.currentTarget) keyboard.current = null
                if (isActive(event.currentTarget)) active.set(null)
            }}
            trigger={[{ subscriber: active.subscribe, triggerFunction: paintPortrait }]}
            onMount={[paintPortrait]}
        >
            <span className={styles.medallion}>
                <img
                    className={styles.image}
                    alt=""
                    draggable="false"
                    src={`/avatars/${file}`}
                />
            </span>
        </Tag>
    )
}
