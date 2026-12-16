"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

/*
  Menu mobile en « feuille » ancrée à son bouton :
  - elle naît du bouton (transform-origin) et y retourne par le même chemin ;
  - un voile assombrit la page (tâche modale) ;
  - transitions CSS reprises depuis la valeur affichée : un second appui en plein mouvement inverse l'animation ;
  - Échap, toucher du voile ou changement de page ferment le menu ; le focus revient au bouton.
*/
export function MobileMenu({ label, closeLabel, children }: { label: string; closeLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const id = useId();

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? closeLabel : label}
        onClick={() => setOpen((o) => !o)}
        className="press relative z-[60] grid h-11 w-11 place-items-center rounded-btn bg-marine text-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path
            d={open ? "M6 6l12 12" : "M4 7h16"}
            style={{ transition: "d 220ms cubic-bezier(0.2,0.8,0.2,1)" }}
          />
          <path d="M4 12h16" style={{ opacity: open ? 0 : 1, transition: "opacity 120ms" }} />
          <path
            d={open ? "M6 18L18 6" : "M4 17h16"}
            style={{ transition: "d 220ms cubic-bezier(0.2,0.8,0.2,1)" }}
          />
        </svg>
      </button>
      {mounted
        ? createPortal(
            <>
              <div
                className="menu-scrim fixed inset-x-0 bottom-0 top-18 z-[45] lg:hidden"
                data-open={open}
                onClick={() => setOpen(false)}
                aria-hidden
              />
              <div
                ref={sheet}
                id={id}
                data-open={open}
                inert={!open}
                className="menu-sheet fixed inset-x-3 top-[4.75rem] z-[55] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-card px-5 pb-5 pt-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] ring-1 ring-white/60 lg:hidden"
              >
                {children}
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}
