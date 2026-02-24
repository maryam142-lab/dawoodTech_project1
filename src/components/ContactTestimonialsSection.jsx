import { useEffect, useRef, useState } from 'react';
import styles from '../styles/ContactTestimonialsSection.module.css';

const testimonials = [
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_1.jpg',
    quote:
      '“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”',
    author: 'Clare Gupta'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_2.jpg',
    quote:
      '“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.rdquo;”',
    author: 'Rogie Slater'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_3.jpg',
    quote:
      '“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”',
    author: 'John Doe'
  }
];

function ContactTestimonialsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} aria-label="Happy customers section">
      <div className={styles.header}>
        <h2>Happy Customers</h2>
      </div>

      <div className={styles.grid}>
        {testimonials.map((item, index) => (
          <article
            key={item.author}
            className={`${styles.card} ${isVisible ? styles.visible : ''}`}
            style={{ transitionDelay: `${index * 0.15}s` }}
          >
            <img src={item.image} alt={item.author} className={styles.avatar} />
            <p className={styles.quote}>{item.quote}</p>
            <p className={styles.author}>- {item.author}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ContactTestimonialsSection;
