import { useMemo } from "react";

const THEMES: Record<string, { from: string; to: string; accent: string; glow: string }> = {
  crimson: { from: "#7f1d1d", to: "#dc2626", accent: "#fca5a5", glow: "#ef4444" },
  amber: { from: "#78350f", to: "#d97706", accent: "#fcd34d", glow: "#f59e0b" },
  sky: { from: "#0c4a6e", to: "#0284c7", accent: "#7dd3fc", glow: "#38bdf8" },
  forest: { from: "#14532d", to: "#16a34a", accent: "#86efac", glow: "#22c55e" },
  earth: { from: "#451a03", to: "#92400e", accent: "#fdba74", glow: "#f97316" },
  rose: { from: "#831843", to: "#e11d48", accent: "#fda4af", glow: "#f43f5e" },
  indigo: { from: "#1e1b4b", to: "#4f46e5", accent: "#a5b4fc", glow: "#6366f1" },
  teal: { from: "#134e4a", to: "#0d9488", accent: "#5eead4", glow: "#14b8a6" },
  sun: { from: "#854d0e", to: "#facc15", accent: "#fef08a", glow: "#fde047" },
  coral: { from: "#9a3412", to: "#fb923c", accent: "#fed7aa", glow: "#fb923c" },
  royal: { from: "#1e3a8a", to: "#2563eb", accent: "#93c5fd", glow: "#3b82f6" },
  slate: { from: "#1e293b", to: "#475569", accent: "#cbd5e1", glow: "#64748b" },
  emerald: { from: "#064e3b", to: "#059669", accent: "#6ee7b7", glow: "#10b981" },
  terracotta: { from: "#7c2d12", to: "#c2410c", accent: "#fdba74", glow: "#ea580c" },
  gold: { from: "#713f12", to: "#ca8a04", accent: "#fde68a", glow: "#eab308" },
};

export function theme(key: string) {
  return THEMES[key] ?? THEMES.slate;
}

interface Props {
  themeKey: string;
  className?: string;
  children?: React.ReactNode;
}

export function Visual({ themeKey, className = "", children }: Props) {
  const p = theme(themeKey);
  const id = useMemo(() => `g-${themeKey}-${Math.random().toString(36).slice(2, 8)}`, [themeKey]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${p.from} 0%, ${p.to} 100%)` }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-70" preserveAspectRatio="none" viewBox="0 0 400 300">
        <defs>
          <radialGradient id={`${id}-r1`} cx="30%" cy="25%" r="65%">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.5" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-r2`} cx="75%" cy="75%" r="60%">
            <stop offset="0%" stopColor={p.glow} stopOpacity="0.45" />
            <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id}-r1)`} />
        <rect width="400" height="300" fill={`url(#${id}-r2)`} />
        <path d="M0,230 L60,160 L100,200 L150,120 L210,180 L260,90 L320,170 L400,140 L400,300 L0,300 Z" fill="rgba(0,0,0,0.28)" />
        <path d="M0,255 L80,225 L140,245 L220,215 L300,240 L400,220 L400,300 L0,300 Z" fill="rgba(0,0,0,0.18)" />
      </svg>
      <div className="absolute -top-1/4 -right-1/4 h-1/2 w-1/2 rounded-full blur-3xl opacity-40 animate-pulse-slow" style={{ background: p.glow }} />
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}
