import { useEffect, useRef, useState } from 'react';
import FeatureCard from './FeatureCard';
import styles from '../styles/ExperienceSection.module.css';

const description =
  'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.';

const features = [
  {
    icon: 'https://preview.colorlib.com/theme/hepta/fonts/flaticon/svg/001-breakfast.svg',
    title: 'Good Foods'
  },
  {
    icon: 'https://preview.colorlib.com/theme/hepta/fonts/flaticon/svg/002-planet-earth.svg',
    title: 'Travel Anywhere'
  },
  {
    icon: 'https://preview.colorlib.com/theme/hepta/fonts/flaticon/svg/003-airplane.svg',
    title: 'Airplane'
  },
  {
    icon: 'https://preview.colorlib.com/theme/hepta/fonts/flaticon/svg/004-beach.svg',
    title: 'Beach Resort'
  },
  {
    icon: 'https://preview.colorlib.com/theme/hepta/fonts/flaticon/svg/005-mountains.svg',
    title: 'Mountain Climbing'
  },
  {
    icon: 'https://preview.colorlib.com/theme/hepta/fonts/flaticon/svg/006-hot-air-balloon.svg',
    title: 'Hot Air Balloon'
  }
];

function ExperienceSection() {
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
    <section id="hotels" className={styles.section} ref={sectionRef} aria-label="Experience section">
      <div className={styles.header}>
        <h2>Experience Once In Your Life Time</h2>
        <p>
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
          blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
          ocean.
        </p>
      </div>

      <div className={styles.grid}>
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={description}
            isVisible={isVisible}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
