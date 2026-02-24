import styles from '../styles/ScrollIndicator.module.css';

function ScrollIndicator({ onClick }) {
  return (
    <button type="button" className={styles.indicator} onClick={onClick} aria-label="Scroll down to next section">
      <span>Scroll Down</span>
      <span className={styles.arrow} aria-hidden="true">
        ↓
      </span>
    </button>
  );
}

export default ScrollIndicator;
