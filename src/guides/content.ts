import { getCollection, type CollectionEntry } from 'astro:content';
import { GUIDE_BASE, guidePath } from './paths.mjs';
import { localizePath, type Locale } from '../i18n/utils';

export type Guide = CollectionEntry<'guides'>;
export type GuideLang = 'nl' | 'fr';

export const guideLang = (g: Guide) => g.id.split('/')[0] as GuideLang;
export const guideKey = (g: Guide) => g.id.split('/')[1];
export const guideUrl = (g: Guide) => guidePath(guideLang(g), g.data.slug);

/** Beeld per gids (zelfde in elke taal). */
export const GUIDE_FOTOS: Record<string, string[]> = {
  'fotos-uitvaart': ['/hero/steen-1.webp', '/hero/steen-3.webp', '/hero/steen-4.webp', '/hero/steen-9.webp', '/hero/steen-5.webp'],
  herinneringsboek: [],
};

export async function getGuides(lang: GuideLang): Promise<Guide[]> {
  return (await getCollection('guides', (g) => guideLang(g) === lang)).sort((a, b) => a.data.order - b.data.order);
}

/** Taalwisselaar: er zijn geen Engelse gidsen, dus Engels gaat naar de Engelse startpagina. */
export function guideLangHrefs(alternates: { nl: string; fr: string }): Record<Locale, string> {
  return { ...alternates, en: localizePath('en', '/') };
}

export const guideHome = { nl: GUIDE_BASE.nl, fr: GUIDE_BASE.fr };

export const GUIDE_TEXT = {
  nl: {
    eyebrow: 'Gidsen',
    title: 'Rustige hulp bij het afscheid en daarna',
    metaTitle: "Gidsen: foto's en herinneringen na een overlijden | Remoria",
    description: "Praktische gidsen voor wie iemand verloor: foto's kiezen voor de uitvaart, herinneringen verzamelen en een herinneringsboek maken.",
    intro: "Korte, praktische gidsen over foto's en herinneringen, voor de dagen rond het afscheid en de tijd erna.",
    read: 'Lees de gids',
    more: 'Lees ook',
    home: 'Start',
    ctaTitle: 'Alles van iedereen op één plek',
    ctaText: "Op een online gedenkplek brengen familie en vrienden hun foto's en verhalen samen. Besloten, en zonder abonnement.",
    ctaPrimary: 'Zo werkt een gedenkplek',
    ctaDemo: 'Bekijk een voorbeeld',
    book: 'Een open fotoboek op tafel met een trouwfoto en oude familiefoto\'s',
    photos: "Vijf familiefoto's uit verschillende periodes van één leven",
  },
  fr: {
    eyebrow: 'Guides',
    title: "Une aide paisible, pour l'adieu et après",
    metaTitle: 'Guides : photos et souvenirs après un décès | Remoria',
    description: "Des guides pratiques après un décès : choisir les photos pour l'enterrement, réunir les souvenirs et créer un livre souvenir.",
    intro: "Des guides courts et pratiques sur les photos et les souvenirs, pour les jours de l'adieu et le temps qui suit.",
    read: 'Lire le guide',
    more: 'À lire aussi',
    home: 'Accueil',
    ctaTitle: 'Les souvenirs de chacun, au même endroit',
    ctaText: 'Sur un mémorial en ligne, la famille et les amis réunissent leurs photos et leurs histoires. En privé, et sans abonnement.',
    ctaPrimary: 'Comment ça marche',
    ctaDemo: 'Voir un exemple',
    book: 'Un livre photo ouvert sur une table, avec une photo de mariage et de vieilles photos de famille',
    photos: "Cinq photos de famille de différentes périodes d'une même vie",
  },
} as const;
