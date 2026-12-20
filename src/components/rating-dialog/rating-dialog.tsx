import { ultraReplaceChildren, ultraState } from 'ultra-light-js'
import type { RatingDialogProps } from '../../types/components'
import { RatingForm } from './rating-form'
import styles from './rating-dialog.module.css'

export function RatingDialog({
    request,
    onSubmit,
    onClose,
}: RatingDialogProps) {
    const [busy, setBusy, subscribeBusy] = ultraState(false)

    const paintDialog = ($dialog: HTMLDialogElement) => {
        const current = request.get()
        if (!current) {
            if ($dialog.open) $dialog.close()
            return
        }
        ultraReplaceChildren(
            $dialog,
            <RatingForm
                {...current}
                busy={{ get: busy, subscribe: subscribeBusy }}
                onBusyChange={setBusy}
                onSubmit={onSubmit}
                onClose={onClose}
            />,
        )
        if (!$dialog.open) $dialog.showModal()
    }

    return (
        <dialog
            className={styles.dialog}
            aria-labelledby="rating-dialog-title"
            onCancel={(event) => {
                if (busy()) event.preventDefault()
            }}
            onClose={() => {
                setBusy(false)
                onClose()
            }}
            trigger={[{ subscriber: request.subscribe, triggerFunction: paintDialog }]}
            onMount={[paintDialog]}
        />
    )
}
