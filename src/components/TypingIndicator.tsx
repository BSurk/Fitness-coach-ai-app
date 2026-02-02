"use client";

export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in-up">
      <div className="rounded-lg rounded-bl-sm bg-[#141414] border border-white/[0.06] px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block h-1.5 w-1.5 rounded-full bg-white/30"
            style={{
              animation: `typing-bounce 1.2s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
