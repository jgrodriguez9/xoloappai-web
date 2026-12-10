import type { Locale } from './tipos';

export const LOCALES: Locale[] = ['es', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; ogLocale: string; dateLocale: string }> = {
  es: { label: 'ESP', htmlLang: 'es-MX', ogLocale: 'es_MX', dateLocale: 'es-MX' },
  en: { label: 'ENG', htmlLang: 'en-US', ogLocale: 'en_US', dateLocale: 'en-US' },
};

/** Inicio de cada idioma. */
export const INICIO: Record<Locale, string> = { es: '/', en: '/en/' };

/** Carpeta de cada sección en la URL, por idioma. */
const SECCION = {
  giros: { es: '/giros/', en: '/en/industries/' },
  funciones: { es: '/funciones/', en: '/en/features/' },
} satisfies Record<string, Record<Locale, string>>;
const GUIA: Record<Locale, string> = { es: 'guia', en: 'guide' };

/** Páginas legales, en los dos idiomas. */
export const LEGAL = {
  privacidad: { es: '/aviso-de-privacidad/', en: '/en/privacy-notice/' },
  terminos: { es: '/terminos/', en: '/en/terms/' },
  'eliminar-datos': { es: '/eliminar-datos/', en: '/en/data-deletion/' },
} as const satisfies Record<string, Record<Locale, string>>;

/** Blog: índice y artículos. */
export const BLOG: Record<Locale, string> = { es: '/blog/', en: '/en/blog/' };
export const rutaArticulo = (slug: string, locale: Locale) => `${BLOG[locale]}${slug}/`;

export const rutaGiro = (slug: string, locale: Locale) => `${SECCION.giros[locale]}${slug}/`;
export const rutaGuia = (slug: string, locale: Locale) => `${rutaGiro(slug, locale)}${GUIA[locale]}/`;
export const rutaFuncion = (slug: string, locale: Locale) => `${SECCION.funciones[locale]}${slug}/`;
/** Ancla de una sección del inicio: /#precios, /en/#precios. */
export const ancla = (id: string, locale: Locale) => `${INICIO[locale]}#${id}`;

export function formatDate(fecha: Date, locale: Locale): string {
  return fecha.toLocaleDateString(LOCALE_META[locale].dateLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
