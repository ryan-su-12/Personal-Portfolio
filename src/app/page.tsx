"use client";

import { useState, useRef, useEffect } from "react";

const NAV_ICONS = [
  {
    label: "Sidebar",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </svg>
    ),
    active: true,
  },
  {
    label: "New chat",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  {
    label: "Search",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="7" />
        <line x1="16.5" y1="16.5" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    label: "Projects",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: "Recents",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
      </svg>
    ),
  },
  {
    label: "Starred",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    label: "Agents",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="8" r="3" />
        <circle cx="8" cy="16" r="3" />
        <circle cx="16" cy="16" r="3" />
      </svg>
    ),
  },
  {
    label: "API",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
];

type Section = "about" | "experience" | "projects" | "extracurriculars" | "contact";

const SECTIONS: { value: Section; label: string }[] = [
  { value: "about", label: "About" },
  { value: "experience", label: "Experience" },
  { value: "projects", label: "Projects" },
  { value: "extracurriculars", label: "Extra Curriculars" },
  { value: "contact", label: "Contact" },
];

const SECTION_CONTENT: Record<Section, React.ReactNode> = {
  about: (
    <div className="space-y-3">
      <h2 className="text-xl font-medium text-white/90">About Me</h2>
      <p className="text-white/60 leading-relaxed text-sm">
        Hi, I&apos;m Ryan — a software engineer passionate about building elegant, user-focused products.
        I love working at the intersection of design and engineering, and I&apos;m always looking for
        ways to make complex things feel simple.
      </p>
      <p className="text-white/60 leading-relaxed text-sm">
        When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open source,
        or enjoying the outdoors.
      </p>
    </div>
  ),
  experience: (
    <div className="space-y-6">
      <h2 className="text-xl font-medium text-white/90">Experience</h2>

      {/* SWE Internships */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/25">SWE Internships</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>
        <div className="space-y-4">
          {[
            { role: "Software Engineer Intern", company: "SAP", period: "Jan 2026 – Present", location: "Vancouver, BC" },
            { role: "Software Engineer Intern", company: "Kinaxis", period: "Sep 2025 – Dec 2025", location: "Toronto, ON" },
            { role: "Software Engineer Intern", company: "Manulife", period: "Apr 2025 – Aug 2025", location: "Toronto, ON" },
            { role: "Software Engineer Intern", company: "Questrade", period: "—", location: "Toronto, ON" },
            { role: "Software Engineer Intern", company: "Scotiabank", period: "May 2024 – Aug 2024", location: "Toronto, ON" },
          ].map((job) => (
            <div key={job.company} className="flex items-start justify-between border-l-2 border-[#D97757]/30 pl-3">
              <div>
                <div className="text-white/75 text-sm font-medium">{job.role}</div>
                <div className="text-[#D97757]/70 text-xs mt-0.5">{job.company}</div>
                <div className="text-white/30 text-xs mt-0.5">{job.location}</div>
              </div>
              <span className="text-white/25 text-xs shrink-0 ml-4 mt-0.5">{job.period}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Side Quests */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/25">Side Quests</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>
        <div className="space-y-4">
          {[
            {
              role: "AI Data Trainer",
              company: "Cohere",
              period: "Oct 2025 – Mar 2026",
              location: "Freelance · Remote",
              desc: "Trained and evaluated large language models to improve output quality and alignment.",
            },
            {
              role: "Production Engineer Fellow",
              company: "Meta × MLH Fellowship",
              period: "Jun 2025 – Aug 2025",
              location: "Remote",
              desc: "Selected for the MLH Fellowship partnered with Meta, focusing on production engineering and systems.",
            },
          ].map((job) => (
            <div key={job.company} className="border-l-2 border-white/10 pl-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-white/75 text-sm font-medium">{job.role}</div>
                  <div className="text-white/40 text-xs mt-0.5">{job.company}</div>
                  <div className="text-white/25 text-xs mt-0.5">{job.location}</div>
                </div>
                <span className="text-white/25 text-xs shrink-0 ml-4 mt-0.5">{job.period}</span>
              </div>
              <p className="text-white/40 text-xs mt-1.5 leading-relaxed">{job.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  projects: (
    <div className="space-y-5">
      <h2 className="text-xl font-medium text-white/90">Projects</h2>

      {/* Apps */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/25">Apps</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { name: "Nexus", tech: "—", desc: "Coming soon." },
            { name: "Shawarma Insider", tech: "—", desc: "Coming soon." },
            { name: "Flux", tech: "—", desc: "Coming soon." },
            { name: "Cloud Cleanup", tech: "—", desc: "Coming soon." },
          ].map((p) => (
            <div key={p.name} className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3.5 hover:bg-white/[0.07] transition-colors cursor-pointer">
              <div className="text-white/78 font-medium text-sm mb-1">{p.name}</div>
              <div className="text-[#D97757]/60 text-xs mb-1.5">{p.tech}</div>
              <p className="text-white/35 text-xs leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Websites */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/25">Websites</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { name: "qmind.ca", href: "https://qmind.ca", desc: "Website for QMIND, Queen&apos;s AI research group." },
            { name: "cucai.ca", href: "https://cucai.ca", desc: "Website for the Canadian Undergraduate Conference on AI." },
          ].map((p) => (
            <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer"
              className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3.5 hover:bg-white/[0.07] transition-colors block">
              <div className="flex items-center gap-1.5 mb-1">
                <div className="text-white/78 font-medium text-sm">{p.name}</div>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/25">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </div>
              <p className="text-white/35 text-xs leading-relaxed">{p.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  ),
  extracurriculars: (
    <div className="space-y-5">
      <h2 className="text-xl font-medium text-white/90">Extra Curriculars</h2>
      <div className="space-y-5">
        {[
          {
            role: "Release Team & Developer",
            org: "Kubernetes",
            period: "Jan 2025 – Sep 2025",
            desc: "Contributed to release notes and documentation for Kubernetes releases.",
          },
          {
            role: "Director of Design",
            org: "QMIND",
            period: "Mar 2024 – Apr 2025",
            desc: "Managed 2 client-facing AI projects (Blue J, Noda) and 3 internal innovation AI projects. Led design direction across the organization.",
          },
          {
            role: "Frontend Web Developer",
            org: "Canadian Undergraduate Conference on Artificial Intelligence (CUCAI)",
            period: "Oct 2024 – Mar 2025",
            desc: "Built and maintained the frontend for CUCAI 2025 — a national AI conference for undergraduate students.",
          },
        ].map((e) => (
          <div key={e.role} className="border-l-2 border-[#D97757]/30 pl-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-white/75 text-sm font-medium">{e.role}</div>
                <div className="text-[#D97757]/70 text-xs mt-0.5">{e.org}</div>
              </div>
              <span className="text-white/25 text-xs shrink-0 ml-4 mt-0.5">{e.period}</span>
            </div>
            <p className="text-white/40 text-xs mt-1.5 leading-relaxed">{e.desc}</p>
          </div>
        ))}
      </div>
    </div>
  ),
  contact: (
    <div className="space-y-4">
      <h2 className="text-xl font-medium text-white/90">Contact</h2>
      <p className="text-white/55 text-sm">Feel free to reach out — I&apos;m always open to new opportunities and conversations.</p>
      <div className="space-y-2">
        {[
          { label: "Email", value: "ryan@example.com" },
          { label: "LinkedIn", value: "linkedin.com/in/ryan-z-su" },
          { label: "GitHub", value: "github.com/ryan-su-12" },
        ].map((c) => (
          <div key={c.label} className="flex items-center gap-3">
            <span className="text-white/30 text-xs w-16">{c.label}</span>
            <span className="text-[#D97757]/80 text-sm">{c.value}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

function ClaudeIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      {Array.from({ length: 6 }, (_, i) => {
        const rad = ((i * 30 - 90) * Math.PI) / 180;
        return (
          <line
            key={i}
            x1="18" y1="18"
            x2={18 + 14 * Math.cos(rad)}
            y2={18 + 14 * Math.sin(rad)}
            stroke="#D97757"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedLabel = SECTIONS.find((s) => s.value === activeSection)?.label;
  return (
    <div className="flex h-screen bg-[#1a1a1a] text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="flex flex-col items-center py-4 px-2 w-12 gap-4 border-r border-white/5 shrink-0">
        {NAV_ICONS.map(({ label, svg, active }, i) => (
          <button
            key={label}
            title={label}
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
              active ? "bg-white/10 text-white" : "text-white/35 hover:text-white/65 hover:bg-white/5"
            } ${i === 0 ? "mb-1" : ""}`}
          >
            {svg}
          </button>
        ))}
        <div className="flex-1" />
        <button
          title="Account"
          className="w-8 h-8 flex items-center justify-center rounded-full bg-[#333] text-white/60 text-xs font-semibold hover:bg-white/10 transition-colors"
        >
          RS
        </button>
      </aside>

      {/* Ghost icon top-right */}
      <div className="absolute top-4 right-4 text-white/20">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 3L12 19l2.5 3L17 19l3 3V10a8 8 0 0 0-8-8z" />
        </svg>
      </div>

      {/* Main */}
      <main className="flex flex-col flex-1 items-center justify-center px-4 pb-10 relative">
        {/* Greeting */}
        <div className="flex items-center gap-3 mb-7">
          <ClaudeIcon />
          <h1 className="text-[2.2rem] font-light tracking-tight text-white/88">
            Welcome to my portfolio
          </h1>
        </div>

        {/* Section content panel */}
        {activeSection && (
          <div className="w-full max-w-2xl bg-[#222] border border-white/[0.07] rounded-2xl p-5 mb-4 animate-fade-in h-72 overflow-y-auto">
            {SECTION_CONTENT[activeSection]}
          </div>
        )}

        {/* Input card */}
        <div className="w-full max-w-2xl bg-[#252525] rounded-2xl border border-white/[0.07] shadow-2xl">
          {/* Prompt row — looks like a typed LLM message */}
          <div className="flex items-center gap-2 px-5 py-3.5" ref={dropdownRef}>
            <span className="text-white/50 text-[0.9rem] whitespace-nowrap">bring me to</span>

            {/* Inline dropdown trigger */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-1 text-[0.9rem] font-medium transition-colors"
                style={{ color: selectedLabel ? "#D97757" : "rgba(255,255,255,0.25)" }}
              >
                {selectedLabel ?? "___"}
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="mt-0.5 opacity-60">
                  <polyline points={dropdownOpen ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute top-full mt-1.5 left-0 bg-[#2e2e2e] border border-white/[0.09] rounded-xl py-1.5 shadow-2xl min-w-[180px] z-50">
                  {SECTIONS.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => {
                        setActiveSection(s.value);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-white/[0.06] ${
                        activeSection === s.value ? "text-[#D97757]" : "text-white/55"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.06]">
            {/* Left */}
            <button title="Attach" className="text-white/25 hover:text-white/50 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            {/* Right */}
            <div className="flex items-center gap-3">
            {/* Model selector */}
            <button className="flex items-center gap-1 text-white/35 text-sm hover:text-white/55 transition-colors">
              <span>Sonnet 4.5</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* Voice */}
            <button title="Voice" className="text-white/28 hover:text-white/55 transition-colors">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <line x1="3" y1="12" x2="5" y2="12" />
                <line x1="6" y1="9" x2="6" y2="15" />
                <line x1="9" y1="7" x2="9" y2="17" />
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="15" y1="7" x2="15" y2="17" />
                <line x1="18" y1="9" x2="18" y2="15" />
                <line x1="21" y1="12" x2="23" y2="12" />
              </svg>
            </button>

            {/* Send */}
            <button
              disabled={!activeSection}
              onClick={() => activeSection && setActiveSection(activeSection)}
              className={`w-7 h-7 flex items-center justify-center rounded-full transition-all ${
                activeSection
                  ? "bg-[#D97757] text-white hover:bg-[#c86a46]"
                  : "bg-white/8 text-white/18 cursor-not-allowed"
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
            </div>
          </div>
        </div>

        {/* Links bar */}
        <div className="flex items-center gap-2 mt-5 flex-wrap justify-center">
          {[
            {
              label: "GitHub",
              href: "https://github.com/ryan-su-12",
              svg: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              ),
            },
            {
              label: "Resume",
              href: "/resume.pdf",
              svg: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              ),
            },
            {
              label: "LinkedIn",
              href: "https://linkedin.com/in/ryan-z-su/",
              svg: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              ),
            },
            {
              label: "Contact",
              href: "mailto:ryan@example.com",
              svg: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              ),
            },
          ].map(({ label, href, svg }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/[0.09] bg-white/[0.04] text-white/45 text-sm hover:bg-white/[0.08] hover:text-white/70 transition-colors"
            >
              {svg}
              {label}
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
