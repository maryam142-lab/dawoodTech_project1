import styles from '../styles/HostelHero.module.css';

function HostelHero() {
  return (
    <section className={styles.hero} aria-label="Hostel hero section">
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1>Our Hotel</h1>
        <p>
          A free template by{' '}
          <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer">
            Colorlib
          </a>
          . Download and share!
        </p>
      </div>
    </section>
  );
}

export default HostelHero;
