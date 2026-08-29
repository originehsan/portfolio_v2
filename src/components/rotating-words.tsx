"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const ROTATE_INTERVAL_MS = 2200;

/** Cycles through a short list of words/phrases with a fade+slide transition. */
export function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (words.length < 2 || reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, ROTATE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [words.length, reduceMotion]);

  if (!words.length) return null;

  if (reduceMotion) {
    return <span className="rotating-words">{words.join(" · ")}</span>;
  }

  return (
    <span className="rotating-words" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          className="rotating-words-item"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
