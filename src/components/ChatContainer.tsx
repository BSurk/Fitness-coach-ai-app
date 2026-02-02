"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { getSessionId } from "@/lib/session";
import {
  recordMessage,
  getProgress,
  getLevelForMessages,
  type Progress,
} from "@/lib/gamification";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";

interface Message {
  role: "user" | "coach";
  content: string;
}

interface ChatContainerProps {
  onProgressUpdate: (progress: Progress) => void;
}

export function ChatContainer({ onProgressUpdate }: ChatContainerProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const sessionIdRef = useRef<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    sessionIdRef.current = getSessionId();
    onProgressUpdate(getProgress());
  }, [onProgressUpdate]);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  const handleSend = async (text: string) => {
    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          message: text,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      const output =
        data.output ??
        data.text ??
        data.response ??
        data.message ??
        JSON.stringify(data);

      setMessages((prev) => [...prev, { role: "coach", content: output }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "coach",
          content: "Something went wrong. Try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }

    const { progress, leveledUp } = recordMessage();
    onProgressUpdate(progress);

    if (leveledUp) {
      const level = getLevelForMessages(progress.totalMessages);
      toast(`Rank up — ${level.title}`, {
        description: `Level ${level.level} unlocked`,
      });
    }
  };

  return (
    <div className="flex flex-1 flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
        <div className="h-2 w-2 rounded-full bg-[#3b82f6]" />
        <span className="text-sm font-medium tracking-tight text-white/90">
          Fitness Coach
        </span>
        <span className="text-xs text-white/30 font-normal">AI</span>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-5 space-y-4"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4 pb-16">
            <div className="text-sm text-white/25 font-medium tracking-tight">
              What can I help you with?
            </div>
            <div className="flex flex-wrap justify-center gap-2 max-w-md">
              {[
                "Help me build a workout plan",
                "Review my current nutrition",
                "I need a stretching routine",
                "Design a yoga flow for me",
              ].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  disabled={loading}
                  className="px-3.5 py-2 text-xs text-white/50 bg-white/[0.04] border border-white/[0.08] rounded-md hover:bg-white/[0.08] hover:text-white/70 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}

        {loading && <TypingIndicator />}
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-white/[0.06]">
        <ChatInput onSend={handleSend} disabled={loading} />
      </div>
    </div>
  );
}
