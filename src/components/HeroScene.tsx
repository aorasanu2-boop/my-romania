import { useMemo } from "react";
import { theme } from "../lib/theme";

/**
 * Full-bleed hero visual: layered SVG mountains, sky gradient, sun, and floating
 * destination color glows. No external images.
 */
export function HeroScene() {
  const accents = useMemo(
    () => ["amber", "crimson", "teal", "royal", "emerald", "sun"].map((k) => theme(k)),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* sky gradient */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #0c1a3d 0%, #1e3a8a 35%, #fb923c 80%, #fcd34d 100%)" }} />
      {/* aurora glows */}
      {accents.slice(0, 3).map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-3xl animate-aurora"
          style={{
            top: i === 0 ? "-10%" : i === 1 ? "10%" : "30%",
            left: i === 0 ? "5%" : i === 1 ? "70%" : "35%",
            width: "30%", height: "30%",
            background: p.glow,
            opacity: 0.35,
            animationDelay: `${i * 4}s`,
          }}
        />
      ))}
      {/* sun */}
      <div className="absolute right-[12%] top-[24%] h-28 w-28 rounded-full bg-gradient-to-br from-gold-200 to-gold-500 blur-[2px] shadow-glow" />
      <div className="absolute right-[10%] top-[22%] h-32 w-32 rounded-full bg-gold-300/30 blur-2xl" />

      {/* mountain layers */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" viewBox="0 0 1440 900">
        <defs>
          <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="m3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
        {/* back range */}
        <path d="M0,640 L120,520 L220,580 L340,460 L460,540 L580,420 L720,520 L860,440 L980,520 L1120,460 L1260,540 L1440,480 L1440,900 L0,900 Z" fill="url(#m3)" opacity="0.6" />
        {/* mid range */}
        <path d="M0,720 L100,600 L220,660 L360,560 L500,640 L640,540 L780,620 L920,560 L1060,640 L1200,580 L1340,660 L1440,620 L1440,900 L0,900 Z" fill="url(#m2)" opacity="0.85" />
        {/* front range */}
        <path d="M0,800 L140,700 L280,760 L440,660 L600,740 L760,660 L920,740 L1080,680 L1240,760 L1380,700 L1440,740 L1440,900 L0,900 Z" fill="url(#m1)" />
        {/* snow highlights on front peaks */}
        <path d="M440,660 L460,685 L480,670 L500,680 L520,665 Z" fill="white" opacity="0.25" />
        <path d="M760,660 L780,685 L800,670 L820,680 Z" fill="white" opacity="0.25" />
        <path d="M1080,680 L1100,705 L1120,690 L1140,700 Z" fill="white" opacity="0.2" />
      </svg>

      {/* castle silhouette */}
      <svg className="absolute bottom-[18%] left-[18%] h-32 w-32 opacity-90 sm:h-44 sm:w-44" viewBox="0 0 200 200">
        <g fill="#0c1019" opacity="0.92">
          <rect x="50" y="80" width="100" height="100" />
          <rect x="40" y="60" width="20" height="120" />
          <rect x="140" y="60" width="20" height="120" />
          <rect x="90" y="40" width="20" height="140" />
          <polygon points="40,60 50,40 60,60" />
          <polygon points="90,40 100,20 110,40" />
          <polygon points="140,60 150,40 160,60" />
          <rect x="46" y="55" width="8" height="10" />
          <rect x="96" y="35" width="8" height="10" />
          <rect x="146" y="55" width="8" height="10" />
          <rect x="80" y="120" width="14" height="30" fill="#fcd34d" opacity="0.4" />
          <rect x="106" y="120" width="14" height="30" fill="#fcd34d" opacity="0.4" />
        </g>
      </svg>

      {/* floating theme color dots */}
      {accents.map((p, i) => (
        <div
          key={i}
          className="absolute h-2 w-2 rounded-full animate-float"
          style={{
            left: `${15 + i * 12}%`,
            top: `${20 + (i % 3) * 8}%`,
            background: p.accent,
            boxShadow: `0 0 12px ${p.glow}`,
            animationDelay: `${i * 0.8}s`,
            opacity: 0.85,
          }}
        />
      ))}

      {/* subtle dark vignette for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/10 to-transparent" />
    </div>
  );
}
