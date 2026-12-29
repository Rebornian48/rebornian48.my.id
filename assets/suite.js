/* ============================================================
   rebornian48 — shared "suite" engine
   Membangun kerangka halaman kategori (launcher grid + panel +
   router hash #<slug> + pencarian), plus helper DOM untuk builder alat.
   Pakai: muat setelah /assets/suite.css + /assets/brand.js, lalu panggil
   Suite.start({ app, title:[a,b], lead, search, docTitle, groups:[...] }).
   Tiap item: {slug,name,icon,desc,kw, build()}  (native)
          atau {slug,name,icon,desc,kw, out:"/path/"} (tautan keluar).
   build() mengembalikan Node, atau {node, cleanup} bila pakai timer/stream.
   ============================================================ */
(function () {
  "use strict";
  const S = {};

  // ---- DOM helpers ----
  const $ = (s, r = document) => r.querySelector(s);
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on" && typeof attrs[k] === "function") e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] === true) e.setAttribute(k, "");
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    }
    for (let k of kids.flat()) { if (k == null || k === false) continue; e.append(k.nodeType ? k : document.createTextNode(k)); }
    return e;
  }
  const debounce = (fn, ms = 180) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = h("div", { class: "toast", role: "status", "aria-live": "polite" }); document.body.append(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 1600);
  }
  function copyText(txt) {
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
      .then(() => toast("Disalin"))
      .catch(() => { const ta = h("textarea"); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand("copy"); toast("Disalin"); } catch (e) {} ta.remove(); });
  }
  function download(name, data, mime = "text/plain") {
    const b = (data instanceof Blob) ? data : new Blob([data], { type: mime + ";charset=utf-8" });
    const u = URL.createObjectURL(b); const a = h("a", { href: u, download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000);
  }
  function actions(getText, filename) {
    return h("div", { class: "row" },
      h("button", { class: "btn sm", onclick: () => { const t = getText(); if (!t) { toast("Kosong"); return; } copyText(t); } }, h("i", { class: "fa-regular fa-copy" }), " Salin"),
      filename ? h("button", { class: "btn sm", onclick: () => { const t = getText(); if (!t) { toast("Kosong"); return; } download(filename(), t); } }, h("i", { class: "fa-solid fa-download" }), " Unduh") : null
    );
  }
  function fileBtn(inp, run, label = "Muat berkas", accept = "text/*,.txt,.csv,.json,.md") {
    const f = h("input", { type: "file", accept, style: "display:none" });
    f.addEventListener("change", () => { const file = f.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => { inp.value = r.result; run && run(); }; r.readAsText(file); });
    const b = h("button", { class: "btn sm", onclick: () => f.click() }, h("i", { class: "fa-solid fa-file-arrow-up" }), " " + label);
    return h("span", null, b, f);
  }

  // ---- option factories (return [element, getValue]) ----
  function optChk(key, label, def = false) { const o = (run) => { const c = h("input", { type: "checkbox" }); if (def) c.checked = true; c.addEventListener("change", run); return [h("label", { class: "chk" }, c, label), () => c.checked]; }; o.key = key; return o; }
  function optSel(key, label, choices, def) { const o = (run) => { const s = h("select"); choices.forEach(([v, t]) => s.append(h("option", { value: v }, t))); if (def != null) s.value = def; s.addEventListener("change", run); return [h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), s), () => s.value]; }; o.key = key; return o; }
  function optNum(key, label, def, min, max) { const o = (run) => { const n = h("input", { class: "txt", type: "number", value: def, min, max, style: "width:94px" }); n.addEventListener("input", run); return [h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), n), () => +n.value]; }; o.key = key; return o; }
  function optTxt(key, label, ph = "") { const o = (run) => { const n = h("input", { class: "txt", type: "text", placeholder: ph, style: "min-width:180px" }); n.addEventListener("input", run); return [h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), n), () => n.value]; }; o.key = key; return o; }
  // inline bare controls (return element, call back on change)
  function chkInline(label, on, def = false) { const c = h("input", { type: "checkbox" }); if (def) c.checked = true; c.addEventListener("change", () => on(c.checked)); return h("label", { class: "chk" }, c, label); }
  function numInline(label, def, min, max, on) { const n = h("input", { class: "txt", type: "number", value: def, min, max, style: "width:88px" }); n.addEventListener("input", () => on(+n.value)); return h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), n); }
  function selInline(label, choices, def, on) { const s = h("select"); choices.forEach(([v, t]) => s.append(h("option", { value: v }, t))); if (def != null) s.value = def; s.addEventListener("change", () => on(s.value)); return h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), s); }

  // ---- generic input->output tool ----
  function ioTool({ process, inLabel = "Masukan", outLabel = "Hasil", mono = false, opts, placeholder = "", file = false, outName }) {
    const inp = h("textarea", { class: mono ? "mono" : "", placeholder, spellcheck: "false" });
    const out = h("textarea", { class: "out " + (mono ? "mono" : ""), readonly: true, placeholder: "Hasil muncul di sini…" });
    let optEls = [];
    const optState = () => { const o = {}; optEls.forEach(([k, get]) => o[k] = get()); return o; };
    const run = () => { try { out.value = process(inp.value, optState()) || ""; out.style.color = ""; } catch (e) { out.value = "⚠ " + e.message; out.style.color = "var(--crit)"; } };
    const optWrap = h("div", { class: "opts" });
    if (opts) opts.forEach(o => { const [el, get] = o(run); optEls.push([o.key, get]); optWrap.append(el); });
    inp.addEventListener("input", debounce(run, 160));
    const inCol = h("div", { class: "col" }, h("span", { class: "lbl" }, inLabel), file ? h("div", { class: "row" }, fileBtn(inp, run)) : null, inp);
    const outCol = h("div", { class: "col" }, h("span", { class: "lbl" }, outLabel), out, actions(() => out.value, () => (outName || "hasil") + ".txt"));
    setTimeout(run, 0);
    return h("div", { class: "card" }, opts ? optWrap : null, h("div", { class: "io" }, inCol, outCol));
  }

  // ---- lazy script loader (shared vendor libs) ----
  const _loaded = {};
  function load(src) { if (_loaded[src]) return _loaded[src]; _loaded[src] = new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Gagal memuat " + src)); document.head.append(s); }); return _loaded[src]; }
  function loadAll(list) { return Promise.all(list.map(load)); }

  // ---- engine ----
  function start(cfg) {
    const BY = {}; cfg.groups.forEach(g => g.items.forEach(t => BY[t.slug] = t));
    const defTitle = cfg.docTitle || "rebornian48";

    const q = h("input", { type: "search", id: "q", placeholder: cfg.search || "Cari alat…", autocomplete: "off", "aria-label": "Cari alat" });
    const groupsEl = h("div", { id: "groups" });
    const launch = h("section", { class: "launch", id: "launch" },
      h("div", { class: "lead-wrap" },
        h("h1", null, cfg.title[0] + " ", h("span", { class: "accent" }, cfg.title[1])),
        h("p", { html: cfg.lead || "" }),
        h("div", { class: "searchbar" }, h("i", { class: "fa-solid fa-magnifying-glass" }), q)),
      groupsEl);

    const pIc = h("span", { class: "ic", id: "p-ic" }), pTitle = h("h2", { id: "p-title" }), pDesc = h("p", { class: "pdesc", id: "p-desc" }), pBody = h("div", { id: "p-body" });
    const back = h("button", { class: "back", type: "button" }, h("i", { class: "fa-solid fa-arrow-left" }), " Semua alat");
    const panel = h("section", { class: "panel", id: "panel" },
      h("div", { class: "pbar" }, back),
      h("div", { class: "ptitle" }, pIc, pTitle), pDesc, pBody);

    const main = h("main", { class: "wrap" }, launch, panel);
    document.body.append(main);

    function renderLauncher(filter = "") {
      groupsEl.replaceChildren(); const f = (filter || "").trim().toLowerCase();
      cfg.groups.forEach(group => {
        const items = group.items.filter(t => !f || (t.name + " " + t.desc + " " + (t.kw || "")).toLowerCase().includes(f));
        if (!items.length) return;
        groupsEl.append(h("div", { class: "grp" }, group.g));
        const grid = h("div", { class: "grid" });
        items.forEach(t => {
          if (t.out) grid.append(h("a", { class: "tcard", href: t.out },
            h("span", { class: "ic" }, h("i", { class: t.icon })), h("b", null, t.name), h("em", null, t.desc),
            h("span", { class: "ext out" }, (t.outLabel || "Buka") + " ↗")));
          else grid.append(h("button", { class: "tcard", type: "button", onclick: () => go(t.slug) },
            h("span", { class: "ic" }, h("i", { class: t.icon })), h("b", null, t.name), h("em", null, t.desc),
            h("span", { class: "ext" }, "Buka →")));
        });
        groupsEl.append(grid);
      });
      if (!groupsEl.children.length) groupsEl.append(h("p", { class: "hint", style: "margin-top:20px" }, "Tidak ada alat cocok untuk “" + esc(filter) + "”."));
    }

    let cleanup = null;
    function showLauncher() { if (cleanup) { cleanup(); cleanup = null; } panel.classList.remove("on"); launch.classList.remove("off"); document.title = defTitle; window.scrollTo(0, 0); }
    function openTool(slug) {
      const t = BY[slug]; if (!t || t.out) { showLauncher(); return; }
      if (cleanup) { cleanup(); cleanup = null; }
      pIc.replaceChildren(h("i", { class: t.icon })); pTitle.textContent = t.name; pDesc.textContent = t.desc;
      let node;
      try { const built = t.build(); node = built && built.node ? (cleanup = built.cleanup || null, built.node) : built; }
      catch (e) { node = h("div", { class: "card" }, h("p", { class: "hint warn" }, "⚠ " + e.message)); }
      pBody.replaceChildren(node);
      launch.classList.add("off"); panel.classList.add("on");
      document.title = t.name + " — " + (cfg.app || "rebornian48"); window.scrollTo(0, 0);
    }
    function go(slug) { if (location.hash.slice(1) === slug) openTool(slug); else location.hash = slug; }
    function route() { const slug = decodeURIComponent(location.hash.slice(1)); if (slug && BY[slug] && !BY[slug].out) openTool(slug); else showLauncher(); }
    window.addEventListener("hashchange", route);
    back.addEventListener("click", () => { if (location.hash) history.pushState("", document.title, location.pathname + location.search); showLauncher(); });
    q.addEventListener("input", debounce(e => renderLauncher(e.target.value), 120));
    renderLauncher(); route();
  }

  Object.assign(S, { h, $, debounce, esc, toast, copyText, download, actions, fileBtn, ioTool, optChk, optSel, optNum, optTxt, chkInline, numInline, selInline, load, loadAll, start });
  window.Suite = S;
})();
