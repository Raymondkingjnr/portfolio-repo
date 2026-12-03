"use client"
import { useEffect, useState } from "react";

// Order matches the section order in src/app/page.tsx
const sections = ["top", "about", "stack", "work", "experience", "philosophy", "workflow", "github", "contact"];
const ITEM = 44; // px height of one row
const VIEW = 264; // px height of the visible wheel (~6 rows)

export const SectionIndicator = () => {
    const [active, setActive] = useState(0);

    useEffect(() => {
        // A section is active when it crosses the vertical middle of the viewport.
        const observer = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (e.isIntersecting) setActive(sections.indexOf(e.target.id));
                }
            },
            { rootMargin: "-50% 0px -50% 0px" }
        );
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <nav
            aria-label="Section navigation"
            className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 md:block"
            style={{
                height: VIEW,
                perspective: 600,
                maskImage: "linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)",
            }}
        >
            {/* rail */}
            <span className="absolute inset-y-0 right-0 w-px bg-foreground/20" />
            {/* glowing bump marking the current section */}
            <span
                className="absolute right-0 top-1/2 h-10 w-2.5 -translate-y-1/2 rounded-l-full border-l-2 border-(--gold) shadow-[-6px_0_14px_-2px_var(--gold)]"
            />

            <ul
                className="relative transition-transform duration-500 ease-out"
                style={{ transform: `translateY(${VIEW / 2 - ITEM / 2 - active * ITEM}px)` }}
            >
                {sections.map((id, i) => {
                    const d = Math.abs(i - active);
                    return (
                        <li key={id} style={{ height: ITEM }}>
                            <a
                                href={`#${id}`}
                                aria-label={`Go to ${id} section`}
                                aria-current={d === 0 ? "true" : undefined}
                                className="flex h-full items-center justify-end gap-2 pr-5 text-sm font-semibold tabular-nums text-foreground transition-all duration-500 hover:opacity-100!"
                                style={{
                                    opacity: Math.max(0.08, 1 - d * 0.35),
                                    transform: `rotateX(${(i - active) * -18}deg) scale(${1 - Math.min(d, 3) * 0.12})`,
                                    transformOrigin: "right center",
                                }}
                            >
                                {String(i).padStart(2, "0")}
                                <span className="h-px w-3 bg-current" />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};
