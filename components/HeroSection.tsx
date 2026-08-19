"use client";

import { useEffect, useState } from "react";
import { useTypingEffect } from "@/hooks/useTypingEffect";

const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "UI/UX Enthusiast",
  "Problem Solver",
];

export default function HeroSection() {
  const { text } = useTypingEffect({
    words: roles,
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseTime: 2500,
  });

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated gradient orbs with parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute top-1/3 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-float-delayed"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-glow"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        />
        {/* Extra decorative orbs */}
        <div
          className="absolute top-10 right-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div
          className="absolute bottom-1/3 -right-10 w-48 h-48 bg-accent/8 rounded-full blur-2xl"
          style={{ transform: `translateY(${scrollY * -0.15}px)` }}
        />
      </div>

      {/* Grid pattern overlay with parallax */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          transform: `translateY(${scrollY * 0.05}px)`,
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{
          transform: `translateY(${scrollY * 0.1}px)`,
          opacity: Math.max(0, 1 - scrollY / 600),
        }}
      >
        {/* Greeting */}
        <p className="text-muted text-lg sm:text-xl mb-4 font-mono">
          Hi there, I&apos;m
        </p>

        {/* Name */}
        <h1 className="font-bold mb-6">
          <span className="gradient-text text-4xl sm:text-6xl lg:text-7xl block">
            Sakpawarin
          </span>
          <span className="gradient-text text-2xl sm:text-3xl lg:text-4xl block mt-2 opacity-80">
            Chaitanapisit
          </span>
          <span className="block mt-3 text-lg sm:text-xl text-muted font-mono font-normal">
            (&quot;Toon&quot;)
          </span>
        </h1>

        {/* Typing Effect */}
        <div className="h-12 sm:h-14 flex items-center justify-center mb-8">
          <span className="text-xl sm:text-2xl lg:text-3xl text-muted font-mono">
            {text}
            <span className="inline-block w-0.5 h-6 sm:h-8 bg-primary ml-1 animate-pulse" />
          </span>
        </div>

        {/* Description */}
        <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          I build exceptional digital experiences with modern web technologies.
          Passionate about clean code, performance, and creating solutions that
          make a difference.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium text-sm sm:text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-lg border border-border text-foreground font-medium text-sm sm:text-base hover:bg-card hover:border-primary/50 transition-all gradient-border"
          >
            Contact Me
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted animate-bounce">
          <span className="text-xs font-mono">Scroll</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
