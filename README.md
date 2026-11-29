# Sakthi Kalyan — Portfolio

A modern, responsive personal portfolio website built with **React + Vite + JavaScript**.  
Showcasing my experience as a React Native & Frontend Developer.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Bundler | Vite 6 |
| UI Components | Ant Design 5 (selective use) |
| Styling | Custom CSS (CSS variables, Flexbox, Grid) |
| Fonts | Inter, JetBrains Mono (Google Fonts) |
| Deployment | Vercel |

---

## 📁 Folder Structure

```
Portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.css
│   │   ├── About/
│   │   │   ├── About.jsx
│   │   │   └── About.css
│   │   ├── Skills/
│   │   │   ├── Skills.jsx
│   │   │   └── Skills.css
│   │   ├── Experience/
│   │   │   ├── Experience.jsx
│   │   │   └── Experience.css
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   └── Projects.css
│   │   ├── WhatIDo/
│   │   │   ├── WhatIDo.jsx
│   │   │   └── WhatIDo.css
│   │   ├── Contact/
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.css
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   ├── data/
│   │   └── portfolioData.js      ← All content lives here
│   ├── styles/
│   │   └── global.css            ← CSS variables, resets, utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to the project
cd Portfolio

# Install dependencies
npm install
```

### Development

```bash
npm run dev
# → Opens at http://localhost:5173
```

### Build for production

```bash
npm run build
# → Output in /dist
```

### Preview production build locally

```bash
npm run preview
```

---

## 🌐 Deployment on Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub + Vercel Dashboard

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Framework: **Vite**
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**

> `vercel.json` is already configured with SPA rewrite rules so direct URL navigation works correctly.

---

## ✏️ Customization

### Update personal information
Edit [`src/data/portfolioData.js`](./src/data/portfolioData.js):
- Replace placeholder `github`, `linkedin`, `email` values with your actual links
- Update any section content as needed

### Add a project
Add a new entry to the `projects` array in `portfolioData.js`:
```js
{
  id: 'my-project',
  title: 'My Project',
  shortDesc: '...',
  description: '...',
  highlights: ['Feature 1', 'Feature 2'],
  tech: ['React Native', 'JavaScript'],
  color: '#6366f1',
  accentColor: 'rgba(99,102,241,0.12)',
  icon: '🎯',
  category: 'Mobile App',
}
```

### Change the color palette
Update CSS variables in [`src/styles/global.css`](./src/styles/global.css):
```css
:root {
  --color-primary: #6366f1;      /* Main accent */
  --color-accent:  #06b6d4;      /* Secondary accent */
  /* ... */
}
```

---

## 📋 Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | Hero | Name, typewriter role, stats, CTA, social links |
| 2 | About | Bio, values, code snippet card |
| 3 | Skills | Tech stack grid + scrolling marquee |
| 4 | Experience | Alternating timeline from Sep 2024 |
| 5 | Projects | 3 professional project cards |
| 6 | What I Do | 6 capability cards |
| 7 | Contact | Email copy, LinkedIn, GitHub cards |
| 8 | Footer | Nav links, socials, back-to-top |

---

## 📝 License

Personal use. Feel free to adapt for your own portfolio.
