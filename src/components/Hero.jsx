import ScrollIndicator from './ScrollIndicator';
import styles from '../styles/Hero.module.css';

function Hero({ onScrollNext }) {
  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1>Travel &amp; Tours</h1>
        <p>
          A free template by{' '}
          <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer">
            Colorlib
          </a>
          . Download and share!
        </p>
        <a className={styles.ctaButton} href="https://colorlib.com" target="_blank" rel="noopener noreferrer">
          Visit Colorlib
        </a>
      </div>

      <ScrollIndicator onClick={onScrollNext} />
    </section>
  );
}

export default Hero;
