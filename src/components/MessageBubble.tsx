"use client";

import ReactMarkdown from "react-markdown";

interface MessageBubbleProps {
  role: "user" | "coach";
  content: string;
}

export function MessageBubble({ role, content }: MessageBubbleProps) {
  if (role === "user") {
    return (
      <div className="flex justify-end animate-fade-in-up">
        <div className="max-w-[75%] rounded-lg rounded-br-sm bg-[#3b82f6] px-4 py-2.5 text-[0.9rem] leading-relaxed text-white">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start animate-fade-in-up">
      <div className="max-w-[85%] rounded-lg rounded-bl-sm bg-[#141414] border border-white/[0.06] px-4 py-3 text-[0.9rem] leading-relaxed text-white/80">
        <div className="coach-prose">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
