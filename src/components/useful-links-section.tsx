"use client";

import { useLanguage } from "@/components/language-provider";
import { usefulLinks } from "@/lib/site";

export function UsefulLinksSection() {
  const { t } = useLanguage();

  return (
    <section id="handige-links" className="bg-secondary py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-2xl font-bold tracking-wide text-foreground md:text-3xl">
            {t.usefulLinks.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
            {t.usefulLinks.intro}
          </p>
        </div>
        <ul className="mx-auto mt-12 flex max-w-xl flex-col gap-4">
          {usefulLinks.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bk-card group block px-6 py-5"
              >
                <span className="block text-lg font-medium text-foreground transition-colors group-hover:text-primary">
                  {t.usefulLinks[link.key]}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {t.usefulLinks.descriptions[link.key]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
