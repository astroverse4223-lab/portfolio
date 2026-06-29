"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { siteConfig } from "@/lib/config";

export default function TimelineSection() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section id="timeline" ref={sectionRef} className="relative py-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">My Journey</p>
          <h2 className="section-title text-white mb-4">
            Developer <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-[#64748b] max-w-xl mx-auto">
            From writing first lines of code to building production systems.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d4ff]/50 via-[#a855f7]/50 to-transparent"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-8">
            {siteConfig.timeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  className={`flex items-start gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  {/* Content card */}
                  <div className={`flex-1 ${isLeft ? "md:pr-10 md:text-right" : "md:pl-10"} pl-12 md:pl-0`}>
                    <div
                      className="glass rounded-2xl p-5 group hover:border-opacity-30 transition-all duration-300"
                      style={{ borderColor: `${item.color}20` }}
                    >
                      <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                        <span className="text-xl">{item.icon}</span>
                        <span
                          className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: `${item.color}15`,
                            color: item.color,
                            border: `1px solid ${item.color}30`,
                          }}
                        >
                          {item.year}
                        </span>
                      </div>
                      <h3 className="text-white font-bold mb-1 font-[var(--font-space-grotesk)]">
                        {item.title}
                      </h3>
                      <p className="text-[#64748b] text-sm leading-relaxed mb-3">
                        {item.description}
                      </p>
                      {item.tags && (
                        <div className={`flex flex-wrap gap-1.5 ${isLeft ? "md:justify-end" : ""}`}>
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-[#64748b]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Center node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 z-10"
                      style={{
                        background: item.color,
                        borderColor: item.color,
                        boxShadow: `0 0 12px ${item.color}60`,
                      }}
                      whileHover={{ scale: 1.5 }}
                    />
                  </div>

                  {/* Mobile dot */}
                  <div
                    className="absolute left-0 md:hidden w-8 h-8 rounded-full flex items-center justify-center text-sm z-10"
                    style={{
                      background: `${item.color}20`,
                      border: `2px solid ${item.color}40`,
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
