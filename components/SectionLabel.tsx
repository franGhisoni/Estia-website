"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function SectionLabel({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="pill mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-[56px] leading-[1.05] font-medium tracking-tight text-gradient">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base md:text-lg text-white/55 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
