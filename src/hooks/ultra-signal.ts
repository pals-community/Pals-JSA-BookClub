import { ultraState } from 'ultra-light-js'

export function ultraSignal<T>(initial: T) {
    const [get, set, subscribe] = ultraState(initial)
    return { get, set, subscribe }
}
