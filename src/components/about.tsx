import { Section } from "@/components/section";
import PopInSection from "@/components/pop-in-section";

const stats = [
  { value: "4+", label: "Years building" },
  { value: "15+", label: "Projects shipped" },
  { value: "1K+", label: "Git commits" },
  { value: "∞", label: "Ideas to build" },
];

export const About = () => {
  return (
    <Section
      id="about"
      eyebrow="A LITTLE ABOUT ME"
      title={
        <>
          I turn complex ideas into{" "}
          <em className="text-gradient-gold not-italic">
            thoughtful interfaces.
          </em>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-20">
        {/* Introduction */}
        <PopInSection className="flex flex-col justify-between">
          <div className="max-w-2xl space-y-6 text-sm leading-8 text-muted-foreground sm:text-base sm:leading-9">
            <p>
              I&apos;m a frontend engineer with over four years of experience
              building production-ready web and mobile applications. My focus is
              on creating interfaces that balance{" "}
              <span className="text-foreground">
                performance, accessibility, and maintainable architecture.
              </span>
            </p>

            <p>
              I&apos;ve worked across AI-powered applications, travel platforms,
              marketplaces, and data-driven dashboards. From integrating complex
              APIs and managing application state to building reusable component
              systems, I enjoy turning challenging technical requirements into
              experiences that feel simple.
            </p>

            <p className="border-l-2 border-gold/60 pl-5 text-base font-medium leading-8 text-foreground sm:text-lg">
              Good engineering isn&apos;t just about making things work. It&apos;s about
              making them work beautifully, reliably, and at scale.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <span className="size-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Focused on building what matters
            </span>
          </div>
        </PopInSection>

        {/* Statistics */}
        <PopInSection className="lg:pt-2">
          <div className="grid grid-cols-2">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`group border-foreground/10 p-5 sm:p-7 ${
                  index % 2 === 0 ? "border-r" : ""
                } ${index < 2 ? "border-b" : ""}`}
              >
                <div className="font-display text-4xl tracking-tight text-foreground transition-colors duration-300 group-hover:text-gold-soft sm:text-5xl lg:text-6xl">
                  {stat.value}
                </div>

                <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-foreground/10 pt-5">
            <p className="text-xs leading-6 text-muted-foreground">
              Building thoughtful digital experiences, one component and one
              problem at a time.
            </p>
          </div>
        </PopInSection>
      </div>
    </Section>
  );
};
