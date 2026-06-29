"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useInView } from "@/hooks/useInView";
import { siteConfig } from "@/lib/config";
import type { Skill } from "@/lib/types";

const SkillsScene = dynamic(() => import("@/components/3d/SkillsScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-[#64748b] text-sm">
      Loading 3D scene...
    </div>
  ),
});

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Database", value: "database" },
  { label: "Tools", value: "tools" },
  { label: "3D/Graphics", value: "3d" },
  { label: "AI/ML", value: "ai" },
];

interface SkillCardProps {
  skill: Skill;
  index: number;
}

function SkillCard({ skill, index }: SkillCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="glass rounded-xl p-4 cursor-default relative overflow-hidden group"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        boxShadow: hovered ? `0 0 20px ${skill.color}30` : "none",
        borderColor: hovered ? `${skill.color}30` : "rgba(255,255,255,0.08)",
      }}
    >
      {/* Glow background */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 50%, ${skill.color}08 0%, transparent 70%)` }}
      />

      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{skill.icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm truncate">{skill.name}</p>
          <p className="text-[#64748b] text-xs">{skill.years}y exp</p>
        </div>
        <span className="text-xs font-mono font-bold" style={{ color: skill.color }}>
          {skill.level}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(to right, ${skill.color}, ${skill.color}80)` }}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ delay: index * 0.04 + 0.3, duration: 0.8, ease: "easeOut" }}
        />
      </div>

      {/* Hover detail */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="mt-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-[#64748b] text-xs mt-2">{skill.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState("all");
  const [view, setView] = useState<"grid" | "3d">("grid");

  const filteredSkills = activeCategory === "all"
    ? siteConfig.skills
    : siteConfig.skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" ref={sectionRef} className="relative py-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">Expertise</p>
          <h2 className="section-title text-white mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-[#64748b] max-w-xl mx-auto">
            {siteConfig.skills.length} technologies mastered across frontend, backend, and beyond.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat.value
                    ? "bg-gradient-to-r from-[#00d4ff] to-[#3b82f6] text-black font-semibold"
                    : "glass-light text-[#64748b] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex glass-light rounded-xl overflow-hidden">
            {(["grid", "3d"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 text-xs font-medium transition-all ${
                  view === v
                    ? "bg-[#00d4ff]/20 text-[#00d4ff]"
                    : "text-[#64748b] hover:text-white"
                }`}
              >
                {v === "3d" ? "3D View" : "Grid View"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3D View */}
        <AnimatePresence mode="wait">
          {view === "3d" ? (
            <motion.div
              key="3d"
              className="h-[500px] md:h-[600px] rounded-2xl overflow-hidden glass"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SkillsScene skills={filteredSkills} />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredSkills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
