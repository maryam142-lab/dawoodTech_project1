import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import styles from '../styles/AboutHotelGallerySection.module.css';

const slides = [
  'https://preview.colorlib.com/theme/hepta/images/slider-1.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-3.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-4.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-5.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-6.jpg'
];

function AboutHotelGallerySection() {
  const headerRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          node.classList.add(styles.visible);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} aria-label="Hotel gallery section">
      <div ref={headerRef} className={`${styles.header} ${styles.headerInitial}`}>
        <h2>Hotel Gallery</h2>
        <p>
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
          blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
          ocean.
        </p>
      </div>

      <div className={styles.sliderWrap}>
        <button ref={prevRef} type="button" className={styles.navButton} aria-label="Previous image">
          &#8592;
        </button>

        <div className={styles.sliderFrame}>
          <Swiper
            modules={[Navigation, Autoplay]}
            loop
            speed={900}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false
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
                <img src={src} alt={`Hotel gallery image ${index + 1}`} className={styles.image} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <button ref={nextRef} type="button" className={styles.navButton} aria-label="Next image">
          &#8594;
        </button>
      </div>
    </section>
  );
}

export default AboutHotelGallerySection;
