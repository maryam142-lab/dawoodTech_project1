import { useEffect, useState } from 'react';
import styles from '../styles/AboutTeamSection.module.css';

const members = [
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_3.jpg',
    role: 'CEO, Co-Founder',
    name: 'Vince Richardson'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_1.jpg',
    role: 'CTO, Co-Founder',
    name: 'Jean Love'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_2.jpg',
    role: 'Marketer, Co-Founder',
    name: 'Jeff Stark'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_3.jpg',
    role: 'CEO, Co-Founder',
    name: 'Vince Richardson'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_1.jpg',
    role: 'CTO, Co-Founder',
    name: 'Jean Love'
  },
  {
    image: 'https://preview.colorlib.com/theme/hepta/images/person_2.jpg',
    role: 'Marketer, Co-Founder',
    name: 'Jeff Stark'
  }
];

function AboutTeamSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (document.readyState === 'complete') {
      setIsLoaded(true);
      return;
    }

    const onLoad = () => setIsLoaded(true);
    window.addEventListener('load', onLoad);

    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <section className={styles.section} aria-label="Team section">
      <div className={`${styles.inner} ${isLoaded ? styles.loaded : ''}`}>
        <header className={`${styles.header} ${styles.motionItem}`}>
          <h2>Team</h2>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
            blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
            ocean.
          </p>
        </header>

        <div className={styles.grid}>
          {members.map((member, index) => (
            <article
              key={`${member.name}-${index}`}
              className={`${styles.card} ${styles.motionItem}`}
              style={{ animationDelay: `${0.15 + index * 0.12}s` }}
            >
              <img src={member.image} alt={member.name} className={styles.image} />
              <div className={styles.cardBody}>
                <p className={styles.role}>{member.role}</p>
                <h3>{member.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutTeamSection;
