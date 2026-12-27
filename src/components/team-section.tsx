"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { replaceParams } from "@/lib/i18n";
import { team } from "@/lib/team";

export function TeamSection() {
  const { t } = useLanguage();

  return (
    <section id="team" className="bg-secondary py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-2xl font-bold tracking-wide text-foreground md:text-3xl">
            {t.team.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{t.team.intro}</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-[19.5rem] gap-5 sm:max-w-[33.5rem] sm:grid-cols-2">
          {team.map((member) => {
            const role = t.team.members[member.key].role;
            return (
              <article key={member.name} className="bk-card flex flex-col overflow-hidden">
                {"image" in member && member.image ? (
                  <div className="aspect-[3/4] w-full shrink-0 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={replaceParams(t.team.portraitAlt, { name: member.name, role })}
                      width={600}
                      height={800}
                      className="h-full w-full object-cover object-[center_20%]"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-heading text-xl font-medium text-foreground">{member.name}</h2>
                  <p className="mt-0.5 text-sm font-medium text-primary">{role}</p>
                  {t.team.members[member.key].description ? (
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {t.team.members[member.key].description}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
