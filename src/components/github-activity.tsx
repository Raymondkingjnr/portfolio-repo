"use client";

import { Section } from "@/components";
import PopInSection from "@/components/pop-in-section";
import {
  Github,
  GitBranch,
  Star,
  GitFork,
  ExternalLink,
  Code2,
} from "lucide-react";
import { m } from "framer-motion";
import { useGithubData } from "@/api/github-repo";
import { GITHUB_USERNAME } from "@/lib/constant";

type Repository = {
  name: string;
  url: string;
  desc: string;
  lang: string;
  stars: number;
  forks: number;
};

export const GitHubActivity = () => {
  const { repos, languages, stats, isLoading, error } =
    useGithubData(GITHUB_USERNAME);

  const repositories = (repos ?? []) as Repository[];
  const profileUrl = `https://github.com/${GITHUB_USERNAME}`;

  return (
    <Section
      id="github"
      eyebrow="OPEN SOURCE & CODE"
      title={
        <>
          A little more about{" "}
          <em className="text-gradient-gold not-italic">how I build.</em>
        </>
      }
      description="A glimpse into my development activity, the technologies I work with, and some of the projects I've been building."
    >
      <div className="space-y-12">
        {/* GitHub overview */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <PopInSection className="relative overflow-hidden rounded-2xl border border-foreground/10 p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[var(--gold)]/[0.06] blur-3xl" />

            <div className="relative flex h-full flex-col justify-between gap-10">
              <div>
                <div className="flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-xl border border-foreground/10 bg-foreground/[0.04]">
                    <Github className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">GitHub Profile</p>
                    <p className="text-xs text-muted-foreground">
                      @{GITHUB_USERNAME}
                    </p>
                  </div>
                </div>

                <h3 className="mt-10 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
                  Building, breaking, learning, and{" "}
                  <span className="text-gradient-gold">shipping.</span>
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                  My code, experiments, side projects, and ongoing journey as a
                  developer. Explore what I&apos;ve been working on.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <p className="font-display text-3xl sm:text-4xl">
                    {isLoading ? "—" : (stats?.publicRepos ?? 0)}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Public repositories
                  </p>
                </div>

                <div className="h-10 w-px bg-foreground/10" />

                <div>
                  <p className="font-display text-3xl sm:text-4xl">
                    {isLoading ? "—" : (stats?.followers ?? 0)}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Followers
                  </p>
                </div>

                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2.5 text-xs font-medium transition-all hover:border-[var(--gold)] hover:text-gold-soft"
                >
                  Visit GitHub
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          </PopInSection>

          {/* Languages */}
          <PopInSection className="rounded-2xl border border-foreground/10 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold tracking-tight">
                  Languages
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Most used across public repositories
                </p>
              </div>
              <Code2 className="size-5 text-muted-foreground" />
            </div>

            {isLoading ?
              <div className="mt-8 space-y-5">
                <div className="h-3 animate-pulse rounded-full bg-foreground/5" />
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-5 animate-pulse rounded bg-foreground/5"
                  />
                ))}
              </div>
            : languages.length > 0 ?
              <>
                <div className="mt-9 flex h-2.5 overflow-hidden rounded-full bg-foreground/5">
                  {languages.map((language) => (
                    <m.div
                      key={language.name}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${language.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      style={{ backgroundColor: language.color }}
                    />
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
                  {languages.map((language) => (
                    <div key={language.name} className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: language.color }}
                        />
                        <span className="truncate text-sm text-foreground/80">
                          {language.name}
                        </span>
                      </div>
                      <p className="mt-1.5 pl-[18px] font-mono text-xs text-muted-foreground">
                        {language.pct}%
                      </p>
                    </div>
                  ))}
                </div>
              </>
            : <p className="mt-8 text-sm text-muted-foreground">
                Language statistics are currently unavailable.
              </p>
            }
          </PopInSection>
        </div>

        {/* Repository section */}
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Selected work
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Public repositories<span className="text-gold">.</span>
              </h3>
            </div>

            <a
              href={`${profileUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Explore all repositories
              <ExternalLink className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="border-t border-foreground/10">
            {isLoading ?
              [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="animate-pulse border-b border-foreground/10 py-7"
                >
                  <div className="h-5 w-40 rounded bg-foreground/10" />
                  <div className="mt-4 h-3 w-3/4 rounded bg-foreground/5" />
                  <div className="mt-5 h-3 w-32 rounded bg-foreground/5" />
                </div>
              ))
            : repositories.length > 0 ?
              repositories.slice(0, 6).map((repo, index) => (
                <PopInSection key={repo.name}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border-b border-foreground/10 py-6 transition-colors hover:bg-foreground/[0.015] sm:py-7"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex gap-4">
                        <span className="pt-1 font-mono text-xs text-muted-foreground/50">
                          0{index + 1}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <GitBranch className="size-4 shrink-0 text-gold" />
                            <h4 className="font-semibold transition-colors group-hover:text-gold-soft">
                              {repo.name}
                            </h4>
                            <ExternalLink className="size-3 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                          </div>

                          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                            {repo.desc || "No description provided."}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-5 pl-8 text-xs text-muted-foreground sm:pl-0">
                        {repo.lang && (
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-[var(--gold)]" />
                            {repo.lang}
                          </span>
                        )}

                        <span className="flex items-center gap-1.5">
                          <Star className="size-3.5" />
                          {repo.stars ?? 0}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <GitFork className="size-3.5" />
                          {repo.forks ?? 0}
                        </span>
                      </div>
                    </div>
                  </a>
                </PopInSection>
              ))
            : <div className="py-12 text-center text-sm text-muted-foreground">
                No public repositories available at the moment.
              </div>
            }
          </div>
        </div>

        {error && (
          <p className="text-center text-xs text-muted-foreground">
            Unable to retrieve the latest GitHub data. Please try again later.
          </p>
        )}
      </div>
    </Section>
  );
};
