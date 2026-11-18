export interface ThemePalette {
  from: string;
  to: string;
  accent: string;
  text: string;
  glow: string;
}

export const THEMES: Record<string, ThemePalette> = {
  crimson: { from: "#7f1d1d", to: "#dc2626", accent: "#fca5a5", text: "#fee2e2", glow: "#ef4444" },
  amber: { from: "#78350f", to: "#d97706", accent: "#fcd34d", text: "#fef3c7", glow: "#f59e0b" },
  sky: { from: "#0c4a6e", to: "#0284c7", accent: "#7dd3fc", text: "#e0f2fe", glow: "#38bdf8" },
  forest: { from: "#14532d", to: "#16a34a", accent: "#86efac", text: "#dcfce7", glow: "#22c55e" },
  earth: { from: "#451a03", to: "#92400e", accent: "#fdba74", text: "#fed7aa", glow: "#f97316" },
  rose: { from: "#831843", to: "#e11d48", accent: "#fda4af", text: "#ffe4e6", glow: "#f43f5e" },
  indigo: { from: "#1e1b4b", to: "#4f46e5", accent: "#a5b4fc", text: "#e0e7ff", glow: "#6366f1" },
  teal: { from: "#134e4a", to: "#0d9488", accent: "#5eead4", text: "#ccfbf1", glow: "#14b8a6" },
  sun: { from: "#854d0e", to: "#facc15", accent: "#fef08a", text: "#fefce8", glow: "#fde047" },
  coral: { from: "#9a3412", to: "#fb923c", accent: "#fed7aa", text: "#fff7ed", glow: "#fb923c" },
  royal: { from: "#1e3a8a", to: "#2563eb", accent: "#93c5fd", text: "#dbeafe", glow: "#3b82f6" },
  slate: { from: "#1e293b", to: "#475569", accent: "#cbd5e1", text: "#f1f5f9", glow: "#64748b" },
  emerald: { from: "#064e3b", to: "#059669", accent: "#6ee7b7", text: "#d1fae5", glow: "#10b981" },
  terracotta: { from: "#7c2d12", to: "#c2410c", accent: "#fdba74", text: "#fff7ed", glow: "#ea580c" },
  gold: { from: "#713f12", to: "#ca8a04", accent: "#fde68a", text: "#fefce8", glow: "#eab308" },
};

export function theme(key: string): ThemePalette {
  return THEMES[key] ?? THEMES.slate;
}
