import React from "react";
import { Section } from "@/components/section";
import { WorkExperienceQueryResult } from "../../sanity.types";
import PopInSection from "@/components/pop-in-section";

interface WorkExperienceProps {
  works: WorkExperienceQueryResult;
}

export const WorkExperience = ({ works }: WorkExperienceProps) => {
  return (
    <Section
      id="experience"
      eyebrow="CAREER JOURNEY"
      title={
        <>
          Experience built through{" "}
          <em className="text-gradient-gold not-italic">real work.</em>
        </>
      }
      description="A look at the teams, products, and environments I've contributed to."
    >
      <div className="mt-12">
        {works?.map((r, index) => (
          <PopInSection key={r._id}>
            <article className="group border-t border-foreground/10 py-8 sm:py-10">
              <div className="grid gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr]">
                {/* Experience number */}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-gold/80">
                    0{index + 1}
                  </span>
                  <span className="h-px w-8 bg-foreground/20" />
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Experience
                  </span>
                </div>

                {/* Experience details */}
                <div>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-gold-soft sm:text-3xl">
                        {r.role}
                      </h3>

                      <p className="mt-2 text-base text-muted-foreground">
                        {r.company}
                      </p>
                    </div>

                    {"period" in r && typeof r.period === "string" && (
                      <span className="w-fit rounded-full border border-foreground/10 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                        {r.period}
                      </span>
                    )}
                  </div>

                  {(r.responsibilities?.length ?? 0) > 0 && (
                    <div className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                      {r.responsibilities?.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold/70" />
                          <p className="text-sm leading-7 text-muted-foreground">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          </PopInSection>
        ))}
        <div className="border-t border-foreground/10" />
      </div>
    </Section>
  );
};
