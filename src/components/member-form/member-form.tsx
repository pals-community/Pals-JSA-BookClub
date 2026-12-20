import { ultraState } from 'ultra-light-js'
import { CLUB_CODE_MAX_LENGTH, NAME_MAX_LENGTH } from '../../constants'
import type { MemberFormProps } from '../../types/components'
import { failureMessage, isWrongCode } from '../../utils/api-errors'
import { sanitizeName } from '../../utils/rating-rules'
import { Field } from './field'

let formCount = 0

export function MemberForm({
    classes,
    initial,
    autoFocus,
    header = [],
    footer,
    busy,
    onBusyChange,
    onSubmit,
}: MemberFormProps) {
    const [error, setError, subscribeError] = ultraState(initial?.error ?? '')

    const $nameInput = (
        <input
            name="member"
            type="text"
            maxLength={NAME_MAX_LENGTH}
            autocomplete="nickname"
            required
        />
    ) as HTMLInputElement
    $nameInput.value = initial?.name ?? ''

    const $codeInput = (
        <input
            name="club-code"
            type="password"
            maxLength={CLUB_CODE_MAX_LENGTH}
            autocomplete="off"
            required
        />
    ) as HTMLInputElement
    $codeInput.value = initial?.code ?? ''

    const errorId = `member-error-${++formCount}`

    const markInvalid = ($invalid?: HTMLInputElement) => {
        for (const $input of [$nameInput, $codeInput]) {
            if ($input === $invalid) {
                $input.setAttribute('aria-invalid', 'true')
                $input.setAttribute('aria-describedby', errorId)
            } else {
                $input.removeAttribute('aria-invalid')
                $input.removeAttribute('aria-describedby')
            }
        }
    }
    if (initial?.error) markInvalid($codeInput)

    const submit = async (event: Event) => {
        event.preventDefault()
        if (busy.get()) return
        const name = sanitizeName($nameInput.value)
        const code = $codeInput.value.trim()
        if (!name || !code) {
            setError(name ? 'Enter the club code.' : 'Enter a name using letters or numbers.')
            markInvalid(name ? $codeInput : $nameInput)
            ;(name ? $codeInput : $nameInput).focus()
            return
        }
        setError('')
        markInvalid()
        onBusyChange(true)
        try {
            await onSubmit({ name, code })
        } catch (err) {
            setError(failureMessage(err))
            $codeInput.focus()
            if (isWrongCode(err)) {
                markInvalid($codeInput)
                $codeInput.select()
            }
        } finally {
            onBusyChange(false)
        }
    }

    const paintError = ($line: HTMLElement) => {
        $line.textContent = error()
    }

    const focusStart = () => {
        if (autoFocus === 'name') $nameInput.focus()
        if (autoFocus === 'code') $codeInput.focus()
    }

    return (
        <form
            className={classes.form}
            noValidate
            onSubmit={submit}
            onMount={[focusStart]}
        >
            {header}
            <Field
                className={classes.field}
                label="Your Discord name"
                $input={$nameInput}
            />
            <Field
                className={classes.field}
                label="Secret code"
                $input={$codeInput}
            />
            <p
                id={errorId}
                className={classes.error}
                role="alert"
                trigger={[{ subscriber: subscribeError, triggerFunction: paintError }]}
                onMount={[paintError]}
            />
            {footer}
        </form>
    )
}
