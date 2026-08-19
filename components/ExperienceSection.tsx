"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { experiences } from "@/data/experiences";

export default function ExperienceSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();
  const { ref: timelineRef, isVisible: timelineVisible } =
    useScrollAnimation<HTMLDivElement>({ rootMargin: "0px 0px -50px 0px" });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 sm:py-32 px-4 relative"
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Section title */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            My professional journey building software and solving problems
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4" />
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Gradient timeline line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

          {/* Experience entries */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative pl-12 sm:pl-20 transition-all duration-700 ${
                  timelineVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-8"
                }`}
                style={{
                  transitionDelay: timelineVisible
                    ? `${index * 150}ms`
                    : "0ms",
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 sm:left-6.5 top-1.5 w-3 h-3 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-background" />

                {/* Content card */}
                <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-primary/80 font-medium text-sm">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-muted bg-card-hover px-3 py-1 rounded-full border border-border whitespace-nowrap">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Description bullets */}
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
