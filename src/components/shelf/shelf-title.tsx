import styles from './shelf.module.css'

export function ShelfTitle() {
    return (
        <h1
            id="shelf-title"
            className={styles.title}
            tabIndex="-1"
        >
            <img
                className={styles.titlePlate}
                src="/plates/JSA%20The%20Book%20Club%20Plate.png"
                alt="JSA: The Book Club"
                width="640"
                height="92"
            />
        </h1>
    )
}
