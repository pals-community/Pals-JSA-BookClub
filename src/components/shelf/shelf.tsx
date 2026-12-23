import {
    LAMP_FADE_SECONDS,
    LAMP_STEP_SECONDS,
    SHELF_COLUMNS,
    SHELF_DELAY_SECONDS,
    SHELF_FADE_SECONDS,
} from '../../constants'
import { COMICS } from '../../data/comics'
import type { ShelfProps } from '../../types/components'
import type { Comic } from '../../types/types'
import { AvatarParade } from '../avatar-parade/avatar-parade'
import { DiscordTag } from '../brand-logo/discord-tag'
import { PalsLogo } from '../brand-logo/pals-logo'
import { ComicCard } from '../comic-card/comic-card'
import { Hosts } from '../hosts/hosts'
import { RatingDialog } from '../rating-dialog/rating-dialog'
import { VotesDialog } from '../votes-dialog/votes-dialog'
import { PickButton } from './pick-button'
import { PicksDialog } from './picks-dialog'
import { ShowAllToggle } from './show-all-toggle'
import styles from './shelf.module.css'

export function Shelf({
    shelf,
    $title,
}: ShelfProps) {
    const paintMemberLine = ($line: HTMLElement) => {
        $line.hidden = !shelf.member.get()
    }

    const paintMemberName = ($name: HTMLElement) => {
        $name.textContent = shelf.member.get()?.name ?? ''
    }

    const paintNotice = ($notice: HTMLElement) => {
        const text = shelf.status.get() === 'unavailable' ? 'Ratings unavailable' : ''
        if ($notice.textContent !== text) $notice.textContent = text
    }

    const placeOf = (comic: Comic) => {
        const picks = shelf.picks.get()
        const shown =
            picks.length && !shelf.showAll.get()
                ? COMICS.filter(({ id }) => picks.includes(id))
                : COMICS
        const place = shown.indexOf(comic)
        return place < 0 ? null : place
    }

    const cssVariables = [
        `--wide-columns: ${SHELF_COLUMNS}`,
        `--shelf-delay: ${SHELF_DELAY_SECONDS}s`,
        `--shelf-fade-time: ${SHELF_FADE_SECONDS}s`,
        `--lamp-step: ${LAMP_STEP_SECONDS}s`,
        `--lamp-fade-time: ${LAMP_FADE_SECONDS}s`,
    ].join('; ')

    return (
        <section
            className={styles.shelf}
            style={cssVariables}
            aria-labelledby="shelf-title"
        >
            <header className={styles.header}>
                <div className={styles.masthead}>
                    <div className={styles.sign}>
                        {$title}
                        <PalsLogo className={styles.sticker} />
                    </div>
                    <Hosts />
                </div>
                <DiscordTag className={styles.discord} />
                <p
                    className={styles.member}
                    trigger={[
                        { subscriber: shelf.member.subscribe, triggerFunction: paintMemberLine },
                    ]}
                    onMount={[paintMemberLine]}
                >
                    <span>Rating as @</span>
                    <strong
                        trigger={[
                            {
                                subscriber: shelf.member.subscribe,
                                triggerFunction: paintMemberName,
                            },
                        ]}
                        onMount={[paintMemberName]}
                    />
                </p>
                <p
                    className={styles.notice}
                    role="status"
                    trigger={[{ subscriber: shelf.status.subscribe, triggerFunction: paintNotice }]}
                    onMount={[paintNotice]}
                />
                <div className={styles.controls}>
                    <ShowAllToggle
                        picks={shelf.picks}
                        showAll={shelf.showAll}
                        onToggle={shelf.toggleShowAll}
                    />
                    <PickButton
                        member={shelf.member}
                        onOpen={shelf.openPicker}
                        onHideFocused={() => {
                            $title.focus({ preventScroll: true })
                        }}
                    />
                </div>
            </header>
            <AvatarParade />
            <ol
                className={styles.grid}
                trigger={[
                    {
                        subscriber: shelf.rearranged.subscribe,
                        triggerFunction: ($grid: HTMLElement) => {
                            if (!shelf.rearranged.get()) return
                            $grid.style.setProperty('--shelf-delay', '0s')
                            $grid.style.setProperty('--shelf-fade-time', '0s')
                        },
                        runOnMount: true,
                    },
                ]}
            >
                {COMICS.map(
                    (
                        comic,
                        index,
                    ) => (
                        <ComicCard
                            comic={comic}
                            position={index + 1}
                            place={() => placeOf(comic)}
                            placeSources={[shelf.picks.subscribe, shelf.showAll.subscribe]}
                            shelf={shelf}
                            onRate={(score) => {
                                shelf.rate(comic, score)
                            }}
                            onShowVotes={() => {
                                shelf.showVotes(comic)
                            }}
                        />
                    ),
                )}
            </ol>
            <RatingDialog
                request={shelf.request}
                onSubmit={shelf.submitMember}
                onClose={shelf.closeDialog}
            />
            <VotesDialog
                viewing={shelf.viewing}
                load={shelf.loadVotes}
                onClose={shelf.closeVotes}
            />
            <PicksDialog
                picking={shelf.picking}
                load={shelf.loadScheduledPicks}
                onSave={shelf.savePicks}
                onClose={shelf.closePicker}
            />
        </section>
    )
}
