import { useEffect, useRef, useState } from 'react';
import TestimonialItem from './TestimonialItem';
import styles from '../styles/HappyCustomersSection.module.css';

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
      '“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.rdquo;',
    author: 'Rogie Slater'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_3.jpg',
    quote:
      '“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”',
    author: 'John Doe'
  }
];

function HappyCustomersSection() {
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
    <section className={styles.section} ref={sectionRef} aria-label="Happy Customers">
      <div className={styles.header}>
        <h2>Happy Customers</h2>
      </div>

      <div className={styles.grid}>
        {testimonials.map((item, index) => (
          <TestimonialItem
            key={item.author}
            image={item.image}
            quote={item.quote}
            author={item.author}
            isVisible={isVisible}
            delay={index * 0.15}
          />
        ))}
      </div>
    </section>
  );
}

export default HappyCustomersSection;
