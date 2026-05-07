"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Instagram,
  Brain,
  Workflow,
  Database,
  Server,
  Webhook,
  Boxes,
  UserRoundCog,
  Filter,
  AudioLines,
  ShieldCheck,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";

export function Architecture() {
  return (
    <section
      id="arquitectura"
      className="relative py-28 md:py-36 px-4 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -left-32 top-1/3 w-[600px] h-[600px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.18), transparent)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <SectionLabel
          eyebrow="Arquitectura técnica"
          title="Infraestructura conversacional integrada con tu operación."
          description="Estia no es un chatbot aislado: es una capa de operaciones comerciales conectada a tus herramientas reales. Tokko Broker, ManyChat, WhatsApp e Instagram orquestados por una capa de IA gobernable, lista para escalar a múltiples sucursales y miles de conversaciones simultáneas."
          align="left"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Diagram */}
          <div className="lg:col-span-7">
            <ArchitectureDiagram />
          </div>

          {/* Stack pillars */}
          <div className="lg:col-span-5 space-y-4">
            <Pillar
              icon={Workflow}
              title="ManyChat · capa omnicanal"
              description="Automatización conversacional sobre WhatsApp Business e Instagram. Ruteo inteligente, flujos condicionales y handoff hacia la capa de IA."
            />
            <Pillar
              icon={Database}
              title="Tokko Broker · CRM inmobiliario"
              description="Sincronización en tiempo real con tu inventario en Tokko: propiedades, estados, fotos y filtros — listas para búsqueda semántica."
            />
            <Pillar
              icon={Brain}
              title="Capa de orquestación con IA"
              description="OpenAI con memoria contextual, function calling sobre el CRM y guardrails de tono. La IA decide qué responder y cuándo escalar."
            />
            <Pillar
              icon={ShieldCheck}
              title="n8n · workflows operativos"
              description="Automatizaciones visuales con reintentos, ramas de decisión, observabilidad por paso y conectores hacia tu stack interno."
            />
          </div>
        </div>

        {/* Tech marquee */}
        <div className="mt-16 mask-fade-x overflow-hidden">
          <div className="flex gap-3 animate-scroll-x w-max">
            {[...stackChips, ...stackChips].map((s, i) => (
              <span
                key={i}
                className="pill !py-2 !text-xs whitespace-nowrap font-mono"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8]" />
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Brand integration cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          <BrandCard
            wordmark={<TokkoMark iconOnly />}
            tagline="Tokko Broker · CRM inmobiliario"
            description="Conexión nativa al ecosistema más usado por inmobiliarias en LATAM. Propiedades, contactos y operaciones sincronizados en tiempo real."
            stats={[
              { k: "Sync", v: "< 60s" },
              { k: "Búsqueda", v: "semántica" },
              { k: "Operación", v: "bidireccional" },
            ]}
          />
          <BrandCard
            wordmark={<ManyChatMark iconOnly />}
            tagline="ManyChat · capa omnicanal"
            description="Automatización conversacional empresarial sobre WhatsApp Business API e Instagram. Latencia sub-segundo y handoff instantáneo a la IA."
            stats={[
              { k: "Canales", v: "WA + IG" },
              { k: "Latencia", v: "<800ms" },
              { k: "SLA", v: "24/7" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

const stackChips = [
  "WhatsApp Business API",
  "Instagram Graph API",
  "ManyChat · Omnichannel",
  "Tokko Broker CRM",
  "OpenAI · GPT-4o",
  "n8n Workflows",
  "Whisper · Audio NLU",
  "PostgreSQL",
  "Redis Streams",
  "Vector Search",
  "Webhooks · TLS 1.3",
  "RBAC · Multi-tenant",
  "Observabilidad",
  "Edge runtime",
];

function Pillar({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="glass glass-hover rounded-2xl p-5 flex gap-4"
    >
      <div className="shrink-0 w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
        <Icon size={16} className="text-emerald-soft" />
      </div>
      <div>
        <div className="text-sm font-medium text-white/90">{title}</div>
        <div className="mt-1 text-sm text-white/55 leading-relaxed">
          {description}
        </div>
      </div>
    </motion.div>
  );
}

function ArchitectureDiagram() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7 }}
      className="glass-strong rounded-3xl p-6 md:p-8 relative overflow-hidden h-full"
    >
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="pill !text-[10px] !py-0.5 font-mono">
            ESTIA · INFRA OPERATIVA
          </span>
          <span className="text-[10px] font-mono text-white/40">
            v0.4 · LIVE
          </span>
        </div>

        {/* Layer 1: Channels */}
        <LayerLabel n="01" label="Canales · entrada" />
        <div className="grid grid-cols-2 gap-3">
          <DiagramBox
            icon={MessageCircle}
            title="WhatsApp Business"
            sub="Cloud API · plantillas"
          />
          <DiagramBox
            icon={Instagram}
            title="Instagram"
            sub="DMs · click-to-chat"
          />
        </div>

        <Connector />

        {/* Layer 2: ManyChat */}
        <LayerLabel n="02" label="Automatización omnicanal" />
        <BrandedDiagramBox
          mark={<ManyChatMark iconOnly />}
          title="ManyChat"
          sub="Ruteo · flujos · handoff a IA"
        />

        <Connector />

        {/* Layer 3: AI Orchestration */}
        <LayerLabel n="03" label="Capa de IA" />
        <DiagramBox
          icon={Brain}
          title="Orquestación de IA"
          sub="LLM · function calling · guardrails"
          highlight
        />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <DiagramBox icon={AudioLines} title="Audio NLU" sub="Whisper · intent" subtle />
          <DiagramBox icon={Workflow} title="n8n" sub="Workflows · retries" subtle />
        </div>

        <Connector dual />

        {/* Layer 4: Tokko + Property DB */}
        <LayerLabel n="04" label="CRM · datos · catálogo" />
        <div className="grid grid-cols-2 gap-3">
          <BrandedDiagramBox
            mark={<TokkoMark iconOnly />}
            title="Tokko Broker"
            sub="Sync · propiedades · contactos"
          />
          <DiagramBox
            icon={Boxes}
            title="Vector Store"
            sub="Match semántico · zona/precio"
          />
        </div>

        <Connector />

        {/* Layer 5: Qualification + Handoff */}
        <LayerLabel n="05" label="Calificación · cierre humano" />
        <div className="grid grid-cols-2 gap-3">
          <DiagramBox
            icon={Filter}
            title="Pipeline de calificación"
            sub="Score · prioridad · intención"
          />
          <DiagramBox
            icon={UserRoundCog}
            title="Asesor humano"
            sub="Handoff con contexto"
          />
        </div>
      </div>
    </motion.div>
  );
}

function LayerLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="mt-6 mb-2.5 flex items-center gap-2">
      <span className="text-[10px] font-mono tracking-widest text-white/35">
        L{n}
      </span>
      <span className="text-[11px] uppercase tracking-widest text-white/55">
        {label}
      </span>
      <span className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}

function DiagramBox({
  icon: Icon,
  title,
  sub,
  highlight,
  subtle,
}: {
  icon: any;
  title: string;
  sub: string;
  highlight?: boolean;
  subtle?: boolean;
}) {
  return (
    <div
      className={`relative rounded-2xl border p-4 backdrop-blur-xl transition-colors ${
        highlight
          ? "border-emerald-glow/35 bg-emerald-glow/[0.05] shadow-[0_0_50px_-12px_rgba(52,245,168,0.45)]"
          : subtle
            ? "border-white/5 bg-white/[0.02]"
            : "border-white/[0.08] bg-white/[0.03]"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
            highlight
              ? "bg-emerald-glow/15 border border-emerald-glow/40"
              : "bg-white/[0.04] border border-white/8"
          }`}
        >
          <Icon
            size={15}
            className={highlight ? "text-emerald-glow" : "text-emerald-soft"}
          />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-white/90 truncate">
            {title}
          </div>
          <div className="text-[11px] font-mono text-white/45 truncate">
            {sub}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrandedDiagramBox({
  mark,
  title,
  sub,
}: {
  mark: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div className="relative rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-xl overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(52,245,168,0.10), transparent 60%)",
        }}
      />
      <div className="relative flex items-center gap-3">
        <div className="shrink-0 w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
          {mark}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-white/90 truncate">
            {title}
          </div>
          <div className="text-[11px] font-mono text-white/45 truncate">
            {sub}
          </div>
        </div>
        <span className="ml-auto pill !text-[10px] !py-0.5 !px-2 font-mono whitespace-nowrap">
          INTEGRADO
        </span>
      </div>
    </div>
  );
}

function Connector({ dual = false }: { dual?: boolean }) {
  return (
    <div className="my-3 flex justify-center gap-10">
      <DotLine />
      {dual && <DotLine />}
    </div>
  );
}

function DotLine() {
  return (
    <div className="flex flex-col items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1 h-1 rounded-full bg-emerald-glow"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.4, delay: i * 0.2, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

function BrandCard({
  wordmark,
  tagline,
  description,
  stats,
}: {
  wordmark: React.ReactNode;
  tagline: string;
  description: string;
  stats: { k: string; v: string }[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7 }}
      className="glass glass-hover rounded-2xl p-6 relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.12), transparent)",
        }}
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/8 flex items-center justify-center">
              {wordmark}
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                Integración nativa
              </div>
              <div className="text-sm font-medium text-white/90">{tagline}</div>
            </div>
          </div>
          <span className="pill !text-[10px] !py-0.5 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8] animate-pulse" />
            CONECTADO
          </span>
        </div>

        <p className="mt-5 text-sm text-white/60 leading-relaxed">
          {description}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <div
              key={s.k}
              className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                {s.k}
              </div>
              <div className="mt-0.5 text-sm font-medium text-emerald-soft">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* Stylized wordmarks — original typographic treatments referencing brand names. */

function TokkoMark({
  compact = false,
  iconOnly = false,
}: {
  compact?: boolean;
  iconOnly?: boolean;
}) {
  const size = iconOnly ? 18 : compact ? 16 : 22;
  const inner = iconOnly ? 6 : compact ? 5 : 7;

  const badge = (
    <span
      className="inline-flex items-center justify-center rounded-md"
      style={{
        width: size,
        height: size,
        background:
          "linear-gradient(135deg, rgba(52,245,168,0.95), rgba(20,180,120,0.7))",
        boxShadow: "0 0 14px -2px rgba(52,245,168,0.5)",
      }}
    >
      <span
        className="block rounded-[2px] bg-ink-950"
        style={{ width: inner, height: inner }}
      />
    </span>
  );

  if (iconOnly) return <span aria-label="Tokko">{badge}</span>;

  return (
    <div
      className={`flex items-center gap-1.5 font-medium tracking-tight ${
        compact ? "text-[12px]" : "text-base"
      } text-white/95`}
      aria-label="Tokko"
    >
      {badge}
      <span>Tokko</span>
    </div>
  );
}

function ManyChatMark({
  compact = false,
  iconOnly = false,
}: {
  compact?: boolean;
  iconOnly?: boolean;
}) {
  const size = iconOnly ? 18 : compact ? 16 : 22;
  const inner = iconOnly ? 6 : compact ? 5 : 7;
  const offset = iconOnly ? 3 : compact ? 2 : 3;

  const badge = (
    <span
      className="relative inline-flex items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 30% 30%, rgba(125,245,192,0.95), rgba(15,140,90,0.7))",
        boxShadow: "0 0 14px -2px rgba(52,245,168,0.5)",
      }}
    >
      <span
        className="absolute rounded-full bg-ink-950"
        style={{
          width: inner,
          height: inner,
          bottom: offset,
          right: offset,
        }}
      />
    </span>
  );

  if (iconOnly) return <span aria-label="ManyChat">{badge}</span>;

  return (
    <div
      className={`flex items-center gap-1.5 font-medium tracking-tight ${
        compact ? "text-[12px]" : "text-base"
      } text-white/95`}
      aria-label="ManyChat"
    >
      {badge}
      <span>ManyChat</span>
    </div>
  );
}
