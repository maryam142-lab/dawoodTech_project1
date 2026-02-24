import styles from '../styles/TestimonialItem.module.css';

function TestimonialItem({ image, quote, author, isVisible, delay }) {
  return (
    <article
      className={`${styles.item} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={image} alt={author} className={styles.avatar} loading="lazy" />
      <p className={styles.quote}>{quote}</p>
      <p className={styles.author}>- {author}</p>
    </article>
  );
}

export default TestimonialItem;
