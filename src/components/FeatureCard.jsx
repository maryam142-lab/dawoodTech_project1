import styles from '../styles/FeatureCard.module.css';

function FeatureCard({ icon, title, description, isVisible, delay }) {
  return (
    <article
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={icon} alt="" className={styles.icon} loading="lazy" />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default FeatureCard;
