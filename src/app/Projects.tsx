"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type Project = {
  id: string;
  name: string;
  tech: string[];
  why: string;
  desc: string;
  href?: string;
  github?: string;
  isWebsite?: boolean;
  image?: string;
};

const ALL_PROJECTS: Project[] = [
  { id: "nexus", name: "Nexus", tech: [], why: "Understand why your portfolio performs the way it does.", desc: "Coming soon.", github: "https://github.com/ryan-su-12/nexus", image: "/nexus.png" },
  { id: "foresights", name: "Foresights", tech: [], why: "Want a better golf swing? Use Foresights!", desc: "Coming soon.", github: "https://github.com/ryan-su-12/hack-the-hill-foresights" },
  { id: "flux", name: "Flux", tech: [], why: "Mind Map making app with build in note taking, using LLM's to give mindmaps at the click of a button", desc: "Coming soon.", github: "https://github.com/ryan-su-12/Flux", image: "/flux.jpg" },
  { id: "cloud", name: "Cloud Cleanup", tech: [], why: "Create a Go tool that scans an AWS account for unused or underutilized resources and either reports them or automates their cleanup.", desc: "Coming soon.", github: "https://github.com/ryan-su-12/cloudcleanup", image: "/cloudcleanup.png" },
  {
    id: "qmind",
    name: "qmind.ca",
    tech: [],
    why: "Built to represent QMIND online — Queen's University's AI research group.",
    desc: "qmind website",
    href: "https://qmind.ca",
    isWebsite: true,
    image: "/logos/qmind.jpg",
  },
  {
    id: "cucai",
    name: "cucai.ca",
    tech: [],
    why: "Built for the Canadian Undergraduate Conference on AI 2025.",
    desc: "cucai website",
    href: "https://cucai.ca",
    isWebsite: true,
    image: "/logos/cucai.jpg",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = ALL_PROJECTS.find((p) => p.id === selected) ?? null;

  return (
    <div className="space-y-4 relative">
      <h2 className="text-xl font-medium text-white/90">Projects</h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ALL_PROJECTS.map((p) => (
          <motion.div
            key={p.id}
            layoutId={`card-${p.id}`}
            onClick={() => setSelected(p.id)}
            className="bg-white/[0.04] border border-white/[0.07] rounded-xl overflow-hidden cursor-pointer hover:bg-white/[0.07] hover:border-white/10 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Thumbnail */}
            <div className="w-full h-28 bg-white/[0.04] border-b border-white/[0.06] flex items-center justify-center overflow-hidden">
              {p.image ? (
                <Image src={p.image} alt={p.name} width={400} height={112} className="w-full h-full object-cover" />
              ) : (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/15">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              )}
            </div>
            {/* Name */}
            <div className="p-3">
              <motion.div layoutId={`name-${p.id}`} className="flex items-center gap-1.5">
                <span className="text-white/80 font-medium text-sm">{p.name}</span>
                {p.isWebsite && (
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/45">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                )}
              </motion.div>
              <p className="text-white/40 text-xs mt-0.5">{p.isWebsite ? "Website" : "App"}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Focused overlay */}
      <AnimatePresence>
        {active && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#1a1a1a]/80 backdrop-blur-sm rounded-2xl z-10"
              onClick={() => setSelected(null)}
            />

            {/* Focused card */}
            <motion.div
              layoutId={`card-${active.id}`}
              className="absolute inset-x-2 sm:inset-x-12 top-1/2 -translate-y-1/2 bg-[#252525] border border-[#6395FF]/30 rounded-2xl p-4 sm:p-6 z-20 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <motion.div layoutId={`name-${active.id}`} className="flex items-center gap-2">
                  <span className="text-white/90 font-semibold text-lg">{active.name}</span>
                  {active.isWebsite && (
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/50">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  )}
                </motion.div>

                <button
                  onClick={() => setSelected(null)}
                  className="text-white/50 hover:text-white/70 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                {/* Tech stack */}
                {active.tech.length > 0 && (
                  <div>
                    <div className="text-[#6395FF]/70 text-xs font-semibold uppercase tracking-widest mb-2">Tech Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50 text-xs">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Why */}
                <div>
                  <div className="text-[#6395FF]/70 text-xs font-semibold uppercase tracking-widest mb-1">About</div>
                  <p className="text-white/55 text-sm leading-relaxed">{active.desc}</p>
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  {active.github && (
                    <a
                      href={active.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/50 text-sm hover:text-white/80 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                  {active.href && (
                    <a
                      href={active.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#6395FF]/80 text-sm hover:text-[#6395FF] transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Visit site
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
