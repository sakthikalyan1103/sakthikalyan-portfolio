import React, { useEffect, useRef } from 'react';
import { skills } from '../../data/portfolioData';
import { ReactIcon } from '../Icons/Icons';
import './Skills.css';

/*
 * TECH_ICONS — icon renderer per technology.
 * React & React Native use the official React atom SVG.
 * Others use emoji for simplicity (no extra deps needed).
 */
const TECH_ICONS = {
  HTML:           { render: () => <span>🌐</span>, color: '#e34f26' },
  CSS:            { render: () => <span>🎨</span>, color: '#1572b6' },
  JavaScript:     { render: () => <span style={{ fontWeight: 700, fontSize: 15, color: '#f7df1e', fontFamily: 'monospace' }}>JS</span>, color: '#f7df1e' },
  React:          { render: () => <ReactIcon size={20} color="#61DAFB" />, color: '#61dafb' },
  'React Native': { render: () => <ReactIcon size={20} color="#61DAFB" />, color: '#61dafb' },
  'Node.js':      { render: () => <span style={{ fontWeight: 700, fontSize: 13, color: '#339933', fontFamily: 'monospace' }}>Node</span>, color: '#339933' },
};

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('skills--visible');
      }),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section skills" ref={sectionRef}>
      <div className="container">
        <div className="skills__header">
          <span className="section-label">Tech Stack</span>
          <h2 className="section-title">
            Tools I work with
          </h2>
          <p className="section-subtitle">
            I keep my stack focused. Each technology here is something I've used
            in real projects — not just tutorials.
          </p>
        </div>

        <div className="skills__categories">
          {skills.map((cat, catIdx) => (
            <div
              key={cat.category}
              className="skills__category"
              style={{ '--cat-color': cat.color, '--delay': `${catIdx * 0.12}s` }}
            >
              <div className="skills__cat-header">
                <div className="skills__cat-icon">{cat.icon}</div>
                <div>
                  <h3 className="skills__cat-title">{cat.category}</h3>
                  <span className="skills__cat-count">
                    {cat.items.length} {cat.items.length === 1 ? 'technology' : 'technologies'}
                  </span>
                </div>
              </div>

              <div className="skills__items">
                {cat.items.map((skill, i) => {
                  const meta = TECH_ICONS[skill] || {
                    render: () => <span>🔧</span>,
                    color: cat.color,
                  };
                  return (
                    <div
                      key={skill}
                      className="skills__item"
                      style={{
                        '--skill-color': meta.color,
                        '--item-delay': `${catIdx * 0.12 + i * 0.08}s`,
                      }}
                    >
                      <div className="skills__item-icon">{meta.render()}</div>
                      <span className="skills__item-name">{skill}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Scrolling marquee */}
        <div className="skills__marquee-wrap">
          <div className="skills__marquee">
            {['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'Node.js', 'REST APIs', 'Git', 'VS Code', 'Mobile Dev', 'UI/UX', 'Performance'].map((t) => (
              <span key={t} className="skills__marquee-item">{t}</span>
            ))}
            {['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'Node.js', 'REST APIs', 'Git', 'VS Code', 'Mobile Dev', 'UI/UX', 'Performance'].map((t) => (
              <span key={`${t}-2`} className="skills__marquee-item">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
