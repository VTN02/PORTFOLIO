import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRoute, navigateToHomeSection } from '../utils/router';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const route = useRoute();
  const isProjectPage = route.page === 'project';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActive] = useState('home');
  const currentActive = isProjectPage ? 'projects' : activeSection;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isProjectPage) return;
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
  }, [isProjectPage]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    navigateToHomeSection(id);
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

          <a
            href="#contact"
            className="navbar__cta btn btn-primary"
            onClick={e => handleNavClick(e, '#contact')}
          >
            Hire Me
          </a>

          <button
            className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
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
