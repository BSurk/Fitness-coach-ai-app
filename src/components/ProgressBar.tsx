"use client";

import { LEVELS, getNextLevel } from "@/lib/gamification";

interface ProgressBarProps {
  totalMessages: number;
  currentLevel: number;
}

export function ProgressBar({ totalMessages, currentLevel }: ProgressBarProps) {
  const next = getNextLevel(currentLevel);
  const current = LEVELS.find((l) => l.level === currentLevel) ?? LEVELS[0];

  if (!next) {
    return (
      <div className="rounded-md bg-[#111] border border-white/[0.06] p-4">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-medium text-white/50">Progress</span>
          <span className="text-xs font-medium text-[#3b82f6]">Max rank</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <div className="h-full w-full rounded-full bg-[#3b82f6]" />
        </div>
      </div>
    );
  }

  const rangeStart = current.threshold;
  const rangeEnd = next.threshold;
  const progressInRange = totalMessages - rangeStart;
  const rangeSize = rangeEnd - rangeStart;
  const pct = Math.min((progressInRange / rangeSize) * 100, 100);

  return (
    <div className="rounded-md bg-[#111] border border-white/[0.06] p-4">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-medium text-white/50">Next rank</span>
        <span className="text-xs text-white/40 tabular-nums">
          {progressInRange} / {rangeSize}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#3b82f6] transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-2 text-xs text-white/30">
        {rangeSize - progressInRange} more to <span className="text-white/50">{next.title}</span>
      </div>
    </div>
  );
}
