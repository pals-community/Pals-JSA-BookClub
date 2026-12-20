import type { ComicCardProps } from '../../types/components'
import { StarRating } from '../star-rating/star-rating'
import { LAMP_LAST_ORDER, SHELF_COLUMNS } from '../../constants'
import { countVotes, describeClubScore } from '../../utils/rating-rules'
import styles from './comic-card.module.css'
import { ComicCardTitle } from './title'
import { WhoVotedButton } from './who-voted'
import { ScoreLine } from './score-line'

export function ComicCard({
    comic,
    position,
    shelf,
    onRate,
    onShowVotes,
}: ComicCardProps) {
    const rating = () =>
        shelf.status.get() === 'ready' ? shelf.ratings.get()[comic.id] : undefined

    const ratingSources = [shelf.status.subscribe, shelf.ratings.subscribe]

    const paintScore = (
        $line: HTMLElement,
        figure: string,
        caption: string,
        spoken: string,
    ) => {
        ;[figure, caption, spoken].forEach(
            (
                part,
                index,
            ) => {
                $line.children[index]!.textContent = part
            },
        )
    }

    const paintAverage = ($line: HTMLElement) => {
        const current = rating()
        if (!current) return paintScore($line, '', 'Discord', '')
        const caption = `Discord (${countVotes(current.count)})`
        if (current.average === null) paintScore($line, '–', caption, 'No votes yet')
        else
            paintScore(
                $line,
                current.average.toFixed(1),
                caption,
                describeClubScore(current.average, current.count),
            )
    }

    const paintMine = ($line: HTMLElement) => {
        const current = rating()
        if (!current || !shelf.member.get()) paintScore($line, '', 'You', '')
        else if (current.mine === null) paintScore($line, '–', 'You', 'Not rated by you')
        else paintScore($line, String(current.mine), 'You', `Your rating: ${current.mine}`)
    }

    const paintError = ($line: HTMLElement) => {
        const error = shelf.errors.get()[comic.id] ?? ''
        if ($line.textContent !== error) $line.textContent = error
    }

    const $rating = (
        <StarRating
            label={comic.title}
            subscribe={[...ratingSources, shelf.saving.subscribe]}
            value={() => shelf.saving.get()[comic.id] ?? rating()?.mine ?? null}
            disabled={() => !rating()}
            onRate={onRate}
        />
    )

    const focusRating = () => {
        ;(Array.from($rating.children) as HTMLElement[])
            .find(($child) => $child.tabIndex === 0)
            ?.focus()
    }

    return (
        <li
            className={`${styles.card}${comic.id.startsWith('day-of-judgment') ? ` ${styles.judgment}` : ''}`}
            style={`--lamp-order: ${Math.min(position - 1, LAMP_LAST_ORDER)}`}
        >
            <div
                className={styles.lamp}
                aria-hidden="true"
            >
                <span className={styles.hood} />
                <span className={styles.light} />
            </div>
            <div className={styles.frame}>
                <div className={styles.mat}>
                    <div className={styles.art}>
                        <img
                            className={styles.cover}
                            alt=""
                            decoding="async"
                            loading={position > SHELF_COLUMNS ? 'lazy' : 'eager'}
                            src={comic.cover}
                        />
                    </div>
                </div>
            </div>
            <ComicCardTitle
                comic={comic}
                position={position}
            />
            {$rating}
            <div className={styles.scores}>
                <ScoreLine
                    className={styles.average!}
                    subscriber={ratingSources}
                    paintLine={paintAverage}
                />
                <ScoreLine
                    className={styles.mine!}
                    subscriber={[...ratingSources, shelf.member.subscribe]}
                    paintLine={paintMine}
                />
            </div>
            <WhoVotedButton
                comic={comic}
                onShowVotes={onShowVotes}
                shelf={shelf}
                onHideFocused={focusRating}
            />
            <p
                className={styles.error}
                role="alert"
                trigger={[{ subscriber: shelf.errors.subscribe, triggerFunction: paintError }]}
                onMount={[paintError]}
            />
        </li>
    )
}
