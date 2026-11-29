import React, { useState, useEffect } from 'react';
import './App.css';
import pp from './pp.jpg';
import { cvData } from './data/cvData';
import ParticleNetwork from './components/ParticleNetwork';
import TelemetryWidget from './components/TelemetryWidget';
import ProjectModal from './components/ProjectModal';
import ProjectArtwork from './components/ProjectArtwork';

function App() {
  const [lang, setLang] = useState('tr'); // 'tr' | 'en'
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [simMode, setSimMode] = useState('siha');
  const [copiedField, setCopiedField] = useState(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = cvData[lang];
  const isTr = lang === 'tr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = isTr
      ? 'Hikmet Alanlı | Otonom Sistemler, Robotik & Yapay Zekâ Mühendisliği'
      : 'Hikmet Alanlı | Aerospace, AI & Robotics Engineering';
    const description = isTr
      ? 'Hikmet Alanlı mühendislik portföyü: TEKNOFEST Savaşan İHA (SİHA), İKA, bilgisayarlı görü, otonom sistemler ve yapay zekâ projeleri.'
      : 'Hikmet Alanlı engineering portfolio: TEKNOFEST Combat UAV (SİHA), UGV, computer vision, autonomous systems, and AI software engineering.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', isTr ? 'tr_TR' : 'en_US');
  }, [lang, isTr]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(contactForm.subject || 'Hikmet Alanlı Portföy İletişim');
    const mailBody = encodeURIComponent(
      `Gönderen: ${contactForm.name} (${contactForm.email})\n\nMesaj:\n${contactForm.message}`
    );
    window.location.href = `mailto:halanli025@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  };

  const handleOpenSimulatorFromModal = (mode) => {
    if (mode) setSimMode(mode);
    setSelectedProject(null);
    const el = document.getElementById('telemetry');
    el?.scrollIntoView?.({ behavior: 'smooth' });
  };

  const allProjects = t.projects.items;
  const filteredProjects = activeCategory === 'all'
    ? allProjects
    : allProjects.filter(p => p.category === activeCategory);

  return (
    <div className="app-root">
      <ParticleNetwork />

      {/* Glassmorphic Navbar */}
      <header className={`site-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" className="brand-logo">
            <span className="logo-bracket">[</span>
            <span className="logo-name">HIKMET ALANLI</span>
            <span className="logo-bracket">]</span>
          </a>

          <nav
            id="mobile-navigation"
            className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}
            aria-label={isTr ? 'Ana gezinme' : 'Main navigation'}
          >
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>{t.nav.projects}</a>
            <a href="#telemetry" onClick={() => setMobileMenuOpen(false)}>{t.nav.simulator}</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)}>{t.nav.experience}</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)}>{t.nav.skills}</a>
            <a href="#education" onClick={() => setMobileMenuOpen(false)}>{t.nav.profile}</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>{t.nav.contact}</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen(open => !open)}
              aria-label={mobileMenuOpen ? (isTr ? 'Menüyü kapat' : 'Close menu') : (isTr ? 'Menüyü aç' : 'Open menu')}
            >
              <span></span><span></span><span></span>
            </button>

            <div className="lang-toggle-group">
              <button
                type="button"
                className={`lang-btn ${lang === 'tr' ? 'active' : ''}`}
                onClick={() => setLang('tr')}
                title="Türkçe"
                aria-pressed={lang === 'tr'}
              >
                TR
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
                title="English"
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <a
              href={`${process.env.PUBLIC_URL || ''}/cv.pdf`}
              download="Hikmet_Alanli_CV.pdf"
              className="btn-nav-cv"
              aria-label={isTr ? 'CV PDF dosyasını indir' : 'Download CV PDF'}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{t.hero.actions.downloadCv}</span>
            </a>
          </div>
        </div>
      </header>

      <a className="skip-link" href="#main-content">{isTr ? 'Ana içeriğe geç' : 'Skip to main content'}</a>

      <main id="main-content" className="main-content">
        {/* HERO SECTION */}
        <section id="hero" className="hero-section">
          <div className="hero-grid">
            <div className="hero-text-col">
              <div className="status-pill">
                <span className="live-dot-pulse"></span>
                <span className="status-text font-mono">{t.hero.statusBadge}</span>
              </div>

              <h1 className="hero-title">{t.hero.name}</h1>

              <div className="hero-role-badge">
                <span className="role-cyan">{t.hero.title}</span>
              </div>

              <p className="hero-subheading font-mono">{t.hero.subheading}</p>

              <p className="hero-bio">{t.hero.bio}</p>

              <div className="hero-expertise-row" aria-label={isTr ? 'Uzmanlık Alanları' : 'Expertise Areas'}>
                {t.hero.expertiseAreas.map(area => (
                  <span key={area} className="expertise-pill font-mono">{area}</span>
                ))}
              </div>

              <div className="hero-cta-row">
                <a href="#projects" className="btn-primary">
                  <span>{t.hero.actions.projects}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>

                <a
                  href={`${process.env.PUBLIC_URL || ''}/cv.pdf`}
                  download="Hikmet_Alanli_CV.pdf"
                  className="btn-outline cv-btn-accent"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>{t.hero.actions.downloadCv}</span>
                </a>

                <a
                  href={t.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary hero-social-btn"
                  aria-label="GitHub"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.68 5.41-5.24 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a
                  href={t.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary hero-social-btn"
                  aria-label="LinkedIn"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="hero-avatar-col" id="about">
              <div className="avatar-frame-wrap">
                <div className="cyber-ring ring-outer"></div>
                <div className="cyber-ring ring-inner"></div>
                <div className="cyber-scanner-line"></div>
                <div className="avatar-img-container">
                  <img
                    src={pp}
                    alt="Hikmet Alanlı"
                    className="hero-avatar-img"
                  />
                </div>
              </div>
              <ProjectArtwork id="siha" lang={lang} compact showCaption={false} />
            </div>
          </div>
        </section>

        {/* FEATURED ENGINEERING PROJECTS */}
        <section id="projects" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow font-mono">{"// SYSTEMS & PROJECTS"}</span>
            <h2 className="section-title">{t.projects.title}</h2>
            <p className="section-subtitle">{t.projects.subtitle}</p>

            <div className="filter-pills-row">
              {t.projects.categories.map(cat => (
                <button
                  key={cat.key}
                  type="button"
                  className={`filter-btn ${activeCategory === cat.key ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map(proj => (
              <div
                key={proj.id}
                className="project-card"
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={`${isTr ? 'Proje ayrıntıları' : 'Project details'}: ${proj.title}`}
                onClick={() => setSelectedProject(proj)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedProject(proj);
                  }
                }}
              >
                <div className="proj-card-glow"></div>
                <ProjectArtwork id={proj.id} lang={lang} compact />
                <div className="proj-card-header">
                  <span className="proj-badge">{proj.badge}</span>
                  <span className="proj-cat font-mono">{proj.category}</span>
                </div>

                <h3 className="proj-title">{proj.title}</h3>
                <p className="proj-short-desc">{proj.shortDesc}</p>

                <div className="proj-tags-list">
                  {proj.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="tag-pill font-mono">{tag}</span>
                  ))}
                  {proj.tags.length > 4 && (
                    <span className="tag-pill font-mono">+{proj.tags.length - 4}</span>
                  )}
                </div>

                <div className="proj-card-footer">
                  <span className="btn-read-more">
                    {isTr ? 'Detayları İncele' : 'View project details'}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </span>
                  <span className="proj-arrow font-mono">↗</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE TELEMETRY & SITL SIMULATOR */}
        <section id="telemetry" className="section-block">
          <TelemetryWidget
            lang={lang}
            data={t}
            controlledMode={simMode}
            onModeChange={setSimMode}
          />
        </section>

        {/* EXPERIENCE & TEAM TIMELINE */}
        <section id="experience" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow font-mono">{"// EXPERIENCE TIMELINE"}</span>
            <h2 className="section-title">{t.experience.title}</h2>
            <p className="section-subtitle">{t.experience.subtitle}</p>
          </div>

          <div className="experience-timeline">
            {t.experience.items.map((item) => (
              <div key={item.id} className="timeline-item">
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                  <div className="marker-line"></div>
                </div>

                <div className="timeline-card">
                  <div className="card-top-bar">
                    <div className="company-info">
                      <span className="badge-type">{item.type}</span>
                      <h3 className="company-name">{item.company}</h3>
                      <h4 className="role-title">{item.role}</h4>
                    </div>

                    <div className="period-location font-mono">
                      <span className="period-badge">{item.period}</span>
                      <span className="loc-badge">{item.location}</span>
                    </div>
                  </div>

                  <ul className="highlights-list">
                    {item.highlights.map((h, i) => (
                      <li key={i}>
                        <span className="bullet-arrow">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="tech-chips-row">
                    {item.technologies.map(tech => (
                      <span key={tech} className="tech-chip font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS (CATEGORIZED CARDS, LINKED TO PROJECTS) */}
        <section id="skills" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow font-mono">{"// ENGINEERING STACK"}</span>
            <h2 className="section-title">{t.skills.title}</h2>
            <p className="section-subtitle">{t.skills.subtitle}</p>
          </div>

          <div className="skills-category-grid skills-four-col">
            {t.skills.categories.map(category => (
              <article className="skill-category-card" key={category.id}>
                <div className="category-header">
                  <span className="section-eyebrow font-mono">{category.id.toUpperCase()}</span>
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>

                <div className="skill-tags-list">
                  {category.items.map(skill => (
                    <div className="skill-item" key={skill.name}>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-tag-badge">{skill.note}</span>
                    </div>
                  ))}
                </div>

                <div className="skill-projects">
                  <span className="skill-projects-label">
                    {isTr ? 'İlişkili projeler' : 'Related projects'}
                  </span>
                  {category.projects.map(projectId => {
                    const project = allProjects.find(item => item.id === projectId);
                    return project ? (
                      <button
                        type="button"
                        className="skill-project-link"
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                      >
                        {project.title}
                      </button>
                    ) : null;
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION, COMPETITIONS, CERTIFICATES & TECHNICAL INTERESTS */}
        <section id="education" className="section-block education-section">
          <div className="section-header">
            <span className="section-eyebrow font-mono">{"// PROFILE & CREDENTIALS"}</span>
            <h2 className="section-title">{t.education.title}</h2>
            <p className="section-subtitle">{t.education.subtitle}</p>
          </div>

          <article className="education-card">
            <div>
              <span className="section-eyebrow font-mono">{t.education.university.period}</span>
              <h3>{t.education.university.name}</h3>
              <p>{t.education.university.degree}</p>
              <p>{t.education.university.location}</p>
              <p>{t.education.university.note}</p>
            </div>
            <div className="education-meta">
              <span className="gpa-chip">{t.education.university.gpa}</span>
              <div className="language-list">
                {t.education.languages.map(language => (
                  <span className="tech-chip" key={language.name}>{language.name} · {language.level}</span>
                ))}
              </div>
              <div className="reference-box">
                <span className="ref-box-label font-mono">{isTr ? 'REFERANS' : 'REFERENCE'}</span>
                <strong className="ref-box-name">{t.education.reference.name}</strong>
                <span className="ref-box-title">{t.education.reference.title}</span>
                <a className="ref-box-link font-mono" href={`mailto:${t.education.reference.email}`}>
                  {t.education.reference.email}
                </a>
              </div>
            </div>
          </article>

          <div className="credentials-grid credentials-three-col">
            <article className="credential-card">
              <span className="cred-badge font-mono">{isTr ? 'YARIŞMA & BAŞARILAR' : 'COMPETITIONS & ACHIEVEMENTS'}</span>
              <h3 className="cred-title">{isTr ? 'Otonom Araç & Savunma Yarışmaları' : 'Autonomous Vehicle & Defense Teams'}</h3>
              <ul className="cred-list">
                {t.education.competitions.map(comp => (
                  <li key={comp.title}>
                    <strong>{comp.title}</strong>
                    <span className="cred-org font-mono">{comp.org}</span>
                    <p>{comp.detail}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="credential-card">
              <span className="cred-badge badge-emerald font-mono">{isTr ? 'SERTİFİKA & DOĞRULAMA' : 'CERTIFICATES & CREDENTIALS'}</span>
              <h3 className="cred-title">{isTr ? 'Sertifikalar & Staj Kayıtları' : 'Certificates & Internship Records'}</h3>
              <ul className="cred-list">
                {t.education.certificates.map(cert => (
                  <li key={cert.title}>
                    <strong>{cert.title}</strong>
                    <span className="cred-org font-mono">{cert.issuer}</span>
                    <p>{cert.note}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="credential-card">
              <span className="cred-badge badge-purple font-mono">{isTr ? 'TEKNİK İLGİ ALANLARI' : 'TECHNICAL INTERESTS'}</span>
              <h3 className="cred-title">{isTr ? 'Araştırma & Mühendislik Odağı' : 'Engineering Focus Areas'}</h3>
              <div className="interests-cloud">
                {t.education.interests.map(interest => (
                  <span key={interest} className="interest-pill font-mono">{interest}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow font-mono">{"// CONNECT"}</span>
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="section-subtitle">{t.contact.subtitle}</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-col">
              <div className="contact-tile">
                <div className="tile-icon">📧</div>
                <div className="tile-content">
                  <span className="tile-label">{isTr ? 'E-Posta Adresi' : 'Email Address'}</span>
                  <a href={`mailto:${t.contact.email}`} className="tile-link font-mono">{t.contact.email}</a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyToClipboard(t.contact.email, 'email')}
                  title={isTr ? 'E-postayı kopyala' : 'Copy email'}
                  aria-label={isTr ? 'E-posta adresini kopyala' : 'Copy email address'}
                >
                  {copiedField === 'email' ? '✓' : '❐'}
                </button>
              </div>

              <div className="contact-tile">
                <div className="tile-icon">📱</div>
                <div className="tile-content">
                  <span className="tile-label">{isTr ? 'Telefon' : 'Phone'}</span>
                  <a href={`tel:${t.contact.phone.replace(/\s+/g, '')}`} className="tile-link font-mono">{t.contact.phone}</a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyToClipboard(t.contact.phone, 'phone')}
                  title={isTr ? 'Telefonu kopyala' : 'Copy phone'}
                  aria-label={isTr ? 'Telefon numarasını kopyala' : 'Copy phone number'}
                >
                  {copiedField === 'phone' ? '✓' : '❐'}
                </button>
              </div>

              <div className="contact-tile">
                <div className="tile-icon">📍</div>
                <div className="tile-content">
                  <span className="tile-label">{isTr ? 'Konum' : 'Location'}</span>
                  <span className="tile-text font-mono">{t.contact.location}</span>
                </div>
              </div>

              <div className="social-links-grid">
                <a
                  href={t.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.68 5.41-5.24 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a
                  href={t.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn linkedin-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="contact-form-col">
              <form onSubmit={handleFormSubmit} className="contact-form">
                <h3 className="form-heading">{t.contact.formTitle}</h3>

                <div className="form-group">
                  <input
                    type="text"
                    required
                    aria-label={t.contact.formNamePlaceholder}
                    placeholder={t.contact.formNamePlaceholder}
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    required
                    aria-label={t.contact.formEmailPlaceholder}
                    placeholder={t.contact.formEmailPlaceholder}
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    required
                    aria-label={t.contact.formSubjectPlaceholder}
                    placeholder={t.contact.formSubjectPlaceholder}
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <textarea
                    rows={4}
                    required
                    aria-label={t.contact.formMessagePlaceholder}
                    placeholder={t.contact.formMessagePlaceholder}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="btn-submit">
                  <span>{t.contact.formSubmit}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>

                {formSent && (
                  <div className="form-alert-success font-mono" role="status">
                    {isTr ? '✓ E-posta uygulamanız açılıyor… Teşekkürler.' : '✓ Opening your email app… Thank you.'}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-left">
            <span className="footer-logo font-mono">HIKMET ALANLI</span>
            <p className="footer-tagline">{t.footer.tagline}</p>
          </div>
          <div className="footer-right font-mono">
            <span>{t.footer.rights}</span>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
          onOpenSimulator={handleOpenSimulatorFromModal}
        />
      )}
    </div>
  );
}

export default App;
