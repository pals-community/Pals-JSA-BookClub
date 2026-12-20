import { ultraCompState } from 'ultra-light-js'
import { VOLUME_STORAGE_KEY } from '../constants'
import type { LocalStorageCells } from '../types/components'

export const localStorageContext = ultraCompState({

    volume: 1,

    restore: ({ volume }: LocalStorageCells) => {
        try {
            const stored: unknown = JSON.parse(localStorage.getItem(VOLUME_STORAGE_KEY) ?? 'null')
            if (typeof stored === 'number' && stored >= 0 && stored <= 1) volume.set(stored)
        } catch (err) {
            console.warn('Could not read the volume:', err)
        }
    },

    setVolume: (
        {
            volume,
        }: LocalStorageCells,
        value: number,
    ) => {
        volume.set(value)
        try {
            localStorage.setItem(VOLUME_STORAGE_KEY, JSON.stringify(value))
        } catch (err) {
            console.warn('Could not store the volume:', err)
        }
    },
    
})

localStorageContext.restore()
