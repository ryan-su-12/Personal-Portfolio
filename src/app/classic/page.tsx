"use client";

import { useState } from "react";
import Image from "next/image";

type Tab = "summary" | "projects" | "experience" | "more";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/ryan-z-su/",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/ryan-su-12",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    ),
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
];

const INTERESTS = [
  { emoji: "☕", size: 52, x: 5,  y: 10, delay: 0 },
  { emoji: "🎮", size: 46, x: 20, y: 55, delay: 0.8 },
  { emoji: "🏀", size: 50, x: 36, y: 18, delay: 1.4 },
  { emoji: "🎵", size: 44, x: 54, y: 58, delay: 0.3 },
  { emoji: "✈️", size: 48, x: 66, y: 8,  delay: 1.1 },
  { emoji: "🍜", size: 52, x: 80, y: 48, delay: 0.6 },
  { emoji: "📚", size: 44, x: 12, y: 72, delay: 1.7 },
  { emoji: "💻", size: 50, x: 46, y: 74, delay: 0.2 },
  { emoji: "🎨", size: 46, x: 88, y: 72, delay: 1.3 },
  { emoji: "🐶", size: 48, x: 72, y: 36, delay: 0.9 },
];

const PROJECTS = [
  { name: "Nexus", tag: "App", desc: "Coming soon." },
  { name: "Shawarma Insider", tag: "App", desc: "Coming soon." },
  { name: "Flux", tag: "App", desc: "Coming soon." },
  { name: "Cloud Cleanup", tag: "App", desc: "Coming soon." },
  { name: "qmind.ca", tag: "Website", desc: "Website for QMIND, Queen's AI research group.", href: "https://qmind.ca" },
  { name: "cucai.ca", tag: "Website", desc: "Website for CUCAI 2025 — Canada's undergrad AI conference.", href: "https://cucai.ca" },
];

const EXPERIENCE = [
  { role: "SWE Intern @ Questrade", detail: "May 2026 – Present · Toronto, ON" },
  { role: "SWE Intern @ SAP", detail: "Jan 2026 – Apr 2026 · Vancouver, BC" },
  { role: "SWE Intern @ Kinaxis", detail: "Sep 2025 – Dec 2025 · Toronto, ON" },
  { role: "AI Data Trainer @ Cohere", detail: "Oct 2025 – Mar 2026 · Freelance" },
  { role: "Production Engineer Fellow @ Meta × MLH", detail: "Jun 2025 – Aug 2025 · Remote" },
  { role: "SWE Intern @ Manulife", detail: "Apr 2025 – Aug 2025 · Toronto, ON" },
  { role: "SWE Intern @ Scotiabank", detail: "May 2024 – Aug 2024 · Toronto, ON" },
];

const EXTRACURRICULARS = [
  { role: "Release Team & Developer @ Kubernetes", detail: "Jan 2025 – Sep 2025 · Open Source" },
  { role: "Director of Design @ QMIND", detail: "Mar 2024 – Apr 2025" },
  { role: "Frontend Web Developer @ CUCAI", detail: "Oct 2024 – Mar 2025" },
];

