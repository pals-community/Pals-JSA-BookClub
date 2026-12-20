import type { Signal, Subscribe } from '../types/types'
import { MAX_VOLUME, REVEAL_SECONDS } from '../constants'

function createPlayer(url: string) {
    const audio = new Audio(url)
    audio.loop = true

    const ctx = new AudioContext()
    const gain = ctx.createGain()
    gain.gain.value = 0
    ctx.createMediaElementSource(audio).connect(gain)
    gain.connect(ctx.destination)

    return { audio, ctx, gain }
}

export function createScore(
    url: string,
    muted: () => boolean,
    subscribeMuted: Subscribe,
    volume: Signal<number>,
) {
    let player: ReturnType<typeof createPlayer> | undefined

    const warn = (err: unknown) => console.warn('Intro music failed to start:', err)

    const getPlayer = () => {
        try {
            return (player ??= createPlayer(url))
        } catch (err) {
            warn(err)
        }
    }

    const unlock = () => {
        const current = getPlayer()
        current?.ctx.resume().catch(() => {})
        current?.audio.play().catch(() => {})
    }

    const start = () => {
        const current = getPlayer()
        if (!current) return
        const { audio, ctx, gain } = current
        audio.currentTime = 0

        const level = () => (muted() ? 0 : volume.get() * MAX_VOLUME)

        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(level(), ctx.currentTime + REVEAL_SECONDS)

        const applyLevel = () => {
            gain.gain.cancelScheduledValues(ctx.currentTime)
            gain.gain.setValueAtTime(level(), ctx.currentTime)
        }
        subscribeMuted(applyLevel)
        volume.subscribe(applyLevel)

        ctx.resume()
            .then(() => audio.play())
            .catch(warn)
    }

    const stop = () => {
        player?.audio.pause()
    }

    return { unlock, start, stop }
}
