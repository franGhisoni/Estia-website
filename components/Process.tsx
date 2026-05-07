"use client";

import { motion } from "framer-motion";
import {
  Telescope,
  Plug,
  GraduationCap,
  TestTube2,
  Rocket,
  TrendingUp,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const steps = [
  {
    icon: Telescope,
    label: "Discovery",
    title: "Auditoría operativa",
    description:
      "Mapeamos canales, volumen de mensajes, tono comercial y stack actual de tu inmobiliaria.",
  },
  {
    icon: Plug,
    label: "Integración",
    title: "Conexión de canales y datos",
    description:
      "Conectamos WhatsApp Business, Instagram, tu CRM y catálogo de propiedades vía API.",
  },
  {
    icon: GraduationCap,
    label: "Entrenamiento",
    title: "Afinación de la IA",
    description:
      "Entrenamos al asistente con tu inventario, políticas, scripts y casos reales de tu equipo.",
  },
  {
    icon: TestTube2,
    label: "Testing",
    title: "QA conversacional",
    description:
      "Pilotos cerrados con conversaciones reales, ajustes de tono y validación de handoff humano.",
  },
  {
    icon: Rocket,
    label: "Despliegue",
    title: "Go-live controlado",
    description:
      "Liberación por canales y horarios, con monitoreo activo y rollback inmediato si hace falta.",
  },
  {
    icon: TrendingUp,
    label: "Optimización",
    title: "Mejora continua",
    description:
      "Iteramos sobre métricas reales: tasa de respuesta, calificación, conversiones y satisfacción.",
  },
];

export function Process() {
  return (
    <section
      id="proceso"
      className="relative py-28 md:py-36 px-4 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute left-[-10%] top-1/3 w-[600px] h-[600px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.16), transparent)",
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        <SectionLabel
          eyebrow="Proceso de implementación"
          title="De cero a operativo, sin sobresaltos."
          description="Una metodología pensada para inmobiliarias que ya están vendiendo. Sin frenar tu operación actual."
        />

        <div className="mt-16 relative">
          {/* Vertical line */}
          <div
            aria-hidden
            className="absolute left-6 md:left-1/2 md:-translate-x-px top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-emerald-glow/30 to-transparent"
          />

          <div className="space-y-10">
            {steps.map((s, i) => (
              <Step key={s.label} step={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
}: {
  step: any;
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.05 }}
      className="relative md:grid md:grid-cols-2 md:gap-10"
    >
      {/* Marker */}
      <div
        aria-hidden
        className="absolute left-6 md:left-1/2 md:-translate-x-1/2 -translate-x-1/2 top-3 w-3.5 h-3.5 rounded-full bg-emerald-glow shadow-[0_0_18px_#34f5a8]"
      />
      <div
        aria-hidden
        className="absolute left-6 md:left-1/2 md:-translate-x-1/2 -translate-x-1/2 top-3 w-3.5 h-3.5 rounded-full"
        style={{
          boxShadow: "0 0 0 6px rgba(52,245,168,0.10)",
        }}
      />

      {/* Card */}
      <div
        className={`pl-14 md:pl-0 ${
          isLeft ? "md:pr-10" : "md:col-start-2 md:pl-10"
        }`}
      >
        <div className="glass glass-hover rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-center">
              <step.icon size={16} className="text-emerald-soft" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-widest text-white/45 uppercase">
                {String(index + 1).padStart(2, "0")} · {step.label}
              </div>
              <div className="text-base font-medium text-white/95">
                {step.title}
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm text-white/60 leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
