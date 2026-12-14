import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";
import { getSalesWhatsAppUrl } from "../lib/sales-contact";

export const LEGAL_DRAFT_NOTICE = "Modelo inicial, sujeito a revisão jurídica antes do uso comercial.";

export function salesContact() {
  return getSalesWhatsAppUrl(process.env.NEXT_PUBLIC_CHECKFLOW_SALES_WHATSAPP);
}

export function ContactLine() {
  const url = salesContact();
  return url
    ? <>pelo WhatsApp comercial do CheckFlow: <a href={url} target="_blank" rel="noopener noreferrer">abrir conversa</a></>
    : <>pelo canal comercial informado na contratação (o WhatsApp comercial ainda não está configurado neste ambiente)</>;
}

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return <main className="legal-page">
    <header className="legal-header"><Link href="/" aria-label="CheckFlow, página inicial"><BrandLogo /></Link><nav aria-label="Documentos legais"><Link href="/termos">Termos de uso</Link><Link href="/privacidade">Privacidade</Link></nav></header>
    <article className="legal-card">
      <p className="legal-draft" role="note">{LEGAL_DRAFT_NOTICE}</p>
      <h1>{title}</h1>
      <p className="legal-updated">Última atualização: {updated}</p>
      {children}
    </article>
    <footer className="legal-footer"><Link href="/">Voltar ao início</Link><Link href="/auth">Entrar</Link></footer>
  </main>;
}
