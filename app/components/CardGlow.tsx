"use client";

import { useEffect } from "react";

/**
 * Drives the cursor-following glow on `.card` elements (see `.card::before`
 * in globals.css). One delegated listener updates only the card under the
 * pointer, instead of measuring every card on every mouse move.
 */
export default function CardGlow() {
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => document.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return null;
}
