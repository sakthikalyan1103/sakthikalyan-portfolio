import React, { useRef, useEffect, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('contact--visible');
      }),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="contact__bg-orb" />
      <div className="container">
        <div className="contact__inner">
          <div className="contact__header">
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title">
              Let's work<br /><span className="gradient-text">together</span>
            </h2>
            <p className="contact__sub">
              I'm open to new opportunities — whether it's a full-time role, a
              freelance project, or just a conversation about tech. Feel free to
              reach out.
            </p>
          </div>

          <div className="contact__cards">
            {/* Email card */}
            <div className="contact__card">
              <div className="contact__card-icon">✉️</div>
              <h3>Email</h3>
              <p className="contact__card-value">{personalInfo.email}</p>
              <button className="contact__card-action" onClick={handleCopyEmail}>
                {copied ? '✓ Copied!' : 'Copy email'}
              </button>
            </div>

            {/* LinkedIn card */}
            <div className="contact__card contact__card--featured">
              <div className="contact__card-icon">💼</div>
              <h3>LinkedIn</h3>
              <p className="contact__card-value">Connect professionally</p>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-action contact__card-action--link"
              >
                Open LinkedIn →
              </a>
            </div>

            {/* GitHub card */}
            <div className="contact__card">
              <div className="contact__card-icon">🐙</div>
              <h3>GitHub</h3>
              <p className="contact__card-value">Check out my code</p>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-action contact__card-action--link"
              >
                Open GitHub →
              </a>
            </div>
          </div>

          <div className="contact__cta">
            <a
              className="btn btn-primary contact__email-btn"
              href={`mailto:${personalInfo.email}`}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
