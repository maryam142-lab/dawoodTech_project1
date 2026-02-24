import { useState } from 'react';
import Navbar from '../components/Navbar';
import Drawer from '../components/Drawer';
import AboutHero from '../components/AboutHero';
import AboutIntroSection from '../components/AboutIntroSection';
import AboutHotelGallerySection from '../components/AboutHotelGallerySection';
import AboutTeamSection from '../components/AboutTeamSection';
import Footer from '../components/Footer';
import styles from '../styles/HostelPage.module.css';

const sectionIds = ['home', 'hotels', 'about', 'gallery', 'news', 'contact'];

function AboutPage() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header id="about" className={styles.heroWrapper}>
        <Navbar onOpenDrawer={openDrawer} />
        <AboutHero />
      </header>

      <Drawer isOpen={isDrawerOpen} onClose={closeDrawer} links={sectionIds} />
      <main>
        <AboutIntroSection />
        <AboutHotelGallerySection />
        <AboutTeamSection />
      </main>
      <Footer />
    </>
  );
}

export default AboutPage;
