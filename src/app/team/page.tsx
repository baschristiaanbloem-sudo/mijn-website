import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TeamSection } from "@/components/team-section";
import { languageAlternates } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Huisartsen Amstelveen | Ons team | Bloem Huisartsen",
  description:
    "Maak kennis met het team van Bloem Huisartsen Amstelveen: Stef Bloem, Bas Bloem, Kim van Haaren, Sjantal Groos, Astrid Verburg, Inge Poppenk en Abel Visser.",
  alternates: {
    canonical: "/team",
    ...languageAlternates("team"),
  },
  openGraph: {
    title: "Huisartsen Amstelveen | Ons team | Bloem Huisartsen",
    description:
      "Maak kennis met het team van Bloem Huisartsen Amstelveen: Stef Bloem, Bas Bloem, Kim van Haaren, Sjantal Groos, Astrid Verburg, Inge Poppenk en Abel Visser.",
    url: "/team",
  },
};

export default function TeamPage() {
  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <TeamSection />
      </main>
      <SiteFooter />
    </div>
  );
}
