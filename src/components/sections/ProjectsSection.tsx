"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SortAsc, Star, Clock, GitBranch, Code } from "lucide-react";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectModal from "@/components/ui/ProjectModal";
import type { GitHubRepo, SortOption } from "@/lib/types";
import { siteConfig } from "@/lib/config";
import { useInView } from "@/hooks/useInView";

interface ProjectsSectionProps {
  repos: GitHubRepo[];
}

const SORT_OPTIONS: { label: string; value: SortOption; icon: React.ElementType }[] = [
  { label: "Stars", value: "stars", icon: Star },
  { label: "Updated", value: "updated", icon: Clock },
  { label: "Created", value: "created", icon: GitBranch },
  { label: "Name", value: "name", icon: Code },
];

export default function ProjectsSection({ repos }: ProjectsSectionProps) {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("stars");
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);

  const filtered = useMemo(() => {
    let result = [...repos];

    // Filter by category
    if (activeFilter !== "All") {
      result = result.filter((r) => {
        const filter = activeFilter.toLowerCase();
        return (
          r.language?.toLowerCase() === filter ||
          r.topics.some((t) => t.toLowerCase().includes(filter)) ||
          r.name.toLowerCase().includes(filter) ||
          (r.description ?? "").toLowerCase().includes(filter)
        );
      });
    }

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description ?? "").toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q)) ||
          (r.language ?? "").toLowerCase().includes(q)
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "stars": return b.stargazers_count - a.stargazers_count;
        case "updated": return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case "created": return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "name": return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

    return result;
  }, [repos, activeFilter, searchQuery, sortBy]);

  return (
    <section id="projects" ref={sectionRef} className="relative py-24">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">Open Source Work</p>
          <h2 className="section-title text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[#64748b] max-w-xl mx-auto">
            {repos.length} repositories • Hover to interact • Click to explore
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          className="space-y-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Search */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[#64748b] outline-none focus:border-[#00d4ff]/40 border border-transparent transition-all"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <SortAsc className="w-4 h-4 text-[#64748b]" />
              <div className="flex gap-1">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSortBy(opt.value)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      sortBy === opt.value
                        ? "bg-[#00d4ff]/15 text-[#00d4ff] border border-[#00d4ff]/30"
                        : "glass-light text-[#64748b] hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {siteConfig.projectFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-[#00d4ff] to-[#3b82f6] text-black font-semibold"
                    : "glass-light text-[#64748b] hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        {(searchQuery || activeFilter !== "All") && (
          <p className="text-[#64748b] text-sm mb-6">
            Showing {filtered.length} of {repos.length} projects
          </p>
        )}

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filtered.map((repo, i) => (
                <ProjectCard
                  key={repo.id}
                  repo={repo}
                  index={i}
                  onClick={() => setSelectedRepo(repo)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="text-center py-24"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-[#64748b] text-lg">No projects found</p>
              <button
                onClick={() => { setActiveFilter("All"); setSearchQuery(""); }}
                className="mt-4 text-[#00d4ff] text-sm hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project modal */}
      <ProjectModal repo={selectedRepo} onClose={() => setSelectedRepo(null)} />
    </section>
  );
}
