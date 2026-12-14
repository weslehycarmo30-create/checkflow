import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = path => readFile(new URL(path, import.meta.url), "utf8");
const [terms, privacy, shared, landing, auth] = await Promise.all([
  read("../app/termos/page.tsx"),
  read("../app/privacidade/page.tsx"),
  read("../components/legal-page.tsx"),
  read("../app/page.tsx"),
  read("../app/auth/page.tsx"),
]);

test("legal pages show the legal-review warning at the top", () => {
  assert.match(shared, /"Modelo inicial, sujeito a revisão jurídica antes do uso comercial\."/);
  assert.match(shared, /<article className="legal-card">\s*<p className="legal-draft" role="note">\{LEGAL_DRAFT_NOTICE\}<\/p>/);
  for (const page of [terms, privacy]) assert.match(page, /<LegalPage title=/);
});

test("privacy policy covers LGPD essentials and names Supabase as operator", () => {
  assert.match(privacy, /LGPD, Lei nº 13\.709\/2018/);
  assert.match(privacy, /Quais dados coletamos/);
  assert.match(privacy, /Para que usamos/);
  assert.match(privacy, /<strong>Supabase<\/strong>, que é operador/);
  assert.match(privacy, /Seus direitos/);
  assert.match(privacy, /ANPD/);
});

test("contact comes from the configured sales WhatsApp, never a hardcoded number", () => {
  assert.match(shared, /getSalesWhatsAppUrl\(process\.env\.NEXT_PUBLIC_CHECKFLOW_SALES_WHATSAPP\)/);
  for (const page of [terms, privacy, shared]) assert.doesNotMatch(page, /wa\.me\/\d|\(\d{2}\)\s?\d{4,5}-\d{4}/);
  for (const page of [terms, privacy]) assert.match(page, /<ContactLine \/>/);
});

test("legal pages stay public and are linked from the landing and the signup form", () => {
  for (const page of [terms, privacy, shared]) {
    assert.doesNotMatch(page, /PrivateRouteGuard|use client/);
  }
  assert.match(landing, /<a href="\/termos">Termos de uso<\/a><a href="\/privacidade">Privacidade<\/a>/);
  assert.match(auth, /activeMode==="signup"&&<p className="auth-legal">[\s\S]*?href="\/termos"[\s\S]*?href="\/privacidade"/);
});
