"use client";

import { motion } from "framer-motion";
import { Search, ScanLine } from "lucide-react";

type LoadingDetectiveProps = {
  streamText: string;
};

const steps = [
  "Examining evidence...",
  "Tracing contradictions...",
  "Dusting for hidden context...",
  "Drafting the case file..."
];

export function LoadingDetective({ streamText }: LoadingDetectiveProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-lg p-5"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-lg border border-red-900/50 bg-black/30">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute inset-4 rounded-full border border-red-400/20 border-t-red-300"
          />
          <Search className="h-9 w-9 text-red-100" />
          <motion.div
            animate={{ y: [-22, 22, -22] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute left-3 right-3 h-px bg-red-400/80 shadow-ember"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-red-200">
            <ScanLine className="h-4 w-4" />
            Live Investigation
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {steps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                  delay: index * 0.22
                }}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-stone-300"
              >
                {step}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {streamText ? (
        <pre className="mt-5 max-h-44 overflow-auto rounded-md border border-white/10 bg-black/40 p-4 font-mono text-xs leading-5 text-stone-300">
          {streamText}
        </pre>
      ) : null}
    </motion.section>
  );
}
