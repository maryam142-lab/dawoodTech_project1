import styles from '../styles/Drawer.module.css';

const labels = {
  home: 'Home',
  hotels: 'Hotels',
  about: 'About Us',
  gallery: 'Gallery',
  news: 'News',
  contact: 'Contact'
};

function Drawer({ isOpen, onClose, links }) {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  const getHref = (id) => {
    if (id === 'home') {
      return '/';
    }

    if (id === 'hotels') {
      return '/hostel';
    }

    if (id === 'about') {
      return '/about';
    }

    if (id === 'gallery') {
      return '/gallery';
    }

    if (id === 'news') {
      return '/news';
    }

    if (id === 'contact') {
      return '/contact';
    }

    return path === '/' ? `#${id}` : `/#${id}`;
  };

  const handleNavigate = (event, id) => {
    event.preventDefault();

    if (id === 'home') {
      window.location.href = '/';
      return;
    }

    if (id === 'hotels') {
      window.location.href = '/hostel';
      return;
    }

    if (id === 'about') {
      window.location.href = '/about';
      return;
    }

    if (id === 'gallery') {
      window.location.href = '/gallery';
      return;
    }

    if (id === 'news') {
      window.location.href = '/news';
      return;
    }

    if (id === 'contact') {
      window.location.href = '/contact';
      return;
    }

    if (path === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${id}`;
      return;
    }

    onClose();
  };

  return (
    <aside className={`${styles.overlay} ${isOpen ? styles.open : ''}`} aria-hidden={!isOpen}>
      <div className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
        <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close navigation menu">
          &times;
        </button>

        <nav className={styles.drawerNav} aria-label="Drawer Navigation">
          {links.map((id) => (
            <a key={id} href={getHref(id)} onClick={(event) => handleNavigate(event, id)}>
              {labels[id]}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default Drawer;
