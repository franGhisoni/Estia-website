"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function AudioWave({
  bars = 18,
  className,
}: {
  bars?: number;
  className?: string;
}) {
  const heights = Array.from({ length: bars }).map(
    (_, i) => 0.3 + Math.abs(Math.sin(i * 0.7)) * 0.7,
  );

  return (
    <div className={cn("flex items-center gap-[3px] h-5", className)}>
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="block w-[2px] rounded-full bg-gradient-to-t from-emerald-deep to-emerald-glow"
          style={{ height: `${h * 100}%` }}
          animate={{ scaleY: [h * 0.6, h * 1.1, h * 0.7, h] }}
          transition={{
            duration: 1 + (i % 5) * 0.15,
            delay: i * 0.04,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
