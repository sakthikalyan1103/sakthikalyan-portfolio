import React, { useRef, useEffect, useState } from 'react';
import { projects } from '../../data/portfolioData';
import './Projects.css';

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className={`project-card ${hovered ? 'project-card--hovered' : ''}`}
      style={{ '--card-color': project.color, '--card-bg': project.accentColor, '--delay': `${index * 0.15}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent bar */}
      <div className="project-card__bar" />

      <div className="project-card__inner">
        {/* Header */}
        <div className="project-card__header">
          <div className="project-card__icon-wrap">
            <span className="project-card__icon">{project.icon}</span>
          </div>
          <div className="project-card__meta">
            <span className="project-card__category">{project.category}</span>
            <h3 className="project-card__title">{project.title}</h3>
          </div>
        </div>

        {/* Short description */}
        <p className="project-card__short-desc">{project.shortDesc}</p>

        {/* Divider */}
        <div className="project-card__divider" />

        {/* Highlights */}
        <div className="project-card__highlights">
          <h4 className="project-card__highlights-label">What I did</h4>
          <ul className="project-card__highlights-list">
            {project.highlights.map((h, i) => (
              <li key={i}>
                <span className="project-card__bullet">▸</span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech tags */}
        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t} className="tag project-card__tag">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('projects--visible');
      }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className="container">
        <div className="projects__header">
          <span className="section-label">Projects</span>
          <h2 className="section-title">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="section-subtitle">
            Real applications I've worked on professionally — each one taught me
            something new.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
