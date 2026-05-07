"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function BackgroundFX() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {/* Base gradient — never pure black */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 50% -10%, rgba(20,30,28,0.95), transparent 60%), radial-gradient(900px 600px at 80% 110%, rgba(15,30,25,0.85), transparent 60%), radial-gradient(700px 500px at 10% 50%, rgba(12,24,20,0.7), transparent 60%), #070809",
        }}
      />

      {/* Static radial light pools (bigger, slow pulsing) */}
      <PulsePool
        size={600}
        left="12%"
        top="18%"
        intensity={0.22}
        delay={0}
      />
      <PulsePool
        size={500}
        left="78%"
        top="42%"
        intensity={0.18}
        delay={3}
      />
      <PulsePool
        size={700}
        left="40%"
        top="78%"
        intensity={0.20}
        delay={1.5}
      />
      <PulsePool
        size={420}
        left="86%"
        top="80%"
        intensity={0.16}
        delay={4.5}
      />
      <PulsePool
        size={380}
        left="6%"
        top="62%"
        intensity={0.14}
        delay={2.5}
      />

      {/* Floating drifting orbs (lava lamp) */}
      <motion.div
        className="orb"
        style={{
          width: 620,
          height: 620,
          left: "-10%",
          top: "5%",
          background:
            "radial-gradient(circle, rgba(52,245,168,0.32), rgba(52,245,168,0) 60%)",
        }}
        animate={{
          x: [0, 60, -20, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb"
        style={{
          width: 520,
          height: 520,
          right: "-8%",
          top: "30%",
          background:
            "radial-gradient(circle, rgba(20,180,120,0.30), rgba(20,180,120,0) 60%)",
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb"
        style={{
          width: 720,
          height: 720,
          left: "30%",
          bottom: "-15%",
          background:
            "radial-gradient(circle, rgba(52,245,168,0.20), rgba(52,245,168,0) 65%)",
        }}
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.05, 0.98, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb"
        style={{
          width: 460,
          height: 460,
          left: "55%",
          top: "8%",
          background:
            "radial-gradient(circle, rgba(125,245,192,0.18), rgba(125,245,192,0) 60%)",
        }}
        animate={{
          x: [0, -30, 50, 0],
          y: [0, 50, -10, 0],
          scale: [1, 1.06, 0.96, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb"
        style={{
          width: 580,
          height: 580,
          right: "-6%",
          bottom: "-5%",
          background:
            "radial-gradient(circle, rgba(40,200,140,0.22), rgba(40,200,140,0) 60%)",
        }}
        animate={{
          x: [0, -45, 25, 0],
          y: [0, -35, 25, 0],
          scale: [1, 1.08, 0.94, 1],
        }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.40]" />

      {/* Floating particles — primary layer */}
      <Particles count={60} />
      {/* Slow, larger drifting motes */}
      <Motes count={14} />
    </div>
  );
}

function PulsePool({
  size,
  left,
  top,
  intensity,
  delay,
}: {
  size: number;
  left: string;
  top: string;
  intensity: number;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left,
        top,
        transform: "translate(-50%, -50%)",
        background: `radial-gradient(circle, rgba(52,245,168,${intensity}), rgba(52,245,168,0) 60%)`,
        filter: "blur(60px)",
      }}
      animate={{
        opacity: [0.5, 1, 0.5],
        scale: [0.95, 1.08, 0.95],
      }}
      transition={{
        duration: 8 + delay,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function Particles({ count }: { count: number }) {
  const [items, setItems] = useState<
    {
      left: number;
      top: number;
      size: number;
      delay: number;
      duration: number;
      hue: number;
    }[]
  >([]);

  useEffect(() => {
    setItems(
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 0.8,
        delay: Math.random() * 12,
        duration: 12 + Math.random() * 18,
        hue: 140 + Math.random() * 25,
      })),
    );
  }, [count]);

  return (
    <div className="absolute inset-0">
      {items.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, hsla(${p.hue}, 80%, 75%, 0.95), hsla(${p.hue}, 80%, 75%, 0))`,
            boxShadow: `0 0 ${4 + p.size * 4}px hsla(${p.hue}, 80%, 60%, 0.7)`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, p.size > 2 ? 10 : -8, 0],
            opacity: [0, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function Motes({ count }: { count: number }) {
  const [items, setItems] = useState<
    {
      left: number;
      top: number;
      size: number;
      delay: number;
      duration: number;
    }[]
  >([]);

  useEffect(() => {
    setItems(
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 4 + Math.random() * 5,
        delay: Math.random() * 16,
        duration: 22 + Math.random() * 18,
      })),
    );
  }, [count]);

  return (
    <div className="absolute inset-0">
      {items.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background:
              "radial-gradient(circle, rgba(125,245,192,0.45), rgba(125,245,192,0) 70%)",
            filter: "blur(2px)",
          }}
          animate={{
            y: [0, -120, 0],
            x: [0, 30, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
