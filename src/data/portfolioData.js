// ============================================================
// Portfolio Data — Sakthi Kalyan
// ============================================================

export const personalInfo = {
  name: 'Sakthi Kalyan',
  firstName: 'Sakthi',
  lastName: 'Kalyan',
  role: 'React Native Developer',
  roleAlt: 'Frontend Developer',
  tagline: "Building mobile and web experiences that actually feel good to use.",
  bio: [
    "I'm a React Native and frontend developer with over a year of hands-on experience building real-world mobile applications. I started my professional journey in September 2024 and have since worked on a range of products — from pet-care platforms to social fitness apps.",
    "My day-to-day involves developing new features, integrating APIs, squashing bugs, and continuously refining the user experience. I genuinely enjoy the craft — finding ways to make interfaces more intuitive, interactions smoother, and code cleaner.",
    "I'm still early in my career, and I'm fine with that. What matters to me is learning steadily, building things that work well, and being part of a team where good work is valued.",
  ],
  careerStartDate: '25 September 2024',
  experience: '1.5+',
  location: 'India',

  // Placeholders — fill in with your actual links
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',
  email: 'your.email@example.com',
  resume: '/resume.pdf',
};

export const skills = [
  {
    category: 'Frontend',
    icon: '🌐',
    color: '#6366f1',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'Mobile',
    icon: '📱',
    color: '#06b6d4',
    items: ['React Native'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#8b5cf6',
    items: ['Node.js'],
  },
];

export const projects = [
  {
    id: 'pet-caring',
    title: 'Pet Caring Application',
    shortDesc: 'A platform connecting pet owners with reliable caregivers.',
    description:
      'A mobile platform designed to bridge the gap between pet owners and trusted caregivers. The app makes it easy to discover, connect with, and manage pet-care services — all from your phone.',
    highlights: [
      'Developed new features to improve service discovery and booking flow',
      'Fixed critical bugs affecting user experience across key screens',
      'Refined UI components for a more polished, consistent look and feel',
    ],
    tech: ['React Native', 'JavaScript', 'REST APIs', 'CSS-in-JS'],
    color: '#6366f1',
    accentColor: 'rgba(99,102,241,0.12)',
    icon: '🐾',
    category: 'Mobile App',
  },
  {
    id: 'dj-music',
    title: 'DJ Music Request App',
    shortDesc: 'A live music request platform for DJs and their audience.',
    description:
      'A real-time mobile application that lets event-goers submit song requests while giving DJs a clean, organized queue to manage them. Built with performance in mind for fast-paced live environments.',
    highlights: [
      'Built new features for real-time request management and queue handling',
      'Integrated third-party APIs for music data and user authentication',
      'Improved app performance — reduced load times and UI jank significantly',
      'Fixed layout and logic issues across iOS and Android platforms',
    ],
    tech: ['React Native', 'JavaScript', 'API Integration', 'Performance Optimization'],
    color: '#8b5cf6',
    accentColor: 'rgba(139,92,246,0.12)',
    icon: '🎵',
    category: 'Mobile App',
  },
  {
    id: 'weight-loss',
    title: 'FitPath — Weight Loss Tracker',
    shortDesc: 'A social fitness app for tracking your weight-loss journey.',
    description:
      'FitPath is a community-driven fitness application where users can log their weight-loss progress, share milestones, follow others on similar journeys, and stay motivated through real social interaction — not just numbers on a screen.',
    highlights: [
      'Contributed to the social feed — posts, likes, comments, and progress sharing',
      'Built user follow/following flow and activity-based discovery',
      'Developed progress tracking features with visual milestone markers',
      'Worked on community engagement features that keep users coming back',
    ],
    tech: ['React Native', 'JavaScript', 'REST APIs', 'Social Features'],
    color: '#06b6d4',
    accentColor: 'rgba(6,182,212,0.12)',
    icon: '🏃',
    category: 'Mobile App',
  },
];

export const whatIDo = [
  {
    icon: '📱',
    title: 'React Native Development',
    description:
      'Building cross-platform mobile apps that work smoothly on both iOS and Android. From feature development to performance tuning.',
  },
  {
    icon: '⚛️',
    title: 'React & Web Development',
    description:
      'Creating responsive web interfaces with React and vanilla JavaScript. Component-driven thinking applied to real-world UI challenges.',
  },
  {
    icon: '🔗',
    title: 'API Integration',
    description:
      'Connecting frontend experiences to backend services. REST API integration, state management, and clean async data handling.',
  },
  {
    icon: '🐛',
    title: 'Bug Fixing & Debugging',
    description:
      'Tracking down tricky bugs — layout issues, logic errors, platform inconsistencies — and resolving them cleanly.',
  },
  {
    icon: '🎨',
    title: 'UI/UX Improvements',
    description:
      'Refining interfaces to feel more intuitive and polished. Good UX is as important as working code.',
  },
  {
    icon: '⚡',
    title: 'Performance Optimization',
    description:
      'Identifying bottlenecks and improving app responsiveness — faster loads, smoother interactions, better overall experience.',
  },
];

export const timeline = [
  {
    date: 'September 2024',
    title: 'Started Professional Career',
    description:
      'Began my journey as a React Native developer, joining a product team and working on real-world mobile applications from day one.',
    type: 'start',
  },
  {
    date: 'Late 2024',
    title: 'Pet Caring Application',
    description:
      'Contributed to the Pet Caring platform — developed new features, resolved bugs, and improved the overall user experience of the mobile app.',
    type: 'project',
  },
  {
    date: 'Early 2025',
    title: 'DJ Music Request App',
    description:
      'Took on greater responsibility — built new features, integrated external APIs, improved performance, and fixed cross-platform issues.',
    type: 'project',
  },
  {
    date: '2025',
    title: 'FitPath — Fitness Tracker',
    description:
      'Worked on a social fitness application — built community features including posts, follow systems, progress tracking, and engagement flows.',
    type: 'project',
  },
  {
    date: 'Present',
    title: 'Growing & Building',
    description:
      'Continuing to grow as a developer — sharpening React Native skills, deepening JavaScript knowledge, and exploring more of the frontend ecosystem.',
    type: 'current',
  },
];
