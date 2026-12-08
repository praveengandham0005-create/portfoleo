"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface UseTypewriterOptions {
  words: readonly string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseDurationMs?: number;
}

export function useTypewriter({
  words,
  typingSpeedMs = 65,
  deletingSpeedMs = 38,
  pauseDurationMs = 1700,
}: UseTypewriterOptions): string {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0 || prefersReducedMotion) return;

    const currentWord = words[wordIndex % words.length];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentWord) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseDurationMs);
    } else if (isDeleting && text === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, typingSpeedMs);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, text.length - 1)
        : currentWord.slice(0, text.length + 1);

      timeoutId = setTimeout(
        () => setText(nextText),
        isDeleting ? deletingSpeedMs : typingSpeedMs
      );
    }

    return () => clearTimeout(timeoutId);
  }, [
    words,
    wordIndex,
    text,
    isDeleting,
    typingSpeedMs,
    deletingSpeedMs,
    pauseDurationMs,
    prefersReducedMotion,
  ]);

  if (prefersReducedMotion) {
    return words[0] ?? "";
  }

  return text;
}
