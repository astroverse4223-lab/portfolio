"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, MessageSquare, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { useInView } from "@/hooks/useInView";
import { siteConfig } from "@/lib/config";

export default function ContactSection() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    // Simulate submission — integrate with your API or service here
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.social.email,
      href: `mailto:${siteConfig.social.email}`,
      color: "#00d4ff",
    },
    {
      icon: GithubIcon,
      label: "GitHub",
      value: `@${siteConfig.github.username}`,
      href: siteConfig.social.github,
      color: "#a855f7",
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "Connect",
      href: siteConfig.social.linkedin,
      color: "#0a66c2",
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2 className="section-title text-white mb-4">
            Let&apos;s <span className="gradient-text">Collaborate</span>
          </h2>
          <p className="text-[#64748b] max-w-xl mx-auto">
            Open to freelance, full-time, and collaboration opportunities.
            Let&apos;s build something amazing together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Left: Contact links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[#10b981] text-sm font-medium">Available for Work</span>
              </div>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                {siteConfig.bio}
              </p>
              <div className="flex items-center gap-2 mt-4 text-[#64748b] text-sm">
                <MapPin className="w-4 h-4" />
                {siteConfig.location}
              </div>
            </div>

            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 group hover-lift"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                whileHover={{ borderColor: `${link.color}40` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: `${link.color}15`,
                    border: `1px solid ${link.color}25`,
                  }}
                >
                  <link.icon className="w-5 h-5" style={{ color: link.color }} />
                </div>
                <div>
                  <p className="text-[#64748b] text-xs">{link.label}</p>
                  <p className="text-white text-sm font-medium">{link.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {status === "sent" ? (
              <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.4 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-[#10b981] mx-auto mb-4" />
                </motion.div>
                <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                <p className="text-[#64748b] text-sm">
                  Thanks for reaching out. I&apos;ll get back to you shortly!
                </p>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-6 text-[#00d4ff] text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-[#00d4ff]" />
                  <span className="text-white font-semibold text-sm">Send a Message</span>
                </div>

                <div>
                  <label className="text-[#64748b] text-xs mb-1 block">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full glass-light rounded-xl px-4 py-3 text-sm text-white placeholder-[#475569] outline-none focus:border-[#00d4ff]/40 border border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="text-[#64748b] text-xs mb-1 block">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full glass-light rounded-xl px-4 py-3 text-sm text-white placeholder-[#475569] outline-none focus:border-[#00d4ff]/40 border border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="text-[#64748b] text-xs mb-1 block">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about your project..."
                    className="w-full glass-light rounded-xl px-4 py-3 text-sm text-white placeholder-[#475569] outline-none focus:border-[#00d4ff]/40 border border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full justify-center"
                >
                  {status === "sending" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
