import React from "react";
import { Section } from "@/components/section";
import { SkillsIconQueryResult } from "../../sanity.types";
import PopInSection from "@/components/pop-in-section";

interface ISkillProp {
  Stacks: SkillsIconQueryResult;
}

export const Skills = ({ Stacks }: ISkillProp) => {
  return (
    <Section
      id="stack"
      eyebrow="MY TOOLKIT"
      title={
        <>
          Technologies I use to{" "}
          <em className="text-gradient-gold not-italic">Ship Products.</em>
        </>
      }
      description="A collection of technologies and tools I use to design, develop, and ship reliable digital experiences."
    >
      <div className="relative">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Stacks?.map((t, index) => (
            <PopInSection key={t._id}>
              <div className="group relative flex min-h-19 items-center gap-3 rounded-xl border border-foreground/[0.08] bg-foreground/[0.025] px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_oklab,var(--gold)_40%,transparent)] hover:bg-foreground/[0.05]">
                {t.svg && (
                  <div
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-foreground/[0.05] p-2 transition-transform duration-300 group-hover:scale-110 [&_svg]:size-full"
                    dangerouslySetInnerHTML={{ __html: t.svg }}
                  />
                )}

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground/85 transition-colors group-hover:text-foreground">
                    {t.title}
                  </p>
                  <span className="text-[10px] uppercase tracking-wider text-foreground/35">
                    Technology
                  </span>
                </div>

                <span className="absolute right-3 top-3 size-1 rounded-full bg-foreground/15 transition-colors group-hover:bg-[var(--gold)]" />
              </div>
            </PopInSection>
          ))}
        </div>
      </div>
    </Section>
  );
};
