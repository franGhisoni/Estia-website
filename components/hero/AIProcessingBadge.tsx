"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

export function AIProcessingBadge() {
  const steps = [
    { label: "Transcribir audio", state: "done" },
    { label: "Detectar intención", state: "done" },
    { label: "Buscar propiedades", state: "active" },
    { label: "Calificar lead", state: "pending" },
  ];

  return (
    <div className="glass-strong rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="pill !text-[10px] !py-0.5">
          <Cpu size={10} className="text-emerald-glow" />
          IA · ORQUESTACIÓN
        </span>
        <span className="text-[10px] font-mono text-white/45">3.2s</span>
      </div>

      <div className="space-y-2.5">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-2.5 text-[12px]">
            <StateDot state={s.state as any} />
            <span
              className={
                s.state === "pending" ? "text-white/35" : "text-white/85"
              }
            >
              {s.label}
            </span>
            {s.state === "active" && (
              <motion.div
                className="ml-auto h-[2px] w-12 rounded-full bg-white/5 overflow-hidden"
              >
                <motion.div
                  className="h-full bg-emerald-glow"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function StateDot({ state }: { state: "done" | "active" | "pending" }) {
  if (state === "done") {
    return (
      <span className="w-3.5 h-3.5 rounded-full bg-emerald-glow/20 border border-emerald-glow/50 flex items-center justify-center">
        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#34f5a8" strokeWidth="3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="relative w-3.5 h-3.5 rounded-full bg-emerald-glow shadow-[0_0_12px_#34f5a8]">
        <motion.span
          className="absolute inset-0 rounded-full border border-emerald-glow"
          animate={{ scale: [1, 2], opacity: [0.6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
      </span>
    );
  }
  return (
    <span className="w-3.5 h-3.5 rounded-full border border-white/15" />
  );
}
