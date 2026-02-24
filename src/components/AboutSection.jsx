import { useEffect, useRef, useState } from 'react';
import styles from '../styles/AboutSection.module.css';

const videoSrc = 'https://player.vimeo.com/video/93951774?autoplay=1&color=87ceeb';

function AboutSection() {
  const sectionRef = useRef(null);
  const [isVisible, setVisible] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);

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
      {
        threshold: 0.2
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <section id="about" className={styles.aboutSection} ref={sectionRef}>
      <div className={styles.inner}>
        <div className={`${styles.imageWrap} ${isVisible ? styles.visible : ''}`}>
          <img src="/hero_1.jpg" alt="Scenic travel destination" className={styles.image} />
        </div>

        <div className={`${styles.content} ${isVisible ? styles.visible : ''}`}>
          <h2>Welcome To Our Website</h2>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
            blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
            ocean.
          </p>
          <p>
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          <button type="button" className={styles.videoButton} onClick={openModal}>
            <span className={styles.playIcon} aria-hidden="true">▶</span>
            <span>Watch Video</span>
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={closeModal} role="presentation">
          <div className={styles.modalContent} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Vimeo video player">
            <button type="button" className={styles.closeButton} onClick={closeModal} aria-label="Close video modal">
              &times;
            </button>
            <div className={styles.videoWrap}>
              <iframe
                src={videoSrc}
                title="Welcome video"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AboutSection;
