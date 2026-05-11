"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

const PALETTE = ["#C0532A", "#1A1A1A", "#FAF7F2", "#E2B98C"];

export default function Thanks() {
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      startVelocity: 35,
      origin: { x: 0.5, y: 0.5 },
      colors: PALETTE,
      scalar: 0.9,
    });

    const t = setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: PALETTE,
        scalar: 0.8,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: PALETTE,
        scalar: 0.8,
      });
    }, 400);

    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <main className="flex-1 w-full flex items-center justify-center px-6 sm:px-8 py-20">
        <div className="max-w-2xl text-center">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[var(--accent)] mb-6">
            You're in
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.05] tracking-tight mb-8">
            Welcome to Founder Files.
          </h1>
          <p className="font-sans text-lg leading-relaxed text-[var(--ink)]/75 mb-10">
            Issue 01 lands soon. While you wait, here's something most founders
            skip: a real, honest answer to "what's actually next?"
          </p>
          <a
            href="/"
            className="font-sans text-sm text-[var(--ink)]/70 hover:text-[var(--accent)] underline decoration-[var(--accent)]/60 decoration-1 underline-offset-4"
          >
            ← Back to home
          </a>
        </div>
      </main>

      <footer className="px-6 sm:px-8 py-10">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-serif italic text-sm text-[var(--ink)]/70">
            Founder Files — © 2026 Code Untold
          </p>
          <a
            href="mailto:kyle.cupples@codeuntold.com"
            className="font-sans text-sm text-[var(--ink)]/70 hover:text-[var(--accent)]"
          >
            kyle.cupples@codeuntold.com
          </a>
        </div>
      </footer>
    </>
  );
}
