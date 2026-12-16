import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { photos, type PhotoKey } from "@/content/photos";
import type { ProjectStatus } from "@/content/projects";
import { waLink } from "@/content/company";
import { IconWhatsApp } from "./Icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** En-tête des pages intérieures. */
export function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="border-b border-beton-clair bg-white">
      <Container className="py-14 sm:py-20">
        <h1 className="display max-w-4xl text-4xl text-marine sm:text-6xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg text-encre-2">{lead}</p> : null}
        {children}
      </Container>
    </div>
  );
}

export function Photo({
  k,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  fill = false,
}: {
  k: PhotoKey;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
}) {
  const p = photos[k];
  return fill ? (
    <Image src={p.src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />
  ) : (
    <Image
      src={p.src}
      alt={alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

/* Statut : un petit carré (une fenêtre du logo) et le texte, sans pastille colorée. */
const statusMark: Record<ProjectStatus, string> = {
  construction: "bg-fenetre",
  launch: "border border-current",
  delivered: "bg-current",
};

export function StatusTag({ status, label, light = false }: { status: ProjectStatus; label: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 self-start text-sm ${light ? "text-white/80" : "text-encre-2"}`}>
      <span aria-hidden className={`h-2 w-2 ${statusMark[status]}`} />
      {label}
    </span>
  );
}

export function WhatsAppButton({
  message,
  label,
  className = "",
  variant = "solid",
}: {
  message: string;
  label: string;
  className?: string;
  variant?: "solid" | "light";
}) {
  const styles =
    variant === "solid"
      ? "bg-rouge text-white hover:bg-rouge-2"
      : "bg-white text-marine hover:bg-fenetre-pale";
  return (
    <a
      href={waLink(message)}
      className={`press inline-flex items-center justify-center gap-2.5 rounded-btn px-5 py-3.5 font-medium ${styles} ${className}`}
    >
      <IconWhatsApp />
      {label}
    </a>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "outline",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "outline" | "marine" | "ghost-light";
  className?: string;
}) {
  const styles = {
    outline: "border border-marine/30 text-marine hover:border-marine hover:bg-white",
    marine: "bg-marine text-white hover:bg-marine-2",
    "ghost-light": "border border-white/35 text-white hover:border-white hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`press inline-flex items-center justify-center gap-2 rounded-btn px-5 py-3.5 font-medium ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

/**
 * Panneau pour une résidence sans photo réelle : l'adresse et les typologies,
 * c'est-à-dire l'information vraie, au lieu d'une image d'attente.
 */
export function TypologyPanel({
  place,
  rows,
  className = "",
}: {
  place: string;
  rows: { code: string; area: string }[];
  className?: string;
}) {
  return (
    <div className={`flex flex-col justify-between gap-8 bg-marine p-7 text-white sm:p-10 ${className}`}>
      <span className="text-sm text-white/60">{place}</span>
      <dl className="divide-y divide-white/12 border-y border-white/12">
        {rows.map((r) => (
          <div key={r.code} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-2xl sm:text-3xl" style={{ fontStretch: "118%" }}>
              {r.code}
            </dt>
            <dd className="text-white/80 tabular-nums">{r.area}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
