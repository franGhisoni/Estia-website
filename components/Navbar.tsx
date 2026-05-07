"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const links = [
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#flujo", label: "Cómo funciona" },
  { href: "#arquitectura", label: "Arquitectura" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#proceso", label: "Proceso" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4"
    >
      <div
        className={cn(
          "mx-auto max-w-6xl rounded-2xl transition-all duration-500",
          scrolled
            ? "glass-strong"
            : "border border-transparent bg-transparent",
        )}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-14">
          <a href="#" className="flex items-center gap-2.5 group">
            <Logo />
            <span className="font-medium tracking-tight text-white/90">
              Estia
            </span>
            <span className="hidden sm:inline-flex pill !py-0.5 !text-[10px] tracking-wide ml-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8]" />
              BETA
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/65 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex pill !py-1.5 !px-3 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8] animate-pulse" />
              Reunión agendada
            </span>
            <button
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full glass"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-6 pb-4 flex flex-col gap-3 border-t border-white/5">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-sm text-white/75 py-2"
                  >
                    {l.label}
                  </a>
                ))}
                <span className="mt-2 inline-flex items-center justify-center gap-2 rounded-full h-10 glass text-white/85 text-sm font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8] animate-pulse" />
                  Reunión agendada
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function Logo() {
  return (
    <div className="relative w-7 h-7 rounded-lg overflow-hidden glass-strong flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(52,245,168,0.6),transparent_60%)]" />
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        className="relative"
        fill="none"
      >
        <path
          d="M2 7 C2 4 4 2 7 2 C10 2 12 4 12 7"
          stroke="#34f5a8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="7" cy="9.5" r="1.6" fill="#34f5a8" />
      </svg>
    </div>
  );
}
