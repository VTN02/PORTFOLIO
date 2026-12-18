import { motion } from 'framer-motion';
import { FaArrowRight, FaArrowUpRightFromSquare, FaImages, FaLock } from 'react-icons/fa6';
import { navigate } from '../utils/router';
import './FeaturedProjectCard.css';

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

export default function FeaturedProjectCard({ project, priority = false, index = 0 }) {
  const isPortrait = project.layout === 'portrait';
  const coverWidth = project.coverMeta?.width;
  const coverHeight = project.coverMeta?.height;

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
        href={project.route}
        onClick={handleOpenProject}
        className={`fp-card__media ${isPortrait ? 'fp-card__media--portrait' : 'fp-card__media--landscape'}`}
        aria-label={`View ${project.displayTitle} project details`}
      >
        <div className="fp-card__media-glow" aria-hidden="true" />
        <div className={`fp-card__frame ${isPortrait ? 'fp-card__frame--portrait' : 'fp-card__frame--landscape'}`}>
          <img
            src={project.cover}
            alt={project.cardCoverAlt || project.coverMeta?.alt || project.displayTitle}
            width={coverWidth}
            height={coverHeight}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="fp-card__image"
          />
        </div>

        <span
          className="fp-card__count"
          aria-label={`${project.screenCount} ${project.screenCount === 1 ? 'screenshot' : 'screenshots'}`}
        >
          <FaImages size={12} aria-hidden="true" />
          <span>{project.screenCount} {project.screenCount === 1 ? 'screen' : 'screens'}</span>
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
        <p className="fp-card__desc">{project.summary}</p>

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
