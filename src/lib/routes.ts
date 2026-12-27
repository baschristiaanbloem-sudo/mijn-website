import type { Locale } from "@/lib/i18n/types";

export type AppRoute =
  | "home"
  | "praktijk"
  | "team"
  | "nieuwInAmstelveen"
  | "gpAmstelveen"
  | "usefulLinks"
  | "contact"
  | "inschrijving";

export const nlPaths: Record<AppRoute, string> = {
  home: "/",
  praktijk: "/praktijk",
  team: "/team",
  nieuwInAmstelveen: "/nieuw-in-amstelveen",
  /** EN-only landing; NL counterpart is the home page (avoids hreflang collision). */
  gpAmstelveen: "/",
  usefulLinks: "/handige-links",
  contact: "/contact",
  inschrijving: "/inschrijving",
};

export const enPaths: Record<AppRoute, string> = {
  home: "/en",
  praktijk: "/en/practice",
  team: "/en/team",
  nieuwInAmstelveen: "/en/new-to-amstelveen",
  gpAmstelveen: "/en/gp-amstelveen",
  usefulLinks: "/en/useful-links",
  contact: "/en/contact",
  inschrijving: "/en/register",
};

export const jaPaths: Record<AppRoute, string> = {
  home: "/ja",
  praktijk: "/ja/practice",
  team: "/ja/team",
  nieuwInAmstelveen: "/ja/new-to-amstelveen",
  /** EN-only landing; JA counterpart is the home page. */
  gpAmstelveen: "/ja",
  usefulLinks: "/ja/useful-links",
  contact: "/ja/contact",
  inschrijving: "/ja/register",
};

const localePaths: Record<Locale, Record<AppRoute, string>> = {
  nl: nlPaths,
  en: enPaths,
  ja: jaPaths,
};

export function pathsForLocale(locale: Locale): Record<AppRoute, string> {
  return localePaths[locale];
}

export function localeFromPathname(pathname: string): Locale {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/ja" || pathname.startsWith("/ja/")) return "ja";
  return "nl";
}

export function routeFromPathname(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/$/, "") || "/";

  const entries = [
    ...Object.entries(enPaths),
    ...Object.entries(jaPaths),
    ...Object.entries(nlPaths),
  ] as [AppRoute, string][];

  const match = entries.find(([, path]) => path === normalized);
  return match?.[0] ?? "home";
}

export function counterpartPath(pathname: string, targetLocale: Locale): string {
  const route = routeFromPathname(pathname);
  return pathsForLocale(targetLocale)[route];
}

export function languageAlternates(route: AppRoute) {
  return {
    languages: {
      nl: nlPaths[route],
      en: enPaths[route],
      ja: jaPaths[route],
      "x-default": nlPaths[route],
    },
  };
}
