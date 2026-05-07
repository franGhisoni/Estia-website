"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MessageCircle, Instagram } from "lucide-react";
import { ConversationMockup } from "./hero/ConversationMockup";
import { PropertyCard } from "./hero/PropertyCard";
import { AIProcessingBadge } from "./hero/AIProcessingBadge";

export function Hero() {
  return (
    <section className="relative pt-36 md:pt-44 pb-24 md:pb-32 px-4 overflow-hidden">
      {/* Section glow */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 top-10 w-[80vw] h-[420px] rounded-full opacity-50 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.22), rgba(52,245,168,0))",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <span className="pill">
            <Sparkles size={12} className="text-emerald-glow" />
            Infraestructura conversacional con IA · Tokko + ManyChat
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mt-6 text-center text-[44px] sm:text-6xl md:text-7xl leading-[1.02] font-medium tracking-tight"
        >
          <span className="text-gradient">Automatizá ventas</span>
          <br />
          <span className="text-gradient">inmobiliarias con </span>
          <span className="text-emerald-gradient">IA</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 max-w-2xl mx-auto text-center text-base md:text-lg text-white/55 leading-relaxed"
        >
          Capa de operaciones comerciales con IA, integrada con Tokko Broker y
          ManyChat. Responde texto y audio, busca propiedades en tu CRM en
          tiempo real, califica leads y los transfiere a tu equipo cuando es
          momento de cerrar.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#funcionalidades"
            className="glow-button group inline-flex items-center gap-2 rounded-full h-12 px-6 bg-emerald-glow text-black font-medium hover:bg-emerald-soft transition-colors"
          >
            Ver funcionalidades
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#arquitectura"
            className="inline-flex items-center gap-2 rounded-full h-12 px-6 glass glass-hover text-white/85 font-medium"
          >
            Ver arquitectura
          </a>
        </motion.div>

        {/* Channel chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 flex justify-center gap-2 flex-wrap"
        >
          <ChannelChip icon={<MessageCircle size={12} />} label="WhatsApp" />
          <ChannelChip icon={<Instagram size={12} />} label="Instagram" />
          <ChannelChip
            icon={<span className="text-emerald-glow">◐</span>}
            label="Audio + Texto"
          />
          <ChannelChip
            icon={<span className="text-emerald-glow">⌘</span>}
            label="CRM Sync"
          />
        </motion.div>

        {/* Floating UI showcase */}
        <div className="relative mt-20 md:mt-24 h-[560px] md:h-[640px]">
          {/* Center main panel */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[92%] max-w-[520px] z-20"
          >
            <ConversationMockup />
          </motion.div>

          {/* Left floating property card */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.0, delay: 0.7 }}
            className="hidden md:block absolute left-[2%] top-[18%] w-[300px] z-10"
          >
            <FloatWrap delay={0}>
              <PropertyCard />
            </FloatWrap>
          </motion.div>

          {/* Right floating processing card */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.0, delay: 0.85 }}
            className="hidden md:block absolute right-[2%] top-[10%] w-[280px] z-10"
          >
            <FloatWrap delay={2}>
              <AIProcessingBadge />
            </FloatWrap>
          </motion.div>

          {/* Right bottom mini metrics */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.0 }}
            className="hidden md:block absolute right-[8%] bottom-[6%] w-[260px] z-10"
          >
            <FloatWrap delay={4}>
              <MetricsCard />
            </FloatWrap>
          </motion.div>

          {/* Left bottom mini lead chip */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.1 }}
            className="hidden md:block absolute left-[6%] bottom-[10%] w-[240px] z-10"
          >
            <FloatWrap delay={6}>
              <LeadCaptureChip />
            </FloatWrap>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatWrap({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

function ChannelChip({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <span className="pill">
      {icon}
      {label}
    </span>
  );
}

function MetricsCard() {
  return (
    <div className="glass-strong rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-white/45 font-mono">
          Conversiones · 24h
        </span>
        <span className="text-[10px] text-emerald-glow font-mono">▲ 18.4%</span>
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-3xl font-medium text-white">127</span>
        <span className="text-xs text-white/50 mb-1">leads</span>
      </div>
      <div className="mt-3 flex items-end gap-1 h-10">
        {[3, 5, 4, 7, 6, 9, 8, 10, 7, 9, 11, 9].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-emerald-deep/40 to-emerald-glow/80"
            style={{ height: `${h * 8}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function LeadCaptureChip() {
  return (
    <div className="glass-strong rounded-2xl p-3.5 flex items-center gap-3">
      <div className="relative w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-emerald-glow/10 border border-emerald-glow/30">
        <span className="text-emerald-glow text-sm font-medium">M</span>
        <span className="absolute -bottom-0 -right-0 w-3 h-3 rounded-full bg-emerald-glow shadow-[0_0_10px_#34f5a8] border-2 border-ink-900" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-white/85 font-medium truncate">
          Nuevo lead calificado
        </div>
        <div className="text-[11px] text-white/45 font-mono truncate">
          Martina · Palermo · USD 180k
        </div>
      </div>
    </div>
  );
}
