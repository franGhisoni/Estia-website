"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Instagram,
  Brain,
  Database,
  Filter,
  UserRoundCog,
  Workflow,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const nodes = [
  {
    icon: [Instagram, MessageCircle],
    label: "Canales",
    sub: "Instagram · WhatsApp",
  },
  {
    icon: [Workflow],
    label: "ManyChat",
    sub: "Capa omnicanal",
  },
  { icon: [Brain], label: "Asistente IA", sub: "Orquestación contextual" },
  {
    icon: [Database],
    label: "Tokko Broker CRM",
    sub: "Propiedades · contactos",
  },
  { icon: [Filter], label: "Calificación", sub: "Score · prioridad" },
  {
    icon: [UserRoundCog],
    label: "Asesor humano",
    sub: "Handoff con contexto",
  },
];

export function HowItWorks() {
  return (
    <section id="flujo" className="relative py-28 md:py-36 px-4 overflow-hidden">
      <div
        aria-hidden
        className="absolute right-[-20%] top-10 w-[700px] h-[500px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.18), transparent)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <SectionLabel
          eyebrow="Flujo end-to-end"
          title="De un DM a un cliente, en minutos."
          description="Una infraestructura conversacional integrada: ManyChat captura, la IA orquesta, Tokko Broker provee el inventario, y tu equipo cierra. Sin perder contexto en ningún paso."
        />

        {/* Flow */}
        <div className="mt-20">
          {/* Desktop horizontal flow */}
          <div className="hidden lg:block relative">
            <FlowLine />
            <div className="relative grid grid-cols-6 gap-3">
              {nodes.map((n, i) => (
                <FlowNode key={n.label} index={i} {...n} />
              ))}
            </div>
          </div>

          {/* Mobile / tablet vertical flow */}
          <div className="lg:hidden flex flex-col items-center gap-3 relative">
            {nodes.map((n, i) => (
              <div key={n.label} className="w-full max-w-sm flex flex-col items-center">
                <FlowNode {...n} index={i} />
                {i < nodes.length - 1 && (
                  <div className="my-2 w-px h-10 bg-gradient-to-b from-emerald-glow/40 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowNode({
  icon,
  label,
  sub,
  index,
}: {
  icon: any[];
  label: string;
  sub: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className="relative"
    >
      <div className="glass-strong rounded-2xl p-5 text-center relative overflow-hidden">
        {/* glow ring */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(circle at top, rgba(52,245,168,0.12), transparent 60%)",
          }}
        />
        <div className="relative">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/5 flex items-center justify-center gap-1">
            {icon.map((Ic: any, i: number) => (
              <Ic key={i} size={16} className="text-emerald-soft" />
            ))}
          </div>
          <div className="mt-3 text-sm font-medium text-white/90">{label}</div>
          <div className="mt-1 text-[11px] font-mono text-white/45 tracking-wide">
            {sub}
          </div>
          <div className="mt-3 inline-flex pill !text-[10px] !py-0.5 font-mono">
            STEP · {String(index + 1).padStart(2, "0")}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FlowLine() {
  return (
    <svg
      aria-hidden
      className="absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-24 pointer-events-none"
      viewBox="0 0 1000 80"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="flow" x1="0" x2="1">
          <stop offset="0%" stopColor="#34f5a8" stopOpacity="0" />
          <stop offset="50%" stopColor="#34f5a8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#34f5a8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M 50 40 C 250 10, 250 70, 500 40 S 750 10, 950 40"
        stroke="url(#flow)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="4 6"
        className="animate-dash"
      />
    </svg>
  );
}
