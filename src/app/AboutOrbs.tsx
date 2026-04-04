"use client";

import Image from "next/image";

type Orb = {
  size: number;
  x: number;
  y: number;
  delay: number;
} & ({ emoji: string; img?: never } | { img: string; alt: string; emoji?: never });

const ORBS: Orb[] = [
  { img: "/muaythai.png", alt: "Muay Thai", size: 52, x: 5,  y: 10, delay: 0 },
  { emoji: "🎮",                             size: 46, x: 20, y: 55, delay: 0.8 },
  { img: "/hike.jpg",    alt: "Hiking",     size: 50, x: 36, y: 18, delay: 1.4 },
  { emoji: "🎵",                             size: 44, x: 54, y: 58, delay: 0.3 },
  { img: "/po.jpg",      alt: "po",         size: 48, x: 70, y: 22, delay: 1.1 },
  { emoji: "🌲",                             size: 40, x: 85, y: 50, delay: 0.6 },
  { emoji: "🎨",                             size: 42, x: 90, y: 15, delay: 1.7 },
];

export default function AboutOrbs() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Ryan Su</h2>
        <p className="text-white/60 text-sm mt-1">Computer Engineering @ Queen&apos;s University &nbsp;·&nbsp; SWE Intern @ Questrade</p>
      </div>

      <div className="relative w-full rounded-xl h-36 sm:h-[220px]">
        {ORBS.map((orb, i) => (
          <div
            key={i}
            className="absolute flex items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.09] overflow-hidden hover:scale-125 transition-transform duration-200 cursor-pointer"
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
            {orb.img ? (
              <Image src={orb.img} alt={orb.alt} width={orb.size} height={orb.size} className="object-cover w-full h-full" />
            ) : (
              orb.emoji
            )}
          </div>
        ))}
      </div>
      <p className="text-white/60 text-sm">I like hiking, muay thai, food, coding, and personal finance.</p>
    </div>
  );
}
