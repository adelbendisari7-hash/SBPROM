"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SpringValue, VelocityTracker, project, rubberband } from "@/lib/spring";

/*
  Grille de photos + visionneuse plein écran, selon les principes Apple (Designing Fluid Interfaces) :
  - la photo s'ouvre depuis sa vignette et y retourne (même chemin à l'aller et au retour) ;
  - le glisser suit le doigt 1:1 en respectant le point de saisie ;
  - au lâcher, la vitesse du doigt est transmise au ressort et l'élan est projeté pour choisir la photo ;
  - élastique en bout de série, glisser vers le bas pour fermer ;
  - tout est interruptible : on peut rattraper une photo en plein vol.
*/

export type ViewerItem = { src: string; width: number; height: number; alt: string };

export type ViewerLabels = {
  dialog: string;
  close: string;
  prev: string;
  next: string;
};

export function PhotoGrid({
  items,
  labels,
  className = "",
  itemClassNames = [],
  sizes = [],
  defaultSizes = "(min-width: 1024px) 33vw, 50vw",
  captions = false,
}: {
  items: ViewerItem[];
  labels: ViewerLabels;
  className?: string;
  /** Classes par vignette (même ordre que `items`) : spans, ratios… */
  itemClassNames?: string[];
  sizes?: string[];
  defaultSizes?: string;
  captions?: boolean;
}) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <>
      <div className={className}>
        {items.map((it, i) => (
          <button
            key={it.src}
            ref={(el) => {
              thumbs.current[i] = el;
            }}
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpenAt(i)}
            className={`press-soft group relative block w-full cursor-zoom-in overflow-hidden bg-beton-clair text-start ${itemClassNames[i] ?? "aspect-[4/3]"}`}
          >
            <Image src={it.src} alt={it.alt} fill sizes={sizes[i] ?? defaultSizes} className="object-cover" />
            {captions ? (
              <span aria-hidden className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-marine/85 to-transparent px-4 pb-3 pt-10 text-sm text-white">
                {it.alt}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      {openAt !== null ? (
        <Viewer
          items={items}
          start={openAt}
          labels={labels}
          thumbRect={(i) => thumbs.current[i]?.getBoundingClientRect() ?? null}
          onClosed={(last) => {
            setOpenAt(null);
            thumbs.current[last]?.focus({ preventScroll: true });
          }}
        />
      ) : null}
    </>
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type From = { dx: number; dy: number; s: number; inset: [number, number, number, number]; fade: boolean };

function Viewer({
  items,
  start,
  labels,
  thumbRect,
  onClosed,
}: {
  items: ViewerItem[];
  start: number;
  labels: ViewerLabels;
  thumbRect: (i: number) => DOMRect | null;
  onClosed: (lastIndex: number) => void;
}) {
  const [index, setIndex] = useState(start);
  const indexRef = useRef(start);
  const closing = useRef(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // p : ouverture (0 = vignette, 1 = plein écran) ; x : décalage horizontal ; y : glisser pour fermer.
  const s = useMemo(
    () => ({ p: new SpringValue(0, 0.001), x: new SpringValue(0, 0.5), y: new SpringValue(0, 0.5) }),
    [],
  );
  const from = useRef<From>({ dx: 0, dy: 0, s: 1, inset: [0, 0, 0, 0], fade: true });

  const viewport = () => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const wide = W >= 768;
    return { W, H, padX: wide ? 72 : 0, padY: wide ? 72 : 64 };
  };

  /** Rectangle final de la photo (contenue dans l'écran). */
  const containedSize = useCallback(
    (i: number) => {
      const { W, H, padX, padY } = viewport();
      const ratio = items[i].width / items[i].height;
      const iw = W - 2 * padX;
      const ih = H - 2 * padY;
      const fw = Math.min(iw, ih * ratio);
      return { fw, fh: fw / ratio, W, H };
    },
    [items],
  );

  /** Transformation qui superpose la photo plein écran à sa vignette. */
  const computeFrom = useCallback(
    (i: number) => {
      const r = thumbRect(i);
      const { fw, fh, W, H } = containedSize(i);
      const onScreen = r && r.bottom > 0 && r.top < H && r.width > 0;
      if (!r || !onScreen) {
        from.current = { dx: 0, dy: 40, s: 0.92, inset: [0, 0, 0, 0], fade: true };
        return;
      }
      const sc = Math.max(r.width / fw, r.height / fh);
      const dx = r.left + r.width / 2 - W / 2;
      const dy = r.top + r.height / 2 - H / 2;
      // Vignette exprimée dans le repère local (non transformé) de la diapositive, pour le clip.
      const toLocalX = (sx: number) => W / 2 + (sx - W / 2 - dx) / sc;
      const toLocalY = (sy: number) => H / 2 + (sy - H / 2 - dy) / sc;
      from.current = {
        dx,
        dy,
        s: sc,
        inset: [toLocalY(r.top), W - toLocalX(r.right), H - toLocalY(r.bottom), toLocalX(r.left)],
        fade: false,
      };
    },
    [containedSize, thumbRect],
  );

  const render = useCallback(() => {
    const { W, H } = viewport();
    const i = indexRef.current;
    const p = s.p.value;
    const dismiss = clamp01(Math.abs(s.y.value) / H);
    const f = from.current;

    if (trackRef.current) trackRef.current.style.transform = `translate3d(${-i * W + s.x.value}px,0,0)`;

    slideRefs.current.forEach((el, j) => {
      if (!el) return;
      if (j !== i) {
        el.style.transform = "";
        el.style.clipPath = "";
        el.style.opacity = "";
        return;
      }
      const scale = lerp(f.s, 1, p) * (1 - dismiss * 0.25);
      const tx = lerp(f.dx, 0, p);
      const ty = lerp(f.dy, 0, p) + s.y.value;
      el.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${scale})`;
      const [t, r, b, l] = f.inset.map((v) => Math.max(0, lerp(v, 0, p)));
      el.style.clipPath = p < 0.999 ? `inset(${t}px ${r}px ${b}px ${l}px)` : "";
      el.style.opacity = f.fade ? String(clamp01(p * 1.4)) : "";
    });

    if (scrimRef.current) scrimRef.current.style.opacity = String(clamp01(p) * (1 - dismiss * 1.2));
    if (chromeRef.current) chromeRef.current.style.opacity = String(clamp01(p * 1.5 - 0.5) * (1 - dismiss * 3));
  }, [s]);

  /* ───── Ouverture / fermeture ───── */
  const close = useCallback(
    (velocityY = 0) => {
      if (closing.current) return;
      closing.current = true;
      computeFrom(indexRef.current);
      s.y.to(0, { dampingRatio: 1, response: 0.38, velocity: velocityY });
      s.p.to(0, { dampingRatio: 1, response: 0.38 }, () => onClosed(indexRef.current));
    },
    [computeFrom, onClosed, s],
  );

  useEffect(() => {
    const unsub = [s.p, s.x, s.y].map((v) => v.onChange(render));
    computeFrom(start);
    render();
    s.p.to(1, { dampingRatio: 1, response: 0.4 });

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const onResize = () => render();
    window.addEventListener("resize", onResize);
    return () => {
      unsub.forEach((u) => u());
      s.p.stop();
      s.x.stop();
      s.y.stop();
      html.style.overflow = prevOverflow;
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ───── Navigation ───── */
  const go = useCallback(
    (next: number, velocity = 0) => {
      const { W } = viewport();
      const cur = indexRef.current;
      const target = Math.max(0, Math.min(items.length - 1, next));
      if (target !== cur) {
        // Re-base : même position à l'écran, nouvel index.
        s.x.shift((target - cur) * W);
        indexRef.current = target;
        setIndex(target);
      }
      s.x.to(0, { dampingRatio: 1, response: 0.35, velocity });
    },
    [items.length, s],
  );

  /* ───── Gestes ───── */
  const g = useRef({
    id: -1,
    x0: 0,
    y0: 0,
    baseX: 0,
    baseY: 0,
    axis: null as null | "x" | "y",
    tracker: new VelocityTracker(),
  });

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || closing.current) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    // Interruption : on fige tout là où c'est affiché.
    s.x.stop();
    s.y.stop();
    s.p.stop();
    const st = g.current;
    st.id = e.pointerId;
    st.x0 = e.clientX;
    st.y0 = e.clientY;
    st.baseX = s.x.value;
    st.baseY = s.y.value;
    st.axis = null;
    st.tracker.reset();
    st.tracker.add(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const st = g.current;
    if (e.pointerId !== st.id) return;
    st.tracker.add(e.clientX, e.clientY);
    const dx = e.clientX - st.x0;
    const dy = e.clientY - st.y0;
    if (!st.axis) {
      if (Math.hypot(dx, dy) < 10) return; // hystérésis avant de choisir une direction
      st.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    const { W } = viewport();
    if (st.axis === "x") {
      let raw = st.baseX + dx;
      const i = indexRef.current;
      if ((i === 0 && raw > 0) || (i === items.length - 1 && raw < 0)) raw = rubberband(raw, W);
      s.x.set(raw);
    } else {
      s.y.set(st.baseY + dy);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const st = g.current;
    if (e.pointerId !== st.id) return;
    st.id = -1;
    const v = st.tracker.velocity();
    const { W, H } = viewport();

    // Reprise d'une ouverture interrompue : on la termine.
    if (s.p.value < 1) s.p.to(1, { dampingRatio: 1, response: 0.35 });

    if (st.axis === "x") {
      const projected = s.x.value + project(v.x);
      let next = indexRef.current;
      if (projected < -W / 2) next += 1;
      else if (projected > W / 2) next -= 1;
      go(next, v.x);
      return;
    }
    if (st.axis === "y") {
      const projected = s.y.value + project(v.y);
      if (Math.abs(projected) > H * 0.22) close(v.y);
      else s.y.to(0, { dampingRatio: 1, response: 0.3, velocity: v.y });
      return;
    }
    // Simple toucher : hors de la photo = fermer.
    if (s.x.isAnimating) s.x.to(0);
    const { fw, fh } = containedSize(indexRef.current);
    const inside = Math.abs(e.clientX - W / 2) <= fw / 2 && Math.abs(e.clientY - H / 2) <= fh / 2;
    if (!inside) close();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(indexRef.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(indexRef.current - 1);
    } else if (e.key === "Tab") {
      // Focus maintenu dans la visionneuse.
      const f = [...(rootRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])") ?? [])];
      if (!f.length) return;
      const pos = f.indexOf(document.activeElement as HTMLButtonElement);
      e.preventDefault();
      f[(pos + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  };

  const { padX, padY } = typeof window === "undefined" ? { padX: 0, padY: 64 } : viewport();
  const chromeBtn =
    "press grid h-11 w-11 place-items-center rounded-full bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/22 disabled:opacity-30";

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.dialog}
      className="fixed inset-0 z-[100] touch-none select-none overscroll-contain"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <div ref={scrimRef} className="absolute inset-0 bg-[#070a22]/95" style={{ opacity: 0 }} aria-hidden />

      <div ref={trackRef} className="absolute inset-0 flex will-change-transform" dir="ltr">
        {items.map((it, j) => (
          <div
            key={it.src}
            ref={(el) => {
              slideRefs.current[j] = el;
            }}
            className="relative h-full w-screen shrink-0 will-change-transform"
            style={{ padding: `${padY}px ${padX}px` }}
            aria-hidden={j !== index}
          >
            {Math.abs(j - index) <= 1 ? (
              <div className="relative h-full w-full">
                <Image src={it.src} alt={it.alt} fill sizes="100vw" className="object-contain" draggable={false} priority={j === start} />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div ref={chromeRef} className="pointer-events-none absolute inset-0 text-white" style={{ opacity: 0 }}>
        <div className="pointer-events-auto absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-5">
          <span className="rounded-full bg-white/12 px-3 py-1.5 text-sm tabular-nums backdrop-blur-md" dir="ltr">
            {index + 1} / {items.length}
          </span>
          <button ref={closeBtn} type="button" onClick={() => close()} aria-label={labels.close} className={chromeBtn}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="pointer-events-auto absolute inset-y-0 left-3 hidden items-center md:flex">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={labels.prev} className={chromeBtn}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="pointer-events-auto absolute inset-y-0 right-3 hidden items-center md:flex">
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === items.length - 1}
            aria-label={labels.next}
            className={chromeBtn}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <p className="absolute inset-x-0 bottom-0 px-6 pb-5 text-center text-sm text-white/80" aria-live="polite">
          {items[index].alt}
        </p>
      </div>
    </div>,
    document.body,
  );
}
