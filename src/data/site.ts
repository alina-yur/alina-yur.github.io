// Site-wide settings. Edit links here.
export const site = {
  name: 'Alina Yurenko',
  url: 'https://alina-yur.github.io', // change here and in astro.config.mjs if you add a custom domain
  description:
    'Alina Yurenko is a developer advocate, speaker, and open-source enthusiast in Zurich, working on GraalVM and Java at Oracle.',
  location: 'Zurich, Switzerland',
  jobTitle: 'Principal Developer Advocate',
  employer: 'Oracle',
};

export const nav = [
  { label: 'Speaking', href: '/#speaking' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Community', href: '/#community' },
  { label: 'About', href: '/#about' },
];

export const profiles = [
  { label: 'GitHub', href: 'https://github.com/alina-yur' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alinayurenko/' },
  { label: 'X', href: 'https://x.com/alina_yurenko' },
  { label: 'Medium', href: 'https://medium.com/@alina.yurenko' },
  { label: 'Sessionize', href: 'https://sessionize.com/alina-yurenko' },
];

// Where "Contact" points. LinkedIn and X are the channels listed in the GitHub README.
// Swap in an email (mailto:) if you'd rather.
export const contact = {
  href: 'https://www.linkedin.com/in/alinayurenko/',
  label: 'Contact',
};
