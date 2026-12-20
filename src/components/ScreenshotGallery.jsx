import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaPause,
  FaPlay,
  FaXmark,
} from 'react-icons/fa6';
import './ScreenshotGallery.css';

const SWIPE_THRESHOLD = 45;
const DEFAULT_AUTOPLAY_MS = 2000;

export default function ScreenshotGallery({
  items = [],
  layout = 'landscape',
  projectTitle = 'Project',
  accent = '#6366f1',
  autoPlayInterval = DEFAULT_AUTOPLAY_MS,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const thumbRefs = useRef([]);
  const expandButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const hasMountedRef = useRef(false);

  const total = items.length;
  const current = items[activeIndex];
  const isPortrait = layout === 'portrait';

  const goTo = useCallback(
    (nextIndex) => {
      if (total <= 1) return;
      const wrapped = (nextIndex + total) % total;
      if (wrapped === activeIndex) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, total]
  );

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Preload next & previous images so transitions have zero fetch/decode delay
  useEffect(() => {
    if (total <= 1 || typeof window === 'undefined') return;
    const preloadIndexes = [(activeIndex + 1) % total, (activeIndex - 1 + total) % total];
    preloadIndexes.forEach((idx) => {
      const src = items[idx]?.src;
      if (!src) return;
      const img = new window.Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, [activeIndex, items, total]);

  // Keep active thumbnail visible in horizontal strip (skip initial mount to avoid page scroll jump)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const activeThumb = thumbRefs.current[activeIndex];
    const thumbContainer = activeThumb?.parentElement;
    if (activeThumb && thumbContainer) {
      const targetLeft =
        activeThumb.offsetLeft - thumbContainer.clientWidth / 2 + activeThumb.clientWidth / 2;
      thumbContainer.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  }, [activeIndex]);

  // Auto-advance screenshot every 2 seconds (pauses on hover, lightbox, hidden tab, or manual pause)
  useEffect(() => {
    if (!isPlaying || isPausedByHover || lightboxOpen || total <= 1 || autoPlayInterval <= 0) {
      return;
    }
    const timer = setInterval(() => {
      if (document.hidden) return;
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPlaying, isPausedByHover, lightboxOpen, total, autoPlayInterval, activeIndex]);

  // Lightbox keyboard handling & scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    const expandBtn = expandButtonRef.current;
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      expandBtn?.focus();
    };
  }, [lightboxOpen, goNext, goPrev]);

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Ignore vertical scrolls
    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  if (!current) return null;

  // Compute native aspect ratio so containers never distort or crop
  const stageAspect =
    current.width && current.height ? `${current.width} / ${current.height}` : undefined;

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0.35,
    }),
    center: {
      x: '0%',
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0.35,
    }),
  };

  const slideTransition = {
    x: { type: 'tween', duration: 0.42, ease: [0.22, 1, 0.36, 1] },
    opacity: { duration: 0.32, ease: 'easeOut' },
  };

  return (
    <div
      className={`gallery ${isPortrait ? 'gallery--portrait' : 'gallery--landscape'}`}
      style={{ '--gallery-accent': accent }}
      role="region"
      aria-label={`${projectTitle} screenshot gallery`}
      aria-roledescription="carousel"
    >
      {/* Top bar: counter + controls */}
      <div className="gallery__toolbar">
        <div className="gallery__counter" aria-live="polite" aria-atomic="true">
          <span className="gallery__counter-current">{activeIndex + 1}</span>
          <span className="gallery__counter-sep">/</span>
          <span className="gallery__counter-total">{total}</span>
          <span className="gallery__counter-label">screens</span>
        </div>

        <div className="gallery__toolbar-actions">
          {total > 1 && (
            <button
              type="button"
              className={`gallery__autoplay-btn ${isPlaying ? 'gallery__autoplay-btn--playing' : ''}`}
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
            >
              {isPlaying ? (
                <>
                  <FaPause size={11} aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <FaPlay size={11} aria-hidden="true" />
                  <span>Auto</span>
                </>
              )}
            </button>
          )}

          <button
            ref={expandButtonRef}
            type="button"
            className="gallery__expand-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open ${current.caption} in fullscreen`}
          >
            <FaExpand size={13} aria-hidden="true" />
            <span>Fullscreen</span>
          </button>
        </div>
      </div>

      {/* Main Stage (one screenshot at a time) */}
      <div
        className={`gallery__stage-wrap ${isPortrait ? 'gallery__stage-wrap--portrait' : 'gallery__stage-wrap--landscape'}`}
        onKeyDown={handleStageKeyDown}
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        tabIndex={0}
        aria-label="Use left and right arrow keys to navigate screenshots"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {total > 1 && (
          <button
            type="button"
            className="gallery__nav-btn gallery__nav-btn--prev"
            onClick={goPrev}
            aria-label="Previous screenshot"
          >
            <FaChevronLeft size={16} aria-hidden="true" />
          </button>
        )}

        <div
          className={`gallery__stage ${isPortrait ? 'gallery__stage--portrait' : 'gallery__stage--landscape'}`}
          style={{
            '--stage-aspect': stageAspect || (isPortrait ? '9 / 19.5' : '16 / 10'),
          }}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.button
              key={current.src}
              type="button"
              className="gallery__slide-btn"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              onClick={() => setLightboxOpen(true)}
              aria-label={`Enlarge screenshot: ${current.caption}`}
            >
              <img
                src={current.src}
                alt={current.alt || current.caption}
                width={current.width}
                height={current.height}
                loading="eager"
                decoding="async"
                className="gallery__image"
              />
            </motion.button>
          </AnimatePresence>
        </div>

        {total > 1 && (
          <button
            type="button"
            className="gallery__nav-btn gallery__nav-btn--next"
            onClick={goNext}
            aria-label="Next screenshot"
          >
            <FaChevronRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="gallery__caption-bar">
        <p className="gallery__caption">{current.caption}</p>
        <span className="gallery__hint">
          {total > 1
            ? 'Click image to enlarge • Swipe or use arrow keys'
            : 'Click image to enlarge'}
        </span>
      </div>

      {/* Horizontal Thumbnail Strip */}
      {total > 1 && (
        <div className="gallery__thumbs" role="tablist" aria-label="Screenshot thumbnails">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.src}
                ref={(el) => {
                  thumbRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View screenshot ${index + 1}: ${item.caption}`}
                className={`gallery__thumb ${isActive ? 'gallery__thumb--active' : ''} ${isPortrait ? 'gallery__thumb--portrait' : 'gallery__thumb--landscape'}`}
                onClick={() => goTo(index)}
              >
                <img
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="gallery__thumb-img"
                />
                <span className="gallery__thumb-index">{index + 1}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                className="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={`${projectTitle} screenshot viewer — ${activeIndex + 1} of ${total}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setLightboxOpen(false);
                }}
              >
                <div className="lightbox__header">
                  <div className="lightbox__meta">
                    <span className="lightbox__title">{projectTitle}</span>
                    <span className="lightbox__counter">
                      {activeIndex + 1} / {total}
                    </span>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="lightbox__close"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close fullscreen preview"
                  >
                    <FaXmark size={20} aria-hidden="true" />
                  </button>
                </div>

                <div
                  className="lightbox__body"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setLightboxOpen(false);
                  }}
                >
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--prev"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                  >
                    <FaChevronLeft size={20} aria-hidden="true" />
                  </button>

                  <motion.div
                    className="lightbox__image-wrap"
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.96, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <AnimatePresence initial={false} custom={direction}>
                      <motion.img
                        key={current.src}
                        src={current.src}
                        alt={current.alt || current.caption}
                        width={current.width}
                        height={current.height}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={slideTransition}
                        className="lightbox__image"
                      />
                    </AnimatePresence>
                  </motion.div>

                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--next"
                    onClick={goNext}
                    aria-label="Next screenshot"
                  >
                    <FaChevronRight size={20} aria-hidden="true" />
                  </button>
                </div>

                <div className="lightbox__footer">
                  <p className="lightbox__caption">{current.caption}</p>
                  <p className="lightbox__kbd-hint">
                    Use &larr; &rarr; arrow keys to switch &bull; Esc to close
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
