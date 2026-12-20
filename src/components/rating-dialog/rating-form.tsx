import type { RatingFormProps } from '../../types/components'
import type { Member } from '../../types/types'
import { MemberForm } from '../member-form/member-form'
import styles from './rating-dialog.module.css'

export function RatingForm({
    name,
    code,
    error,
    pending,
    busy,
    onBusyChange,
    onSubmit,
    onClose,
}: RatingFormProps) {
    const paintSave = ($button: HTMLButtonElement) => {
        $button.disabled = busy.get()
        $button.textContent = busy.get() ? 'Saving…' : 'Save'
    }

    const paintCancel = ($button: HTMLButtonElement) => {
        $button.disabled = busy.get()
    }

    const save = async (member: Member) => {
        await onSubmit(member, pending)
        onClose()
    }

    return (
        <MemberForm
            classes={{ form: styles.form!, field: styles.field!, error: styles.error! }}
            initial={{ name, code, error }}
            autoFocus={error ? 'code' : 'name'}
            busy={busy}
            onBusyChange={onBusyChange}
            onSubmit={save}
            header={[
                <h2
                    id="rating-dialog-title"
                    className={styles.title}
                >
                    Club member
                </h2>,
                <p className={styles.intro}>
                    {pending
                        ? `Saving ${pending.score} stars for ${pending.comic.title}.`
                        : 'Choose who you are rating as.'}
                </p>,
            ]}
            footer={[
                <div className={styles.actions}>
                    <button
                        type="button"
                        onClick={onClose}
                        trigger={[{ subscriber: busy.subscribe, triggerFunction: paintCancel }]}
                        onMount={[paintCancel]}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        trigger={[{ subscriber: busy.subscribe, triggerFunction: paintSave }]}
                        onMount={[paintSave]}
                    />
                </div>,
            ]}
        />
    )
}
