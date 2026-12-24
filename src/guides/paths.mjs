export const GUIDE_LANGS = ['nl', 'fr'];

/** Overzicht van de gidsen per taal. */
export const GUIDE_BASE = { nl: '/gidsen/', fr: '/fr/guides/' };

export function guidePath(lang, slug) {
  return `${GUIDE_BASE[lang]}${slug}/`;
}
