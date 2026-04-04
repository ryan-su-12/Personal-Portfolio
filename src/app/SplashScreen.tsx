"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 600);
    }, 3600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-[#1a1a1a] flex items-center justify-center"
        >
          <svg
            viewBox="0 0 300 120"
            width="300"
            height="120"
            fill="none"
            stroke="#6395FF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* R */}
            <motion.path
              d="M 20,110 L 20,10 Q 65,10 65,38 Q 65,62 20,62 L 65,110"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
            {/* S */}
            <motion.path
              d="M 140,30 Q 140,10 118,10 Q 96,10 96,35 Q 96,57 140,60 Q 184,63 184,88 Q 184,110 160,110 Q 136,110 136,92"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.4 }}
            />
            {/* Smiley — circle */}
            <motion.path
              d="M 205,60 a 42,42 0 1,0 84,0 a 42,42 0 1,0 -84,0"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: "easeInOut", delay: 0.9 }}
            />
            {/* Smiley — left eye */}
            <motion.path
              d="M 233,48 a 4,4 0 1,0 8,0 a 4,4 0 1,0 -8,0"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeInOut", delay: 1.8 }}
            />
            {/* Smiley — right eye */}
            <motion.path
              d="M 253,48 a 4,4 0 1,0 8,0 a 4,4 0 1,0 -8,0"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeInOut", delay: 2.0 }}
            />
            {/* Smiley — smile */}
            <motion.path
              d="M 228,74 Q 247,92 266,74"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeInOut", delay: 2.2 }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
