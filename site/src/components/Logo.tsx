/*
  Logo SB Prom redessiné en SVG à partir de la photo de profil Facebook.
  TODO : remplacer par le fichier officiel dès réception (voir A-FAIRE.md).
*/
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 250 250"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id="sb-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b0d33" />
          <stop offset="1" stopColor="#2a2fd0" />
        </linearGradient>
        <linearGradient id="sb-win" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#56c8ef" />
          <stop offset="1" stopColor="#1d6fd0" />
        </linearGradient>
      </defs>
      <polygon points="52,0 108,0 128,40 0,218" fill="#b8141d" />
      <polygon points="114,0 250,0 250,250 133,41" fill="url(#sb-navy)" />
      <g fill="url(#sb-win)">
        <rect x="86" y="140" width="28" height="31" />
        <rect x="125" y="140" width="28" height="31" />
        <rect x="86" y="184" width="28" height="31" />
        <rect x="125" y="184" width="28" height="31" />
      </g>
    </svg>
  );
}

export function Logo({ tagline, light = false }: { tagline: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.35rem] font-medium tracking-wide ${light ? "text-white" : "text-marine"}`}
          style={{ fontStretch: "125%", fontFamily: "var(--font-archivo)" }}
          dir="ltr"
        >
          SB PROM
        </span>
        <span className={`mt-1 text-xs ${light ? "text-white/80" : "text-beton"}`}>{tagline}</span>
      </span>
    </span>
  );
}
