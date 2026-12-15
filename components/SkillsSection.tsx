"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { skillCategories } from "@/data/skills";

export default function SkillsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();
  const { ref: gridRef, isVisible: gridVisible } =
    useScrollAnimation<HTMLDivElement>({ rootMargin: "0px 0px -80px 0px" });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 sm:py-32 px-4 relative"
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section title */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4" />
        </div>

        {/* Category cards */}
        <div ref={gridRef} className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, index) => (
            <div
              key={cat.category}
              className={`rounded-xl bg-card border border-border p-6 hover:border-primary/40 transition-all duration-500 ${
                gridVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: gridVisible ? `${index * 150}ms` : "0ms",
              }}
            >
              <h3 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-3">
                <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-primary to-secondary" />
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1.5 text-sm rounded-lg bg-primary/10 text-foreground/90 border border-primary/20 hover:bg-primary/20 hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
