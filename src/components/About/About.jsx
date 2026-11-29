import React, { useEffect, useRef } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './About.css';

const VALUES = [
  { icon: '🧠', label: 'Always Learning' },
  { icon: '🛠️', label: 'Hands-on Builder' },
  { icon: '🔍', label: 'Detail Oriented' },
  { icon: '🤝', label: 'Team Player' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about--visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          <div className="about__left">
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              The person behind<br />the <span className="gradient-text">code</span>
            </h2>

            <div className="about__bio">
              {personalInfo.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="about__values">
              {VALUES.map((v) => (
                <div key={v.label} className="about__value-chip">
                  <span>{v.icon}</span>
                  <span>{v.label}</span>
                </div>
              ))}
            </div>

            <div className="about__info-row">
              <div className="about__info-item">
                <span className="about__info-label">📍 Location</span>
                <span className="about__info-value">India</span>
              </div>
              <div className="about__info-item">
                <span className="about__info-label">📅 Career Started</span>
                <span className="about__info-value">Sep 25, 2024</span>
              </div>
              <div className="about__info-item">
                <span className="about__info-label">💼 Focus</span>
                <span className="about__info-value">React Native & Frontend</span>
              </div>
            </div>
          </div>

          <div className="about__right">
            <div className="about__card-stack">
              <div className="about__highlight-card">
                <div className="about__highlight-icon">📱</div>
                <div>
                  <h4>Mobile First</h4>
                  <p>React Native as my primary tool — building for iOS and Android is where I spend most of my time.</p>
                </div>
              </div>
              <div className="about__highlight-card">
                <div className="about__highlight-icon">⚡</div>
                <div>
                  <h4>Performance Matters</h4>
                  <p>Smooth apps are non-negotiable. I care about load times, interaction responsiveness, and efficient rendering.</p>
                </div>
              </div>
              <div className="about__highlight-card">
                <div className="about__highlight-icon">🌱</div>
                <div>
                  <h4>Continuous Growth</h4>
                  <p>I picked up React Native professionally and have been learning steadily ever since — with no plans to slow down.</p>
                </div>
              </div>

              <div className="about__code-snippet">
                <div className="about__code-header">
                  <div className="about__code-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="about__code-title">developer.js</span>
                </div>
                <pre className="about__code-body"><code>{`const sakthi = {
  role: "React Native Dev",
  experience: "1.5+ years",
  focus: ["mobile", "web"],
  learning: true,
  openTo: "new opportunities",
};`}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
