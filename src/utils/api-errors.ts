export class ApiError extends Error {
    constructor(readonly status: number) {
        super(`Request failed with status ${status}`)
    }
}

export function isWrongCode(error: unknown): boolean {
    return error instanceof ApiError && error.status === 401
}

function isRateLimited(error: unknown): boolean {
    return error instanceof ApiError && error.status === 429
}

export function isRefusedCode(error: unknown): boolean {
    return isWrongCode(error) || isRateLimited(error)
}

export function failureMessage(
    error: unknown,
    fallback = 'Could not save. Try again.',
): string {
    if (isWrongCode(error)) return 'That club code was not accepted.'
    if (isRateLimited(error)) return 'Too many wrong codes. Try again in 10 minutes.'
    return fallback
}
