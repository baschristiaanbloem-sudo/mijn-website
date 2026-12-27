import type { Metadata } from "next";
import { ja } from "@/lib/i18n/ja";
import { jaPaths, languageAlternates, type AppRoute } from "@/lib/routes";
import { practiceName } from "@/lib/site";

/** Metadata for the Japanese pages, taken from the translations so the texts exist only once. */
export function japaneseMetadata(route: AppRoute): Metadata {
  const { title, description } = ja.meta[route];

  return {
    title,
    description,
    alternates: {
      canonical: jaPaths[route],
      ...languageAlternates(route),
    },
    openGraph: {
      type: "website",
      title,
      description,
      locale: "ja_JP",
      siteName: practiceName,
      url: jaPaths[route],
      images: [{ url: "/images/hero-praktijk.jpg", width: 1024, height: 1024, alt: practiceName }],
    },
  };
}
