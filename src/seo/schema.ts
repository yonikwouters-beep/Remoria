/** Gegevens voor Google (schema.org), gedeeld door verschillende pagina's. */
export const SITE = 'https://www.remoria.eu';

/** Kruimelpad: [naam, pad] van boven naar onder. */
export function breadcrumbs(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
  };
}
