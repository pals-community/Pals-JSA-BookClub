import type { ScoreLineProps } from '../../types/components'
import styles from './comic-card.module.css'

export function ScoreLine({
    className,
    subscriber,
    paintLine,
}: ScoreLineProps) {
    return (
        <p
            className={className}
            trigger={[{ subscriber, triggerFunction: paintLine }]}
            onMount={[paintLine]}
        >
            <span
                className={styles.figure}
                aria-hidden="true"
            />
            <span
                className={styles.caption}
                aria-hidden="true"
            />
            <span className={styles.spoken} />
        </p>
    )
}
