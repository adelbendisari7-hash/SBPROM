import Link from "next/link";
import { getUi } from "@/i18n/ui";
import { Container } from "@/components/ui";
import { SevenBars } from "@/components/SevenBars";

// La langue n'est pas transmise à not-found : on affiche le message en français et en arabe.
export default function NotFound() {
  const fr = getUi("fr");
  const ar = getUi("ar");
  return (
    <Container className="grid gap-10 py-24 sm:grid-cols-2">
      <div>
        <SevenBars className="h-16 w-auto" />
        <h1 className="display mt-8 text-4xl text-marine">{fr.notFound.title}</h1>
        <p className="mt-4 text-encre-2">{fr.notFound.body}</p>
        <Link href="/fr" className="press mt-6 inline-flex rounded-btn bg-marine px-5 py-3.5 font-medium text-white">
          {fr.nav.home}
        </Link>
      </div>
      <div dir="rtl" lang="ar" style={{ fontFamily: "var(--font-arabic)" }} className="sm:pt-24">
        <h2 className="heading text-3xl text-marine">{ar.notFound.title}</h2>
        <p className="mt-4 text-encre-2">{ar.notFound.body}</p>
        <Link href="/ar" className="press mt-6 inline-flex rounded-btn bg-marine px-5 py-3.5 font-medium text-white">
          {ar.nav.home}
        </Link>
      </div>
    </Container>
  );
}
