import { ja } from "@/lib/i18n/ja";
import type { Locale } from "@/lib/i18n/types";
import { nlPaths, pathsForLocale } from "@/lib/routes";
import { team } from "@/lib/team";
import {
  openingHours,
  practiceCountry,
  practiceDescription,
  practiceDescriptionEn,
  practiceLatitude,
  practiceLocality,
  practiceLongitude,
  practiceName,
  practicePhoneInternational,
  practicePostalCode,
  practiceSeoKeywords,
  practiceSeoKeywordsEn,
  practiceStreetAddress,
  siteUrl,
} from "@/lib/site";

export function getPracticeJsonLd(locale: Locale = "nl") {
  const logoUrl = `${siteUrl}/images/logo-bloem-huisartsen.png`;
  const localeUrl = `${siteUrl}${pathsForLocale(locale).home}`;
  const pageUrl = locale === "nl" ? siteUrl : localeUrl;
  const { title: homeTitle, description, inLanguage } = {
    nl: {
      title: "Huisarts Amstelveen | Bloem Huisartsen (GP)",
      description: practiceDescription,
      inLanguage: "nl-NL",
    },
    en: {
      title: "English-speaking GP practice Amstelveen | Bloem Huisartsen",
      description: practiceDescriptionEn,
      inLanguage: "en",
    },
    ja: { ...ja.meta.home, inLanguage: "ja" },
  }[locale];
  const clinicId = `${siteUrl}/#clinic`;
  const teamUrl = `${siteUrl}${nlPaths.team}`;

  // Clinic entity is language-neutral (one @id) so NL/EN pages do not emit conflicting graphs.
  const clinic = {
    "@type": "MedicalClinic",
    "@id": clinicId,
    name: practiceName,
    alternateName: [
      "Bloem Huisartsen",
      "Huisarts Amstelveen",
      "Huisartsenpraktijk Amstelveen",
      "GP Amstelveen",
      "General practitioner Amstelveen",
      "English speaking GP Amstelveen",
    ],
    description: practiceDescription,
    knowsAbout: [...new Set([...practiceSeoKeywords, ...practiceSeoKeywordsEn])],
    url: siteUrl,
    logo: logoUrl,
    image: [`${siteUrl}/images/hero-praktijk.jpg`, logoUrl],
    telephone: practicePhoneInternational,
    medicalSpecialty: "PrimaryCare",
    address: {
      "@type": "PostalAddress",
      streetAddress: practiceStreetAddress,
      addressLocality: practiceLocality,
      postalCode: practicePostalCode,
      addressRegion: "Noord-Holland",
      addressCountry: practiceCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: practiceLatitude,
      longitude: practiceLongitude,
    },
    hasMap: `https://www.google.com/maps?q=${practiceLatitude},${practiceLongitude}`,
    areaServed: {
      "@type": "City",
      name: practiceLocality,
    },
    openingHoursSpecification: openingHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.dayOfWeek,
      opens: item.opens,
      closes: item.closes,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: practicePhoneInternational,
        contactType: "customer service",
        areaServed: "NL",
        availableLanguage: ["Dutch", "English"],
      },
    ],
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: "Huisartsconsult",
        description: "Consulten voor algemene huisartsenzorg.",
      },
      {
        "@type": "MedicalProcedure",
        name: "Vaccinaties",
        description: "Vaccinaties via de huisartsenpraktijk.",
      },
      {
        "@type": "MedicalTherapy",
        name: "Chronische zorg",
        description: "Begeleiding bij chronische aandoeningen.",
      },
    ],
    employee: team.map((member) => ({
      "@type": member.schemaType,
      name: member.name,
      jobTitle: member.jobTitle,
      ...("image" in member && member.image ? { image: `${siteUrl}${member.image}` } : {}),
      worksFor: { "@id": clinicId },
      ...(member.schemaType === "Physician" ? { medicalSpecialty: "PrimaryCare" } : {}),
      url: teamUrl,
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      clinic,
      {
        "@type": "WebSite",
        "@id": `${localeUrl}#website`,
        url: pageUrl,
        name: practiceName,
        description,
        publisher: { "@id": clinicId },
        inLanguage: locale === "nl" ? ["nl-NL", "en", "ja"] : [inLanguage],
      },
      {
        "@type": "WebPage",
        "@id": `${localeUrl}#webpage`,
        url: pageUrl,
        name: homeTitle,
        description,
        isPartOf: { "@id": `${localeUrl}#website` },
        about: { "@id": clinicId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/hero-praktijk.jpg`,
        },
        inLanguage,
      },
    ],
  };
}
