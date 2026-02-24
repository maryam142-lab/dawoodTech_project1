import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import styles from '../styles/HostelGallerySection.module.css';

const slides = [
  'https://preview.colorlib.com/theme/hepta/images/slider-1.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-3.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-4.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-5.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-6.jpg'
];

const features = [
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/img_1.jpg',
    title: 'Five Reasons to Stay at Villa Resort'
  },
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/img_2.jpg',
    title: 'Five Reasons to Stay at Villa Resort'
  },
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/img_3.jpg',
    title: 'Five Reasons to Stay at Villa Resort'
  }
];

function HostelGallerySection() {
  const galleryHeaderRef = useRef(null);
  const sliderRef = useRef(null);
  const moreHeaderRef = useRef(null);
  const cardRefs = useRef([]);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const revealNode = (node) => {
      if (node) {
        node.classList.add(styles.visible);
      }
    };

    if (typeof window.IntersectionObserver === 'undefined') {
      revealNode(galleryHeaderRef.current);
      revealNode(sliderRef.current);
      revealNode(moreHeaderRef.current);
      cardRefs.current.forEach((card) => revealNode(card));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealNode(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (galleryHeaderRef.current) {
      observer.observe(galleryHeaderRef.current);
    }

    if (sliderRef.current) {
      observer.observe(sliderRef.current);
    }

    if (moreHeaderRef.current) {
      observer.observe(moreHeaderRef.current);
    }

    cardRefs.current.forEach((card) => {
      if (card) {
        observer.observe(card);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section id="gallery" className={styles.galleryHeaderSection} aria-label="Hotel gallery header">
        <div ref={galleryHeaderRef} className={`${styles.headerWrap} ${styles.upEnter}`}>
          <h2>Hotel Gallery</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio repudiandae
            sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam alias.
            Sed.
          </p>
        </div>
      </section>

      <section ref={sliderRef} className={`${styles.sliderSplit} ${styles.upEnter}`} aria-label="Hotel gallery slider">
        <div className={styles.sliderRow}>
          <button ref={prevRef} className={styles.navButton} type="button" aria-label="Previous slide">
            &#8592;
          </button>

          <div className={styles.sliderFrame}>
            <Swiper
              modules={[Navigation, Autoplay]}
              loop
              speed={800}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              className={styles.swiper}
            >
              {slides.map((src, index) => (
                <SwiperSlide key={`${src}-${index}`} className={styles.slide}>
                  <img src={src} alt={`Hotel gallery slide ${index + 1}`} className={styles.slideImage} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <button ref={nextRef} className={styles.navButton} type="button" aria-label="Next slide">
            &#8594;
          </button>
        </div>
      </section>

      <section className={styles.moreFeaturesSection} aria-label="More hotel features">
        <div ref={moreHeaderRef} className={`${styles.headerWrap} ${styles.upEnter}`}>
          <h2>More Hotel Features</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio repudiandae
            sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam alias.
            Sed.
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {features.map((feature, index) => (
            <article
              key={`${feature.img}-${index}`}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className={`${styles.card} ${styles.upEnter}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <img src={feature.img} alt={feature.title} className={styles.cardImage} />
              <h3>{feature.title}</h3>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default HostelGallerySection;
