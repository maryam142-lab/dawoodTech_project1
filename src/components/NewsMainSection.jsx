import styles from '../styles/NewsMainSection.module.css';

const posts = [
  { image: '/img_1.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_2.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_3.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_1.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_2.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_3.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' }
];

const popularPosts = [
  { image: '/img_1.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_2.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_3.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_1.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' },
  { image: '/img_2.jpg', date: 'February 26, 2018', title: 'Free Template by Colorlib' }
];

const categories = [
  { label: 'Events', count: 12 },
  { label: 'Resto bar', count: 4 },
  { label: 'Celebration', count: 23 },
  { label: 'Promos', count: 8 }
];

function NewsMainSection() {
  return (
    <section className={styles.section} aria-label="News main content">
      <div className={styles.layout}>
        <div className={styles.grid}>
          {posts.map((post, index) => (
            <article key={`${post.title}-${index}`} className={styles.card}>
              <img src={post.image} alt={post.title} className={styles.cardImage} />
              <div className={styles.cardBody}>
                <p className={styles.meta}>{post.date}</p>
                <h3>{post.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.sidebar} aria-label="News sidebar">
          <div className={styles.panel}>
            <input type="search" placeholder="Search..." aria-label="Search posts" className={styles.search} />
          </div>

          <div className={styles.panel}>
            <h4>Popular Posts</h4>
            <ul className={styles.popularList}>
              {popularPosts.map((post, index) => (
                <li key={`${post.title}-popular-${index}`} className={styles.popularItem}>
                  <img src={post.image} alt={post.title} />
                  <div>
                    <p className={styles.meta}>{post.date}</p>
                    <p className={styles.popularTitle}>{post.title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <h4>Categories</h4>
            <ul className={styles.categoryList}>
              {categories.map((category) => (
                <li key={category.label}>
                  <span>{category.label}</span>
                  <span>({category.count})</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default NewsMainSection;
