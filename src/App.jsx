import HomePage from './pages/HomePage';
import HostelPage from './pages/HostelPage';
import FamilyRoomPage from './pages/FamilyRoomPage';
import PresidentialRoomPage from './pages/PresidentialRoomPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';

function App() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';

  if (normalizedPath === '/family-room') {
    return <FamilyRoomPage />;
  }

  if (normalizedPath === '/presidential-room') {
    return <PresidentialRoomPage />;
  }

  if (normalizedPath === '/about') {
    return <AboutPage />;
  }

  if (normalizedPath === '/gallery') {
    return <GalleryPage />;
  }

  if (normalizedPath === '/news') {
    return <NewsPage />;
  }

  if (normalizedPath === '/contact') {
    return <ContactPage />;
  }

  if (normalizedPath === '/hostel' || normalizedPath.startsWith('/hostel/')) {
    return <HostelPage />;
  }

  return <HomePage />;
}

export default App;
