import assert from "node:assert/strict";
import test from "node:test";

// Renderiza as rotas reais pelo worker gerado no build (npm test roda o build antes).
async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200, `${path} deve responder 200`);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

function assertInOrder(html, markers) {
  let previous = -1;
  for (const marker of markers) {
    const index = html.indexOf(marker);
    assert.ok(index > previous, `"${marker}" fora de ordem ou ausente`);
    previous = index;
  }
}

test("homepage renderiza hero, seções na ordem e CTAs", async () => {
  const html = await render("/");

  assert.match(html, /Sites que transformam/);
  assertInOrder(html, [
    'id="inicio"',
    'id="portfolio"',
    'id="servicos"',
    'id="apollun-care"',
    'id="processo"',
    'id="planos"',
    'id="faq"',
    'id="contato"',
  ]);
  // Menu aponta para a página do produto; seção mantém o link e o WhatsApp real.
  assert.match(html, /href="\/apollun-care"/);
  assert.match(html, /Conhecer o Apollun Care/);
  assert.match(html, /https:\/\/wa\.me\/5511940312713/);
  assert.match(html, /Solicitar orçamento/);
  assert.match(html, /13 atendimentos/);
  // Imagens do portfólio responsivas em WebP.
  assert.match(html, /\/showcase\/niero-desktop\.webp/);
  assert.match(html, /\/showcase\/paola-mobile\.webp/);
  // Rodapé sem o e-mail não confirmado.
  assert.doesNotMatch(html, /contato@apollun\.dev/);
  assert.match(html, /São Bernardo do Campo · SP/);
});

test("página /apollun-care renderiza produto, demo e CTA", async () => {
  const html = await render("/apollun-care");

  assert.match(html, /Sua clínica organizada <span>em um só lugar\.<\/span>/);
  assert.match(html, /13 atendimentos/);
  assert.match(html, /https:\/\/wa\.me\/5511940312713/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "um único H1");
});

test("página /lume renderiza vitrine, CTA do app e um único H1", async () => {
  const html = await render("/lume");

  assert.match(html, /A Palavra que ilumina o seu dia/);
  assert.match(html, /SALMO 119:105/);
  assert.match(html, /https:\/\/lume\.apollundev\.com\//);
  assert.match(html, /@lumebibliadigital/);
  assert.match(html, /HENRIQUE &amp; BIANCA/);
  assert.doesNotMatch(html, /prévia do site, ainda não publicado/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "um único H1");
});
