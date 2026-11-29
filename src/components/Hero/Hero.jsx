import React, { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon, GmailIconFull, ReactIcon } from '../Icons/Icons';
import { getExperience } from '../../utils/experience';
import './Hero.css';

const ROLES = ['React Native Developer', 'Frontend Developer', 'JavaScript Engineer'];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const timeoutRef = useRef(null);

  // Dynamic experience — recalculated on every render (no stale data)
  const exp = getExperience(personalInfo.careerStartDate);

  // Typewriter effect
  useEffect(() => {
    const role = ROLES[currentRole];

    const tick = () => {
      if (!isDeleting) {
        if (charIndex < role.length) {
          setDisplayText(role.slice(0, charIndex + 1));
          setCharIndex((i) => i + 1);
          timeoutRef.current = setTimeout(tick, 70);
        } else {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(role.slice(0, charIndex - 1));
          setCharIndex((i) => i - 1);
          timeoutRef.current = setTimeout(tick, 40);
        } else {
          setIsDeleting(false);
          setCurrentRole((r) => (r + 1) % ROLES.length);
          timeoutRef.current = setTimeout(tick, 400);
        }
      }
    };

    timeoutRef.current = setTimeout(tick, 100);
    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, isDeleting, currentRole]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      {/* Background decorations */}
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__content">
        <div className="hero__left">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero__name">
            Hi, I'm <span className="gradient-text">{personalInfo.firstName}</span>
            <span className="hero__wave">👋</span>
          </h1>

          <div className="hero__role-line">
            <span className="hero__role-text">{displayText}</span>
            <span className="hero__cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero__tagline">
            {personalInfo.tagline}
          </p>

          {/* ── Stats — experience is fully dynamic ── */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num">{exp.statNum}</span>
              <span className="hero__stat-label">{exp.statLabel}</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">3+</span>
              <span className="hero__stat-label">Apps Built</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">6+</span>
              <span className="hero__stat-label">Technologies</span>
            </div>
          </div>

          <div className="hero__actions">
            <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              View Projects →
            </button>
            <button className="btn btn-outline" onClick={() => scrollToSection('contact')}>
              Get in Touch
            </button>
          </div>

          {/* ── Social links — official icons ── */}
          <div className="hero__socials">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hero__social-link"
              aria-label="Send email"
            >
              <GmailIconFull size={20} />
            </a>
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__avatar-wrap">
            <div className="hero__avatar-ring" />
            <div className="hero__avatar">
              <div className="hero__avatar-initials">SK</div>
            </div>

            {/* Floating tech badges — official React icon */}
            <div className="hero__badge-float hero__badge-float--1">
              <ReactIcon size={18} color="#61DAFB" />
              React Native
            </div>
            <div className="hero__badge-float hero__badge-float--2">
              <ReactIcon size={18} color="#61DAFB" />
              React
            </div>
            <div className="hero__badge-float hero__badge-float--3">
              <span>⚙️</span> Node.js
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero__scroll-hint"
        onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
        aria-label="Scroll to about section"
      >
        <span>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
