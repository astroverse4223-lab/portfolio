"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, Minimize2, Maximize2 } from "lucide-react";
import type { TerminalLine } from "@/lib/types";
import { generateId } from "@/lib/utils";
import { siteConfig } from "@/lib/config";

const COMMANDS: Record<string, () => TerminalLine[]> = {
  help: () => [
    { id: generateId(), type: "info", content: "Available commands:" },
    { id: generateId(), type: "output", content: "  projects    — List all GitHub projects" },
    { id: generateId(), type: "output", content: "  skills      — Show technology stack" },
    { id: generateId(), type: "output", content: "  about       — Developer information" },
    { id: generateId(), type: "output", content: "  github      — Open GitHub profile" },
    { id: generateId(), type: "output", content: "  contact     — Contact information" },
    { id: generateId(), type: "output", content: "  resume      — Download resume" },
    { id: generateId(), type: "output", content: "  clear       — Clear terminal" },
    { id: generateId(), type: "output", content: "  theme       — Toggle theme" },
  ],
  about: () => [
    { id: generateId(), type: "info", content: `${siteConfig.name} — ${siteConfig.title}` },
    { id: generateId(), type: "output", content: siteConfig.bio },
    { id: generateId(), type: "output", content: `📍 Location: ${siteConfig.location}` },
    { id: generateId(), type: "success", content: `✓ Status: ${siteConfig.availability ? "Available for opportunities" : "Currently unavailable"}` },
  ],
  skills: () => [
    { id: generateId(), type: "info", content: "Technology Stack:" },
    ...siteConfig.skills.map((s) => ({
      id: generateId(),
      type: "output" as const,
      content: `  ${s.name.padEnd(16)} [${"█".repeat(Math.round(s.level / 10))}${"░".repeat(10 - Math.round(s.level / 10))}] ${s.level}%`,
    })),
  ],
  github: () => {
    if (typeof window !== "undefined") window.open(siteConfig.social.github, "_blank");
    return [{ id: generateId(), type: "success", content: `Opening ${siteConfig.social.github}...` }];
  },
  contact: () => [
    { id: generateId(), type: "info", content: "Contact Information:" },
    { id: generateId(), type: "output", content: `  Email:    ${siteConfig.social.email}` },
    { id: generateId(), type: "output", content: `  GitHub:   ${siteConfig.social.github}` },
    { id: generateId(), type: "output", content: `  LinkedIn: ${siteConfig.social.linkedin}` },
  ],
  resume: () => {
    if (typeof window !== "undefined") window.open(siteConfig.resumeUrl, "_blank");
    return [
      { id: generateId(), type: "success", content: "Opening resume..." },
      { id: generateId(), type: "output", content: "Tip: You can also find the download button in the footer section." },
    ];
  },
  projects: () => [
    { id: generateId(), type: "info", content: "Scroll to the Projects section to browse all repositories." },
    { id: generateId(), type: "output", content: "Or visit: " + siteConfig.social.github + "?tab=repositories" },
  ],
  theme: () => [{ id: generateId(), type: "info", content: "Theme switching coming soon..." }],
};

interface TerminalProps {
  open: boolean;
  onClose: () => void;
}

export default function Terminal({ open, onClose }: TerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: "0", type: "info", content: `Portfolio Terminal v1.0.0 — Type 'help' for commands` },
    { id: "1", type: "output", content: `Welcome, ${siteConfig.name}` },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [maximized, setMaximized] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();

    const inputLine: TerminalLine = {
      id: generateId(),
      type: "input",
      content: `> ${cmd}`,
    };

    if (trimmed === "clear") {
      setLines([inputLine]);
      return;
    }

    const handler = COMMANDS[trimmed];
    const outputLines: TerminalLine[] = handler
      ? handler()
      : [{ id: generateId(), type: "error", content: `Command not found: ${cmd}. Type 'help' for available commands.` }];

    setLines((prev) => [...prev, inputLine, ...outputLines]);
    setHistory((prev) => [cmd, ...prev].slice(0, 50));
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (input.trim()) runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const newIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(newIdx);
      setInput(history[newIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const newIdx = Math.max(historyIndex - 1, -1);
      setHistoryIndex(newIdx);
      setInput(newIdx === -1 ? "" : (history[newIdx] ?? ""));
    }
  };

  const lineColors: Record<TerminalLine["type"], string> = {
    input: "#00d4ff",
    output: "#94a3b8",
    error: "#ef4444",
    success: "#10b981",
    info: "#a855f7",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed z-[150] glass rounded-2xl overflow-hidden flex flex-col ${
            maximized
              ? "inset-4"
              : "bottom-6 left-6 w-[560px] max-w-[calc(100vw-3rem)] h-80"
          }`}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/8 bg-[#0a0f1e]/80">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ef4444] cursor-pointer" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                <div className="w-3 h-3 rounded-full bg-[#10b981]" />
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <TerminalIcon className="w-3.5 h-3.5 text-[#64748b]" />
                <span className="text-[#64748b] text-xs font-mono">portfolio — terminal</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMaximized(!maximized)}
                className="p-1 rounded hover:bg-white/10 text-[#64748b] hover:text-white transition-all"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded hover:bg-white/10 text-[#64748b] hover:text-white transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Output */}
          <div
            className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line) => (
              <div key={line.id} style={{ color: lineColors[line.type] }}>
                {line.content}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-4 py-3 border-t border-white/8 font-mono text-xs">
            <span className="text-[#00d4ff] select-none">❯</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-[#e2e8f0] outline-none caret-[#00d4ff] placeholder-[#334155]"
              placeholder="type a command..."
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
