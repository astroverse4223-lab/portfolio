"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Download, ArrowUp, Heart, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/8 mt-16">
      {/* Gradient border top */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/50 to-transparent" />

      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center">
                <span className="text-black text-sm font-bold">&lt;/&gt;</span>
              </div>
              <span className="font-bold text-white text-lg font-[var(--font-space-grotesk)]">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-[#64748b] text-sm leading-relaxed mb-4">{siteConfig.title}</p>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#64748b]" />
              <span className="text-[#64748b] text-sm">{siteConfig.location}</span>
            </div>
            {siteConfig.availability && (
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#10b981]/30 bg-[#10b981]/10">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[#10b981] text-xs font-medium">Open to Opportunities</span>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-[var(--font-space-grotesk)]">Navigation</h3>
            <ul className="space-y-2">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => document.getElementById(item.href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" })}
                    className="text-[#64748b] hover:text-[#00d4ff] text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-[var(--font-space-grotesk)]">Connect</h3>
            <div className="space-y-3">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#64748b] hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg glass-light flex items-center justify-center group-hover:bg-white/10 transition-all">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <span className="text-sm">GitHub</span>
                <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#64748b] hover:text-[#0a66c2] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg glass-light flex items-center justify-center group-hover:bg-[#0a66c2]/10 transition-all">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <span className="text-sm">LinkedIn</span>
                <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href={`mailto:${siteConfig.social.email}`}
                className="flex items-center gap-3 text-[#64748b] hover:text-[#00d4ff] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg glass-light flex items-center justify-center group-hover:bg-[#00d4ff]/10 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">{siteConfig.social.email}</span>
              </a>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#64748b] hover:text-[#a855f7] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg glass-light flex items-center justify-center group-hover:bg-[#a855f7]/10 transition-all">
                  <Download className="w-4 h-4" />
                </div>
                <span className="text-sm">Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-[#475569] text-sm flex items-center gap-1">
            © 2025 {siteConfig.name}. Built with
            <Heart className="w-3.5 h-3.5 text-[#ef4444] mx-0.5" />
            using Next.js & Three.js
          </p>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-[#64748b] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all text-sm"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
