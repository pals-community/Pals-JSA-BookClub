import { localStorageContext } from '../../context/localstorage.context'
import type { MuteButtonProps } from '../../types/components'
import styles from './mute-button.module.css'

export function MuteButton({ muted }: MuteButtonProps) {
    const { volume, setVolume } = localStorageContext

    const paintToggle = ($button: HTMLButtonElement) => {
        $button.classList.toggle(styles.off!, muted.get())
        $button.setAttribute('aria-pressed', String(!muted.get()))
    }

    const paintSlider = ($input: HTMLInputElement) => {
        $input.value = String(Math.round(volume.get() * 100))
    }

    const slide = (event: Event & { currentTarget: HTMLInputElement }) => {
        setVolume(Number(event.currentTarget.value) / 100)
        muted.set(false)
    }

    return (
        <div className={styles.control}>
            <button
                className={styles.button}
                type="button"
                aria-label="Toggle music"
                onClick={() => muted.set(!muted.get())}
                trigger={[{ subscriber: muted.subscribe, triggerFunction: paintToggle }]}
                onMount={[paintToggle]}
            >
                ♪
            </button>
            <div className={styles.popup}>
                <input
                    className={styles.slider}
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    aria-label="Music volume"
                    aria-orientation="vertical"
                    onInput={slide}
                    trigger={[{ subscriber: volume.subscribe, triggerFunction: paintSlider }]}
                    onMount={[paintSlider]}
                />
            </div>
        </div>
    )
}
