"use client";

import { useState } from "react";
import type { AnnotatedWord } from "@/lib/types";

export function TranslatableWord({ word }: { word: AnnotatedWord }) {
  const [show, setShow] = useState(false);

  return (
    <span
      className="relative inline-block cursor-pointer border-b border-transparent transition-colors hover:border-accent hover:text-accent"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onClick={() => setShow((s) => !s)}
    >
      {word.german}
      {show && (
        <span className="tooltip-enter absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-accent-dark px-3 py-1.5 text-xs font-medium text-white shadow-lg">
          {word.english}
          <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-accent-dark" />
        </span>
      )}
    </span>
  );
}
