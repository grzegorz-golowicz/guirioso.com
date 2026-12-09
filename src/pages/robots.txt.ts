import type { APIRoute } from 'astro';

// AI crawlers and AI-training tokens. They may read the site, but not the legal page,
// which carries the owner's address and NIE. Search engines are handled by the page's
// noindex tag instead, so they are not blocked here (they must be able to see that tag).
// Move '/' into aiDisallow to keep these bots off the whole site.
const aiBots = [
  'GPTBot', // OpenAI training
  'OAI-SearchBot', // ChatGPT search
  'ChatGPT-User', // ChatGPT browsing on a user's request
  'ClaudeBot', // Anthropic training
  'Claude-SearchBot', // Claude search
  'Claude-User', // Claude browsing on a user's request
  'anthropic-ai',
  'Google-Extended', // Gemini training (Googlebot search indexing is unaffected)
  'Applebot-Extended', // Apple Intelligence training
  'PerplexityBot',
  'Perplexity-User',
  'CCBot', // Common Crawl, used by many AI datasets
  'Bytespider', // ByteDance
  'meta-externalagent', // Meta AI
  'Amazonbot',
  'cohere-ai',
  'Diffbot',
];
const aiDisallow = ['/legal/'];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site).href;
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiBots.map((bot) => `User-agent: ${bot}`),
    ...aiDisallow.map((path) => `Disallow: ${path}`),
    '',
    `Sitemap: ${sitemap}`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
