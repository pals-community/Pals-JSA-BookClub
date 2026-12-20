import type { FieldProps } from '../../types/components'

export function Field({
    className,
    label,
    $input,
}: FieldProps) {
    return (
        <label className={className}>
            <span>{label}</span>
            {$input}
        </label>
    )
}