export default function Classic() {
  const [tab, setTab] = useState<Tab>("summary");

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
      <div className="max-w-2xl mx-auto px-5 py-10 space-y-8">

        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">Ryan Su</h1>
              <Image src="/logos/bowl.png" alt="avatar" width={36} height={36} className="rounded-full" />
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  title={s.label}
                  className="text-white/40 hover:text-white/80 transition-colors"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          <p className="text-white/45 text-sm">CS @ Queen&apos;s University &nbsp;·&nbsp; SWE Intern @ Questrade</p>

          <p className="text-white/65 text-sm leading-relaxed">
            Software engineer passionate about building elegant products at the intersection of design and engineering.
            Always looking for the next interesting problem to solve. Feel free to explore, reach out, and connect! 👋
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1">
          {(["summary", "projects", "experience", "more"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                tab === t
                  ? "bg-white/10 text-white"
                  : "text-white/35 hover:text-white/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Summary tab */}
        {tab === "summary" && (
          <div className="space-y-8">
            {/* About */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-4">About Me</h2>
              <div className="relative w-full rounded-xl" style={{ height: 200 }}>
                {INTERESTS.map((orb, i) => (
                  <div
                    key={i}
                    className="absolute flex items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.09]"
                    style={{
                      width: orb.size,
                      height: orb.size,
                      left: `${orb.x}%`,
                      top: `${orb.y}%`,
                      fontSize: orb.size * 0.45,
                      animation: `float-orb 4s ease-in-out infinite`,
                      animationDelay: `${orb.delay}s`,
                    }}
                  >
                    {orb.emoji}
                  </div>
                ))}
              </div>
            </section>

            {/* Projects preview */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-4">Projects</h2>
              <div className="grid grid-cols-3 gap-2">
                {PROJECTS.slice(0, 3).map((p) => (
                  <div key={p.name} className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 hover:bg-white/[0.07] transition-colors cursor-pointer" onClick={() => setTab("projects")}>
                    <div className="text-white/75 text-sm font-medium">{p.name}</div>
                    <div className="text-white/25 text-xs mt-0.5">{p.tag}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience preview */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-4">Professional Experience</h2>
              <div className="space-y-2">
                {EXPERIENCE.slice(0, 3).map((e) => (
                  <div key={e.role} className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 hover:bg-white/[0.07] transition-colors cursor-pointer" onClick={() => setTab("experience")}>
                    <div className="text-white/80 text-sm font-medium">{e.role}</div>
                    <div className="text-white/35 text-xs mt-0.5">{e.detail}</div>
                  </div>
                ))}
                <button onClick={() => setTab("experience")} className="text-[#D97757]/70 text-xs hover:text-[#D97757] transition-colors pl-1">
                  View all →
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Projects tab */}
        {tab === "projects" && (
          <div className="space-y-6">
            {["App", "Website"].map((category) => (
              <section key={category}>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-3">{category}s</h2>
                <div className="space-y-2">
                  {PROJECTS.filter((p) => p.tag === category).map((p) => (
                    <div key={p.name} className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 hover:bg-white/[0.07] transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="text-white/80 text-sm font-medium">{p.name}</div>
                        {p.href && (
                          <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-[#D97757]/60 hover:text-[#D97757] transition-colors" onClick={(e) => e.stopPropagation()}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                          </a>
                        )}
                      </div>
                      <div className="text-white/35 text-xs mt-0.5">{p.desc}</div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Experience tab */}
        {tab === "experience" && (
          <div className="space-y-6">
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-3">SWE Internships</h2>
              <div className="space-y-2">
                {EXPERIENCE.map((e) => (
                  <div key={e.role} className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3">
                    <div className="text-white/80 text-sm font-medium">{e.role}</div>
                    <div className="text-white/35 text-xs mt-0.5">{e.detail}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-3">Extra Curriculars</h2>
              <div className="space-y-2">
                {EXTRACURRICULARS.map((e) => (
                  <div key={e.role} className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3">
                    <div className="text-white/80 text-sm font-medium">{e.role}</div>
                    <div className="text-white/35 text-xs mt-0.5">{e.detail}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* More tab */}
        {tab === "more" && (
          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white/25 mb-3">Links</h2>
            <div className="space-y-2">
              {[
                { label: "LinkedIn", value: "linkedin.com/in/ryan-z-su", href: "https://linkedin.com/in/ryan-z-su/" },
                { label: "GitHub", value: "github.com/ryan-su-12", href: "https://github.com/ryan-su-12" },
                { label: "Resume", value: "View PDF", href: "/resume.pdf" },
              ].map((l) => (
                <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 hover:bg-white/[0.07] transition-colors">
                  <span className="text-white/35 text-xs w-20">{l.label}</span>
                  <span className="text-[#D97757]/80 text-sm">{l.value}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/20">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
