"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, Eye, ExternalLink, Clock, Circle } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { GitHubRepo } from "@/lib/types";
import { formatNumber, formatDate, getLanguageColor, getDifficultyFromSize } from "@/lib/utils";

interface ProjectCardProps {
  repo: GitHubRepo;
  onClick: () => void;
  index: number;
}

export default function ProjectCard({ repo, onClick, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setRotation({ x: -(y - 0.5) * 16, y: (x - 0.5) * 16 });
    setGlowPos({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setGlowPos({ x: 50, y: 50 });
    setIsHovered(false);
  };

  const langColor = getLanguageColor(repo.language);
  const difficulty = getDifficultyFromSize(repo.size);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      style={{
        perspective: "1000px",
      }}
    >
      <div
        ref={cardRef}
        className="glass rounded-2xl overflow-hidden cursor-pointer group relative"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${isHovered ? 1.02 : 1})`,
          transition: isHovered
            ? "transform 0.1s ease"
            : "transform 0.5s ease",
          boxShadow: isHovered
            ? `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${langColor}22`
            : "0 4px 20px rgba(0,0,0,0.3)",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        {/* Glow effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${langColor}15 0%, transparent 60%)`,
          }}
        />

        {/* Top border glow */}
        <div
          className="absolute top-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(to right, transparent, ${langColor}80, transparent)`,
          }}
        />

        {/* Status badge */}
        <div className="absolute top-3 right-3 z-10">
          {repo.archived ? (
            <span className="px-2 py-0.5 rounded-full text-xs bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20">
              Archived
            </span>
          ) : (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20">
              <span className="w-1 h-1 rounded-full bg-[#10b981] animate-pulse" />
              Active
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#00d4ff] transition-colors line-clamp-1 font-[var(--font-space-grotesk)]">
              {repo.name}
            </h3>
            <p className="text-[#64748b] text-sm line-clamp-2 min-h-[2.5rem]">
              {repo.description ?? "No description available."}
            </p>
          </div>

          {/* Topics */}
          {repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {repo.topics.slice(0, 4).map((topic) => (
                <span
                  key={topic}
                  className="px-2 py-0.5 rounded-full text-xs bg-[#00d4ff]/8 text-[#00d4ff]/80 border border-[#00d4ff]/15"
                >
                  {topic}
                </span>
              ))}
              {repo.topics.length > 4 && (
                <span className="px-2 py-0.5 rounded-full text-xs bg-white/5 text-[#64748b]">
                  +{repo.topics.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Stats row */}
          <div className="flex items-center gap-4 mb-4 text-sm text-[#64748b]">
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#f59e0b]" />
              {formatNumber(repo.stargazers_count)}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="w-3.5 h-3.5" />
              {formatNumber(repo.forks_count)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {formatNumber(repo.watchers_count)}
            </span>
            <span className="flex items-center gap-1 ml-auto">
              <Clock className="w-3.5 h-3.5" />
              {formatDate(repo.pushed_at)}
            </span>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-3">
              {repo.language && (
                <span className="flex items-center gap-1.5 text-xs text-[#94a3b8]">
                  <Circle
                    className="w-2.5 h-2.5"
                    style={{ fill: langColor, color: langColor }}
                  />
                  {repo.language}
                </span>
              )}
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: `${difficulty.color}15`,
                  color: difficulty.color,
                  border: `1px solid ${difficulty.color}30`,
                }}
              >
                {difficulty.label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/5 text-[#64748b] hover:text-[#00d4ff] hover:bg-[#00d4ff]/10 transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-white/5 text-[#64748b] hover:text-white hover:bg-white/10 transition-all"
                onClick={(e) => e.stopPropagation()}
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
