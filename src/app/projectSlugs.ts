// Maps each project's internal modal key to the slug used in shareable URLs
// (e.g. https://jflo.io/?project=indeed).
export const projectSlugs: Record<string, string> = {
  'Indeed': 'indeed',
  'HitachiStudio': 'hitachi-studio',
  'HitachiSolutionsManager': 'hitachi-solutions-manager',
  'Property Finance Manager': 'property-finance-manager',
  'Product Of The North': 'product-of-the-north',
  'The Skull Shoppe': 'the-skull-shoppe',
  'Imprnt': 'imprnt',
  'Morgan Colton': 'morgan-colton',
  'Mixpo': 'mixpo',
  'Rich Family Ortho': 'rich-family-ortho',
  'Ritucci Friedman Ortho': 'ritucci-friedman-ortho',
  'Hillman Dentistry': 'hillman-dentistry',
};

export const projectHref = (key: string) =>
  projectSlugs[key] ? `/?project=${projectSlugs[key]}` : '/';

export const projectKeyFromSlug = (slug: string | null) =>
  slug ? Object.keys(projectSlugs).find((key) => projectSlugs[key] === slug) ?? null : null;
