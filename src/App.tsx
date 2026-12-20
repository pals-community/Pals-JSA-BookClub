import { UltraActivity } from 'ultra-light-js'
import { IntroGate } from './components/intro-gate/intro-gate'
import { RecapButton } from './components/jsa-recap/recap-button'
import { JsaRecap } from './components/jsa-recap/jsa-recap'
import { MuteButton } from './components/mute-button/mute-button'
import { Shelf } from './components/shelf/shelf'
import { createShelfState } from './components/shelf/shelf-state'
import { ShelfTitle } from './components/shelf/shelf-title'
import { SpecterStorm } from './components/specter-storm/specter-storm'
import { MUSIC_URL, SPECTER_MUSIC_URL } from './constants'
import { localStorageContext } from './context/localstorage.context'
import { createScore } from './domain/score'
import { createSpecterMode } from './domain/specter'
import type { Member } from './types/types'
import { focusAfterFade } from './utils/focus-after-fade'
import { ultraPageTheme } from './hooks/ultra-page-theme'
import { ultraSignal } from './hooks/ultra-signal'

export function App() {
    
    const specter = createSpecterMode()
    ultraPageTheme(specter.active)

    const entered = ultraSignal(false)

    const muted = ultraSignal(false)

    const recapOpen = ultraSignal(false)

    const shelf = createShelfState()

    const score = createScore(
        specter.themed(MUSIC_URL, SPECTER_MUSIC_URL),
        muted.get,
        muted.subscribe,
        localStorageContext.volume,
    )

    const enter = async (member: Member) => {
        if (entered.get()) return
        score.unlock()
        try {
            await shelf.signIn(member)
        } catch (err) {
            score.stop()
            throw err
        }
        entered.set(true)
        document.documentElement.classList.add('entered')
        score.start()
        focusAfterFade($shelf, $title, $gate)
    }

    const shownOnceEntered = ($component: HTMLElement) => (
        <UltraActivity
            component={$component}
            mode={{ state: entered.get, subscriber: entered.subscribe }}
            type="display"
        />
    )

    const member = shelf.member.get()

    const $gate = (
        <IntroGate
            entered={entered}
            member={member}
            enterLabel={specter.themed('Enter', 'Enter if you dare')}
            onEnter={enter}
        />
    )

    const $title = <ShelfTitle />

    const $shelf = (
        <Shelf
            shelf={shelf}
            $title={$title}
        />
    )

    return (
        <main>
            {$gate}
            {$shelf}
            {shownOnceEntered(<MuteButton muted={muted} />)}
            {shownOnceEntered(<RecapButton onOpen={() => recapOpen.set(true)} />)}
            {specter.active && <SpecterStorm />}
            <JsaRecap
                open={recapOpen}
                onClose={() => recapOpen.set(false)}
            />
        </main>
    )
}
