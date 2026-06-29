"use client";

import { useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import Background from "@/components/ui/Background";
import Navbar from "@/components/ui/Navbar";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import AIAssistant from "@/components/ui/AIAssistant";
import Terminal from "@/components/ui/Terminal";
import Footer from "@/components/ui/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import TimelineSection from "@/components/sections/TimelineSection";
import StatsSection from "@/components/sections/StatsSection";
import ContactSection from "@/components/sections/ContactSection";
import type { GitHubRepo, GitHubUser } from "@/lib/types";

interface HomeClientProps {
  repos: GitHubRepo[];
  user: GitHubUser | null;
}

export default function HomeClient({ repos, user }: HomeClientProps) {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <>
      <LoadingScreen />
      <Background />
      <ScrollProgress />
      <Navbar />

      {/* Terminal keyboard shortcut */}
      <button
        onClick={() => setTerminalOpen(true)}
        className="fixed bottom-6 left-6 z-[90] flex items-center gap-2 px-3 py-2 glass rounded-xl text-[#64748b] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all text-xs font-mono"
        title="Open Terminal (Ctrl+`)"
      >
        <TerminalIcon className="w-3.5 h-3.5" />
        <span className="hidden sm:block">terminal</span>
      </button>

      <main className="relative z-[10]">
        <HeroSection />
        <ProjectsSection repos={repos} />
        <SkillsSection />
        <TimelineSection />
        <StatsSection user={user} repos={repos} />
        <ContactSection />
        <Footer />
      </main>

      <AIAssistant />
      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}
