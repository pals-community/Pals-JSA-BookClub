import styles from './comic-card.module.css'
import type { ComicCardProps } from '../../types/components'
import { TITLE_PLATE_COUNT } from '../../constants'

const randomPlate = () =>
    `/title-plates/JSA%20Title%20Plate%20${Math.floor(Math.random() * TITLE_PLATE_COUNT) + 1}.png`

export function ComicCardTitle({
    comic,
    position,
}: Pick<
    ComicCardProps,
    | 'comic'
    | 'position'
>) {
    return (
        <div
            className={styles.plate}
            style={`--plate-image: url("${randomPlate()}")`}
        >
            <p className={styles.number}>{`No. ${position}`}</p>
            <h2 className={styles.title}>{comic.title}</h2>
        </div>
    )
}
