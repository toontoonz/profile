"use client";

import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { skillCategories } from "@/data/skills";

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();
  const { ref: barsRef, isVisible: barsVisible } =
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

      <div className="max-w-5xl mx-auto relative">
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

        {/* Category Tabs */}
        <div
          className={`flex justify-center mb-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex bg-card border border-border rounded-xl p-1 gap-1">
            {skillCategories.map((cat, index) => (
              <button
                key={cat.category}
                onClick={() => setActiveTab(index)}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === index
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div ref={barsRef} className="space-y-5">
          {skillCategories[activeTab].skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`transition-all duration-500 ${
                barsVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
              style={{
                transitionDelay: barsVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-foreground">
                  {skill.name}
                </span>
                <span className="text-sm font-mono text-primary">
                  {barsVisible ? skill.level : 0}%
                </span>
              </div>
              <div className="h-2.5 bg-card border border-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: barsVisible ? `${skill.level}%` : "0%",
                    transitionDelay: `${index * 100 + 200}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
