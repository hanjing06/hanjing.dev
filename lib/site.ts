/**
 * Site-wide constants. Change personal details, links, and the production
 * URL here instead of hunting through pages.
 */
export const site = {
  url: 'https://hanjing.dev',
  email: 'hanjinglin8@gmail.com',
  /** Obfuscated label shown wherever the email address is displayed. */
  emailLabel: 'hanjinglin8 [at] gmail [dot] com',
  github: {
    url: 'https://github.com/hanjing06',
    label: 'github.com/hanjing06',
  },
  linkedin: {
    url: 'https://www.linkedin.com/in/hanjing-lin-790252113/',
    label: 'linkedin.com/in/hanjing-lin-790252113',
  },
} as const;

export const mailto = `mailto:${site.email}`;

/** LinkedIn, GitHub and email, as shown in the footer and on the desk's ID card. */
export const contactLinks = [
  { label: 'LinkedIn', href: site.linkedin.url, external: true },
  { label: 'GitHub', href: site.github.url, external: true },
  { label: 'Email', href: mailto, external: false },
];
