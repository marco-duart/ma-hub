// Verificações simples do site, sem dependências (rodam com `npm test`, que usa o executor de testes do Node).
// Conferem: rotas x meta.json x sitemap x App.tsx, dados do portal em site.ts, eventos do analytics, o gratuito x Suporte Essencial x Suporte Assistido,
// os textos legais finais (sem marcadores, com CNPJ e endereço) e o vocabulário proibido. Se o `dist/` existir (depois de `npm run build`),
// conferem também o HTML pré-renderizado de cada rota.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES } from "./routes.mjs";
import { SITE, SYSTEMS, accountHref } from "../src/site.ts";
import { kindOf } from "../src/analytics.ts";
import { PLAN_ROWS, SUPPORT_LEVELS, freeItems, paidItems, planRows } from "../src/plans.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (...p) => readFileSync(join(root, ...p), "utf8");
const meta = JSON.parse(read("src", "meta.json"));

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const f = join(dir, name);
    if (statSync(f).isDirectory()) walk(f, out);
    else out.push(f);
  }
  return out;
}
const srcFiles = walk(join(root, "src")).filter((f) => /\.(tsx?|md|json|css)$/.test(f));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

test("toda rota pré-renderizada tem meta, e o meta tem home e 404", () => {
  for (const r of ["/", "/404", ...ROUTES]) {
    assert.ok(meta[r], `falta ${r} em src/meta.json`);
    assert.ok(meta[r].title.length <= 90, `título longo demais em ${r}`);
    assert.ok(meta[r].description.length <= 330, `descrição longa demais em ${r}`);
    assert.ok(existsSync(join(root, "public", meta[r].image)), `imagem de ${r} não existe`);
  }
  for (const r of Object.keys(meta)) assert.ok(r === "/" || r === "/404" || ROUTES.includes(r), `${r} está no meta mas não em scripts/routes.mjs`);
});

test("as rotas legais novas existem", () => {
  for (const r of ["/termos", "/privacidade", "/termos-organizacao", "/excluir-conta"]) assert.ok(ROUTES.includes(r), r);
});

