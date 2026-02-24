import { useEffect, useRef, useState } from 'react';
import BlogCard from './BlogCard';
import styles from '../styles/RecentBlogSection.module.css';

const posts = [
  {
    image: '/img_1.jpg',
    date: 'February 26, 2018',
    title: '45 Best Places To Unwind',
    description:
      'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.'
  },
  {
    image: '/img_2.jpg',
    date: 'February 26, 2018',
    title: '45 Best Places To Unwind',
    description:
      'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.'
  },
  {
    image: '/img_3.jpg',
    date: 'February 26, 2018',
    title: '45 Best Places To Unwind',
    description:
      'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.'
  }
];

function RecentBlogSection() {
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
    <section id="news" className={styles.section} ref={sectionRef} aria-label="Recent Blog Post">
      <div className={styles.header}>
        <h2>Recent Blog Post</h2>
        <p>
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
          blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language
          ocean.
        </p>
      </div>

      <div className={styles.grid}>
        {posts.map((post, index) => (
          <BlogCard
            key={post.image}
            image={post.image}
            date={post.date}
            title={post.title}
            description={post.description}
            isVisible={isVisible}
            delay={index * 0.15}
          />
        ))}
      </div>
    </section>
  );
}

export default RecentBlogSection;
