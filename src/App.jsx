import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import './index.css';
import Loader from './components/Loader';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import CV from './components/CV';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { getFeaturedProjectBySlug } from './data/featuredProjects';
import { useRoute, parseRoute, resetPageMeta } from './utils/router';
import { trackWebsiteView } from './utils/viewTracker';

const ProjectDetail = lazy(() => import('./components/ProjectDetail'));
const ProfilePage = lazy(() => import('./components/ProfilePage'));
const PrivateAccessModal = lazy(() => import('./components/PrivateAccessModal'));



export default function App() {
  const route = useRoute();
  const isProjectPage = route.page === 'project';
  const isProfilePage = route.page === 'profile';
  const [privateOpen, setPrivateOpen] = useState(false);
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    return parseRoute(window.location.pathname).page === 'home';
  });

  useEffect(() => {
    trackWebsiteView();
  }, []);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, [loading]);

  // Handle hash scrolling when returning from a project detail page to a home section
  useEffect(() => {
    if (loading || route.page !== 'home') return;
    resetPageMeta();
    const hash = window.location.hash?.replace('#', '');
    if (hash) {
      const scrollTimer = setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(scrollTimer);
    }
  }, [loading, route.page]);

  useEffect(() => {
    let scrollTimeout;
    const onScroll = () => {
      document.body.classList.add('is-scrolling');
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        document.body.classList.remove('is-scrolling');
      }, 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const activeProject = isProjectPage ? getFeaturedProjectBySlug(route.slug) : null;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Layered backgrounds */}
          <div className="bg-grid" aria-hidden="true" />
          <ParticleBackground />

          {/* Navigation */}
          <Navbar onOpenPrivateAccess={() => setPrivateOpen(true)} />

          {/* Main content */}
          <main>
            {isProjectPage ? (
              <Suspense fallback={null}>
                <ProjectDetail key={`project-${route.slug}`} project={activeProject} />
              </Suspense>
            ) : isProfilePage ? (
              <Suspense fallback={null}>
                <ProfilePage key="profile-page" />
              </Suspense>
            ) : (
              <div key="home-page">
                <Hero />
                <About />
                <Projects />
                <CV />
                <Contact />
              </div>
            )}
          </main>

          <Footer />
          <WhatsAppFloat />
          <Suspense fallback={null}>
            <PrivateAccessModal open={privateOpen} onClose={() => setPrivateOpen(false)} />
          </Suspense>
          {/* Chatbot temporarily hidden — re-enable ./components/Chatbot when ready */}
          <Analytics />
        </>
      )}
    </MotionConfig>
  );
}
