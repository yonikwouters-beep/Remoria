/**
 * Adressen per taal. De sleutel is het Nederlandse pad: zo schrijven we links overal in de code
 * (localizePath('fr', '/prijzen') geeft '/fr/tarifs/'). Wat hier niet staat, heet in elke taal hetzelfde.
 * Plain JavaScript, zodat ook astro.config.mjs dit kan gebruiken.
 *
 * Een adres wijzigen: zet het oude adres in public/_redirects, want het staat in mails en in Google.
 */
export const PATHS = {
  'voor-nabestaanden': { fr: 'pour-les-proches', en: 'for-families' },
  'voor-uitvaartsector': { fr: 'pour-les-pompes-funebres', en: 'for-funeral-homes' },
  'over-ons': { fr: 'a-propos', en: 'about-us' },
  prijzen: { fr: 'tarifs', en: 'pricing' },
  'word-partner': { fr: 'devenir-partenaire', en: 'become-a-partner' },
  afspraak: { fr: 'rendez-vous', en: 'appointment' },
  'algemene-voorwaarden': { fr: 'conditions-generales', en: 'terms' },
};

/** Nederlands pad zonder schuine strepen -> pad in deze taal, bv. ('fr', 'prijzen') -> 'tarifs'. */
export function translateSlug(locale, slug) {
  return PATHS[slug]?.[locale] ?? slug;
}

/** Omgekeerd: ('fr', 'tarifs') -> 'prijzen'. */
export function canonicalSlug(locale, slug) {
  return Object.keys(PATHS).find((key) => PATHS[key][locale] === slug) ?? slug;
}

/** Volledig pad met schuine streep op het einde, bv. ('fr', 'prijzen') -> '/fr/tarifs/'. */
export function pagePath(locale, slug = '') {
  const translated = translateSlug(locale, slug);
  return `${locale === 'nl' ? '' : `/${locale}`}/${translated ? `${translated}/` : ''}`;
}
