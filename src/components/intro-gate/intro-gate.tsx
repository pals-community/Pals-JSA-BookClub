import { ultraState } from 'ultra-light-js'
import type { IntroGateProps } from '../../types/components'
import { BrandLogo } from '../brand-logo/brand-logo'
import { MemberForm } from '../member-form/member-form'
import styles from './intro-gate.module.css'

export function IntroGate({
    entered,
    member,
    enterLabel,
    onEnter,
}: IntroGateProps) {
    const [busy, setBusy, subscribeBusy] = ultraState(false)

    const paintGate = ($gate: HTMLElement) => {
        $gate.classList.toggle(styles.leaving!, entered.get())
        $gate.inert = entered.get()
    }

    const paintEnter = ($button: HTMLButtonElement) => {
        $button.disabled = busy()
        $button.textContent = busy() ? 'Checking…' : enterLabel
    }

    const emptyField = !member?.name ? 'name' : !member.code ? 'code' : undefined
    const focusIfComplete = ($button: HTMLElement) => {
        if (!emptyField) $button.focus()
    }

    const removeOnceFaded = (event: TransitionEvent & { currentTarget: HTMLDivElement }) => {
        if (event.target === event.currentTarget && event.propertyName === 'opacity') {
            event.currentTarget.remove()
        }
    }

    return (
        <div
            className={styles.gate}
            onTransitionend={removeOnceFaded}
            trigger={[{ subscriber: entered.subscribe, triggerFunction: paintGate }]}
            onMount={[paintGate]}
        >
            <MemberForm
                classes={{ form: styles.form!, field: styles.field!, error: styles.error! }}
                initial={member}
                autoFocus={emptyField}
                busy={{ get: busy, subscribe: subscribeBusy }}
                onBusyChange={setBusy}
                onSubmit={onEnter}
                header={[<BrandLogo />]}
                footer={[
                    <button
                        className={styles.button}
                        type="submit"
                        trigger={[{ subscriber: subscribeBusy, triggerFunction: paintEnter }]}
                        onMount={[paintEnter, focusIfComplete]}
                    />,
                ]}
            />
        </div>
    )
}
