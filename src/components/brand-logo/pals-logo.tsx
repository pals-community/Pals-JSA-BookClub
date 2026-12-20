import styles from './brand-logo.module.css'

export function PalsLogo({ className = '' }: { className?: string }) {
    return (
        <img
            className={`${styles.logo} ${className}`}
            src="/comics-pals.webp"
            width="360"
            height="288"
            alt="The Comics Pals"
        />
    )
}
