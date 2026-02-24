import styles from '../styles/AboutHero.module.css';

function AboutHero({
  title = 'About Us',
  subtitleSuffix = 'Download and share!',
  minHeight = '60vh',
  backgroundImage = 'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  ariaLabel = 'About hero section'
}) {
  return (
    <section
      className={styles.hero}
      style={{
        '--hero-min-height': minHeight,
        '--hero-bg-image': `url('${backgroundImage}')`
      }}
      aria-label={ariaLabel}
    >
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1>{title}</h1>
        <p>
          A free template by{' '}
          <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer">
            Colorlib
          </a>
          . {subtitleSuffix}
        </p>
      </div>
    </section>
  );
}

export default AboutHero;
