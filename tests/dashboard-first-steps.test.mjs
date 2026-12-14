import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const dashboard = await readFile(new URL("../app/dashboard/page.tsx", import.meta.url), "utf8");
const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

test("empty overview shows managers the three first steps and opens the templates", () => {
  assert.match(dashboard, /<h3 id="first-steps-title">Comece em 3 passos<\/h3>/);
  assert.match(dashboard, /"Escolha um modelo pronto"[\s\S]*?"Ajuste os itens"[\s\S]*?"Atribua à equipe"/);
  assert.match(dashboard, /<ol>\{firstSteps\.map/);
  assert.match(dashboard, /<FirstSteps onOpenModels=\{\(\)=>setSection\("Modelos"\)\}\/>/);
  assert.match(dashboard, /onClick=\{onOpenModels\}>Ver modelos prontos<\/button>/);
});

test("empty overview tells collaborators to wait for an assignment and never flashes the manager guide", () => {
  assert.match(dashboard, /viewerRole==="collaborator"\?<p className="data-state">Nenhum checklist atribuído a você ainda\. Quando o gestor atribuir, ele aparece aqui\.<\/p>/);
  assert.match(dashboard, /checklists\.length===0\?\(loading\|\|viewerRole===""\?/);
  assert.match(dashboard, /setSection=\{setSection\} viewerRole=\{viewerRole\}\/>/);
  assert.match(dashboard, /setSection:\(value:string\)=>void;viewerRole:string\}/);
  assert.doesNotMatch(dashboard, /Nenhum checklist disponível\./);
});

test("first steps have numbered circles and a full-width button on the phone", () => {
  assert.match(styles, /\.first-steps li:before\{content:counter\(step\);[^}]*border-radius:50%/);
  assert.match(styles, /@media\(max-width:760px\)\{\.first-steps \.primary\{width:100%\}\}/);
});
