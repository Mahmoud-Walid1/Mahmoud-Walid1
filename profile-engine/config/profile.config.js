/**
 * Profile identity, ventures, stack groups, contacts, and curated repo metadata.
 */

export const PROFILE = {
  username: 'Mahmoud-Walid1',
  name: 'Mahmoud Walid',
  role: 'Software Engineer · Founder of Tafra & Akeel',
  location: 'CAIRO, EGYPT',
  bioLines: [
    'Building fast web platforms, AI-assisted engineering workflows,',
    'and computer vision systems with clean architecture.',
  ],
  portfolioUrl: 'https://mahmoud-walid1.github.io/Mahmoud-Walid1/',
};

export const VENTURES = [
  {
    id: 'tafra',
    name: 'Tafra',
    badge: 'LIVE',
    role: 'FOUNDER · BYTAFRA.COM',
    accentKey: 'cyan',
    statusAccentKey: 'emerald',
    logoPath: 'assets/ventures/tafra.png',
    plateBg: { dark: '#070C17', light: '#0F172A' },
    url: 'https://bytafra.com',
    desc: 'E-commerce platform to launch branded online stores in minutes with COD, InstaPay, Vodafone Cash & smart shipping.',
  },
  {
    id: 'akeel',
    name: 'Akeel',
    badge: 'BUILDING',
    role: 'FOUNDER · FOOD-TECH',
    accentKey: 'orange',
    logoPath: 'assets/ventures/akeel.png',
    plateBg: { dark: '#FFFBF5', light: '#FFF7ED' },
    url: 'https://mahmoud-walid1.github.io/Mahmoud-Walid1/',
    desc: 'Next-generation food discovery, smart order routing, and cloud restaurant ecosystem.',
  },
];

export const FEATURED_OVERRIDES = {
  'DEPI-face-recognition-project': {
    title: 'DEPI Face Recognition',
    desc: 'Real-time facial detection and identification pipeline built with Python and OpenCV.',
    priority: 100,
    icon: 'eye',
  },
  'InterActive_lessons-test': {
    title: 'InterActive Lessons',
    desc: 'Interactive learning platform with live feedback loops and structured lesson flows.',
    priority: 95,
    icon: 'sparkles',
  },
  Presentaion_LEVEL2_BIO: {
    title: 'Level 2 Bio Platform',
    desc: 'Interactive TypeScript presentation and educational web experience.',
    priority: 85,
    icon: 'layers',
  },
  Exam_website: {
    title: 'Exam Website',
    desc: 'Online assessment web portal for structured quizzes and student evaluation.',
    priority: 82,
    icon: 'code',
  },
  'Graduation-landing-page': {
    title: 'Graduation Showcase',
    desc: 'High-impact landing page with smooth kinetic transitions and responsive layout.',
    priority: 80,
    icon: 'globe',
  },
  Tikka_plate: {
    title: 'Tikka Plate',
    desc: 'Responsive food ordering storefront and menu discovery interface.',
    priority: 75,
    icon: 'layers',
  },
  Tikka_plate_admin: {
    title: 'Tikka Plate Admin',
    desc: 'Operations dashboard for menu management and order tracking workflows.',
    priority: 65,
    icon: 'activity',
  },
  munjez_images_editor: {
    title: 'Munjez Image Editor',
    desc: 'Browser-based image editing tool focused on fast local workflows.',
    priority: 60,
    icon: 'sparkles',
  },
};

export const STACK_GROUPS = [
  { label: 'AI WORKFLOWS', accent: 'cyan', items: ['Agent Systems', 'Antigravity', 'Cursor', 'Claude Code'] },
  { label: 'FRONTEND', accent: 'indigo', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'] },
  { label: 'BACKEND & CV', accent: 'emerald', items: ['Python', 'Node.js', 'OpenCV', 'PostgreSQL'] },
];

export const CONTACTS = [
  { id: 'portfolio', label: 'Portfolio', icon: 'globe', accent: 'cyan', url: 'https://mahmoud-walid1.github.io/Mahmoud-Walid1/' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', accent: 'indigo', url: 'https://www.linkedin.com/in/mahmoud-walid-/' },
  { id: 'email', label: 'Email', icon: 'mail', accent: 'emerald', url: 'mailto:mahmoud968542@gmail.com' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'message', accent: 'emerald', url: 'https://wa.me/201207384245' },
  { id: 'facebook', label: 'Facebook', icon: 'facebook', accent: 'cyan', url: 'https://www.facebook.com/MaHmOuD.WaliD.Abd.elkhalek/' },
];
