import styles from "./Header.module.css"
import chefClaudeLogo from "@/assets/chef-claude-icon.png"

export default function Header() {
    return (
        <header className={styles.header}>
            <img src={chefClaudeLogo} alt="Chef Claude Logo" />
            <h1>Chef Claude</h1>
        </header>
    )
}
