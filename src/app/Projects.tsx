"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Project = {
  id: string;
  name: string;
  tech: string[];
  why: string;
  desc: string;
  href?: string;
  isWebsite?: boolean;
};

const ALL_PROJECTS: Project[] = [
  { id: "nexus", name: "Nexus", tech: [], why: "Coming soon.", desc: "Coming soon." },
  { id: "shawarma", name: "Shawarma Insider", tech: [], why: "Coming soon.", desc: "Coming soon." },
  { id: "flux", name: "Flux", tech: [], why: "Coming soon.", desc: "Coming soon." },
  { id: "cloud", name: "Cloud Cleanup", tech: [], why: "Coming soon.", desc: "Coming soon." },
  {
    id: "qmind",
    name: "qmind.ca",
    tech: [],
    why: "Built to represent QMIND online — Queen's University's AI research group.",
    desc: "Coming soon.",
    href: "https://qmind.ca",
    isWebsite: true,
  },
  {
    id: "cucai",
    name: "cucai.ca",
    tech: [],
    why: "Built for the Canadian Undergraduate Conference on AI 2025.",
    desc: "Coming soon.",
    href: "https://cucai.ca",
    isWebsite: true,
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = ALL_PROJECTS.find((p) => p.id === selected) ?? null;

  return (
    <div className="space-y-4 relative">
      <h2 className="text-xl font-medium text-white/90">Projects</h2>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        {ALL_PROJECTS.map((p) => (
          <motion.div
            key={p.id}
            layoutId={`card-${p.id}`}
            onClick={() => setSelected(p.id)}
            className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3.5 cursor-pointer hover:bg-white/[0.07] hover:border-white/10 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div layoutId={`name-${p.id}`} className="flex items-center gap-1.5">
              <span className="text-white/78 font-medium text-sm">{p.name}</span>
              {p.isWebsite && (
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/25">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              )}
            </motion.div>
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
              className="absolute inset-x-12 top-1/2 -translate-y-1/2 bg-[#252525] border border-[#D97757]/30 rounded-2xl p-6 z-20 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <motion.div layoutId={`name-${active.id}`} className="flex items-center gap-2">
                  <span className="text-white/90 font-semibold text-lg">{active.name}</span>
                  {active.isWebsite && (
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/30">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  )}
                </motion.div>

                <button
                  onClick={() => setSelected(null)}
                  className="text-white/30 hover:text-white/70 transition-colors"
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
                {/* Why */}
                <div>
                  <div className="text-[#D97757]/70 text-xs font-semibold uppercase tracking-widest mb-1">Why</div>
                  <p className="text-white/55 text-sm leading-relaxed">{active.why}</p>
                </div>

                {/* Tech stack */}
                {active.tech.length > 0 && (
                  <div>
                    <div className="text-[#D97757]/70 text-xs font-semibold uppercase tracking-widest mb-2">Tech Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50 text-xs">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* About */}
                <div>
                  <div className="text-[#D97757]/70 text-xs font-semibold uppercase tracking-widest mb-1">About</div>
                  <p className="text-white/55 text-sm leading-relaxed">{active.desc}</p>
                </div>

                {/* Link */}
                {active.href && (
                  <a
                    href={active.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D97757]/80 text-sm hover:text-[#D97757] transition-colors"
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
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
