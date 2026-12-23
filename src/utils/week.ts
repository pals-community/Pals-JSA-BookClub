const DAY_MS = 86_400_000
const TUESDAY = 2

const toDay = (time: number) => new Date(time).toISOString().slice(0, 10)

export function weekOf(date: Date): string {
    const daysIn = (date.getUTCDay() - TUESDAY + 7) % 7
    return toDay(date.getTime() - daysIn * DAY_MS)
}

export function weeksFrom(
    week: string,
    count: number,
): string[] {
    return Array.from(
        { length: count },
        (
            _,
            i,
        ) => toDay(Date.parse(week) + i * 7 * DAY_MS),
    )
}

export function isWeek(value: unknown): value is string {
    if (typeof value !== 'string') return false
    const date = new Date(value)
    return !Number.isNaN(date.getTime()) && weekOf(date) === value
}
