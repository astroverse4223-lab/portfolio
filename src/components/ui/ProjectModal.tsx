"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, GitFork, Eye, ExternalLink, Clock, Circle, Tag, AlertCircle, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { GitHubRepo } from "@/lib/types";
import { formatNumber, formatDate, getLanguageColor, getDifficultyFromSize } from "@/lib/utils";

interface ProjectModalProps {
  repo: GitHubRepo | null;
  onClose: () => void;
}

export default function ProjectModal({ repo, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (repo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [repo]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {repo && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass rounded-3xl"
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 40 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl glass-light text-[#94a3b8] hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero image */}
            <div className="relative h-48 md:h-64 overflow-hidden rounded-t-3xl">
              <img
                src={repo.image ?? `https://opengraph.githubassets.com/1/${repo.full_name}`}
                alt={repo.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://opengraph.githubassets.com/1/${repo.full_name}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6">
                <h2 className="text-2xl md:text-3xl font-bold text-white font-[var(--font-space-grotesk)]">
                  {repo.name}
                </h2>
                {repo.language && (
                  <span
                    className="flex items-center gap-1.5 text-sm mt-1"
                    style={{ color: getLanguageColor(repo.language) }}
                  >
                    <Circle
                      className="w-2.5 h-2.5"
                      style={{ fill: getLanguageColor(repo.language), color: getLanguageColor(repo.language) }}
                    />
                    {repo.language}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              {/* Stats grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "Stars", value: formatNumber(repo.stargazers_count), icon: Star, color: "#f59e0b" },
                  { label: "Forks", value: formatNumber(repo.forks_count), icon: GitFork, color: "#00d4ff" },
                  { label: "Watchers", value: formatNumber(repo.watchers_count), icon: Eye, color: "#a855f7" },
                  { label: "Issues", value: formatNumber(repo.open_issues_count), icon: AlertCircle, color: "#ef4444" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-light rounded-xl p-3 text-center">
                    <stat.icon className="w-4 h-4 mx-auto mb-1" style={{ color: stat.color }} />
                    <div className="text-white font-bold">{stat.value}</div>
                    <div className="text-[#64748b] text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Description */}
              {repo.description && (
                <div>
                  <h3 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Description
                  </h3>
                  <p className="text-[#e2e8f0] leading-relaxed">{repo.description}</p>
                </div>
              )}

              {/* Topics */}
              {repo.topics.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Topics
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {repo.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 rounded-full text-sm bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/20"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Meta info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-[#64748b]">Created</span>
                    <span className="text-[#94a3b8]">{formatDate(repo.created_at)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-[#64748b]">Last Updated</span>
                    <span className="text-[#94a3b8]">{formatDate(repo.updated_at)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[#64748b]">Last Push</span>
                    <span className="text-[#94a3b8] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(repo.pushed_at)}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-[#64748b]">Branch</span>
                    <span className="text-[#94a3b8]">{repo.default_branch}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-[#64748b]">Visibility</span>
                    <span className="text-[#94a3b8] capitalize">{repo.visibility}</span>
                  </div>
                  {repo.license && (
                    <div className="flex items-center justify-between py-2">
                      <span className="text-[#64748b]">License</span>
                      <span className="text-[#94a3b8]">{repo.license.spdx_id}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[#64748b]">Difficulty</span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: `${getDifficultyFromSize(repo.size).color}15`,
                        color: getDifficultyFromSize(repo.size).color,
                        border: `1px solid ${getDifficultyFromSize(repo.size).color}30`,
                      }}
                    >
                      {getDifficultyFromSize(repo.size).label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 justify-center min-w-[140px]"
                >
                  <GithubIcon className="w-4 h-4" />
                  View on GitHub
                </a>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 justify-center min-w-[140px]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
