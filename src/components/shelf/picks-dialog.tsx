import { ultraReplaceChildren, ultraState } from 'ultra-light-js'
import { PICK_WEEKS_AHEAD } from '../../constants'
import { COMICS } from '../../data/comics'
import type { PicksDialogProps } from '../../types/components'
import type { ScheduledPicks } from '../../types/types'
import { failureMessage } from '../../utils/api-errors'
import { weeksFrom } from '../../utils/week'
import styles from './picks-dialog.module.css'

type PicksResult =
    | { status: 'loading' }
    | { status: 'ready'; scheduled: ScheduledPicks }
    | { status: 'error'; message: string }

const weekFormat = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
})

export function PicksDialog({
    picking,
    load,
    onSave,
    onClose,
}: PicksDialogProps) {
    let latestLoad = 0

    const [result, setResult, subscribeResult] = ultraState({ status: 'loading' } as PicksResult)
    const [week, setWeek, subscribeWeek] = ultraState('')
    const [busy, setBusy, subscribeBusy] = ultraState(false)
    const [error, setError, subscribeError] = ultraState('')
    const [count, setCount, subscribeCount] = ultraState(0)

    const rows = COMICS.map(
        (
            comic,
            index,
        ) => ({
            comic,
            number: index + 1,
            $box: (<input type="checkbox" />) as HTMLInputElement,
        }),
    )

    const countTicked = () => {
        setCount(rows.filter(({ $box }) => $box.checked).length)
    }

    const paintTicks = ($list: HTMLUListElement) => {
        const current = result()
        const picked = current.status === 'ready' ? (current.scheduled.weeks[week()] ?? []) : []
        for (const { comic, $box } of rows) $box.checked = picked.includes(comic.id)
        countTicked()
        queueMicrotask(() => {
            const first = rows.find(({ $box }) => $box.checked)?.$box.closest('li')
            $list.scrollTop = first
                ? first.offsetTop - ($list.firstElementChild as HTMLElement).offsetTop
                : 0
        })
    }

    const paintCount = ($count: HTMLElement) => {
        $count.textContent = count()
            ? `${count()} picked`
            : 'Nothing picked: the shelf keeps the last earlier picks.'
    }

    const show = async () => {
        const id = ++latestLoad
        setResult({ status: 'loading' })
        setBusy(false)
        setError('')
        try {
            const scheduled = await load()
            if (id !== latestLoad) return
            setWeek(scheduled.week)
            setResult({ status: 'ready', scheduled })
        } catch (err) {
            console.warn('Could not load the scheduled picks:', err)
            if (id === latestLoad) {
                setResult({
                    status: 'error',
                    message: failureMessage(err, 'Could not load the picks. Close and try again.'),
                })
            }
        }
    }

    const save = async (event: Event) => {
        event.preventDefault()
        if (busy() || result().status !== 'ready') return
        setBusy(true)
        setError('')
        try {
            await onSave(
                week(),
                rows.filter(({ $box }) => $box.checked).map(({ comic }) => comic.id),
            )
            onClose()
        } catch (err) {
            console.warn('Could not save the picks:', err)
            setError(failureMessage(err, 'Could not save. Close and try again.'))
        } finally {
            setBusy(false)
        }
    }

    const $select = (
        <select
            onChange={(event) => {
                setWeek((event.target as HTMLSelectElement).value)
            }}
            trigger={[
                {
                    subscriber: subscribeResult,
                    triggerFunction: ($select: HTMLSelectElement) => {
                        const current = result()
                        if (current.status !== 'ready') return
                        ultraReplaceChildren(
                            $select,
                            ...weeksFrom(current.scheduled.week, PICK_WEEKS_AHEAD).map(
                                (
                                    value: string,
                                    index: number,
                                ) => (
                                    <option value={value}>
                                        {`Week of ${weekFormat.format(new Date(value))}${index ? '' : ' (this week)'}`}
                                    </option>
                                ),
                            ),
                        )
                    },
                    runOnMount: true,
                },
            ]}
        />
    ) as HTMLSelectElement

    return (
        <dialog
            className={styles.dialog}
            aria-labelledby="picks-dialog-title"
            onCancel={(event) => {
                if (busy()) event.preventDefault()
            }}
            onClose={onClose}
            trigger={[
                {
                    subscriber: picking.subscribe,
                    triggerFunction: ($dialog: HTMLDialogElement) => {
                        if (!picking.get()) {
                            if ($dialog.open) $dialog.close()
                            return
                        }
                        show()
                        if (!$dialog.open) $dialog.showModal()
                    },
                    runOnMount: true,
                },
            ]}
        >
            <form
                className={styles.form}
                noValidate
                onSubmit={save}
            >
                <h2
                    id="picks-dialog-title"
                    className={styles.title}
                >
                    Weekly issues
                </h2>

                <p
                    className={styles.status}
                    role="status"
                    trigger={[
                        {
                            subscriber: subscribeResult,
                            triggerFunction: ($status: HTMLElement) => {
                                const current = result()
                                const text =
                                    current.status === 'loading'
                                        ? 'Loading picks…'
                                        : current.status === 'error'
                                          ? current.message
                                          : ''
                                if ($status.textContent !== text) $status.textContent = text
                            },
                            runOnMount: true,
                        },
                    ]}
                />

                <fieldset
                    className={styles.fields}
                    trigger={[
                        {
                            subscriber: [subscribeResult, subscribeBusy],
                            triggerFunction: ($fields: HTMLFieldSetElement) => {
                                $fields.hidden = result().status !== 'ready'
                                $fields.disabled = busy()
                            },
                            runOnMount: true,
                        },
                    ]}
                >
                    <div className={styles.toolbar}>
                        <label className={styles.week}>
                            <span>Week</span>
                            {$select}
                        </label>

                        <p
                            className={styles.count}
                            role="status"
                            trigger={[
                                {
                                    subscriber: subscribeCount,
                                    triggerFunction: paintCount,
                                    runOnMount: true,
                                },
                            ]}
                        />
                    </div>

                    <ul
                        className={styles.list}
                        aria-label="Comics"
                        onChange={countTicked}
                        trigger={[
                            {
                                subscriber: [subscribeResult, subscribeWeek],
                                triggerFunction: paintTicks,
                                runOnMount: true,
                            },
                        ]}
                    >
                        {rows.map(
                            ({
                                comic,
                                number,
                                $box,
                            }: (typeof rows)[number]) => (
                                <li>
                                    <label className={styles.issue}>
                                        <img
                                            className={styles.cover}
                                            src={comic.cover.replace('/covers/', '/covers/thumbs/')}
                                            onError={(event) => {
                                                ;(event.target as HTMLImageElement).src =
                                                    comic.cover
                                            }}
                                            alt=""
                                            width="264"
                                            height="408"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        {$box}
                                        <span className={styles.number}>{`No. ${number}`}</span>
                                        <span>{comic.title}</span>
                                    </label>
                                </li>
                            ),
                        )}
                    </ul>
                </fieldset>

                <p
                    className={styles.error}
                    role="alert"
                    trigger={[
                        {
                            subscriber: subscribeError,
                            triggerFunction: ($line: HTMLElement) => {
                                $line.textContent = error()
                            },
                            runOnMount: true,
                        },
                    ]}
                />

                <div className={styles.actions}>
                    <button
                        type="button"
                        autofocus
                        onClick={onClose}
                        trigger={[
                            {
                                subscriber: subscribeBusy,
                                triggerFunction: ($button: HTMLButtonElement) => {
                                    $button.disabled = busy()
                                },
                                runOnMount: true,
                            },
                        ]}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        trigger={[
                            {
                                subscriber: [subscribeResult, subscribeBusy],
                                triggerFunction: ($button: HTMLButtonElement) => {
                                    $button.disabled = busy() || result().status !== 'ready'
                                    $button.textContent = busy() ? 'Saving…' : 'Save'
                                },
                                runOnMount: true,
                            },
                        ]}
                    />
                </div>
            </form>
        </dialog>
    )
}
