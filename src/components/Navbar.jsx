import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRoute, navigate, navigateToHomeSection } from '../utils/router';
import './Navbar.css';

const LONG_PRESS_MS = 650;

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenPrivateAccess }) {
  const route = useRoute();
  const isProjectPage = route.page === 'project';
  const isProfilePage = route.page === 'profile';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActive] = useState('home');
  const currentActive = isProfilePage ? 'profile' : isProjectPage ? 'projects' : activeSection;
  const pressTimerRef = useRef(null);
  const longPressedRef = useRef(false);

  const clearLongPress = () => {
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  useEffect(() => () => clearLongPress(), []);

  const handleProfilePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    longPressedRef.current = false;
    clearLongPress();
    pressTimerRef.current = setTimeout(() => {
      longPressedRef.current = true;
      setMenuOpen(false);
      onOpenPrivateAccess?.();
    }, LONG_PRESS_MS);
  };

  const handleProfileContextMenu = (e) => {
    if (longPressedRef.current) {
      e.preventDefault();
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isProjectPage || isProfilePage) return;
      const sections = ['home', 'about', 'projects', 'cv', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY + 120 >= el.offsetTop) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isProjectPage, isProfilePage]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    navigateToHomeSection(id);
  };

  const handleProfileClick = (e) => {
    if (longPressedRef.current) {
      e.preventDefault();
      longPressedRef.current = false;
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    if (isProfilePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate('/profile');
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="navbar__inner">
          <a href="#home" className="navbar__logo" onClick={e => handleNavClick(e, '#home')}>
            <span className="logo-vtn">VTN</span>
            <span className="logo-v"> V</span>
          </a>

          <ul className="navbar__links">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '');
              const isActive = currentActive === id;
              return (
                <li key={href} className="navbar__item">
                  <motion.a
                    href={href}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    onClick={e => handleNavClick(e, href)}
                    whileTap={{ scale: 0.96 }}
                  >
                    <span className="navbar__link-text">{label}</span>
                    {isActive && (
                      <motion.div
                        className="navbar__active-pill"
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </motion.a>
                </li>
              );
            })}
          </ul>

          <div className="navbar__end-actions">
            <motion.a
              href="/profile"
              onClick={handleProfileClick}
              onPointerDown={handleProfilePointerDown}
              onPointerUp={clearLongPress}
              onPointerLeave={clearLongPress}
              onPointerCancel={clearLongPress}
              onContextMenu={handleProfileContextMenu}
              className={`navbar__profile-btn ${isProfilePage ? 'navbar__profile-btn--active' : ''}`}
              aria-label="Open profile summary page"
              aria-current={isProfilePage ? 'page' : undefined}
              title="Profile Summary"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
            >
              <img
                src="/profile-avatar.webp"
                alt="Vithusan Vijayakumar"
                width="36"
                height="36"
                className="navbar__profile-img"
              />
            </motion.a>

            <button
              className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="navbar__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="navbar__drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="drawer__logo">
                <span className="logo-vtn">VTN</span><span className="logo-v"> V</span>
              </div>
              <ul className="drawer__links">
                {NAV_LINKS.map(({ label, href }, i) => {
                  const isActive = currentActive === href.replace('#', '');
                  return (
                    <motion.li
                      key={href}
                      initial={{ x: 40, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <a
                        href={href}
                        className={`drawer__link ${isActive ? 'drawer__link--active' : ''}`}
                        onClick={e => handleNavClick(e, href)}
                      >
                        <span className="drawer__link-text">{label}</span>
                        {isActive && (
                          <motion.div
                            className="drawer__active-indicator"
                            layoutId="drawerActiveIndicator"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="drawer__links-profile-wrap">
                <a
                  href="/profile"
                  onClick={handleProfileClick}
                  onPointerDown={handleProfilePointerDown}
                  onPointerUp={clearLongPress}
                  onPointerLeave={clearLongPress}
                  onPointerCancel={clearLongPress}
                  onContextMenu={handleProfileContextMenu}
                  className={`drawer__profile-card ${isProfilePage ? 'drawer__profile-card--active' : ''}`}
                >
                  <img
                    src="/profile-avatar.webp"
                    alt="Vithusan Vijayakumar"
                    width="42"
                    height="42"
                    className="drawer__profile-img"
                  />
                  <div className="drawer__profile-text">
                    <strong>Vithusan V</strong>
                    <span>View Profile Summary</span>
                  </div>
                </a>
              </div>
              <a
                href="#contact"
                className="btn btn-primary drawer__cta"
                onClick={e => handleNavClick(e, '#contact')}
              >
                Hire Me
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
