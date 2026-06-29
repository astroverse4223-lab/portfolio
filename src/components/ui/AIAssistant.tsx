"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Minimize2 } from "lucide-react";
import type { Message } from "@/lib/types";
import { generateId } from "@/lib/utils";
import { siteConfig } from "@/lib/config";

const RESPONSES: Record<string, string> = {
  hello: `Hi! I'm an AI assistant for ${siteConfig.name}'s portfolio. Ask me about projects, skills, or how to get in touch!`,
  help: `I can help you with:\n• **projects** — browse all projects\n• **skills** — view skill set\n• **contact** — get in touch\n• **github** — open GitHub profile\n• **about** — learn more about me`,
  projects: `Check out the Projects section below! There are repositories covering web apps, AI tools, games, and more. Click any card to see details.`,
  skills: `The Skills section showcases expertise in TypeScript, React, Next.js, Three.js, Python, Node.js, and more. Scroll down to explore the interactive 3D skill cloud!`,
  contact: `You can reach out via:\n• Email: ${siteConfig.social.email}\n• GitHub: ${siteConfig.social.github}\n• LinkedIn: ${siteConfig.social.linkedin}`,
  github: `GitHub profile: ${siteConfig.social.github}\nOpening in a new tab...`,
  about: `${siteConfig.name} is a ${siteConfig.title}. ${siteConfig.bio}`,
  resume: `You can download the resume from the footer section. Scroll down to find the download button!`,
  experience: `Check the Timeline section for a full journey from learning to building production apps. ${siteConfig.skills.length} technologies mastered!`,
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  for (const [key, response] of Object.entries(RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  return `I'm not sure about that, but feel free to explore the portfolio! Try asking about "projects", "skills", "contact", or "github". Type "help" to see all commands.`;
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Hey! 👋 I'm your AI portfolio guide. Ask me about projects, skills, or anything else!`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (open && !minimized) scrollToBottom();
  }, [messages, open, minimized]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: generateId(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    const userInput = input;
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Check for github command
    if (userInput.toLowerCase().includes("github")) {
      window.open(siteConfig.social.github, "_blank");
    }

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

    const botResponse = getBotResponse(userInput);
    const botMsg: Message = {
      id: generateId(),
      role: "assistant",
      content: botResponse,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {/* Chat window */}
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            className="absolute bottom-16 right-0 w-80 md:w-96 glass rounded-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-gradient-to-r from-[#00d4ff]/10 to-[#a855f7]/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-black" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">AI Assistant</p>
                  <p className="text-[#10b981] text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setMinimized(true)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-[#64748b] hover:text-white transition-all"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-[#64748b] hover:text-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 scrollbar-none">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-[#00d4ff] to-[#3b82f6] text-black"
                        : "glass-light text-[#e2e8f0]"
                    }`}
                  >
                    <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="glass-light rounded-2xl px-3 py-2">
                    <div className="flex gap-1 items-center h-4">
                      {[0, 0.2, 0.4].map((delay) => (
                        <motion.span
                          key={delay}
                          className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick actions */}
            <div className="px-4 py-2 border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-none">
              {["projects", "skills", "contact", "github"].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => { setInput(cmd); }}
                  className="flex-shrink-0 px-2 py-1 rounded-lg text-xs border border-white/10 text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all capitalize"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 p-3 border-t border-white/8">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-[#64748b] outline-none focus:border-[#00d4ff]/40 transition-all"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="p-2 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#3b82f6] text-black disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => { setOpen(!open); setMinimized(false); }}
        className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center shadow-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ boxShadow: "0 0 30px rgba(0,212,255,0.4), 0 0 60px rgba(0,212,255,0.1)" }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-black" />
            </motion.div>
          ) : (
            <motion.div key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot className="w-6 h-6 text-black" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification dot */}
        {!open && (
          <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-[#10b981] border-2 border-[#030712] animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}
