"use client";

import { motion } from "framer-motion";
import { MessageSquareText } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

type TextInputBoxProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function TextInputBox({ value, onChange, disabled }: TextInputBoxProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="glass relative overflow-hidden rounded-lg p-5"
    >
      <div className="red-string right-12 top-14 w-64 rotate-[-14deg]" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-red-200/75">
            Transcript Evidence
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-100">
            Paste text or chat
          </h2>
        </div>
        <div className="rounded-md border border-amber-200/20 bg-amber-200/10 p-2 text-amber-100">
          <MessageSquareText className="h-5 w-5" />
        </div>
      </div>

      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        placeholder="Paste a conversation, email, dating-app chat, marketplace message, DM, or any suspicious exchange..."
        className="relative mt-5 min-h-[276px] resize-y font-mono leading-6"
      />
      <div className="mt-3 flex items-center justify-between text-xs text-stone-500">
        <span>Manual text analysis uses the same structured detective report.</span>
        <span className="font-mono">{value.length.toLocaleString()} chars</span>
      </div>
    </motion.section>
  );
}
