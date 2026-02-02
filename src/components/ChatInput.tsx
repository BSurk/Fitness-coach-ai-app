"use client";

import { useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState("");

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Ask your coach..."
        disabled={disabled}
        className="h-10 bg-[#111] border-white/[0.06] text-white/90 placeholder:text-white/25 focus-visible:border-[#3b82f6]/40 focus-visible:ring-[#3b82f6]/15"
      />
      <Button
        onClick={submit}
        disabled={disabled || !value.trim()}
        className="h-10 px-5 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-medium text-sm shrink-0 disabled:opacity-30"
      >
        Send
      </Button>
    </div>
  );
}
