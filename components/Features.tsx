"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Instagram,
  Brain,
  AudioLines,
  Search,
  UserRoundCog,
  UserPlus,
  Clock,
  ScrollText,
  Filter,
  Zap,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const features = [
  {
    icon: MessageCircle,
    title: "Integración con WhatsApp",
    description:
      "Conexión directa con WhatsApp Business API. Conversaciones nativas, plantillas y multi-número.",
  },
  {
    icon: Instagram,
    title: "Integración con Instagram",
    description:
      "Respuestas automáticas a DMs, comentarios y mensajes desde anuncios, sin perder contexto.",
  },
  {
    icon: Brain,
    title: "Respuestas con IA contextual",
    description:
      "Modelos de lenguaje afinados con tu inventario, tono comercial y políticas de la inmobiliaria.",
  },
  {
    icon: AudioLines,
    title: "Audio: transcripción y comprensión",
    description:
      "Procesa notas de voz en tiempo real, extrae intención y responde sin fricción.",
  },
  {
    icon: Search,
    title: "Búsqueda inteligente de propiedades",
    description:
      "Conexión a tu CRM o base interna. Match semántico por zona, presupuesto y características.",
  },
  {
    icon: UserRoundCog,
    title: "Toma de control humana",
    description:
      "El asesor toma el chat con un click cuando la IA detecta cierre o un caso sensible.",
  },
  {
    icon: UserPlus,
    title: "Captura automática de leads",
    description:
      "Cada conversación se convierte en un contacto enriquecido en tu CRM, sin tipear nada.",
  },
  {
    icon: Clock,
    title: "Automatización fuera de horario",
    description:
      "El sistema atiende 24/7, califica y agenda — tu equipo retoma con todo el contexto al día siguiente.",
  },
  {
    icon: ScrollText,
    title: "Logs y auditoría completa",
    description:
      "Historial conversacional, decisiones de la IA y métricas exportables para analytics.",
  },
  {
    icon: Filter,
    title: "Calificación inteligente",
    description:
      "Detecta presupuesto, urgencia, tipo de propiedad e intención. Prioriza leads automáticamente.",
  },
  {
    icon: Zap,
    title: "Respuestas en tiempo real",
    description:
      "Latencia sub-segundo. La IA contesta antes de que el cliente cambie de pestaña.",
  },
];

export function Features() {
  return (
    <section
      id="funcionalidades"
      className="relative py-28 md:py-36 px-4 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -left-40 top-1/2 w-[600px] h-[600px] rounded-full opacity-40 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(52,245,168,0.18), transparent)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <SectionLabel
          eyebrow="Capacidades core"
          title="Una infraestructura conversacional, no un chatbot."
          description="Estia es una capa de operaciones comerciales con IA: coordina canales, datos del CRM y equipos humanos para convertir cada mensaje entrante en una oportunidad real de venta."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} index={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: any;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.08,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className="group relative glass glass-hover rounded-2xl p-6 overflow-hidden"
    >
      {/* hover gradient */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(400px circle at var(--mx, 50%) var(--my, 0%), rgba(52,245,168,0.12), transparent 50%)",
        }}
      />

      <div className="relative">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 group-hover:border-emerald-glow/40 group-hover:bg-emerald-glow/5 transition-colors">
          <Icon size={18} className="text-emerald-soft" />
        </div>
        <h3 className="mt-5 text-base font-medium text-white/95 tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-sm text-white/55 leading-relaxed">
          {description}
        </p>
      </div>

      {/* shine on hover */}
      <div
        aria-hidden
        className="absolute -bottom-px left-4 right-4 h-px bg-gradient-to-r from-transparent via-emerald-glow/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />
    </motion.div>
  );
}
