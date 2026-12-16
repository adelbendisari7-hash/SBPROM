/*
  Motif signature : sept barres, une par tour des 7 Towers.
  Phase 3D : ce même composant deviendra le point d'entrée de l'explorateur
  (une barre = une tour cliquable), et `levels` pourra afficher l'avancement réel.
*/
const HEIGHTS = [0.62, 0.8, 1, 0.88, 0.7, 0.94, 0.56];

export function SevenBars({
  className = "",
  animate = false,
  tone = "marine",
  levels,
  label,
}: {
  className?: string;
  animate?: boolean;
  tone?: "marine" | "light";
  /** Avancement 0–1 par tour (optionnel). */
  levels?: number[];
  label?: string;
}) {
  const w = 14;
  const gap = 8;
  const H = 100;
  const fill = tone === "light" ? "#ffffff" : "var(--color-marine)";
  const track = tone === "light" ? "rgba(255,255,255,0.18)" : "var(--color-beton-clair)";
  return (
    <svg
      viewBox={`0 0 ${7 * w + 6 * gap} ${H}`}
      className={`${animate ? "bars-rise" : ""} ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMax meet"
    >
      {HEIGHTS.map((h, i) => {
        const height = H * h;
        const x = i * (w + gap);
        const lvl = levels?.[i];
        return lvl === undefined ? (
          <rect key={i} x={x} y={H - height} width={w} height={height} fill={i === 2 ? "var(--color-rouge)" : fill} />
        ) : (
          <g key={i}>
            <rect x={x} y={H - height} width={w} height={height} fill={track} />
            <rect x={x} y={H - height * lvl} width={w} height={height * lvl} fill={fill} />
          </g>
        );
      })}
    </svg>
  );
}
