"use client";

import { useLanguage } from "@/components/language-provider";
import {
  googleMapsUrl,
  outOfHoursPhone,
  outOfHoursPhoneHref,
  practiceAddress,
  practicePhone,
  practicePhoneHref,
  usefulLinks,
} from "@/lib/site";

export function SiteFooter() {
  const { t, paths, locale } = useLanguage();

  const quickLinks = [
    { label: t.nav.praktijk, href: paths.praktijk },
    { label: t.nav.team, href: paths.team },
    { label: t.nav.nieuwInAmstelveen, href: paths.nieuwInAmstelveen },
    ...(locale === "en"
      ? [{ label: t.gpAmstelveen.label, href: paths.gpAmstelveen }]
      : []),
    { label: t.nav.contact, href: paths.contact },
    { label: t.common.register, href: paths.inschrijving },
  ];

  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-base font-semibold uppercase tracking-wide">{t.footer.contact}</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <svg className="mt-0.5 size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />
                </svg>
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {practiceAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                <a href={practicePhoneHref} className="hover:underline">{practicePhone}</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-heading text-base font-semibold uppercase tracking-wide">{t.footer.quickLinks}</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-base font-semibold uppercase tracking-wide">{t.footer.emergency}</p>
            <p className="mt-4 text-sm text-white/75">{t.footer.emergency112}</p>
            <p className="mt-2 text-sm text-white/75">
              {/* Zero-width spaces let the slash-separated list wrap on narrow columns. */}
              {t.footer.emergencyPost.replaceAll("/", "/\u200B")}{" "}
              <a href={outOfHoursPhoneHref} className="whitespace-nowrap font-medium text-white hover:underline">
                {outOfHoursPhone}
              </a>
            </p>
            <p className="mt-6 font-heading text-base font-semibold uppercase tracking-wide">
              {t.nav.usefulLinks}
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              {usefulLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {t.usefulLinks[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8 text-center text-sm text-white/60">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
