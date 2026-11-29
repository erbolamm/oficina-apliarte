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
    assert.equal((html.match(/download-btn-disabled/g) || []).length, 3);
  });
}
