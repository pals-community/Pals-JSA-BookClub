import styles from './jsa-recap.module.css'

export function RecapButton({ onOpen }: { onOpen: () => void }) {
    return (
        <button
            className={styles.opener}
            type="button"
            onClick={onOpen}
        >
            Previously in the DCU
        </button>
    )
}
