import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCircleCheck,
  FaCircleInfo,
  FaCode,
  FaImages,
  FaLock,
  FaUserTie,
} from 'react-icons/fa6';
import ScreenshotGallery from './ScreenshotGallery';
import { getAdjacentProjects } from '../data/featuredProjects';
import { navigate, navigateToHomeSection, setPageMeta, resetPageMeta } from '../utils/router';
import './ProjectDetail.css';

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ProjectDetail({ project }) {
  const { prev, next } = project ? getAdjacentProjects(project.slug) : { prev: null, next: null };

  useEffect(() => {
    if (!project) {
      setPageMeta({
        title: 'Project Not Found — Vithusan Vijayakumar',
        description: 'The requested project detail page could not be found.',
      });
      return () => resetPageMeta();
    }

    setPageMeta({
      title: project.metaTitle || `${project.displayTitle} | Vithusan Vijayakumar`,
      description: project.metaDescription || project.summary,
      ogTitle: project.metaTitle || `${project.displayTitle} — Vithusan Vijayakumar`,
      ogDescription: project.metaDescription || project.summary,
    });

    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => resetPageMeta();
  }, [project]);

  const handleBackToProjects = (e) => {
    e.preventDefault();
    navigateToHomeSection('projects');
  };

  const handleProjectLink = (e, targetRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(targetRoute);
  };

  if (!project) {
    return (
      <section className="project-detail project-detail--not-found">
        <div className="container">
          <div className="glass-card pd-not-found">
            <span className="section-label">404</span>
            <h1 className="pd-title">Project Not Found</h1>
            <p className="pd-summary">
              The project you&apos;re looking for doesn&apos;t exist or may have moved.
            </p>
            <a
              href="/#projects"
              onClick={handleBackToProjects}
              className="btn btn-primary"
            >
              <FaArrowLeft size={14} aria-hidden="true" />
              <span>Back to Projects</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.article
      key={project.slug}
      className="project-detail"
      style={{ '--pd-accent': project.accent || 'var(--accent)' }}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        {/* Back Navigation */}
        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
          <a
            href="/#projects"
            onClick={handleBackToProjects}
            className="pd-back-link"
          >
            <FaArrowLeft size={13} aria-hidden="true" />
            <span>Back to Projects</span>
          </a>
        </nav>

        {/* Hero Section */}
        <header className="pd-hero">
          <div className="pd-hero__badges">
            <span className="section-label pd-hero__category">{project.category}</span>
            <span className="pd-hero__count">
              <FaImages size={12} aria-hidden="true" />
              <span>{project.screenCount} {project.screenCount === 1 ? 'Screenshot' : 'Screenshots'}</span>
            </span>
            {project.isPrivateUrl && (
              <span className="pd-hero__private">
                <FaLock size={11} aria-hidden="true" />
                <span>Restricted Admin Link</span>
              </span>
            )}
          </div>

          <h1 className="pd-title">{project.displayTitle}</h1>
          <p className="pd-subtitle">{project.subtitle}</p>
          <p className="pd-summary">{project.summary}</p>

          <div className="pd-hero__actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Visit Live Website</span>
                <FaArrowUpRightFromSquare size={13} aria-hidden="true" />
              </a>
            )}
            <a
              href="#gallery"
              className={`btn ${project.liveUrl ? 'btn-secondary' : 'btn-primary'}`}
            >
              <FaImages size={14} aria-hidden="true" />
              <span>Browse Gallery</span>
            </a>
          </div>
        </header>

        {/* Screenshot Gallery */}
        <motion.section
          id="gallery"
          className="pd-section pd-gallery-section"
          variants={sectionReveal}
          initial="hidden"
          animate="show"
          aria-labelledby="gallery-heading"
        >
          <div className="pd-section__header">
            <span className="pd-section__kicker">Visual Walkthrough</span>
            <h2 id="gallery-heading" className="pd-section__title">
              Application Screenshots
            </h2>
          </div>

          <ScreenshotGallery
            key={project.slug}
            items={project.gallery}
            layout={project.layout}
            projectTitle={project.displayTitle}
            accent={project.accent}
          />
        </motion.section>

        {/* Overview + Meta Grid */}
        <motion.section
          className="pd-section pd-overview-grid"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 'some' }}
        >
          {/* Overview */}
          <div className="glass-card pd-card pd-card--overview">
            <h2 className="pd-card__title">Project Overview</h2>
            <p className="pd-card__text">{project.overview}</p>
            {project.statusNote && (
              <div className="pd-callout" role="note">
                <FaCircleInfo size={15} className="pd-callout__icon" aria-hidden="true" />
                <p>{project.statusNote}</p>
              </div>
            )}
          </div>

          {/* Right column: Tech Stack + Role */}
          <div className="pd-side-stack">
            <div className="glass-card pd-card">
              <div className="pd-card__heading">
                <FaCode size={16} className="pd-card__icon" aria-hidden="true" />
                <h2 className="pd-card__title">Technology Stack</h2>
              </div>
              <div className="pd-tech-list">
                {project.technology.map((item) => (
                  <span key={item} className="tech-badge">
                    {item}
                  </span>
                ))}
              </div>
              {project.technologyNote && (
                <p className="pd-card__note">{project.technologyNote}</p>
              )}
            </div>

            <div className="glass-card pd-card">
              <div className="pd-card__heading">
                <FaUserTie size={16} className="pd-card__icon" aria-hidden="true" />
                <h2 className="pd-card__title">My Role &amp; Contribution</h2>
              </div>
              <p className="pd-card__text">{project.role}</p>
            </div>
          </div>
        </motion.section>

        {/* Key Features */}
        <motion.section
          className="pd-section"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 'some' }}
          aria-labelledby="features-heading"
        >
          <div className="glass-card pd-card pd-features-card">
            <div className="pd-section__header pd-section__header--left">
              <span className="pd-section__kicker">Capabilities</span>
              <h2 id="features-heading" className="pd-section__title">
                Key Features
              </h2>
            </div>

            <ul className="pd-features-grid">
              {project.features.map((feature) => (
                <li key={feature} className="pd-feature-item">
                  <FaCircleCheck size={15} className="pd-feature-item__icon" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Next / Previous Project Navigation */}
        <motion.nav
          className="pd-adjacent"
          aria-label="Browse other featured projects"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 'some' }}
        >
          {prev && (
            <a
              href={prev.route}
              onClick={(e) => handleProjectLink(e, prev.route)}
              className="glass-card pd-adjacent__card pd-adjacent__card--prev"
            >
              <span className="pd-adjacent__label">
                <FaArrowLeft size={12} aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <span className="pd-adjacent__title">{prev.displayTitle}</span>
              <span className="pd-adjacent__cat">{prev.category}</span>
            </a>
          )}

          {next && (
            <a
              href={next.route}
              onClick={(e) => handleProjectLink(e, next.route)}
              className="glass-card pd-adjacent__card pd-adjacent__card--next"
            >
              <span className="pd-adjacent__label">
                <span>Next Project</span>
                <FaArrowRight size={12} aria-hidden="true" />
              </span>
              <span className="pd-adjacent__title">{next.displayTitle}</span>
              <span className="pd-adjacent__cat">{next.category}</span>
            </a>
          )}
        </motion.nav>

        {/* Bottom Back Link */}
        <div className="pd-bottom-back">
          <a
            href="/#projects"
            onClick={handleBackToProjects}
            className="btn btn-secondary"
          >
            <FaArrowLeft size={13} aria-hidden="true" />
            <span>Back to All Projects</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
