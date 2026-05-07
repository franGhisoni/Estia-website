"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="contacto"
      className="relative py-28 md:py-40 px-4 overflow-hidden"
    >
      {/* Heavy ambient glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1100px] h-[600px] rounded-full opacity-60 blur-[100px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.30), transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative max-w-4xl mx-auto"
      >
        <div className="glass-strong rounded-[32px] px-6 sm:px-12 py-16 md:py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div
            aria-hidden
            className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-emerald-glow/60 to-transparent"
          />

          <div className="relative">
            <span className="pill">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8] animate-pulse" />
              Reunión agendada
            </span>

            <h2 className="mt-6 text-4xl md:text-6xl leading-[1.05] font-medium tracking-tight">
              <span className="text-gradient">Convertí conversaciones</span>
              <br />
              <span className="text-emerald-gradient">
                en oportunidades reales.
              </span>
            </h2>

            <p className="mt-6 max-w-xl mx-auto text-base md:text-lg text-white/60 leading-relaxed">
              Una infraestructura conversacional con IA, integrada con Tokko
              Broker y ManyChat. Lista para operar sobre tu propio inventario
              desde el primer día.
            </p>

            <div className="mt-9 flex items-center justify-center">
              <span className="inline-flex items-center gap-2.5 rounded-full h-12 px-6 glass-strong text-white/90 text-sm font-medium">
                <CalendarCheck size={16} className="text-emerald-glow" />
                Próxima reunión confirmada
              </span>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-mono text-white/40">
              <span>Implementación asistida</span>
              <span className="hidden sm:inline">·</span>
              <span>Integración nativa Tokko + ManyChat</span>
              <span className="hidden sm:inline">·</span>
              <span>Datos privados de tu inmobiliaria</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
