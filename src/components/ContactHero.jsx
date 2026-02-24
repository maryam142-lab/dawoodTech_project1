import styles from '../styles/ContactHero.module.css';

function ContactHero() {
  return (
    <section className={styles.hero} aria-label="Contact hero section">
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1>Contact</h1>
        <p>A free template by Colorlib. Download and share!</p>
      </div>
    </section>
  );
}

export default ContactHero;