test("o sitemap lista exatamente a home e as rotas", () => {
  const locs = [...read("public", "sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort();
  const want = ["/", ...ROUTES].map((r) => `${SITE.url}${r}`).sort();
  assert.deepEqual(locs, want);
});

test("o App declara cada rota", () => {
  const app = read("src", "App.tsx");
  for (const r of ROUTES) assert.ok(app.includes(`path="${r.slice(1)}"`), `App.tsx sem a rota ${r}`);
});

test("páginas dos sistemas anunciam o começo grátis no título e na descrição", () => {
  for (const s of SYSTEMS) {
    const m = meta[s.route];
    if (s.key === "rasttro") assert.match(m.description, /grátis/);
    else assert.match(m.title + m.description, /grátis/, s.route);
  }
});

test("portal da conta: links e eventos", () => {
  assert.equal(SITE.account.url, "https://conta.ma-axis.com.br");
  assert.equal(SITE.account.signupUrl, "https://conta.ma-axis.com.br/");
  assert.equal(accountHref("criar_conta"), SITE.account.signupUrl);
  assert.equal(accountHref("entrar"), SITE.account.url);
  for (const s of SYSTEMS) assert.match(s.openUrl, /^https:\/\//, `openUrl de ${s.name}`);
  const portal = new URL(SITE.account.signupUrl);
  assert.equal(kindOf(portal, "criar_conta"), "criar_conta");
  assert.equal(kindOf(new URL(SITE.account.url), "entrar"), "entrar");
  assert.equal(kindOf(portal, null), "abrir_portal");
  assert.equal(kindOf(portal, "qualquer"), "abrir_portal");
  assert.equal(kindOf(new URL("https://wa.me/5562994069668?text=oi")), "contato_whatsapp");
  assert.equal(kindOf(new URL("mailto:a@b.co")), "contato_email");
  assert.equal(kindOf(new URL("https://play.google.com/store/apps/details?id=x")), "abrir_google_play");
  assert.equal(kindOf(new URL("https://www.instagram.com/x/")), "abrir_instagram");
  assert.equal(kindOf(new URL("https://example.com")), null);
});

test("a URL do portal só aparece em site.ts; todo link para ele passa pelo AccountLink", () => {
  for (const f of srcFiles.filter((f) => /\.(tsx?|md)$/.test(f))) {
    const rel = relative(root, f);
    const txt = readFileSync(f, "utf8");
    if (!rel.endsWith("site.ts") && !rel.endsWith("analytics.ts")) assert.ok(!txt.includes("conta.ma-axis.com.br"), `${rel} repete a URL do portal`);
  }
  const parts = read("src", "components", "Parts.tsx");
  assert.match(parts, /data-evento=\{intent\}/);
  for (const page of ["Home", "Dita", "MostraAi", "Profyla", "Rasttro", "Contato"]) {
    assert.match(read("src", "pages", `${page}.tsx`), /intent="criar_conta"/, `${page} sem "Criar conta grátis"`);
  }
  assert.match(read("src", "components", "Layout.tsx"), /intent="entrar"/);
});

test("gratuito e os dois níveis de suporte: preços decididos, presencial só na região e cobertura por sistema", () => {
  for (const r of PLAN_ROWS) {
    assert.ok(r.paid.length > 0, r.key);
    assert.ok(!/R\$|\breais\b|\/mês/i.test(`${r.free ?? ""} ${r.paid}`), `${r.key} parece ter preço`);
  }
  assert.ok(planRows().length >= 5, "resumo da Home muito curto");
  for (const k of ["dita", "mostra-ai", "profyla"]) {
    assert.ok(freeItems(planRows(k)).length > 0 && paidItems(planRows(k)).length > 0, k);
  }
  assert.equal(planRows("rasttro").length, 0, "Rasttro não entra nos planos de suporte");
  assert.deepEqual(SUPPORT_LEVELS.map((l) => l.name), ["Suporte Essencial", "Suporte Assistido"]);
  for (const l of SUPPORT_LEVELS) {
    assert.ok(l.items.length > 0, l.key);
    assert.ok(!/R\$|\breais\b|\/mês/i.test([l.lead, l.schedule, ...l.items].join(" ")), `${l.key} parece ter preço`);
  }
  assert.equal(SUPPORT_LEVELS[1].items[0], "Tudo do Suporte Essencial", "o Assistido inclui o Essencial");
  assert.deepEqual(SUPPORT_LEVELS.map((l) => l.price), ["R$ 29,90", "R$ 59,90"]);
  assert.match(SUPPORT_LEVELS[1].items.join(" "), /presencial em Goiânia, Trindade, Aparecida de Goiânia e Senador Canedo; nas demais cidades, remoto/);
});

test("textos legais finais: sem marcadores de rascunho e com os dados do fornecedor", () => {
  for (const f of ["termos-da-conta.md", "termos-da-empresa.md", "politica-de-privacidade.md"]) {
    const text = read("src", "legal", f);
    assert.doesNotMatch(text, /\[(DONO|ADVOGADO)/, `${f} ainda tem marcadores`);
    assert.match(text, /61\.580\.959\/0001-38/, `${f} sem o CNPJ`);
    assert.match(text, /Senador Canedo/, `${f} sem o endereço`);
  }
  assert.doesNotMatch(read("src", "components", "Legal.tsx"), /Texto provisório/);
  for (const page of ["Termos", "TermosOrganizacao", "Privacidade", "ExcluirConta"]) {
    assert.doesNotMatch(read("src", "pages", `${page}.tsx`), /className="marker"/, `${page} ainda tem marcadores`);
  }
  assert.match(read("src", "pages", "Privacidade.tsx"), /Google Analytics/);
});

test("vocabulário: nada de 'organização', 'sincronização' ou 'OIDC' no texto do site", () => {
  const bad = /organiza[çc][ãa]o|sincroniza|\bOIDC\b/i;
  for (const f of srcFiles) {
    const rel = relative(root, f);
    const txt = readFileSync(f, "utf8").replace(/termos-?organizacao/gi, "");
    assert.ok(!bad.test(txt), `${rel} usa vocabulário técnico`);
  }
});

test("sem segredos nem 'any' novo no código do site", () => {
  for (const f of srcFiles.filter((f) => /\.tsx?$/.test(f))) {
    const txt = readFileSync(f, "utf8");
    assert.ok(!/:\s*any\b|as any\b|<any>/.test(txt), `${relative(root, f)} usa any`);
    assert.ok(!/mxs_[a-z0-9]{8,}|sk_(live|test)_|BEGIN (RSA|PRIVATE)/i.test(txt), `${relative(root, f)} parece ter segredo`);
  }
});

const dist = join(root, "dist");
test("HTML pré-renderizado de cada rota", { skip: !existsSync(join(dist, "index.html")) && "rode `npm run build` antes" }, () => {
  for (const r of ROUTES) {
    const f = join(dist, r.slice(1), "index.html");
    assert.ok(existsSync(f), `falta dist${r}/index.html`);
    const html = readFileSync(f, "utf8");
    assert.ok(html.includes(`<title>${esc(meta[r].title)}</title>`), `título de ${r}`);
    assert.ok(html.includes(`<link rel="canonical" href="${SITE.url}${r}" />`), `canônico de ${r}`);
    assert.ok(html.includes(`content="${esc(meta[r].description)}"`), `descrição de ${r}`);
  }
  assert.ok(read("dist", "404.html").includes('name="robots" content="noindex"'));
});
