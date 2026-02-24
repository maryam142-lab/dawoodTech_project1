import { useEffect, useRef } from 'react';
import styles from '../styles/FamilyRoomSection.module.css';

function FamilyRoomSection() {
  const imageRef = useRef(null);
  const contentRef = useRef(null);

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

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} aria-label="Family room section">
      <div className={styles.container}>
        <div ref={imageRef} className={`${styles.imageWrap} ${styles.imageInitial}`}>
          <img
            src="https://preview.colorlib.com/theme/hepta/images/slider-1.jpg"
            alt="Family room"
            className={styles.image}
          />
        </div>

        <div ref={contentRef} className={`${styles.content} ${styles.contentInitial}`}>
          <h2>Family Room</h2>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
            blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
            ocean.
          </p>
          <p>
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          <a href="/family-room" className={styles.button}>
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

export default FamilyRoomSection;
