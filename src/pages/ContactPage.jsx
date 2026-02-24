import { useState } from 'react';
import Navbar from '../components/Navbar';
import Drawer from '../components/Drawer';
import ContactHero from '../components/ContactHero';
import ContactMainSection from '../components/ContactMainSection';
import ContactTestimonialsSection from '../components/ContactTestimonialsSection';
import Footer from '../components/Footer';
import styles from '../styles/HostelPage.module.css';

const sectionIds = ['home', 'hotels', 'about', 'gallery', 'news', 'contact'];

function ContactPage() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header id="contact" className={styles.heroWrapper}>
        <Navbar onOpenDrawer={openDrawer} />
        <ContactHero />
      </header>

      <Drawer isOpen={isDrawerOpen} onClose={closeDrawer} links={sectionIds} />

      <main>
        <ContactMainSection />
        <ContactTestimonialsSection />
      </main>
      <Footer />
    </>
  );
}

export default ContactPage;
