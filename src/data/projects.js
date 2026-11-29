// ─────────────────────────────────────────────────────────────
//  YOUR PROJECTS: add a new one by copying a block below.
//
//  1. Take a screenshot automatically:
//       npm run screenshot -- my-project https://my-project.vercel.app
//     → saves public/projects/my-project.jpg
//  2. Add an object here with  image: 'my-project.jpg'
//
//  Order matters: the first project is shown biggest (featured).
//  `colors` = the two glow/border colours for that card (any hex).
//  `repo`   = GitHub link; leave '' to hide the "Code" button.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    title: 'UI Showcase',
    description:
      'A gallery of 200 live, interactive UI designs: dashboards, logins, charts, forms and more, with device preview, dark mode and live like/view counts.',
    image: 'ui-showcase.jpg',
    demo: 'https://showcase.hudazubir.com',
    repo: '',
    tags: ['Vue.js', 'Tailwind', 'Supabase'],
    colors: ['#14b8a6', '#6366f1'],
  },
  {
    title: 'Quote Generator',
    description: 'A quote generator with category filters, favorites, and quote submission.',
    image: 'quote-generator.jpg',
    demo: 'https://quote-generator-rouge-xi.vercel.app',
    repo: '',
    tags: ['Vue.js', 'Tailwind'],
    colors: ['#9333ea', '#ec4899'],
  },
  {
    title: 'Music Player Interface',
    description:
      'A responsive music player interface with category filters, liked songs, and mobile-first design.',
    image: 'music-player.jpg',
    demo: 'https://music-player-sable-nine.vercel.app/',
    repo: '',
    tags: ['Vue.js', 'Tailwind'],
    colors: ['#22c55e', '#06b6d4'],
  },
  {
    title: 'Analytics Dashboard',
    description:
      'A responsive analytics dashboard built to visualize key business metrics with interactive charts.',
    image: 'analytics-dashboard.jpg',
    demo: 'https://analytics-dashboard-delta-ebon.vercel.app/',
    repo: '',
    tags: ['Vue.js', 'Tailwind'],
    colors: ['#f97316', '#f59e0b'],
  },
]
