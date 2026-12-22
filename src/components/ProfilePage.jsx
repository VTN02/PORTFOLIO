import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaAward,
  FaBuildingColumns,
  FaCode,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLocationDot,
  FaThumbtack,
  FaWhatsapp,
} from 'react-icons/fa6';
import { FEATURED_PROJECTS } from '../data/featuredProjects';
import { navigate, navigateToHomeSection, setPageMeta, resetPageMeta } from '../utils/router';
import './ProfilePage.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const CORE_CHIPS = ['Next.js', 'Flutter', 'TypeScript', 'Supabase', 'Dart', 'React'];

const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Dart', 'C', 'SQL'],
  },
  {
    category: 'Web Development',
    items: ['HTML/CSS', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    category: 'Backend & Cloud',
    items: ['Node.js', 'Spring Boot', 'REST APIs', 'WebSockets', 'Supabase (PostgreSQL)', 'MySQL', 'MongoDB', 'Cloudflare R2', 'Vercel'],
  },
  {
    category: 'Mobile Development',
    items: ['Flutter', 'Riverpod', 'Provider', 'Drift/SQLite'],
  },
  {
    category: 'AI/ML & Data Science',
    items: ['Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'Google Colab'],
  },
  {
    category: 'Practices & Tools',
    items: ['Git', 'GitHub', 'Clean Architecture', 'CI/CD', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Cursor'],
  },
];

const PINNED_SLUGS = ['pickone', 'myday-mobile', 'pickone-admin', 'haveitall'];

const BANNER_PROJECTS = [
  {
    name: 'PickOne.lk',
    tag: 'Marketplace',
    logo: '/images/logos/pickone.webp',
    href: 'https://pickone.lk/',
    external: true,
    accent: '#FF2542',
  },
  {
    name: 'Haveitall.lk',
    tag: 'E-commerce',
    logo: '/images/logos/haveitall.webp',
    href: 'https://haveitall.lk/',
    external: true,
    accent: '#0D8EAA',
  },
  {
    name: 'MyDay',
    tag: 'Mobile App',
    logo: '/images/logos/myday.webp',
    href: '/projects/myday-mobile',
    external: false,
    accent: '#1688DB',
  },
];

const CONTACT_ITEMS = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'vijayakumarvithusan2912@gmail.com',
    href: 'mailto:vijayakumarvithusan2912@gmail.com',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp / Mobile',
    value: '+94 77 453 4056',
    href: 'https://wa.me/94774534056',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/vithusan-vijayakumar',
    href: 'https://www.linkedin.com/in/vithusan-vijayakumar/',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/VTN02',
    href: 'https://github.com/VTN02',
  },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setPageMeta({
      title: 'Profile — Vithusan Vijayakumar | Software Engineering & Full-Stack',
      description:
        'Summary profile of Vithusan Vijayakumar, Software Engineering undergraduate at SLIIT building full-stack web platforms and cross-platform mobile apps.',
      ogTitle: 'Vithusan Vijayakumar — Profile Summary',
      ogDescription:
        'Software Engineering undergraduate, Full-Stack & Mobile App Developer at SLIIT.',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => resetPageMeta();
  }, []);

  const pinnedProjects = PINNED_SLUGS.map((slug) =>
    FEATURED_PROJECTS.find((p) => p.slug === slug)
  ).filter(Boolean);

  const mobileAppsCount = FEATURED_PROJECTS.filter((p) =>
    p.layout === 'portrait'
  ).length;

  const handleOpenProject = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  const handleBackHome = (e) => {
    e.preventDefault();
    navigateToHomeSection('home');
  };

  const handleContactSection = (e) => {
    e.preventDefault();
    navigateToHomeSection('contact');
  };

  return (
    <motion.article
      className="profile-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        <div className="profile-topbar">
          <a href="/#home" onClick={handleBackHome} className="profile-back-link">
            <FaArrowLeft size={13} aria-hidden="true" />
            <span>Back to Home</span>
          </a>
        </div>

        {/* Facebook-style Profile Header Card */}
        <section className="profile-shell glass-card" aria-label="Profile header">
          {/* Full-Bleed Seamless Main Projects Banner */}
          <div className="profile-cover" aria-label="Main featured projects banner">
            <div className="profile-cover__grid" aria-hidden="true" />
            <div className="profile-cover__panels">
              {BANNER_PROJECTS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={item.external ? undefined : (e) => handleOpenProject(e, item.href)}
                  className="profile-banner-panel"
                  style={{ '--banner-accent': item.accent }}
                  aria-label={
                    item.external
                      ? `Visit ${item.name} website`
                      : `Open ${item.name} project`
                  }
                >
                  <span className="profile-banner-panel__glow" aria-hidden="true" />
                  <img
                    src={item.logo}
                    alt={`${item.name} logo`}
                    loading="eager"
                    decoding="async"
                    className="profile-banner-panel__logo"
                  />
                  <div className="profile-banner-panel__text">
                    <strong>{item.name}</strong>
                    <span>{item.tag}</span>
                  </div>
                </a>
              ))}
            </div>
            <div className="profile-cover__fade" aria-hidden="true" />
          </div>

          {/* Avatar + Identity + Actions */}
          <div className="profile-identity">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar-ring">
                <img
                  src="/profile-avatar.webp"
                  alt="Vithusan Vijayakumar"
                  width="148"
                  height="148"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="profile-avatar"
                />
              </div>
              <span
                className="profile-status-dot"
                title="Open to internships & collaborations"
                aria-label="Open to internships and collaborations"
              />
            </div>

            <div className="profile-meta">
              <h1 className="profile-name">Vithusan Vijayakumar</h1>
              <p className="profile-headline">
                Software Engineering Undergraduate &middot; Full-Stack &amp; Mobile App Developer
              </p>
              <p className="profile-submeta">
                <span>SLIIT</span>
                <span aria-hidden="true">&bull;</span>
                <span>Colombo, Sri Lanka</span>
              </p>
            </div>

            <div className="profile-actions">
              <a
                href="/cv.pdf"
                download="Vithusan_Vijayakumar_CV_FullStack.pdf"
                className="btn btn-primary profile-action-btn"
              >
                <FaDownload size={13} aria-hidden="true" />
                <span>Download CV</span>
              </a>
              <a
                href="/#contact"
                onClick={handleContactSection}
                className="btn btn-secondary profile-action-btn"
              >
                <span>Contact Me</span>
              </a>
              <div className="profile-socials">
                <a
                  href="https://www.linkedin.com/in/vithusan-vijayakumar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-social-btn"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={15} />
                </a>
                <a
                  href="https://github.com/VTN02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-social-btn"
                  aria-label="GitHub"
                >
                  <FaGithub size={15} />
                </a>
                <a
                  href="mailto:vijayakumarvithusan2912@gmail.com"
                  className="profile-social-btn"
                  aria-label="Email"
                >
                  <FaEnvelope size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Horizontal Tab Bar */}
          <div className="profile-tabs" role="tablist" aria-label="Profile sections">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`profile-tab ${isActive ? 'profile-tab--active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      className="profile-tab__indicator"
                      layoutId="profileTabUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.section
              key="overview"
              className="profile-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {/* Left Intro Sidebar */}
              <aside className="profile-intro glass-card" aria-label="Intro summary">
                <h2 className="profile-card-title">Intro</h2>
                <p className="profile-intro__bio">
                  Building production full-stack web platforms and offline-first mobile applications with clean architecture.
                </p>

                <ul className="profile-intro__list">
                  <li>
                    <FaGraduationCap size={15} className="profile-intro__icon" aria-hidden="true" />
                    <span>BSc (Hons) IT &mdash; Software Engineering</span>
                  </li>
                  <li>
                    <FaBuildingColumns size={14} className="profile-intro__icon" aria-hidden="true" />
                    <span>SLIIT &middot; 3rd Year, 1st Semester</span>
                  </li>
                  <li>
                    <FaAward size={15} className="profile-intro__icon" aria-hidden="true" />
                    <span>AI/ML Stage 1 Certified (2025)</span>
                  </li>
                  <li>
                    <FaLocationDot size={15} className="profile-intro__icon" aria-hidden="true" />
                    <span>Colombo, Sri Lanka</span>
                  </li>
                </ul>

                <div className="profile-stats">
                  <div className="profile-stat">
                    <strong>{FEATURED_PROJECTS.length}</strong>
                    <span>Featured</span>
                  </div>
                  <div className="profile-stat">
                    <strong>{mobileAppsCount}</strong>
                    <span>Mobile Apps</span>
                  </div>
                  <div className="profile-stat">
                    <strong>2025</strong>
                    <span>Certified</span>
                  </div>
                </div>

                <div className="profile-intro__chips">
                  {CORE_CHIPS.map((chip) => (
                    <span key={chip} className="tech-badge profile-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </aside>

              {/* Right Pinned Highlights Feed */}
              <div className="profile-feed">
                {pinnedProjects.map((project, idx) => (
                  <article
                    key={project.slug}
                    className="profile-post glass-card"
                    style={{ '--post-accent': project.accent || 'var(--accent)' }}
                  >
                    <a
                      href={project.route}
                      onClick={(e) => handleOpenProject(e, project.route)}
                      className={`profile-post__media ${
                        project.layout === 'portrait'
                          ? 'profile-post__media--portrait'
                          : 'profile-post__media--landscape'
                      }`}
                      aria-label={`View ${project.displayTitle}`}
                    >
                      <img
                        src={project.cover}
                        alt={project.cardCoverAlt || project.displayTitle}
                        width={project.coverMeta?.width}
                        height={project.coverMeta?.height}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="profile-post__img"
                      />
                    </a>

                    <div className="profile-post__body">
                      {idx === 0 && (
                        <span className="profile-post__pin">
                          <FaThumbtack size={10} aria-hidden="true" />
                          <span>Pinned Highlight</span>
                        </span>
                      )}
                      <h3 className="profile-post__title">
                        <a
                          href={project.route}
                          onClick={(e) => handleOpenProject(e, project.route)}
                        >
                          {project.displayTitle}
                        </a>
                      </h3>
                      <p className="profile-post__desc">{project.summary}</p>
                      <div className="profile-post__footer">
                        <div className="profile-post__tags">
                          {project.technology.slice(0, 3).map((tag) => (
                            <span key={tag} className="tech-badge profile-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <a
                          href={project.route}
                          onClick={(e) => handleOpenProject(e, project.route)}
                          className="profile-post__link"
                        >
                          <span>View Project</span>
                          <FaArrowRight size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}

                <button
                  type="button"
                  className="btn btn-secondary profile-view-all-btn"
                  onClick={() => setActiveTab('projects')}
                >
                  <span>See all {FEATURED_PROJECTS.length} featured projects</span>
                  <FaArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </motion.section>
          )}

          {activeTab === 'projects' && (
            <motion.section
              key="projects"
              className="profile-projects-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {FEATURED_PROJECTS.map((project) => (
                <article
                  key={project.slug}
                  className="profile-post profile-post--compact glass-card"
                  style={{ '--post-accent': project.accent || 'var(--accent)' }}
                >
                  <a
                    href={project.route}
                    onClick={(e) => handleOpenProject(e, project.route)}
                    className={`profile-post__media profile-post__media--compact ${
                      project.layout === 'portrait'
                        ? 'profile-post__media--portrait'
                        : 'profile-post__media--landscape'
                    }`}
                  >
                    <img
                      src={project.cover}
                      alt={project.cardCoverAlt || project.displayTitle}
                      loading="lazy"
                      decoding="async"
                      className="profile-post__img"
                    />
                  </a>
                  <div className="profile-post__body">
                    <span className="profile-post__cat">{project.category}</span>
                    <h3 className="profile-post__title">
                      <a
                        href={project.route}
                        onClick={(e) => handleOpenProject(e, project.route)}
                      >
                        {project.displayTitle}
                      </a>
                    </h3>
                    <p className="profile-post__desc">{project.summary}</p>
                    <div className="profile-post__footer">
                      <a
                        href={project.route}
                        onClick={(e) => handleOpenProject(e, project.route)}
                        className="profile-post__link"
                      >
                        <span>View Project</span>
                        <FaArrowRight size={12} aria-hidden="true" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="profile-post__live"
                        >
                          <span>Live</span>
                          <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </motion.section>
          )}

          {activeTab === 'skills' && (
            <motion.section
              key="skills"
              className="profile-skills-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="profile-skill-card glass-card">
                  <h2 className="profile-card-title profile-skill-card__title">
                    <FaCode size={14} className="profile-intro__icon" aria-hidden="true" />
                    <span>{group.category}</span>
                  </h2>
                  <div className="profile-intro__chips">
                    {group.items.map((item) => (
                      <span key={item} className="tech-badge profile-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.section>
          )}

          {activeTab === 'education' && (
            <motion.section
              key="education"
              className="profile-edu-stack"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="profile-edu-card glass-card">
                <div className="profile-edu-card__head">
                  <div>
                    <h2 className="profile-card-title">BSc (Hons) in Information Technology</h2>
                    <p className="profile-edu-card__org">
                      Sri Lanka Institute of Information Technology (SLIIT)
                    </p>
                  </div>
                  <span className="profile-edu-card__year">2023 &ndash; Present</span>
                </div>
                <p className="profile-post__desc">
                  Specialization in Software Engineering (3rd Year, 1st Semester). Focus areas: Software Engineering, Algorithms, Data Structures, Full-Stack Development, and Cross-Platform Mobile Engineering.
                </p>
              </div>

              <div className="profile-edu-card glass-card">
                <div className="profile-edu-card__head">
                  <div>
                    <h2 className="profile-card-title">AI/ML Engineer &mdash; Stage 1</h2>
                    <p className="profile-edu-card__org">
                      Sri Lanka Institute of Information Technology (SLIIT)
                    </p>
                  </div>
                  <span className="profile-edu-card__year">2025</span>
                </div>
                <p className="profile-post__desc">
                  Covered data analysis, Python programming, machine learning algorithms, model training, and AI applications.
                </p>
                <a
                  href="https://code.sliit.org/certificates/4ekqodab53"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary profile-action-btn"
                  style={{ marginTop: '1rem' }}
                >
                  <span>View Credential</span>
                  <FaArrowUpRightFromSquare size={12} aria-hidden="true" />
                </a>
              </div>

              <div className="profile-edu-card glass-card">
                <h2 className="profile-card-title">Career Objective</h2>
                <p className="profile-post__desc" style={{ marginTop: '0.5rem' }}>
                  To gain practical experience through internships and collaborative projects in software engineering, while contributing to reliable, scalable solutions to real-world problems.
                </p>
              </div>
            </motion.section>
          )}

          {activeTab === 'contact' && (
            <motion.section
              key="contact"
              className="profile-contact-wrap"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="profile-contact-grid">
                {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="profile-contact-card glass-card"
                  >
                    <span className="profile-contact-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div className="profile-contact-card__text">
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </div>
                  </a>
                ))}
              </div>
              <div className="profile-contact-cta">
                <a
                  href="/#contact"
                  onClick={handleContactSection}
                  className="btn btn-primary"
                >
                  <span>Open Contact Form</span>
                  <FaArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
