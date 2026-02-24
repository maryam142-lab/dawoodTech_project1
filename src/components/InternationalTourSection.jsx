import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import styles from '../styles/InternationalTourSection.module.css';

const slides = [
  'https://preview.colorlib.com/theme/hepta/images/slider-1.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-3.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-4.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-5.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-6.jpg'
];

function InternationalTourSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section id="gallery" className={styles.section} aria-label="International Tour Management">
      <div className={styles.header}>
        <h2>International Tour Management.</h2>
        <p>
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
          blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
          ocean.
        </p>
      </div>

      <div className={styles.sliderShell}>
        <div className={styles.sliderRow}>
          <button ref={prevRef} className={styles.navButton} type="button" aria-label="Previous slide">
            &#8592;
          </button>

          <div className={styles.imageFrame}>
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
                <SwiperSlide key={`${src}-${index}`}>
                  <img src={src} alt={`Tour slide ${index + 1}`} className={styles.slideImage} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <button ref={nextRef} className={styles.navButton} type="button" aria-label="Next slide">
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
}

export default InternationalTourSection;
