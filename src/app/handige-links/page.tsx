import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UsefulLinksSection } from "@/components/useful-links-section";
import { languageAlternates } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Handige links | Bloem Huisartsen Amstelveen",
  description:
    "Handige links van Bloem Huisartsen Amstelveen: Thuisarts.nl, Moet ik naar de dokter?, Spoedpost Amstelland, Rij veilig met medicijnen en Apotheek.nl.",
  alternates: {
    canonical: "/handige-links",
    ...languageAlternates("usefulLinks"),
  },
  openGraph: {
    title: "Handige links | Bloem Huisartsen Amstelveen",
    description:
      "Handige links van Bloem Huisartsen Amstelveen: Thuisarts.nl, Moet ik naar de dokter?, Spoedpost Amstelland, Rij veilig met medicijnen en Apotheek.nl.",
    url: "/handige-links",
  },
};

export default function UsefulLinksPage() {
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
