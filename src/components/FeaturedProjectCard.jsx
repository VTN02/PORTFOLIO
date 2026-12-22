import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaChevronDown,
  FaImages,
  FaLock,
} from 'react-icons/fa6';
import { navigate } from '../utils/router';
import './FeaturedProjectCard.css';

const AUTOPLAY_MS = 2000;

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: (index % 2) * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const slideVariants = {
  enter: { x: '100%', opacity: 0.35 },
  center: { x: '0%', opacity: 1 },
  exit: { x: '-100%', opacity: 0.35 },
};

const slideTransition = {
  x: { type: 'tween', duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  opacity: { duration: 0.32, ease: 'easeOut' },
};

export default function FeaturedProjectCard({ project, priority = false, index = 0 }) {
  const isPortrait = project.layout === 'portrait';
  const prefersReducedMotion = useReducedMotion();
  const mediaRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(priority);
  const [isHovered, setIsHovered] = useState(false);
  const [descOpen, setDescOpen] = useState(false);
  const descPanelId = `fp-desc-${project.slug}`;

  // Order slides starting with the configured cover image
  const slides = useMemo(() => {
    const gallery = project.gallery || [];
    if (gallery.length === 0) return [];
    const coverIdx = gallery.findIndex((item) => item.src === project.cover);
    if (coverIdx <= 0) return gallery;
    return [gallery[coverIdx], ...gallery.slice(0, coverIdx), ...gallery.slice(coverIdx + 1)];
  }, [project.cover, project.gallery]);

  const totalSlides = slides.length;
  const currentSlide = slides[activeIndex] || project.coverMeta;

  // Only cycle & preload when card is in view (saves bandwidth and CPU)
  useEffect(() => {
    const el = mediaRef.current;
    if (!el || totalSlides <= 1 || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [totalSlides]);

  // Preload next image so each 2s transition is instant and smooth
  useEffect(() => {
    if (!isVisible || totalSlides <= 1 || typeof window === 'undefined') return;
    const nextSrc = slides[(activeIndex + 1) % totalSlides]?.src;
    if (!nextSrc) return;
    const img = new window.Image();
    img.decoding = 'async';
    img.src = nextSrc;
  }, [isVisible, activeIndex, slides, totalSlides]);

  // Auto-advance every 2s when visible, not hovered, tab active, and motion allowed
  useEffect(() => {
    if (!isVisible || isHovered || prefersReducedMotion || totalSlides <= 1) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isVisible, isHovered, prefersReducedMotion, totalSlides]);

  const handleOpenProject = (e) => {
    // Allow modified clicks (open in new tab) to use the real href
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(project.route);
  };

  return (
    <motion.article
      className="fp-card glass-card"
      style={{ '--fp-accent': project.accent || 'var(--accent)' }}
      custom={index}
      variants={cardVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
      whileHover={{ y: -6 }}
    >
      <a
        ref={mediaRef}
        href={project.route}
        onClick={handleOpenProject}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fp-card__media ${isPortrait ? 'fp-card__media--portrait' : 'fp-card__media--landscape'}`}
        aria-label={`View ${project.displayTitle} project details`}
      >
        <div className="fp-card__media-glow" aria-hidden="true" />
        <div
          className={`fp-card__frame ${isPortrait ? 'fp-card__frame--portrait' : 'fp-card__frame--landscape'}`}
          style={
            !isPortrait && project.coverMeta?.width && project.coverMeta?.height
              ? { aspectRatio: `${project.coverMeta.width} / ${project.coverMeta.height}` }
              : isPortrait && project.coverMeta?.width && project.coverMeta?.height
                ? { aspectRatio: `${project.coverMeta.width} / ${project.coverMeta.height}` }
                : undefined
          }
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={currentSlide?.src}
              src={currentSlide?.src}
              alt={
                activeIndex === 0
                  ? project.cardCoverAlt || currentSlide?.alt || project.displayTitle
                  : currentSlide?.alt || currentSlide?.caption || project.displayTitle
              }
              width={currentSlide?.width}
              height={currentSlide?.height}
              loading={priority && activeIndex === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority && activeIndex === 0 ? 'high' : 'auto'}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="fp-card__image"
            />
          </AnimatePresence>
        </div>

        <span
          className="fp-card__count"
          aria-label={`${project.screenCount} ${project.screenCount === 1 ? 'screenshot' : 'screenshots'}`}
        >
          <FaImages size={12} aria-hidden="true" />
          <span>
            {totalSlides > 1
              ? `${activeIndex + 1} / ${project.screenCount}`
              : '1 screen'}
          </span>
        </span>
      </a>

      <div className="fp-card__body">
        <div className="fp-card__meta">
          <span className="fp-card__category">{project.category}</span>
          {project.isPrivateUrl && (
            <span className="fp-card__badge-private" title="Admin URL kept private until access is verified">
              <FaLock size={10} aria-hidden="true" />
              <span>Private Link</span>
            </span>
          )}
        </div>

        <h3 className="fp-card__title">
          <a href={project.route} onClick={handleOpenProject} className="fp-card__title-link">
            {project.displayTitle}
          </a>
        </h3>
        <p className="fp-card__subtitle">{project.subtitle}</p>

        {/* Animated Project Description Dropdown */}
        <div className="fp-card__accordion">
          <button
            type="button"
            className={`fp-card__desc-toggle ${descOpen ? 'fp-card__desc-toggle--open' : ''}`}
            onClick={() => setDescOpen((prev) => !prev)}
            aria-expanded={descOpen}
            aria-controls={descPanelId}
          >
            <span>{descOpen ? 'Hide description' : 'Project description'}</span>
            <motion.span
              className="fp-card__chevron"
              animate={{ rotate: descOpen ? 180 : 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              aria-hidden="true"
            >
              <FaChevronDown size={12} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {descOpen && (
              <motion.div
                id={descPanelId}
                className="fp-card__desc-panel"
                initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.22, ease: 'easeOut' },
                      }
                }
              >
                <motion.p
                  className="fp-card__desc"
                  initial={prefersReducedMotion ? false : { y: -6 }}
                  animate={{ y: 0 }}
                  exit={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {project.summary}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="fp-card__tech" aria-label="Observed technologies">
          {project.technology.map((tag) => (
            <span key={tag} className="tech-badge fp-card__tech-badge">
              {tag}
            </span>
          ))}
        </div>

        <div className="fp-card__actions">
          <a
            href={project.route}
            onClick={handleOpenProject}
            className="btn btn-primary fp-card__btn"
          >
            <span>View Project</span>
            <FaArrowRight size={13} aria-hidden="true" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary fp-card__btn"
            >
              <span>Live Website</span>
              <FaArrowUpRightFromSquare size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
