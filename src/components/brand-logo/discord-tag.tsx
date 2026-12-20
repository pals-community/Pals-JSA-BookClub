import styles from './brand-logo.module.css'

export function DiscordTag({ className = '' }: { className?: string }) {
    return (
        <p className={`${styles.tag} ${className}`}>
            <img
                className={styles.icon}
                src="/discord.webp"
                width="222"
                height="222"
                alt=""
            />
            Live on Discord
        </p>
    )
}
