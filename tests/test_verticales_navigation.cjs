const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const read = (file) => readFileSync(path.join(__dirname, "..", file), "utf8");
const autonomos = "#verticales-autonomos";
const hosteleria = "#verticales-hosteleria";

class Element extends EventTarget {
  constructor() {
    super();
    this.children = [];
    this.dataset = {};
    this.style = {};
    this.classList = { toggle() {} };
  }
  get firstChild() { return this.children[0]; }
  appendChild(child) { this.children.push(child); }
  removeChild(child) { this.children.splice(this.children.indexOf(child), 1); }
  querySelectorAll() { return this.children; }
  getAttribute() { return this.href; }
  setAttribute() {}
  removeAttribute() {}
}

for (const base of ["", "/oficina-apliarte"]) {
  test(`restores deep links and history without duplicate navigation (${base || "/"})`, () => {
    const shell = read("panel-shell.js");
    const location = new URL("https://office.test" + base + "/" + autonomos);
    const window = Object.assign(new EventTarget(), { location });
    const pushes = [];
    window.history = { pushState: (_, title, url) => { pushes.push(url); location.href = url; } };
    const nav = new Element();
    const frameWrites = [];
    const frame = new Element();
    frame.contentWindow = { location: { replace: (url) => frameWrites.push(url) } };
    Object.defineProperty(frame, "src", { set: (url) => frameWrites.push(url) });
    const ids = { "office-iframe": frame, "office-frame-view": new Element(), "office-native-view": new Element() };
    const document = {
      querySelector: (selector) => selector.endsWith(".side-nav") ? nav : null,
      querySelectorAll: () => nav.children,
      createElement: () => new Element(),
      getElementById: (id) => ids[id],
    };
    const context = {
      Event, CustomEvent: Event, URLSearchParams, window, document, OFICINA_BASE: base,
      isStaticMode: Boolean(base), esModoLimpio: false, readHiddenNav: () => [],
      sideNavItems: [{ href: "/", label: "Home" }, { href: "/vista/verticales", label: "Verticales" }],
      isMobileView: () => Boolean(base), closeDrawer() {}, syncBloggerNavBadge() {},
    };
    vm.runInNewContext(
      shell.slice(shell.indexOf("  const STATIC_VISTAS_CON_FICHA"), shell.indexOf("  const fallbackAgents")) +
      shell.slice(shell.indexOf("  // The shell owns session history"), shell.indexOf("  // ─── Aviso de propuesta")) +
      "\nsyncCanonicalSideNav();",
      context,
    );
    assert.deepEqual(pushes, [], "direct entry must not push history");
    const route = (hash) => (base ? base + "/vistas/verticales.html" : "/vista/verticales") + "?modo=limpio" + hash;
    assert.deepEqual(frameWrites, [route(autonomos)]);

    const dispatchTraversal = () => {
      window.dispatchEvent(new Event("popstate"));
      window.dispatchEvent(new Event("hashchange"));
    };
    dispatchTraversal();
    assert.deepEqual(frameWrites, [route(autonomos)]);
    location.hash = hosteleria;
    dispatchTraversal();
    location.hash = autonomos;
    dispatchTraversal();
    assert.deepEqual(pushes, [], "traversal must not push history");
    assert.deepEqual(frameWrites, [route(autonomos), route(hosteleria), route(autonomos)]);

    nav.children[0].dispatchEvent(new Event("click", { cancelable: true }));
    assert.deepEqual(pushes, [base + "/"]);
    assert.equal(frameWrites.at(-1), "about:blank");
    nav.children[1].dispatchEvent(new Event("click", { cancelable: true }));
    assert.equal(pushes.at(-1), base + "/?vista=verticales");
    assert.equal(frameWrites.at(-1), route(""));
  });
}

