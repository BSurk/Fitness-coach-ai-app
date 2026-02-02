"use client";

import { LEVELS } from "@/lib/gamification";

interface LevelBadgeProps {
  level: number;
}

export function LevelBadge({ level }: LevelBadgeProps) {
  const current = LEVELS.find((l) => l.level === level) ?? LEVELS[0];

  return (
    <div className="flex flex-col items-center gap-3 py-4">
      {/* Shield shape */}
      <div className="relative flex items-center justify-center">
        <svg
          width="72"
          height="84"
          viewBox="0 0 72 84"
          fill="none"
          className="drop-shadow-[0_0_12px_rgba(59,130,246,0.15)]"
        >
          <path
            d="M36 2L68 18V46C68 62.5 54 76 36 82C18 76 4 62.5 4 46V18L36 2Z"
            fill="#111"
            stroke="#3b82f6"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
        </svg>
        <span className="absolute text-xl font-bold text-[#3b82f6] tabular-nums">
          {level}
        </span>
      </div>

      {/* Title */}
      <div className="text-center">
        <div className="text-base font-semibold tracking-tight text-white/90">
          {current.title}
        </div>
        <div className="text-xs text-white/30 mt-0.5">
          Level {level} of {LEVELS.length}
        </div>
      </div>
    </div>
  );
}
