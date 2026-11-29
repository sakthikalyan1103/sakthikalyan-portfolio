import React, { useRef, useEffect } from 'react';
import { whatIDo } from '../../data/portfolioData';
import './WhatIDo.css';

export default function WhatIDo() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('whatido--visible');
      }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="whatido" className="section whatido" ref={sectionRef}>
      {/* Background accent */}
      <div className="whatido__bg-accent" />

      <div className="container">
        <div className="whatido__header">
          <span className="section-label">Capabilities</span>
          <h2 className="section-title">
            What I <span className="gradient-text">do</span>
          </h2>
          <p className="section-subtitle">
            Areas where I spend my time and energy — these are the things I'm
            actively working on and improving.
          </p>
        </div>

        <div className="whatido__grid">
          {whatIDo.map((item, i) => (
            <div
              key={item.title}
              className="whatido__item"
              style={{ '--delay': `${i * 0.1}s` }}
            >
              <div className="whatido__item-icon">{item.icon}</div>
              <h3 className="whatido__item-title">{item.title}</h3>
              <p className="whatido__item-desc">{item.description}</p>
              <div className="whatido__item-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
