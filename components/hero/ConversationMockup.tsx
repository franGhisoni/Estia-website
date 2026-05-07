"use client";

import { motion } from "framer-motion";
import { Mic, Check, CheckCheck } from "lucide-react";
import { AudioWave } from "./AudioWave";

export function ConversationMockup() {
  return (
    <div className="glass-strong rounded-3xl p-1.5">
      <div className="rounded-[22px] bg-gradient-to-b from-ink-900/80 to-ink-950/80 border border-white/5 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-emerald-glow/30 to-emerald-deep/30 border border-emerald-glow/30 flex items-center justify-center">
              <span className="text-emerald-glow text-sm font-medium">E</span>
              <span className="absolute -bottom-0 -right-0 w-2.5 h-2.5 rounded-full bg-emerald-glow shadow-[0_0_10px_#34f5a8] border-2 border-ink-900" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-medium text-white/90">
                Estia · Asistente
              </div>
              <div className="text-[11px] font-mono text-emerald-soft/80 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulse" />
                en línea — WhatsApp
              </div>
            </div>
          </div>
          <span className="pill !text-[10px] !py-0.5">
            <span className="font-mono">AGENT-04</span>
          </span>
        </div>

        {/* Messages */}
        <div className="px-4 py-5 space-y-3 min-h-[330px]">
          <Bubble side="in" delay={0.6}>
            Hola! Vi un dpto de 2 ambientes en Palermo en su Instagram, ¿sigue
            disponible?
          </Bubble>

          <Bubble side="out" delay={1.4}>
            ¡Hola! Sí, tenemos varias opciones. ¿Te gustaría algo con balcón,
            cochera, o cerca de subte?
          </Bubble>

          <AudioBubble delay={2.2} />

          <Bubble side="out" delay={3.4}>
            Perfecto, te encontré <b className="text-emerald-soft">3 unidades</b>{" "}
            en Palermo Soho con balcón y cochera, hasta USD 180.000. ¿Te
            comparto?
          </Bubble>

          <TypingIndicator delay={4.0} />
        </div>

        {/* Input row */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.03] px-4 py-2.5">
            <span className="text-xs text-white/40">
              Mensaje del cliente...
            </span>
            <div className="ml-auto flex items-center gap-2">
              <Mic size={14} className="text-white/40" />
              <div className="w-7 h-7 rounded-full bg-emerald-glow flex items-center justify-center">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="black"
                  strokeWidth="2.5"
                >
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubble({
  side,
  children,
  delay = 0,
}: {
  side: "in" | "out";
  children: React.ReactNode;
  delay?: number;
}) {
  const isOut = side === "out";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className={`flex ${isOut ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`relative max-w-[78%] px-3.5 py-2 text-sm leading-relaxed rounded-2xl ${
          isOut
            ? "bg-gradient-to-br from-emerald-deep/40 to-emerald-glow/15 border border-emerald-glow/20 text-white/95"
            : "bg-white/[0.04] border border-white/5 text-white/85"
        }`}
      >
        {children}
        {isOut && (
          <span className="absolute -bottom-4 right-1 text-[10px] text-emerald-soft/60 flex items-center gap-1 font-mono">
            <CheckCheck size={10} /> entregado
          </span>
        )}
      </div>
    </motion.div>
  );
}

function AudioBubble({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className="flex justify-start"
    >
      <div className="relative max-w-[80%] flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white/[0.04] border border-white/5">
        <div className="w-8 h-8 rounded-full bg-emerald-glow/10 border border-emerald-glow/30 flex items-center justify-center">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#34f5a8"
            strokeWidth="2.5"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </div>
        <AudioWave bars={22} className="flex-1" />
        <span className="text-[10px] font-mono text-white/40">0:14</span>
        <div className="absolute -bottom-5 left-1 text-[10px] font-mono text-emerald-soft/70 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulse" />
          Transcribiendo...
        </div>
      </div>
    </motion.div>
  );
}

function TypingIndicator({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex justify-end"
    >
      <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-gradient-to-br from-emerald-deep/30 to-emerald-glow/10 border border-emerald-glow/15">
        {[0, 0.15, 0.3].map((d, i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-emerald-soft"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
            transition={{ duration: 1, delay: d, repeat: Infinity }}
          />
        ))}
      </div>
    </motion.div>
  );
}
