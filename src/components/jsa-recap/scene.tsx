import { STEPS } from '../../data/jsa-recap'
import type { RecapStageProps } from '../../types/components'
import styles from './jsa-recap.module.css'

const renderDots = (current: number) =>
    STEPS.map(
        (
            {
                beat,
            },
            index,
        ) => {
            const state = index < current ? styles.done : index === current ? styles.current : ''
            return (
                <li
                    className={`${styles.dot} ${state}`}
                    title={`${beat.year} ${beat.series} ${beat.issue}`}
                />
            )
        },
    )

export function JsaRecapScene({
    step,
}: Pick<
    RecapStageProps,
    'step'
>) {
    const { era, beat, beatIndex } = STEPS[step()]!
    const motion = step() % 2 ? styles.panLeft : styles.panRight

    return (
        <div className={`${styles.scene} ${styles[era.grade]}`}>
            <img
                className={`${styles.backdrop} ${motion}`}
                alt=""
                decoding="async"
                src={beat.cover}
            />
            <div className={styles.grade} />
            <div className={styles.content}>
                <img
                    className={styles.card}
                    alt={`${beat.series} ${beat.issue}`}
                    decoding="async"
                    src={beat.cover}
                />
                <div className={styles.text}>
                    <p
                        className={styles.era}
                    >{`${era.name} · ${beatIndex + 1}/${era.beats.length}`}</p>
                    <p className={styles.year}>{beat.year}</p>
                    <p className={styles.caption}>{beat.caption}</p>
                    <div className={styles.comic}>
                        <p className={styles.title}>
                            {`${beat.series} ${beat.issue} `}
                            <span>{`(${beat.published})`}</span>
                        </p>
                        <p className={styles.story}>{`“${beat.story}”`}</p>
                        <dl className={styles.credits}>
                            <dt>{beat.writers.length > 1 ? 'Writers' : 'Writer'}</dt>
                            <dd>{beat.writers.join(', ')}</dd>
                            <dt>Art</dt>
                            <dd>{beat.artists.join(', ')}</dd>
                            <dt>Cover</dt>
                            <dd>{beat.coverBy.join(', ')}</dd>
                        </dl>
                    </div>
                </div>
            </div>
            <ol
                className={styles.dots}
                aria-label={`Slide ${step() + 1} of ${STEPS.length}`}
            >
                {renderDots(step())}
            </ol>
        </div>
    )
}
