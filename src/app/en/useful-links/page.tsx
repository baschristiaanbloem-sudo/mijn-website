import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UsefulLinksSection } from "@/components/useful-links-section";
import { languageAlternates } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Useful links | Bloem Huisartsen Amstelveen",
  description:
    "Useful links from Bloem Huisartsen Amstelveen: Thuisarts.nl, Should I see a doctor?, the Amstelland out-of-hours GP service, Rij veilig met medicijnen and Apotheek.nl.",
  alternates: {
    canonical: "/en/useful-links",
    ...languageAlternates("usefulLinks"),
  },
  openGraph: {
    title: "Useful links | Bloem Huisartsen Amstelveen",
    description:
      "Useful links from Bloem Huisartsen Amstelveen: Thuisarts.nl, Should I see a doctor?, the Amstelland out-of-hours GP service, Rij veilig met medicijnen and Apotheek.nl.",
    locale: "en_GB",
    url: "/en/useful-links",
  },
};

export default function EnglishUsefulLinksPage() {
  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <UsefulLinksSection />
      </main>
      <SiteFooter />
    </div>
  );
}
