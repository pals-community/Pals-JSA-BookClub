import { ultraState } from 'ultra-light-js'
import type { JsaRecapProps } from '../../types/components'
import styles from './jsa-recap.module.css'
import { RecapStage } from './recap-stage'
import { SWIPE_PIXELS } from '../../constants'
import { STEPS } from '../../data/jsa-recap'

export function JsaRecap({
    open,
    onClose,
}: JsaRecapProps) {
    let touchStartX = 0

    const [step, setStep, subscribeStep] = ultraState(0)

    const advance = () => {
        if (step() >= STEPS.length - 1) {
            onClose()
            return
        }
        setStep(step() + 1)
    }

    const back = () => {
        if (step() > 0) setStep(step() - 1)
    }

    const press = (event: KeyboardEvent) => {
        const { key, target } = event
        if (
            key === 'ArrowRight' ||
            key === 'ArrowDown' ||
            (key === ' ' && !(target instanceof HTMLButtonElement))
        ) {
            event.preventDefault()
            advance()
        } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
            event.preventDefault()
            back()
        }
    }

    const touchStart = (event: TouchEvent) => {
        touchStartX = event.changedTouches[0]!.clientX
    }

    const touchEnd = (event: TouchEvent) => {
        const delta = event.changedTouches[0]!.clientX - touchStartX
        if (delta <= -SWIPE_PIXELS) advance()
        else if (delta >= SWIPE_PIXELS) back()
    }

    const close = () => {
        setStep(0)
        onClose()
    }

    const paintDialog = ($dialog: HTMLDialogElement) => {
        if (open.get()) {
            if ($dialog.open) return
            $dialog.showModal()
        } else if ($dialog.open) {
            $dialog.close()
        }
    }

    return (
        <dialog
            className={styles.dialog}
            aria-label="Previously in the DCU: JSA recap"
            onClose={close}
            onKeydown={press}
            onTouchstart={touchStart}
            onTouchend={touchEnd}
            trigger={[{ subscriber: open.subscribe, triggerFunction: paintDialog }]}
            onMount={[paintDialog]}
        >
            <RecapStage
                step={step}
                subscribeStep={subscribeStep}
                onAdvance={advance}
            />
            <form
                className={styles.close}
                method="dialog"
            >
                <button
                    type="submit"
                    aria-label="Close recap"
                >
                    ✕
                </button>
            </form>
        </dialog>
    )
}
