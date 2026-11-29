import React from 'react';
import { personalInfo } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon, GmailIconFull } from '../Icons/Icons';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <div className="footer__logo">
            <span className="footer__logo-mark">SK</span>
            <span className="footer__logo-name">{personalInfo.name}</span>
          </div>
          <p className="footer__tagline">
            React Native &amp; Frontend Developer based in India.
          </p>
        </div>

        <div className="footer__center">
          <nav className="footer__nav" aria-label="Footer navigation">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="footer__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__right">
          <div className="footer__socials">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer__social"
              aria-label="Send email"
            >
              <GmailIconFull size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span className="footer__copy">
            © {year} Sakthi Kalyan. Built with React &amp; ♥
          </span>
          <button className="footer__back-top" onClick={scrollTop} aria-label="Back to top">
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
