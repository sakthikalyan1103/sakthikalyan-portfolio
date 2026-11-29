import React, { useRef, useEffect, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon, GmailIconFull } from '../Icons/Icons';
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
            {/* Gmail card */}
            <div className="contact__card">
              <div className="contact__card-icon contact__card-icon--svg" aria-hidden="true">
                <GmailIconFull size={32} />
              </div>
              <h3>Gmail</h3>
              <p className="contact__card-value">{personalInfo.email}</p>
              <button
                className="contact__card-action"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? '✓ Copied!' : 'Copy email'}
              </button>
            </div>

            {/* LinkedIn card */}
            <div className="contact__card contact__card--featured">
              <div className="contact__card-icon contact__card-icon--svg" aria-hidden="true">
                <LinkedInIcon size={32} />
              </div>
              <h3>LinkedIn</h3>
              <p className="contact__card-value">Connect professionally</p>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-action contact__card-action--link"
                aria-label="Open LinkedIn profile"
              >
                Open LinkedIn →
              </a>
            </div>

            {/* GitHub card */}
            <div className="contact__card">
              <div className="contact__card-icon contact__card-icon--svg" aria-hidden="true">
                <GitHubIcon size={32} />
              </div>
              <h3>GitHub</h3>
              <p className="contact__card-value">Check out my code</p>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-action contact__card-action--link"
                aria-label="Open GitHub profile"
              >
                Open GitHub →
              </a>
            </div>
          </div>

          <div className="contact__cta">
            <a
              className="btn btn-primary contact__email-btn"
              href={`mailto:${personalInfo.email}`}
              aria-label="Send me an email"
            >
              <GmailIconFull size={20} />
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
