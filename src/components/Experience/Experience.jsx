import React, { useRef, useEffect } from 'react';
import { timeline } from '../../data/portfolioData';
import './Experience.css';

const TYPE_CONFIG = {
  start:   { dot: '🚀', color: '#10b981' },
  project: { dot: '📱', color: '#6366f1' },
  current: { dot: '⭐', color: '#f59e0b' },
};

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('experience--visible');
      }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section experience" ref={sectionRef}>
      <div className="container">
        <div className="experience__header">
          <span className="section-label">Career Timeline</span>
          <h2 className="section-title">
            My Journey <span className="gradient-text">So Far</span>
          </h2>
          <p className="section-subtitle">
            From training in late 2024 to shipping features across multiple live products —
            here's how my journey has unfolded.
          </p>
        </div>

        <div className="experience__timeline">
          {timeline.map((item, idx) => {
            const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.project;
            return (
              <div
                key={idx}
                className={`experience__item ${idx % 2 === 0 ? 'experience__item--left' : 'experience__item--right'}`}
                style={{ '--delay': `${idx * 0.15}s`, '--dot-color': config.color }}
              >
                <div className="experience__dot">
                  <span>{config.dot}</span>
                </div>
                <div className="experience__card">
                  <span className="experience__date">{item.date}</span>
                  <h3 className="experience__title">{item.title}</h3>
                  <p className="experience__desc">{item.description}</p>
                  {item.type === 'current' && (
                    <div className="experience__current-badge">
                      <span className="experience__current-dot" />
                      Present
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="experience__line" />
        </div>
      </div>
    </section>
  );
}
