import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { japaneseMetadata } from "@/lib/ja-metadata";

export const metadata: Metadata = japaneseMetadata("home");

export default function JapaneseHomePage() {
  return <HomePage />;
}
