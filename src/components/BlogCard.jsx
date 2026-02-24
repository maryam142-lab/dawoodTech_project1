import styles from '../styles/BlogCard.module.css';

function BlogCard({ image, date, title, description, isVisible, delay }) {
  return (
    <article
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={image} alt={title} className={styles.image} loading="lazy" />
      <div className={styles.content}>
        <p className={styles.date}>{date}</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default BlogCard;