async function runVerticalesView(embedded) {
  const view = read("vistas/verticales.html").split("<script>").at(-1).split("</script>")[0];
  const calls = [];
  const grid = { innerHTML: "", querySelectorAll: () => [] };
  let highlighted = false;
  const card = {
    classList: {
      add() { highlighted = true; },
      remove() { highlighted = false; },
    },
    setAttribute() {},
    removeAttribute() {},
    getBoundingClientRect: () => ({ top: 900, height: 100 }),
    focus: (options) => calls.push(["focus", options.preventScroll]),
  };
  const location = new URL("https://office.test/vista/verticales" + autonomos);
  const window = Object.assign(new EventTarget(), {
    location, scrollY: 0, innerHeight: 800,
    scrollTo: ({ top, behavior }) => calls.push(["window-scroll", top, behavior]),
  });
  window.top = embedded ? {} : window;
  const document = {
    getElementById: (id) => id === "verticales-grid" ? grid : null,
    querySelectorAll: () => [],
    querySelector: () => card,
    scrollingElement: {
      get scrollTop() { return 0; },
      set scrollTop(value) { calls.push(["child-scroll", value]); },
    },
  };
  vm.runInNewContext(view, {
    window, document, location,
    fetch: async (url) => ({
      ok: true,
      json: async () => url === "/api/verticales" ? [{ id: "ejemplo-autonomo" }] : [],
    }),
  });
  await new Promise(setImmediate);
  assert.equal(highlighted, true);
  window.dispatchEvent(new Event("hashchange"));
  location.hash = "";
  window.dispatchEvent(new Event("hashchange"));
  assert.equal(highlighted, false);
  return { calls, html: grid.innerHTML };
}

test("embedded hash positions the child once without a native anchor or DOM focus", async () => {
  const { calls, html } = await runVerticalesView(true);
  assert.match(html, /data-vertical-id="ejemplo-autonomo"/);
  assert.doesNotMatch(html, /\sid="verticales-autonomos"/);
  assert.deepEqual(calls, [["child-scroll", 550]]);
});

test("standalone hash keeps the native anchor and keyboard focus", async () => {
  const { calls, html } = await runVerticalesView(false);
  assert.match(html, /\sid="verticales-autonomos"/);
  assert.deepEqual(calls, [["window-scroll", 550, "instant"], ["focus", true]]);
});

for (const base of ["", "/oficina-apliarte"]) {
  test(`resolves and activates #agradecimientos native tab (${base || "/"})`, () => {
    const shell = read("panel-shell.js");
    const location = new URL("https://office.test" + base + "/#agradecimientos");
    const window = Object.assign(new EventTarget(), { location });
    const pushes = [];
    window.history = { pushState: (_, title, url) => { pushes.push(url); location.href = url; } };
    const nav = new Element();
    const frameWrites = [];
    const frame = new Element();
    frame.contentWindow = { location: { replace: (url) => frameWrites.push(url) } };
    Object.defineProperty(frame, "src", { set: (url) => frameWrites.push(url) });
    const ids = { "office-iframe": frame, "office-frame-view": new Element(), "office-native-view": new Element() };
    const activated = [];
    window.activatePanelTab = (tab, persist) => activated.push({ tab, persist });
    const document = {
      querySelector: (selector) => selector.endsWith(".side-nav") ? nav : null,
      querySelectorAll: () => nav.children,
      createElement: () => new Element(),
      getElementById: (id) => ids[id],
    };
    const context = {
      Event, CustomEvent: Event, URLSearchParams, window, document, OFICINA_BASE: base,
      isStaticMode: Boolean(base), esModoLimpio: false, readHiddenNav: () => [],
      sideNavItems: [
        { href: "/", label: "Oficina" },
        { href: "#agradecimientos", label: "Créditos y agradecimientos", id: "nav-agradecimientos", nativeTab: "agradecimientos" },
      ],
      isMobileView: () => false, closeDrawer() {}, syncBloggerNavBadge() {},
    };
    vm.runInNewContext(
      shell.slice(shell.indexOf("  const STATIC_VISTAS_CON_FICHA"), shell.indexOf("  const fallbackAgents")) +
      shell.slice(shell.indexOf("  // The shell owns session history"), shell.indexOf("  // ─── Aviso de propuesta")) +
      "\nsyncCanonicalSideNav();\nvar resolved = resolveHashRoute('#agradecimientos');\nvar resolvedAlias = resolveHashRoute('#creditos');",
      context,
    );
    assert.deepEqual(JSON.parse(JSON.stringify(context.resolved)), { native: "agradecimientos", hash: "#agradecimientos" });
    assert.deepEqual(JSON.parse(JSON.stringify(context.resolvedAlias)), { native: "agradecimientos", hash: "#agradecimientos" });
    nav.children[1].dispatchEvent(new Event("click", { cancelable: true }));
    assert.deepEqual(JSON.parse(JSON.stringify(activated)), [{ tab: "agradecimientos", persist: false }]);
    assert.deepEqual(pushes, [base + "/#agradecimientos"]);
  });
}
