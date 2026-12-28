import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useHashRoute } from './lib/router';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { UpdatesPage } from './pages/UpdatesPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyBuilderPage } from './pages/PrivacyBuilderPage';
import { STUDIO_CONFIG } from './data/studio';

function resolveTitle(path: string, segments: string[]): string {
  if (path === '/') return `${STUDIO_CONFIG.name} — We Create Worlds. You Experience Them.`;
  switch (segments[0]) {
    case 'about':
      return `About Us — ${STUDIO_CONFIG.name}`;
    case 'announcements':
      return `Announcements — ${STUDIO_CONFIG.name}`;
    case 'updates':
      return `Updates — ${STUDIO_CONFIG.name}`;
    case 'events':
      return `Events — ${STUDIO_CONFIG.name}`;
    case 'contact':
      return `Contact Us — ${STUDIO_CONFIG.name}`;
    case 'privacy-builder':
      return `Android Game Policy Builder — ${STUDIO_CONFIG.name}`;
    default:
      return `${STUDIO_CONFIG.name} — We Create Worlds. You Experience Them.`;
  }
}

export default function App() {
  const { path, segments } = useHashRoute();

  useEffect(() => {
    document.title = resolveTitle(path, segments);
  }, [path, segments]);

  const renderPage = () => {
    if (path === '/') return <HomePage />;
    switch (segments[0]) {
      case 'about':
        return <AboutPage />;
      case 'announcements':
        return <AnnouncementsPage />;
      case 'updates':
        return <UpdatesPage />;
      case 'events':
        return <EventsPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy-builder':
        return <PrivacyBuilderPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070709] text-[#F4F4F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-[#C8102E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar currentPath={path} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
