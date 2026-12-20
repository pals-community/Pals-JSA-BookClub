import styles from './brand-logo.module.css'
import { DiscordTag } from './discord-tag'
import { PalsLogo } from './pals-logo'

export function BrandLogo() {
    return (
        <div className={styles.stack}>
            <PalsLogo />
            <DiscordTag />
        </div>
    )
}
