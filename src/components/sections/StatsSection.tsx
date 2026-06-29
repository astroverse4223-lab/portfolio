"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  GitBranch, Star, Users, Code2, Calendar, Zap, BookOpen, Activity,
} from "lucide-react";
import { useInView } from "@/hooks/useInView";
import type { GitHubUser, GitHubRepo, LanguageStat } from "@/lib/types";
import { formatNumber, getLanguageColor } from "@/lib/utils";

interface StatsSectionProps {
  user: GitHubUser | null;
  repos: GitHubRepo[];
}

function AnimatedCounter({ target, duration = 1500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const update = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, [started, target, duration]);

  return <span ref={ref}>{formatNumber(count)}</span>;
}

export default function StatsSection({ user, repos }: StatsSectionProps) {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  // Compute language stats
  const langStats: LanguageStat[] = (() => {
    const counts: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1;
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, count]) => ({
        name,
        count,
        color: getLanguageColor(name),
        percentage: Math.round((count / total) * 100),
      }));
  })();

  // Star distribution
  const starData = [
    { label: "0 stars", count: repos.filter((r) => r.stargazers_count === 0).length },
    { label: "1-5", count: repos.filter((r) => r.stargazers_count >= 1 && r.stargazers_count <= 5).length },
    { label: "6-20", count: repos.filter((r) => r.stargazers_count >= 6 && r.stargazers_count <= 20).length },
    { label: "21-50", count: repos.filter((r) => r.stargazers_count >= 21 && r.stargazers_count <= 50).length },
    { label: "51+", count: repos.filter((r) => r.stargazers_count > 50).length },
  ];

  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);

  const stats = [
    {
      label: "Repositories",
      value: user?.public_repos ?? repos.length,
      icon: BookOpen,
      color: "#00d4ff",
    },
    { label: "Total Stars", value: totalStars, icon: Star, color: "#f59e0b" },
    { label: "Total Forks", value: totalForks, icon: GitBranch, color: "#a855f7" },
    { label: "Followers", value: user?.followers ?? 0, icon: Users, color: "#3b82f6" },
    { label: "Languages", value: langStats.length, icon: Code2, color: "#10b981" },
    {
      label: "Years Coding",
      value: user ? new Date().getFullYear() - new Date(user.created_at).getFullYear() : 5,
      icon: Calendar,
      color: "#f59e0b",
    },
    { label: "Active Projects", value: repos.filter((r) => !r.archived).length, icon: Activity, color: "#00d4ff" },
    { label: "Gists", value: user?.public_gists ?? 0, icon: Zap, color: "#a855f7" },
  ];

  return (
    <section id="stats" ref={sectionRef} className="relative py-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">By the Numbers</p>
          <h2 className="section-title text-white mb-4">
            GitHub <span className="gradient-text">Statistics</span>
          </h2>
          <p className="text-[#64748b] max-w-xl mx-auto">
            Real-time data pulled directly from the GitHub API.
          </p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-5 text-center hover:border-opacity-30 transition-all duration-300 group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              style={{
                borderColor: `${stat.color}15`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div
                className="text-3xl font-bold mb-1 font-[var(--font-space-grotesk)]"
                style={{ color: stat.color }}
              >
                <AnimatedCounter target={stat.value} />
              </div>
              <div className="text-[#64748b] text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Language pie */}
          <motion.div
            className="glass rounded-2xl p-6"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3 className="text-white font-semibold mb-6 font-[var(--font-space-grotesk)]">
              Languages Used
            </h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={langStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    dataKey="count"
                    strokeWidth={0}
                  >
                    {langStats.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,20,40,0.9)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      color: "#e2e8f0",
                    }}
                    formatter={(value) => [`${value} repos`]}
                  />
                  <Legend
                    formatter={(value: string) => (
                      <span className="text-xs text-[#94a3b8]">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Star distribution */}
          <motion.div
            className="glass rounded-2xl p-6"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <h3 className="text-white font-semibold mb-6 font-[var(--font-space-grotesk)]">
              Star Distribution
            </h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={starData} barSize={32}>
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,20,40,0.9)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      color: "#e2e8f0",
                    }}
                    formatter={(value) => [`${value} repos`]}
                  />
                  <Bar dataKey="count" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00d4ff" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.5} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
