"use client";

import { type Progress } from "@/lib/gamification";
import { LevelBadge } from "./LevelBadge";
import { ProgressBar } from "./ProgressBar";
import { StatsCard } from "./StatsCard";

interface ProgressSidebarProps {
  progress: Progress;
}

export function ProgressSidebar({ progress }: ProgressSidebarProps) {
  return (
    <div className="flex flex-col w-full px-5 py-5 gap-6 overflow-y-auto">
      <div className="hidden md:block">
        <span className="text-xs font-medium uppercase tracking-widest text-white/30">
          Progress
        </span>
      </div>

      <LevelBadge level={progress.currentLevel} />
      <ProgressBar
        totalMessages={progress.totalMessages}
        currentLevel={progress.currentLevel}
      />
      <StatsCard
        totalMessages={progress.totalMessages}
        streakDays={progress.streakDays}
      />
    </div>
  );
}
