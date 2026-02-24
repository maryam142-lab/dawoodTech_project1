import { useEffect, useRef, useState } from 'react';
import DestinationItem from './DestinationItem';
import styles from '../styles/TopDestinationSection.module.css';

const destinations = [
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/img_1.jpg',
    title: 'Food & Wines',
    rating: 4.5,
    reviews: '3,239'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/img_2.jpg',
    title: 'Resort & Spa',
    rating: 4.0,
    reviews: '4,921'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/img_4.jpg',
    title: 'Hotel Rooms',
    rating: 4.5,
    reviews: '2,112'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/img_5.jpg',
    title: 'Mountain Climbing',
    rating: 4.5,
    reviews: '6,421'
  }
];

function TopDestinationSection() {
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
    <section className={styles.section} ref={sectionRef} aria-label="Top Destination">
      <div className={`${styles.header} ${isVisible ? styles.headerVisible : ''}`}>
        <h2>Top Destination</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio repudiandae
          sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam alias.
          Sed.
        </p>
      </div>

      <div className={styles.grid}>
        {destinations.map((destination, index) => (
          <DestinationItem
            key={destination.title}
            image={destination.image}
            title={destination.title}
            rating={destination.rating}
            reviews={destination.reviews}
            isVisible={isVisible}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}

export default TopDestinationSection;
