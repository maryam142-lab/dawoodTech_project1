import styles from '../styles/Navbar.module.css';

function Navbar({ onOpenDrawer }) {
  return (
    <nav className={styles.navbar} aria-label="Main Navigation">
      <a href="/" className={styles.logo} aria-label="Hepta home">
        Hepta
      </a>

      <button type="button" className={styles.menuButton} onClick={onOpenDrawer} aria-label="Open navigation menu">
        <span className={styles.menuLine}></span>
        <span className={styles.menuLine}></span>
        <span className={styles.menuLine}></span>
      </button>
    </nav>
  );
}

export default Navbar;
