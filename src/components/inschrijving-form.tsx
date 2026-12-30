"use client";

import { useLanguage } from "@/components/language-provider";
import { registrationFormUrl } from "@/lib/site";

export function InschrijvingForm() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-heading text-2xl font-bold tracking-wide text-foreground md:text-3xl">
        {t.inschrijving.label}
      </h1>
      <p className="mt-4 text-base font-medium leading-relaxed text-foreground md:text-lg">
        {t.inschrijving.ctaText}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
        {t.inschrijving.redirectNote}
      </p>
      <a
        href={registrationFormUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bk-btn mt-8 min-h-16 w-full max-w-md px-10 text-lg font-semibold tracking-wide uppercase shadow-md md:min-h-20 md:max-w-lg md:text-xl"
      >
        {t.common.register}
      </a>
    </div>
  );
}
