"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  left: string;
  top: string;
  opacity: number;
  duration: number;
  delay: number;
}

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "done">("loading");
  const [show, setShow] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generate particles only on the client to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    setParticles(
      Array.from({ length: 20 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        opacity: Math.random() * 0.5 + 0.2,
        duration: 2 + Math.random() * 2,
        delay: Math.random() * 2,
      }))
    );
  }, []);

  useEffect(() => {
    // Simulate loading with phases
    let current = 0;
    intervalRef.current = setInterval(() => {
      const increment = Math.random() * 8 + 2;
      current = Math.min(current + increment, 100);
      setProgress(Math.round(current));

      if (current >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setPhase("done");
        setTimeout(() => setShow(false), 1200);
      }
    }, 80);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Background grid */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Scan line */}
          <motion.div
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-60"
            animate={{ y: ["0vh", "100vh"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          {/* Logo / Icon */}
          <motion.div
            className="relative mb-12"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Outer ring */}
            <motion.div
              className="absolute inset-[-20px] rounded-full border border-[#00d4ff]/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-[-36px] rounded-full border border-[#a855f7]/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />

            {/* Center hexagon */}
            <div className="w-20 h-20 flex items-center justify-center relative">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon
                  points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  className="opacity-40"
                />
                <motion.polygon
                  points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  strokeDasharray="240"
                  animate={{ strokeDashoffset: [240, 0] }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold gradient-text font-[var(--font-space-grotesk)]">
                  &lt;/&gt;
                </span>
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-2xl font-bold tracking-[0.3em] uppercase mb-2 font-[var(--font-space-grotesk)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="gradient-text">Initializing</span>
          </motion.h1>

          <motion.p
            className="text-[#64748b] text-sm tracking-widest uppercase mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {phase === "loading" ? "Loading experience..." : "Ready"}
          </motion.p>

          {/* Progress bar */}
          <motion.div
            className="w-64 relative"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 256 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <div className="h-px w-full bg-[#1e293b] mb-2" />
            <motion.div
              className="h-px bg-gradient-to-r from-[#00d4ff] to-[#a855f7] absolute top-0 left-0"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
            <div className="flex justify-between text-xs text-[#64748b] font-mono">
              <span>SYS.BOOT</span>
              <span className="text-[#00d4ff]">{progress}%</span>
            </div>
          </motion.div>

          {/* Particles — client-only to avoid hydration mismatch */}
          {mounted && particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#00d4ff]"
              style={{
                left: p.left,
                top: p.top,
                opacity: p.opacity,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
