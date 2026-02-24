import { useState } from 'react';
import Navbar from '../components/Navbar';
import Drawer from '../components/Drawer';
import AboutHero from '../components/AboutHero';
import GalleryImageSection from '../components/GalleryImageSection';
import Footer from '../components/Footer';
import styles from '../styles/HostelPage.module.css';

const sectionIds = ['home', 'hotels', 'about', 'gallery', 'news', 'contact'];

function GalleryPage() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header id="gallery" className={styles.heroWrapper}>
        <Navbar onOpenDrawer={openDrawer} />
        <AboutHero title="Gallery" minHeight="80vh" ariaLabel="Gallery hero section" />
      </header>

      <Drawer isOpen={isDrawerOpen} onClose={closeDrawer} links={sectionIds} />

      <main>
        <GalleryImageSection />
      </main>
      <Footer />
    </>
  );
}

export default GalleryPage;
