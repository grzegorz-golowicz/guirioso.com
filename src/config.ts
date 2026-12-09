// Site-wide facts. Replace the [PLACEHOLDER] values with real ones; nothing here is invented.
// A value still wrapped in [BRACKETS] is shown as plain text instead of a link.
export const site = {
  name: 'Guirioso',
  fullName: 'Grzegorz Golowicz',
  nie: 'Z5730533L', // as an autónomo your NIE is also your NIF
  domain: 'guirioso.com',
  // Empty = not shown. LSSI-CE art. 10 requires it once you trade as an autónomo.
  address: '',
  email: 'oso@guirioso.com',
  linkedin: '', // empty = not shown
  github: '', // empty = not shown
  replyTime: '1–2',
  spanishLevel: '', // empty = Spanish not mentioned; e.g. 'and Spanish (B1)' to add it back
  hostingProvider: 'GitHub Pages (GitHub, Inc., USA)',
  emailProvider: 'Cloudflare Email Routing (forwarding) and Gmail (Google)',
  // false hides the projects section, nav link and /projects/ pages until there are real ones.
  showProjects: false,
  activity: 'Software architecture, AI and automation consulting',
};

export const isPlaceholder = (value: string) => value.trim().startsWith('[');
