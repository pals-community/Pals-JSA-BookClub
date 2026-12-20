import styles from './hosts.module.css'

const HOSTS = [
    { name: 'Amin Perez', plate: '/plates/Amin%20Host%20Plate.png' },
    { name: "Hayden's Hideout", plate: '/plates/Hayden%20Host%20Plate.png' },
]

export function Hosts() {
    return (
        <ul className={styles.hosts}>
            {HOSTS.map(
                ({
                    name,
                    plate,
                }) => (
                    <li className={styles.host}>
                        <img
                            className={styles.plate}
                            src={plate}
                            alt={`Host ${name}`}
                            width="195"
                            height="55"
                        />
                    </li>
                ),
            )}
        </ul>
    )
}
