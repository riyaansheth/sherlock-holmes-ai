"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Fingerprint, Search } from "lucide-react";

export function Header() {
  return (
    <header className="container relative z-10 flex items-center justify-between py-5">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-red-900/50 bg-red-950/30 shadow-ember">
          <Search className="h-5 w-5 text-red-200" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-200/70">
            Baker Street Lab
          </p>
          <h1 className="text-xl font-semibold text-stone-100">Sherlock AI</h1>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-stone-300 sm:flex"
      >
        <Fingerprint className="h-4 w-4 text-amber-200" />
        <span>No database</span>
        <span className="text-stone-600">/</span>
        <BrainCircuit className="h-4 w-4 text-red-200" />
        <span>Live AI analysis</span>
      </motion.div>
    </header>
  );
}
