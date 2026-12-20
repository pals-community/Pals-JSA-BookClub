import { DIM_DELAY_SECONDS, DIM_SECONDS, REVEAL_SECONDS } from '../constants'

export function ultraPageTheme(specterActive: boolean) {
    const root = document.documentElement
    root.classList.toggle('specter', specterActive)
    root.style.setProperty('--reveal-time', `${REVEAL_SECONDS}s`)
    root.style.setProperty('--dim-delay', `${DIM_DELAY_SECONDS}s`)
    root.style.setProperty('--dim-time', `${DIM_SECONDS}s`)
}
