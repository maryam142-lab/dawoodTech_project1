import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Drawer from '../components/Drawer';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import InternationalTourSection from '../components/InternationalTourSection';
import RecentBlogSection from '../components/RecentBlogSection';
import HappyCustomersSection from '../components/HappyCustomersSection';
import TopDestinationSection from '../components/TopDestinationSection';
import Footer from '../components/Footer';
import styles from '../styles/App.module.css';

const sectionIds = ['home', 'hotels', 'about', 'gallery', 'news', 'contact'];

function HomePage() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header id="home" className={styles.heroWrapper}>
        <Navbar onOpenDrawer={openDrawer} />
        <Hero onScrollNext={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} />
      </header>

      <Drawer isOpen={isDrawerOpen} onClose={closeDrawer} links={sectionIds} />

      <main>
        <AboutSection />
        <ExperienceSection />
        <InternationalTourSection />
        <RecentBlogSection />
        <HappyCustomersSection />
        <TopDestinationSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
