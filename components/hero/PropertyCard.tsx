"use client";

import { Bed, Bath, Square, MapPin } from "lucide-react";

export function PropertyCard() {
  return (
    <div className="glass-strong rounded-2xl overflow-hidden">
      {/* Image */}
      <div className="relative h-32 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #1a2b24 0%, #0d1814 50%, #142019 100%)",
          }}
        />
        {/* Building silhouette */}
        <svg
          viewBox="0 0 300 130"
          className="absolute inset-0 w-full h-full opacity-70"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="bldg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34f5a8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#34f5a8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="20" y="50" width="50" height="80" fill="url(#bldg)" />
          <rect x="80" y="30" width="60" height="100" fill="url(#bldg)" />
          <rect x="150" y="60" width="40" height="70" fill="url(#bldg)" />
          <rect x="200" y="20" width="70" height="110" fill="url(#bldg)" />
          {/* windows */}
          {Array.from({ length: 24 }).map((_, i) => {
            const cx = 30 + (i % 8) * 32;
            const cy = 45 + Math.floor(i / 8) * 22;
            const lit = [1, 4, 5, 7, 9, 12, 15, 17, 19, 22].includes(i);
            return (
              <rect
                key={i}
                x={cx}
                y={cy}
                width="4"
                height="4"
                fill={lit ? "#34f5a8" : "#1a2820"}
                opacity={lit ? 0.9 : 0.4}
              />
            );
          })}
        </svg>
        <div className="absolute top-2.5 left-2.5 pill !text-[10px] !py-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8]" />
          DISPONIBLE
        </div>
        <div className="absolute top-2.5 right-2.5 pill !text-[10px] !py-0.5 font-mono">
          MATCH 96%
        </div>
      </div>
      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-medium text-white/90 truncate">
              2 amb · Palermo Soho
            </div>
            <div className="text-[11px] text-white/45 flex items-center gap-1 mt-0.5">
              <MapPin size={10} /> Honduras 5400
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-emerald-soft">
              USD 175k
            </div>
            <div className="text-[10px] text-white/40 font-mono">a estrenar</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 text-[11px] text-white/55">
          <span className="inline-flex items-center gap-1">
            <Bed size={11} /> 2 dorm
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath size={11} /> 1
          </span>
          <span className="inline-flex items-center gap-1">
            <Square size={11} /> 58 m²
          </span>
        </div>
      </div>
    </div>
  );
}
