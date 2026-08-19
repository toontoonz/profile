"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Completed", value: "30+" },
  { label: "Technologies", value: "15+" },
  { label: "Cups of Coffee", value: "∞" },
];

export default function AboutSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();
  const { ref: imageRef, isVisible: imageVisible } =
    useScrollAnimation<HTMLDivElement>({ rootMargin: "0px 0px -100px 0px" });
  const { ref: contentRef, isVisible: contentVisible } =
    useScrollAnimation<HTMLDivElement>({ rootMargin: "0px 0px -100px 0px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-32 px-4 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Profile image */}
          <div
            ref={imageRef}
            className={`flex justify-center transition-all duration-700 delay-200 ${
              imageVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative">
              {/* Gradient border ring */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-[3px]">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src="/images/profile.jpg"
                    alt="Sakpawarin Chaitanapisit"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/10 rounded-full blur-xl" />
            </div>
          </div>

          {/* Text content */}
          <div
            ref={contentRef}
            className={`transition-all duration-700 delay-400 ${
              contentVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-foreground">
              A passionate developer who loves building things
            </h3>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m a Full-Stack Software Engineer with over 5 years of
                experience in building scalable web applications. I specialize in
                modern JavaScript/TypeScript ecosystems and love turning complex
                problems into simple, elegant solutions.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new
                technologies, contributing to open-source projects, or sharing
                knowledge through blog posts and mentoring.
              </p>
              <p>
                I believe in writing clean, maintainable code and creating user
                experiences that are both beautiful and functional.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 ${
                    contentVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    transitionDelay: contentVisible
                      ? `${600 + index * 100}ms`
                      : "0ms",
                  }}
                >
                  <div className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
