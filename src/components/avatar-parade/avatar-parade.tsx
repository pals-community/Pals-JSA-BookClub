import { ultraState } from 'ultra-light-js'
import { PARADE_PORTRAIT_PX } from '../../constants'
import type { Marcher } from '../../types/components'
import styles from './avatar-parade.module.css'
import { ParadeLane } from './parade-lane'

const MEMBERS: Marcher[] = [
    { name: 'Amin Perez', file: 'amin-perez.webp' },
    { name: 'Atomic Hound', file: 'atomic-hound.webp' },
    { name: 'CardiacSoul', file: 'cardiacsoul.webp' },
    { name: 'ColinT', file: 'colint.webp' },
    { name: 'Fall', file: 'fall.webp' },
    { name: "Hayden's Hideout", file: 'haydens-hideout.webp' },
    { name: 'JET_X_', file: 'jet-x.webp' },
    { name: 'JoelAnder003', file: 'joelander003.webp' },
    { name: 'Mike Ritiques Comics', file: 'mike-ritiques-comics.webp' },
    { name: 'Momentum Mike Elliot', file: 'momentum-mike-elliot.webp' },
    { name: 'OwlShogunate', file: 'owlshogunate.webp' },
    { name: 'plaidplant', file: 'plaidplant.webp' },
    { name: 'Sam the Last Young Renegade', file: 'sam-the-last-young-renegade.webp' },
    { name: 'superjop', file: 'superjop.webp' },
    { name: 'spidermankee', file: 'spidermankee.webp' },
    { name: 'FatalCutie', file: 'fatalcutie.webp' },
    { name: 'EmilyTheGoalie', file: 'emilythegoalie.webp' },
]

const shuffle = <T,>(items: T[]) => {
    const result = [...items]
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[result[i], result[j]] = [result[j]!, result[i]!]
    }
    return result
}

export function AvatarParade() {
    const marchers = shuffle(MEMBERS)
    const half = Math.ceil(marchers.length / 2)

    const [held, setHeld, subscribeHeld] = ultraState(false)
    const stopped = { get: held, subscribe: subscribeHeld }

    const paintPauseButton = ($button: HTMLButtonElement) => {
        $button.classList.toggle(styles.held!, held())
        $button.setAttribute(
            'aria-label',
            held() ? 'Play the member parade' : 'Pause the member parade',
        )
    }

    return (
        <div
            role="group"
            aria-label="Bookclub members"
            style={`--portrait-size: ${PARADE_PORTRAIT_PX}px`}
        >
            <button
                className={styles.pause}
                type="button"
                onClick={() => setHeld(!held())}
                trigger={[{ subscriber: subscribeHeld, triggerFunction: paintPauseButton }]}
                onMount={[paintPauseButton]}
            >
                <span
                    className={styles.icon}
                    aria-hidden="true"
                />
            </button>
            <ParadeLane
                marchers={marchers.slice(0, half)}
                direction="up"
                stopped={stopped}
            />
            <ParadeLane
                marchers={marchers.slice(half)}
                direction="down"
                stopped={stopped}
            />
            <ParadeLane
                marchers={marchers}
                direction="left"
                stopped={stopped}
            />
        </div>
    )
}
