const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const script = readFileSync(path.join(__dirname, "../vistas/construccion.js"), "utf8");

for (const [page, slug, base] of [
  ["/vista/descargas", "descargas", ""],
  ["/vistas/construccion.html?slug=descargas", "{{SLUG}}", ""],
  ["/oficina-apliarte/vistas/construccion.html?slug=descargas", "{{SLUG}}", "/oficina-apliarte"],
]) {
  test(`offers the clean template from ${page}`, () => {
    const container = {};
    vm.runInNewContext(script, {
      document: {
        body: { dataset: { slug } },
        querySelector: (selector) => selector === "#showcase-container" ? container : null,
      },
      location: new URL(page, "https://office.test"),
      URLSearchParams,
    });
    const html = container.innerHTML;
    const download = html.match(/<a\b[^>]*href="([^"]+)"[^>]*\sdownload(?=[\s=>])[^>]*>/);
    assert.ok(download, "the template link is enabled");
    assert.equal(new URL(download[1], "https://office.test" + page).pathname,
      base + "/assets/descargas/plantilla-tareas.zip");
    assert.match(html, /imprescindible para que Asistente ApliArte, Orquestador ApliArte y Motor ApliArte trabajen de forma coordinada/);
    assert.equal((html.match(/download-btn-disabled/g) || []).length, 0);
    for (const url of [
      "https://erbolamm.github.io/motor-apliarte/",
      "https://github.com/erbolamm/motor-apliarte",
      "https://erbolamm.github.io/tareas-apliarte/",
      "https://github.com/erbolamm/tareas-apliarte",
      "https://erbolamm.github.io/asistente-apliarte-libre/",
      "https://github.com/erbolamm/asistente-apliarte-libre",
      "https://erbolamm.github.io/orquestador-apliarte-libre/",
      "https://github.com/erbolamm/orquestador-apliarte-libre",
      "https://erbolamm.github.io/dictado-apliarte/",
      "https://github.com/erbolamm/dictado-apliarte",
      "https://github.com/sponsors/erbolamm",
      "https://github.com/erbolamm/oficina-apliarte",
    ]) {
      assert.ok(html.includes(url), `missing live MIT or GitHub link: ${url}`);
    }
    assert.equal((html.match(/class="download-btn-star"/g) || []).length, 6);
    assert.equal((html.match(/class="download-btn-sponsor"/g) || []).length, 6);
  });
}

test("renders unified upcoming modules card grid from /vista/proximamente", () => {
  const container = {};
  vm.runInNewContext(script, {
    document: {
      body: { dataset: { slug: "proximamente" } },
      querySelector: (selector) => selector === "#showcase-container" ? container : null,
    },
    location: new URL("/vista/proximamente", "https://oficina.apliarte.com"),
    URLSearchParams,
  });
  const html = container.innerHTML;
  assert.match(html, /upcoming-grid/);
  assert.equal((html.match(/class="upcoming-card"/g) || []).length, 19);
});
