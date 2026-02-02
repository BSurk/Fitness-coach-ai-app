"use client";

import { useState, useCallback } from "react";
import { ChatContainer } from "@/components/ChatContainer";
import { ProgressSidebar } from "@/components/ProgressSidebar";
import { getProgress, type Progress } from "@/lib/gamification";

export default function Home() {
  const [progress, setProgress] = useState<Progress>(getProgress);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const onProgressUpdate = useCallback((p: Progress) => {
    setProgress(p);
  }, []);

  return (
    <div className="flex h-dvh w-full bg-[#0a0a0a]">
      {/* Chat — main area */}
      <div className="flex flex-1 flex-col min-w-0">
        <ChatContainer onProgressUpdate={onProgressUpdate} />
      </div>

      {/* Sidebar — desktop */}
      <div className="hidden md:flex w-[320px] shrink-0 border-l border-white/[0.06]">
        <ProgressSidebar progress={progress} />
      </div>

      {/* Mobile floating badge */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed bottom-6 right-6 z-40 md:hidden flex items-center gap-2 rounded-md bg-[#141414] border border-white/[0.08] px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-[#1a1a1a] hover:text-white/90"
      >
        <span className="text-[#3b82f6] font-semibold">LV{progress.currentLevel}</span>
        <span className="text-white/40">|</span>
        <span>{progress.totalMessages} msg</span>
      </button>

      {/* Mobile slide-over */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-[320px] max-w-[85vw] md:hidden border-l border-white/[0.06] bg-[#0a0a0a] animate-fade-in-up">
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <span className="text-xs font-medium uppercase tracking-widest text-white/40">Progress</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-white/40 hover:text-white/70 text-sm"
              >
                Close
              </button>
            </div>
            <ProgressSidebar progress={progress} />
          </div>
        </>
      )}
    </div>
  );
}
