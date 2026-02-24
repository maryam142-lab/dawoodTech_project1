import styles from '../styles/DestinationItem.module.css';

function DestinationItem({ image, title, rating, reviews, isVisible, delay }) {
  const percentage = `${(rating / 5) * 100}%`;

  return (
    <article
      className={`${styles.item} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={image} alt={title} className={styles.image} loading="lazy" />
      <h3>{title}</h3>
      <div className={styles.ratingRow}>
        <span className={styles.stars} aria-hidden="true">
          <span className={styles.starsBase}>★★★★★</span>
          <span className={styles.starsFill} style={{ width: percentage }}>★★★★★</span>
        </span>
        <span className={styles.reviewText}>{reviews} reviews</span>
      </div>
    </article>
  );
}

export default DestinationItem;
