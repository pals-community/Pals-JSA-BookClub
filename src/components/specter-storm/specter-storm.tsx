import styles from './specter-storm.module.css'

export function SpecterStorm() {
    return (
        <div
            className={styles.ambient}
            aria-hidden="true"
        >
            <div className={styles.rain} />
            <div className={styles.flash} />
            <img
                className={styles.silhouette}
                src="/spectre.webp"
                alt=""
            />
        </div>
    )
}
