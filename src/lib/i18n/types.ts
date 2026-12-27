export type Locale = "nl" | "en" | "ja";

export type ValueKey = "attention" | "family" | "fast" | "accessible";

export type TeamKey = "stef" | "bas" | "kim" | "astrid" | "sjantal" | "inge" | "abel";

export type Messages = {
  meta: {
    home: { title: string; description: string };
    contact: { title: string; description: string };
    praktijk: { title: string; description: string };
    team: { title: string; description: string };
    nieuwInAmstelveen: { title: string; description: string };
    gpAmstelveen: { title: string; description: string };
    usefulLinks: { title: string; description: string };
    inschrijving: { title: string; description: string };
  };
  common: {
    brandSubtitle: string;
    navAria: string;
    register: string;
    yes: string;
    no: string;
    male: string;
    female: string;
    other: string;
    closed: string;
    privacy: string;
    complaints: string;
    disclaimer: string;
    switchToNl: string;
    switchToEn: string;
    switchToJa: string;
  };
  nav: {
    team: string;
    praktijk: string;
    nieuwInAmstelveen: string;
    contact: string;
    usefulLinks: string;
  };
  usefulLinks: {
    title: string;
    intro: string;
    thuisarts: string;
    moetIkNaarDeDokter: string;
    spoedpost: string;
    rijveiligMetMedicijnen: string;
    apotheek: string;
    descriptions: {
      thuisarts: string;
      moetIkNaarDeDokter: string;
      spoedpost: string;
      rijveiligMetMedicijnen: string;
      apotheek: string;
    };
  };
  footer: {
    contact: string;
    quickLinks: string;
    emergency: string;
    emergency112: string;
    emergencyPost: string;
    copyright: string;
  };
  home: {
    h1: string;
    h1Intro: string;
    heroWelcome: string;
    heroText: string[];
    openToday: string;
    openTodayCta: string;
    locationLabel: string;
    locationText: string;
    mapTitle: string;
    mapOpen: string;
    mapAria: string;
  };
  praktijk: {
    title: string;
    paragraphs: string[];
    closing: string;
    values: Record<ValueKey, { title: string; description: string }>;
  };
  team: {
    title: string;
    intro: string;
    portraitAlt: string;
    members: Record<TeamKey, { role: string; description: string }>;
  };
  contact: {
    title: string;
    intro: string;
    hoursTitle: string;
    addressTitle: string;
    phoneEmailTitle: string;
    emergencyTitle: string;
    emergencyText: string;
    days: {
      monday: string;
      tuesday: string;
      wednesday: string;
      thursday: string;
      friday: string;
      weekend: string;
    };
  };
  nieuwInAmstelveen: {
    title: string;
    intro: string[];
    sections: { title: string; paragraphs: string[] }[];
    moreInfoPrefix: string;
    moreInfoLinkLabel: string;
    moreInfoUrl: string;
    cta: string;
  };
  gpAmstelveen: {
    label: string;
    title: string;
    paragraphs: string[];
    cta: string;
  };
  inschrijving: {
    label: string;
    ctaText: string;
    redirectNote: string;
    helpTitle: string;
    helpText: string;
    helpFollowUp: string;
    helpEmailNote: string;
  };
};
