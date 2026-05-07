"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const phases = [
  {
    tag: "Fase 01",
    title: "MVP",
    status: "active",
    period: "Q2 — 2026",
    items: [
      "Integración WhatsApp + Instagram",
      "Asistente IA con contexto comercial",
      "Búsqueda de propiedades en CRM",
      "Audio: transcripción y comprensión",
      "Handoff a asesor humano",
      "Captura automática de leads",
    ],
  },
  {
    tag: "Fase 02",
    title: "Escalado",
    status: "next",
    period: "Q3 — 2026",
    items: [
      "Dashboards avanzados",
      "Soporte multi-agente",
      "Integraciones de calendario",
      "Sistema de memoria conversacional",
    ],
  },
  {
    tag: "Fase 03",
    title: "Plataforma",
    status: "future",
    period: "Q4 — 2026",
    items: [
      "Respuestas por voz (TTS)",
      "Soporte multi-empresa / franquicias",
      "Analítica predictiva",
      "Reportes exportables · BI",
    ],
  },
];

export function Roadmap() {
  return (
    <section
      id="roadmap"
      className="relative py-28 md:py-36 px-4 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute right-[-10%] top-1/4 w-[600px] h-[600px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.16), transparent)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <SectionLabel
          eyebrow="Roadmap"
          title="Lo que hay hoy. Lo que viene después."
          description="Construimos en fases con clientes piloto. Cada release agrega capacidades operativas reales — no features cosméticos."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {phases.map((p, i) => (
            <PhaseCard key={p.tag} phase={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PhaseCard({ phase, index }: { phase: any; index: number }) {
  const isActive = phase.status === "active";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative rounded-3xl p-6 overflow-hidden ${
        isActive ? "glass-strong" : "glass"
      }`}
    >
      {isActive && (
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(52,245,168,0.15), transparent 60%)",
          }}
        />
      )}

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono tracking-widest text-white/45">
            {phase.tag}
          </span>
          <span
            className={`pill !text-[10px] !py-0.5 font-mono ${
              isActive ? "!border-emerald-glow/40 !bg-emerald-glow/10" : ""
            }`}
          >
            {phase.status === "active" && (
              <Sparkles size={10} className="text-emerald-glow" />
            )}
            {phase.period}
          </span>
        </div>

        <div className="mt-3 text-2xl font-medium tracking-tight text-white/95">
          {phase.title}
        </div>

        <div className="mt-1 text-xs text-white/45">
          {phase.status === "active"
            ? "En desarrollo activo"
            : phase.status === "next"
              ? "Próximo bloque"
              : "Visión a 12 meses"}
        </div>

        <ul className="mt-6 space-y-2.5">
          {phase.items.map((it: string) => (
            <li key={it} className="flex items-start gap-2.5 text-sm">
              <span
                className={`mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
                  isActive
                    ? "bg-emerald-glow/15 border border-emerald-glow/50"
                    : "border border-white/15"
                }`}
              >
                {isActive && <Check size={9} className="text-emerald-glow" />}
              </span>
              <span
                className={isActive ? "text-white/85" : "text-white/55"}
              >
                {it}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
