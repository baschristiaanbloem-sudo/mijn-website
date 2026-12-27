import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UsefulLinksSection } from "@/components/useful-links-section";
import { japaneseMetadata } from "@/lib/ja-metadata";

export const metadata: Metadata = japaneseMetadata("usefulLinks");

export default function JapaneseUsefulLinksPage() {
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
