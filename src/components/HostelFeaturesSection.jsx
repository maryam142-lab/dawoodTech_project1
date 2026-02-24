import { useEffect, useRef } from 'react';
import styles from '../styles/HostelFeaturesSection.module.css';

const featureItems = [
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

const description =
  'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.';

function HostelFeaturesSection() {
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach((item) => {
      if (item) {
        observer.observe(item);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="hotels" className={styles.section} aria-label="Services section">
      <div className={styles.container}>
        <div className={styles.grid}>
          {featureItems.map((item, index) => (
            <article
              key={item.title}
              className={styles.card}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <img src={item.icon} alt={item.title} className={styles.icon} />
              <h3>{item.title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HostelFeaturesSection;
