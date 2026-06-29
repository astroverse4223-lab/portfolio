"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Zap, Code2, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import dynamic from "next/dynamic";
import { useMousePosition } from "@/hooks/useMousePosition";
import { siteConfig } from "@/lib/config";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#030712]" />,
});

export default function HeroSection() {
  const mouse = useMousePosition();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleExplore = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        {mounted && (
          <HeroScene mouseX={mouse.normalizedX} mouseY={mouse.normalizedY} />
        )}
      </div>

      {/* Radial dark vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(3,7,18,0.9) 100%)",
        }}
      />

      {/* Center content */}
      <div className="relative z-[2] text-center px-4 max-w-4xl mx-auto">
        {/* Status badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
          <span className="text-[#94a3b8] text-sm">
            {siteConfig.availability ? "Available for Work" : "Currently Busy"}
          </span>
          <span className="text-[#334155] mx-1">•</span>
          <span className="text-[#64748b] text-sm font-mono">2025</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight font-[var(--font-space-grotesk)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <span className="text-white">Building </span>
          <span className="gradient-text">Ideas</span>
          <br />
          <span className="text-white">Into </span>
          <span
            className="text-white"
            style={{ textShadow: "0 0 40px rgba(0,212,255,0.3)" }}
          >
            Reality
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-[#94a3b8] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Explore my projects, experiments, AI tools, and software engineering
          journey. Full-stack developer passionate about crafting exceptional
          digital experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <button onClick={handleExplore} className="btn-primary">
            <Zap className="w-4 h-4" />
            Explore Projects
            <ArrowDown className="w-4 h-4" />
          </button>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GithubIcon className="w-4 h-4" />
            Visit GitHub
          </a>
        </motion.div>

        {/* Tech pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          {["Next.js", "TypeScript", "Three.js", "Python", "Node.js", "React"].map(
            (tech, i) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs glass-light text-[#64748b]"
              >
                {tech}
              </span>
            )
          )}
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 z-[2] hidden lg:block">
        <div className="flex items-center gap-2 text-[#1e293b]">
          <Code2 className="w-4 h-4" />
          <span className="text-xs font-mono">v2.0.0</span>
        </div>
      </div>
      <div className="absolute top-8 right-8 z-[2] hidden lg:block">
        <div className="flex items-center gap-2 text-[#1e293b]">
          <Cpu className="w-4 h-4" />
          <span className="text-xs font-mono">portfolio.exe</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[#334155] text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-[#334155] to-transparent"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
