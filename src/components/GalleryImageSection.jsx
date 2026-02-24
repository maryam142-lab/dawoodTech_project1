import styles from '../styles/GalleryImageSection.module.css';

const images = [
  'https://preview.colorlib.com/theme/hepta/images/slider-1.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-3.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-4.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-5.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-6.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-1.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-3.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-1.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-2.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-3.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-4.jpg',
  'https://preview.colorlib.com/theme/hepta/images/slider-5.jpg'
];

function GalleryImageSection() {
  return (
    <section className={styles.section} aria-label="Gallery image grid">
      <div className={styles.grid}>
        {images.map((src, index) => (
          <article
            key={`${src}-${index}`}
            className={`${styles.item} ${index === 8 || index === 9 ? styles.rowThreeItem : ''}`}
          >
            <img src={src} alt={`Gallery ${index + 1}`} className={styles.image} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default GalleryImageSection;
