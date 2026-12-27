import type { Metadata } from "next";
import { NieuwInAmstelveenSection } from "@/components/nieuw-in-amstelveen-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { japaneseMetadata } from "@/lib/ja-metadata";

export const metadata: Metadata = japaneseMetadata("nieuwInAmstelveen");

export default function JapaneseNewToAmstelveenPage() {
  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <NieuwInAmstelveenSection />
      </main>
      <SiteFooter />
    </div>
  );
}
