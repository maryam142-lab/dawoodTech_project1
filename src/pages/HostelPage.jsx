import { useState } from 'react';
import Navbar from '../components/Navbar';
import Drawer from '../components/Drawer';
import HostelHero from '../components/HostelHero';
import HostelFeaturesSection from '../components/HostelFeaturesSection';
import FamilyRoomSection from '../components/FamilyRoomSection';
import PresidentialRoomSection from '../components/PresidentialRoomSection';
import HostelGallerySection from '../components/HostelGallerySection';
import Footer from '../components/Footer';
import styles from '../styles/HostelPage.module.css';

const sectionIds = ['home', 'hotels', 'about', 'gallery', 'news', 'contact'];

function HostelPage() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header id="hotels" className={styles.heroWrapper}>
        <Navbar onOpenDrawer={openDrawer} />
        <HostelHero />
      </header>

      <Drawer isOpen={isDrawerOpen} onClose={closeDrawer} links={sectionIds} />

      <main>
        <HostelFeaturesSection />
        <FamilyRoomSection />
        <PresidentialRoomSection />
        <HostelGallerySection />
        <section id="about" className={styles.anchorSection} aria-hidden="true"></section>
        <section id="news" className={styles.anchorSection} aria-hidden="true"></section>
        <section id="contact" className={styles.anchorSection} aria-hidden="true"></section>
      </main>
      <Footer />
    </>
  );
}

export default HostelPage;
