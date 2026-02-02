"use client";

interface StatsCardProps {
  totalMessages: number;
  streakDays: number;
}

export function StatsCard({ totalMessages, streakDays }: StatsCardProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-md bg-[#111] border border-white/[0.06] p-4">
        <div className="text-xs text-white/40 mb-1">Messages</div>
        <div className="text-2xl font-semibold text-white/90 tabular-nums tracking-tight">
          {totalMessages}
        </div>
      </div>
      <div className="rounded-md bg-[#111] border border-white/[0.06] p-4">
        <div className="text-xs text-white/40 mb-1">Streak</div>
        <div className="text-2xl font-semibold text-white/90 tabular-nums tracking-tight">
          {streakDays}
          {streakDays > 0 && (
            <span className="ml-1 text-base">&#x1F525;</span>
          )}
        </div>
      </div>
    </div>
  );
}
