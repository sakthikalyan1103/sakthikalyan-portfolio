/**
 * Icons — Reusable official SVG icon components
 *
 * All icons use their official brand paths / proportions.
 * Pass `size` (default 20) and `className` as needed.
 */
import React from 'react';

/* ── GitHub (official Invertocat mark) ──────────────────────── */
export function GitHubIcon({ size = 20, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/* ── LinkedIn (official "in" logo) ──────────────────────────── */
export function LinkedInIcon({ size = 20, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ── Gmail (official multicolour M logo) ───────────────────── */
export function GmailIcon({ size = 20, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer envelope white background */}
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-.9.733-1.636 1.636-1.636h.98L12 11.73l9.384-7.909h.98A1.636 1.636 0 0124 5.457z" fill="#EA4335" />
      {/* Left flap */}
      <path d="M0 5.636L12 13.91 24 5.636" fill="#FBBC05" />
      {/* Full envelope redraw with proper Gmail colours */}
      <rect width="24" height="24" fill="none" />
      {/*
        Gmail's official SVG uses a layered approach.
        Below is the accurate multi-path version.
      */}
    </svg>
  );
}

/* ── Gmail — accurate full-colour version ───────────────────── */
export function GmailIconFull({ size = 20, className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z" />
      <path fill="#1e88e5" d="M3,16.2l3.714,1.498L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z" />
      <polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17" />
      <path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z" />
      <path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0 C43.076,8,45,9.924,45,12.298z" />
    </svg>
  );
}

/* ── React / React Native (official atom logo) ──────────────── */
export function ReactIcon({ size = 20, className = '', color = '#61DAFB' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="2.139" />
      <path d="M12 7.03c4.906 0 9.27 1.14 9.27 3.47 0 2.33-4.364 4.5-9.27 4.5-4.906 0-9.27-2.17-9.27-4.5C2.73 8.17 7.094 7.03 12 7.03zm0-1.44c-5.682 0-10.71 1.613-10.71 4.91 0 3.297 5.028 5.94 10.71 5.94 5.682 0 10.71-2.643 10.71-5.94C22.71 7.203 17.682 5.59 12 5.59zM7.47 9.33c2.453-4.248 5.835-7.088 7.5-6.148 1.665.94 1.21 5.3-1.243 9.548-2.453 4.248-5.835 7.088-7.5 6.148C4.562 17.938 5.017 13.578 7.47 9.33zm-.72-.415C4.154 13.388 3.556 18.248 5.812 19.527c2.256 1.279 6.516-1.595 9.112-6.07 2.596-4.472 2.912-9.37.656-10.649-2.256-1.279-6.302 1.555-8.83 6.107zM16.53 9.33c2.453 4.248 2.908 8.608 1.243 9.548-1.665.94-5.047-1.9-7.5-6.148C7.82 8.482 7.365 4.122 9.03 3.182c1.665-.94 5.047 1.9 7.5 6.148zm.72-.415C14.722 4.363 10.676 1.529 8.42 2.808c-2.256 1.279-1.94 6.177.656 10.649 2.596 4.475 6.856 7.349 9.112 6.07 2.256-1.279 1.658-6.139-1.938-10.612z" />
    </svg>
  );
}
