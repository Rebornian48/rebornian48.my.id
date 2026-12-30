/* Teks & Data — definisi alat. Memakai kerangka /assets/suite.js (window.Suite). */
(function () {
  "use strict";
  const { h, debounce, toast, copyText, download, esc, actions, ioTool, optChk, optSel, optNum, optTxt,
    chkInline, numInline, selInline, load } = Suite;

  // lazy loader pustaka self-host (cache promise per berkas)
  const VENDOR = "/assets/vendor/";
  const _vp = {};
  const need = (f) => _vp[f] || (_vp[f] = load(VENDOR + f));

  // 1. Word & character counter
  function wordCounter() {
    const inp = h("textarea", { placeholder: "Tempel atau ketik teks di sini…", spellcheck: "false" });
    const out = h("div", { class: "stats" });
    const chips = h("div", { class: "chips", style: "margin-top:12px" });
    const seg = (typeof Intl !== "undefined" && Intl.Segmenter) ? new Intl.Segmenter("id", { granularity: "word" }) : null;
    const words = t => { if (!t.trim()) return 0; if (seg) { let n = 0; for (const s of seg.segment(t)) if (s.isWordLike) n++; return n; } return (t.match(/[\p{L}\p{N}']+/gu) || []).length; };
    const stat = (n, k) => h("div", { class: "stat" }, h("div", { class: "n" }, String(n)), h("div", { class: "k" }, k));
    function run() {
      const t = inp.value, w = words(t), chars = [...t].length, noSp = [...t.replace(/\s/g, "")].length;
      const sent = (t.match(/[^.!?…]+[.!?…]+/g) || []).filter(s => s.trim()).length || (t.trim() ? 1 : 0);
      const para = t.split(/\n{2,}/).map(s => s.trim()).filter(Boolean).length;
      const bytes = new TextEncoder().encode(t).length, bStr = bytes < 1024 ? bytes + " B" : (bytes / 1024).toFixed(1) + " KB";
      out.replaceChildren(stat(w, "Kata"), stat(chars, "Karakter"), stat(noSp, "Tanpa spasi"), stat(bStr, "Ukuran (UTF-8)"), stat(sent, "Kalimat"), stat(para, "Paragraf"), stat(Math.ceil(w / 200) + " mnt", "Waktu baca"), stat(Math.ceil(w / 130) + " mnt", "Waktu bicara"));
      const freq = {}; for (const m of t.toLowerCase().matchAll(/[\p{L}\p{N}']{2,}/gu)) freq[m[0]] = (freq[m[0]] || 0) + 1;
      const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
      chips.replaceChildren(top.length ? h("span", { class: "lbl", style: "width:100%" }, "Kata tersering") : "", ...top.map(([k, v]) => h("span", { class: "chip", html: esc(k) + " <b>" + v + "</b>" })));
    }
    inp.addEventListener("input", debounce(run, 120)); run();
    return h("div", { class: "card" }, h("div", { class: "col", style: "gap:7px" }, h("span", { class: "lbl" }, "Teks"), inp), h("div", { style: "margin-top:14px" }, out, chips));
  }

  // 2. Regex tester
  function regexTool() {
    const pat = h("input", { class: "txt mono", placeholder: "pola, mis. \\b\\w+@\\w+\\.\\w+\\b" });
    const test = h("textarea", { class: "mono", placeholder: "teks uji…" });
    const hl = h("div", { class: "preview mono", style: "white-space:pre-wrap" });
    const info = h("div", { class: "col", style: "gap:6px" });
    const repl = h("input", { class: "txt", placeholder: "ganti (opsional)…" });
    const replOut = h("input", { class: "txt mono", readonly: true });
    let flags = { g: true, i: false, m: false, s: false, u: false };
    const run = () => {
      const f = Object.keys(flags).filter(k => flags[k]).join(""); let re;
      try { re = new RegExp(pat.value, f.includes("g") ? f : f + "g"); } catch (e) { hl.innerHTML = "<span style='color:var(--crit)'>⚠ " + esc(e.message) + "</span>"; info.replaceChildren(); return; }
      if (!pat.value) { hl.textContent = test.value; info.replaceChildren(); replOut.value = ""; return; }
      const s = test.value; let html = "", last = 0, m, n = 0, groups = []; re.lastIndex = 0;
      while ((m = re.exec(s)) !== null) { n++; html += esc(s.slice(last, m.index)) + "<mark>" + esc(m[0] || "") + "</mark>"; last = m.index + (m[0].length || 0); if (m.length > 1) groups.push(m.slice(1)); if (m[0] === "") re.lastIndex++; if (n > 5000) break; }
      html += esc(s.slice(last)); hl.innerHTML = html || esc(s);
      info.replaceChildren(h("span", { class: "chip" }, h("b", null, String(n)), " kecocokan"));
      if (groups.length) { info.append(h("span", { class: "lbl", style: "margin-top:6px" }, "Grup (kecocokan pertama)")); groups[0].forEach((g, i) => info.append(h("span", { class: "chip" }, "$" + (i + 1) + ": " + (g == null ? "∅" : g)))); }
      try { const re2 = new RegExp(pat.value, f.includes("g") ? f : f + "g"); replOut.value = repl.value ? s.replace(re2, repl.value) : ""; } catch (e) { replOut.value = ""; }
    };
    [pat, test, repl].forEach(el => el.addEventListener("input", debounce(run, 150)));
    const fl = h("div", { class: "row" }, ...Object.keys(flags).map(k => { const c = h("input", { type: "checkbox" }); if (flags[k]) c.checked = true; c.addEventListener("change", () => { flags[k] = c.checked; run(); }); return h("label", { class: "chk" }, c, k + " (" + ({ g: "global", i: "abai huruf", m: "multiline", s: "dotall", u: "unicode" }[k]) + ")"); }));
    setTimeout(run, 0);
    return h("div", { class: "card" },
      h("div", { class: "col", style: "margin-bottom:10px" }, h("span", { class: "lbl" }, "Pola"), pat, fl),
      h("div", { class: "io" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Teks uji"), test), h("div", { class: "col" }, h("span", { class: "lbl" }, "Sorotan"), hl, info)),
      h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Ganti"), h("div", { class: "row" }, repl, h("span", { class: "hint" }, "→")), replOut, actions(() => replOut.value)));
  }

  // 3. Case converter
  function caseConv() {
    const inp = h("textarea", { placeholder: "Teks…", spellcheck: "false" }), out = h("textarea", { class: "out", readonly: true });
    const cap = w => w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w, mclean = s => (s.match(/[\p{L}\p{N}]+/gu) || []);
    const fns = { upper: s => s.toUpperCase(), lower: s => s.toLowerCase(), title: s => s.replace(/\p{L}[\p{L}']*/gu, w => w[0].toUpperCase() + w.slice(1).toLowerCase()), sentence: s => s.toLowerCase().replace(/(^\s*\p{L}|[.!?…]\s*\p{L})/gu, c => c.toUpperCase()), camel: s => mclean(s).map((w, i) => i ? cap(w) : w.toLowerCase()).join(""), pascal: s => mclean(s).map(cap).join(""), snake: s => mclean(s).map(w => w.toLowerCase()).join("_"), kebab: s => mclean(s).map(w => w.toLowerCase()).join("-"), constant: s => mclean(s).map(w => w.toUpperCase()).join("_"), alt: s => [...s].map((c, i) => i % 2 ? c.toUpperCase() : c.toLowerCase()).join("") };
    const labels = { upper: "UPPER", lower: "lower", title: "Title Case", sentence: "Kalimat", camel: "camelCase", pascal: "PascalCase", snake: "snake_case", kebab: "kebab-case", constant: "CONSTANT_CASE", alt: "aLtErNaTe" };
    let mode = "upper"; const run = () => out.value = fns[mode](inp.value);
    inp.addEventListener("input", debounce(run, 120));
    const btns = h("div", { class: "row" });
    Object.keys(fns).forEach(k => { const b = h("button", { class: "btn sm" + (k === "upper" ? " pri" : ""), onclick: () => { mode = k;[...btns.children].forEach(x => x.classList.remove("pri")); b.classList.add("pri"); run(); } }, labels[k]); btns.append(b); });
    setTimeout(run, 0);
    return h("div", { class: "card" }, btns, h("div", { class: "io", style: "margin-top:12px" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Teks"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, actions(() => out.value))));
  }

  // 4. Slug
  function slugTool() {
    return ioTool({ inLabel: "Teks", outLabel: "Slug", mono: true, placeholder: "Judul Artikel Saya (Édisi 2026)!", outName: "slug",
      opts: [optSel("sep", "Pemisah", [["-", "tanda minus -"], ["_", "garis bawah _"]], "-"), optChk("low", "huruf kecil", true)],
      process: (t, o) => { let s = t.normalize("NFKD").replace(/[\u0300-\u036f]/g, ""); if (o.low) s = s.toLowerCase(); return s.replace(/[^\p{L}\p{N}]+/gu, o.sep).replace(new RegExp("^\\" + o.sep + "+|\\" + o.sep + "+$", "g"), "").replace(new RegExp("\\" + o.sep + "{2,}", "g"), o.sep); } });
  }

  // 5. Remove duplicate lines
  function dedupe() {
    return ioTool({ inLabel: "Baris", outLabel: "Tanpa duplikat",
      opts: [optChk("ci", "abaikan huruf besar/kecil"), optChk("trim", "abaikan spasi tepi", true), optChk("empty", "buang baris kosong")],
      process: (t, o) => { const seen = new Set(), res = []; t.split(/\r?\n/).forEach(line => { let key = o.trim ? line.trim() : line; if (o.ci) key = key.toLowerCase(); if (o.empty && key.trim() === "") return; if (seen.has(key)) return; seen.add(key); res.push(line); }); return res.join("\n"); } });
  }

  // 6. Sort lines
  function sortLines() {
    const inp = h("textarea", { placeholder: "Satu item per baris…", spellcheck: "false" }), out = h("textarea", { class: "out", readonly: true });
    const coll = new Intl.Collator("id", { numeric: true, sensitivity: "base" });
    let noEmpty = false;
    const lines = () => { let a = inp.value.split(/\r?\n/); if (noEmpty) a = a.filter(x => x.trim() !== ""); return a; };
    const put = a => out.value = a.join("\n");
    const modes = { az: () => put(lines().sort(coll.compare)), za: () => put(lines().sort(coll.compare).reverse()), len: () => put(lines().sort((a, b) => a.length - b.length)), num: () => put(lines().sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0))), rev: () => put(lines().reverse()), shuffle: () => { const a = lines(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } put(a); } };
    const lbl = { az: "A → Z", za: "Z → A", num: "Angka ↑", len: "Panjang ↑", rev: "Balik urutan", shuffle: "Acak" };
    const btns = h("div", { class: "row" }); Object.keys(modes).forEach(k => btns.append(h("button", { class: "btn sm", onclick: modes[k] }, lbl[k])));
    const optRow = h("div", { class: "opts" }, chkInline("buang baris kosong", v => noEmpty = v));
    return h("div", { class: "card" }, optRow, btns, h("div", { class: "io", style: "margin-top:12px" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Baris"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Terurut"), out, actions(() => out.value))));
  }

  // 7. Clean text
  function cleanText() {
    return ioTool({ inLabel: "Teks", outLabel: "Bersih",
      opts: [optChk("sp", "rapatkan spasi ganda", true), optChk("trim", "buang spasi tepi tiap baris", true), optChk("blank", "buang baris kosong"), optChk("inv", "buang karakter tak terlihat", true)],
      process: (t, o) => { let s = t; if (o.inv) s = s.replace(/[\u200B-\u200D\uFEFF\u00AD]/g, ""); let L = s.split(/\r?\n/); if (o.trim) L = L.map(x => x.replace(/[ \t]+$/, "").replace(/^[ \t]+/, "")); if (o.sp) L = L.map(x => x.replace(/[ \t]{2,}/g, " ")); if (o.blank) L = L.filter(x => x.trim() !== ""); return L.join("\n"); } });
  }

  // 8. Find & replace
  function findReplace() {
    const inp = h("textarea", { placeholder: "Teks sumber…", spellcheck: "false" }), out = h("textarea", { class: "out", readonly: true });
    const find = h("input", { class: "txt", type: "text", placeholder: "cari…" }), repl = h("input", { class: "txt", type: "text", placeholder: "ganti dengan…" });
    let re = false, ci = false, word = false; const cnt = h("span", { class: "hint" });
    const run = () => { const src = inp.value; let f = find.value; if (!f) { out.value = src; cnt.textContent = ""; return; } try { let pat; if (re) pat = new RegExp(f, "g" + (ci ? "i" : "")); else { let e = f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); if (word) e = "\\b" + e + "\\b"; pat = new RegExp(e, "g" + (ci ? "i" : "")); } let n = 0; out.value = src.replace(pat, () => { n++; return repl.value; }); cnt.textContent = n + " penggantian"; cnt.style.color = ""; } catch (err) { out.value = "⚠ " + err.message; cnt.textContent = ""; } };
    [inp, find, repl].forEach(el => el.addEventListener("input", debounce(run, 160)));
    const opt = h("div", { class: "opts" }, chkInline("regex", v => { re = v; run(); }), chkInline("abaikan huruf", v => { ci = v; run(); }), chkInline("kata utuh", v => { word = v; run(); }), cnt);
    return h("div", { class: "card" }, h("div", { class: "row", style: "margin-bottom:12px" }, h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "Cari"), find), h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "Ganti"), repl)), opt, h("div", { class: "io", style: "margin-top:12px" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Teks"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, actions(() => out.value))));
  }

  // 9. Lorem ipsum
  function lorem() {
    const LAT = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(" ");
    const IND = "aku kamu dia kami mereka pergi makan minum tidur rumah jalan kota desa gunung laut langit awan hujan matahari bulan bintang pohon bunga burung ikan air api tanah angin waktu hari malam pagi sore senja fajar kerja belajar bermain membaca menulis berbicara mendengar melihat".split(" ");
    const out = h("textarea", { class: "out", readonly: true, style: "min-height:260px" });
    let count = 5, unit = "para", startL = true, wrap = false, lang = "lat";
    const cap = s => s[0].toUpperCase() + s.slice(1), pick = W => W[Math.floor(Math.random() * W.length)];
    const sentence = W => { const n = 6 + Math.floor(Math.random() * 10); let w = []; for (let i = 0; i < n; i++) w.push(pick(W)); return cap(w.join(" ")) + "."; };
    const para = W => { const n = 3 + Math.floor(Math.random() * 4); let s = []; for (let i = 0; i < n; i++) s.push(sentence(W)); return s.join(" "); };
    const run = () => { const W = lang === "lat" ? LAT : IND; let res = []; if (unit === "para") { for (let i = 0; i < count; i++) res.push(para(W)); } else if (unit === "sent") { for (let i = 0; i < count; i++) res.push(sentence(W)); res = [res.join(" ")]; } else { let w = []; for (let i = 0; i < count; i++) w.push(pick(W)); res = [cap(w.join(" ")) + "."]; } if (startL && lang === "lat" && unit !== "word") res[0] = "Lorem ipsum dolor sit amet, " + res[0].charAt(0).toLowerCase() + res[0].slice(1); out.value = wrap ? res.map(p => "<p>" + p + "</p>").join("\n") : res.join("\n\n"); };
    const opt = h("div", { class: "opts" }, numInline("Jumlah", 5, 1, 200, v => { count = v; run(); }), selInline("Satuan", [["para", "Paragraf"], ["sent", "Kalimat"], ["word", "Kata"]], "para", v => { unit = v; run(); }), selInline("Bahasa", [["lat", "Latin"], ["ind", "Indonesia"]], "lat", v => { lang = v; run(); }), chkInline("awali 'Lorem ipsum'", v => { startL = v; run(); }, true), chkInline("bungkus <p>", v => { wrap = v; run(); }));
    setTimeout(run, 0);
    return h("div", { class: "card" }, opt, h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Hasil"), out, h("div", { class: "row" }, h("button", { class: "btn sm pri", onclick: run }, h("i", { class: "fa-solid fa-rotate" }), " Acak lagi"), h("button", { class: "btn sm", onclick: () => copyText(out.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin"))));
  }

  // 10. UUID
  function uuidTool() {
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:240px" });
    let count = 10, ver = "4", upper = false, nodash = false;
    function v7() { const t = Date.now(), b = crypto.getRandomValues(new Uint8Array(16)), tms = BigInt(t); b[0] = Number((tms >> 40n) & 0xffn); b[1] = Number((tms >> 32n) & 0xffn); b[2] = Number((tms >> 24n) & 0xffn); b[3] = Number((tms >> 16n) & 0xffn); b[4] = Number((tms >> 8n) & 0xffn); b[5] = Number(tms & 0xffn); b[6] = (b[6] & 0x0f) | 0x70; b[8] = (b[8] & 0x3f) | 0x80; const hx = [...b].map(x => x.toString(16).padStart(2, "0")).join(""); return hx.slice(0, 8) + "-" + hx.slice(8, 12) + "-" + hx.slice(12, 16) + "-" + hx.slice(16, 20) + "-" + hx.slice(20); }
    function ulid() { const A = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; let t = Date.now(), ts = ""; for (let i = 0; i < 10; i++) { ts = A[t % 32] + ts; t = Math.floor(t / 32); } const r = crypto.getRandomValues(new Uint8Array(16)); let rand = ""; for (let i = 0; i < 16; i++) rand += A[r[i] % 32]; return ts + rand; }
    const run = () => { let a = []; for (let i = 0; i < count; i++) { let u = ver === "7" ? v7() : ver === "ulid" ? ulid() : crypto.randomUUID(); if (ver !== "ulid") { if (upper) u = u.toUpperCase(); if (nodash) u = u.replace(/-/g, ""); } a.push(u); } out.value = a.join("\n"); };
    const opt = h("div", { class: "opts" }, numInline("Jumlah", 10, 1, 500, v => { count = Math.min(500, Math.max(1, v)); run(); }), selInline("Versi", [["4", "v4 (acak)"], ["7", "v7 (berbasis waktu)"], ["ulid", "ULID (Crockford)"]], "4", v => { ver = v; run(); }), chkInline("HURUF BESAR", v => { upper = v; run(); }), chkInline("tanpa tanda hubung", v => { nodash = v; run(); }));
    setTimeout(run, 0);
    return h("div", { class: "card" }, opt, h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "UUID"), out, h("div", { class: "row" }, h("button", { class: "btn sm pri", onclick: run }, h("i", { class: "fa-solid fa-rotate" }), " Buat lagi"), h("button", { class: "btn sm", onclick: () => copyText(out.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin"))));
  }

  // 11. Hash (SHA via Web Crypto + MD5/SHA3/RIPEMD via hash-wasm self-host)
  function hashTool() {
    const inp = h("textarea", { placeholder: "Teks untuk di-hash…", spellcheck: "false" });
    const box = h("div", { class: "col", style: "gap:10px" });
    const algos = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];
    const hexOf = (d) => [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
    const rowEl = (a, hex) => h("div", { class: "col", style: "gap:4px" }, h("span", { class: "lbl" }, a), h("div", { class: "row" }, h("input", { class: "txt mono", readonly: true, value: hex, style: "flex:1" }), h("button", { class: "btn sm", onclick: () => copyText(hex) }, h("i", { class: "fa-regular fa-copy" }))));
    async function run(buf) {
      box.replaceChildren();
      const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
      for (const a of algos) { box.append(rowEl(a, hexOf(await crypto.subtle.digest(a, buf)))); }
      try {
        await need("hash-wasm.min.js"); const w = window.hashwasm;
        box.append(rowEl("MD5", await w.md5(u8)));
        box.append(rowEl("SHA3-256", await w.sha3(u8, 256)));
        box.append(rowEl("SHA3-512", await w.sha3(u8, 512)));
        box.append(rowEl("RIPEMD-160", await w.ripemd160(u8)));
      } catch (e) { box.append(h("span", { class: "hint warn" }, "MD5/SHA3/RIPEMD gagal dimuat.")); }
    }
    const go = () => run(new TextEncoder().encode(inp.value)); inp.addEventListener("input", debounce(go, 200));
    const f = h("input", { type: "file", style: "display:none" });
    f.addEventListener("change", () => { const file = f.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => { inp.value = "(berkas: " + file.name + ")"; inp.disabled = true; run(r.result).then(() => inp.disabled = false); }; r.readAsArrayBuffer(file); });
    setTimeout(go, 0);
    return h("div", { class: "card" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Teks"), inp, h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => f.click() }, h("i", { class: "fa-solid fa-file-arrow-up" }), " Hash berkas"), f, h("span", { class: "hint" }, "SHA via Web Crypto; MD5/SHA3/RIPEMD via hash-wasm (di perangkat)."))), h("div", { style: "margin-top:14px" }, box));
  }

  // 12. Unix timestamp
  function unixTool() {
    const now = h("div", { class: "stat" }, h("div", { class: "n mono", style: "font-size:20px" }, "…"), h("div", { class: "k" }, "Sekarang (detik)"));
    const nowMs = h("div", { class: "stat" }, h("div", { class: "n mono", style: "font-size:20px" }, "…"), h("div", { class: "k" }, "Sekarang (ms)"));
    const tick = () => { const t = Date.now(); now.querySelector(".n").textContent = Math.floor(t / 1000); nowMs.querySelector(".n").textContent = t; };
    const timer = setInterval(tick, 1000); tick();
    const tsIn = h("input", { class: "txt mono", placeholder: "mis. 1767139200" }), tsOut = h("div", { class: "col", style: "gap:4px" });
    const kv = (k, v) => h("div", { class: "row", style: "gap:8px" }, h("span", { class: "lbl", style: "min-width:54px" }, k), h("span", { class: "mono", style: "font-size:13px" }, v));
    const kvCopy = (k, v) => h("div", { class: "row", style: "gap:8px" }, h("span", { class: "lbl", style: "min-width:70px" }, k), h("input", { class: "txt mono", readonly: true, value: v, style: "flex:1" }), h("button", { class: "btn sm", onclick: () => copyText(v) }, h("i", { class: "fa-regular fa-copy" })));
    const rfc2822 = (d) => { const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], mo = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], p = x => String(x).padStart(2, "0"); const off = -d.getTimezoneOffset(), sg = off >= 0 ? "+" : "-", oa = Math.abs(off); return wd[d.getDay()] + ", " + p(d.getDate()) + " " + mo[d.getMonth()] + " " + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds()) + " " + sg + p(Math.floor(oa / 60)) + p(oa % 60); };
    const rel = (ms) => { const s = Math.round((ms - Date.now()) / 1000), a = Math.abs(s), u = [[31536000, "tahun"], [2592000, "bulan"], [86400, "hari"], [3600, "jam"], [60, "menit"], [1, "detik"]]; for (const [d, n] of u) if (a >= d) { const q = Math.floor(a / d); return s < 0 ? q + " " + n + " lalu" : "dalam " + q + " " + n; } return "sekarang"; };
    const tsRun = () => { let v = tsIn.value.trim(); if (!v) { tsOut.replaceChildren(); return; } let n = Number(v); if (isNaN(n)) { tsOut.replaceChildren(h("span", { class: "hint warn" }, "Bukan angka")); return; } if (v.length <= 11) n *= 1000; const d = new Date(n); tsOut.replaceChildren(kv("Lokal (id-ID)", d.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" })), kv("UTC", d.toUTCString()), kv("ISO 8601", d.toISOString()), kv("RFC 2822", rfc2822(d)), kv("Relatif", rel(n))); };
    tsIn.addEventListener("input", debounce(tsRun, 150));
    const dIn = h("input", { class: "txt", type: "datetime-local", step: "1" }), dOut = h("div", { class: "col", style: "gap:4px" });
    const dRun = () => { if (!dIn.value) { dOut.replaceChildren(); return; } const d = new Date(dIn.value); dOut.replaceChildren(kvCopy("Detik", String(Math.floor(d.getTime() / 1000))), kvCopy("Milidetik", String(d.getTime()))); };
    dIn.addEventListener("input", dRun);
    const node = h("div", { class: "card" }, h("div", { class: "stats", style: "margin-bottom:16px" }, now, nowMs), h("div", { class: "io" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Timestamp → Tanggal"), tsIn, tsOut), h("div", { class: "col" }, h("span", { class: "lbl" }, "Tanggal → Timestamp"), dIn, dOut)));
    return { node, cleanup: () => clearInterval(timer) };
  }

  // 13. HTML entities
  function htmlEntities() {
    return ioTool({ inLabel: "Masukan", outLabel: "Hasil", mono: true, placeholder: '<p>Halo & selamat "datang"</p>',
      opts: [optSel("mode", "Mode", [["esc", "Escape (→ entitas)"], ["un", "Unescape (→ teks)"]], "esc")],
      process: (t, o) => { if (o.mode === "esc") return esc(t); const d = document.createElement("textarea"); d.innerHTML = t; return d.value; } });
  }

  // 14. CSV -> JSON
  function parseCSV(text, delim) { const rows = []; let row = [], cur = "", q = false; for (let i = 0; i < text.length; i++) { const c = text[i]; if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; } else { if (c === '"') q = true; else if (c === delim) { row.push(cur); cur = ""; } else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; } else if (c === "\r") {} else cur += c; } } if (cur !== "" || row.length) { row.push(cur); rows.push(row); } return rows.filter(r => r.length > 1 || r[0] !== ""); }
  function csv2json() {
    return ioTool({ inLabel: "CSV", outLabel: "JSON", mono: true, file: true, outName: "data",
      placeholder: "nama,umur\nBudi,21\nSiti,25",
      opts: [optSel("delim", "Pemisah", [["auto", "otomatis"], [",", "koma ,"], [";", "titik koma ;"], ["\t", "tab"]], "auto"), optChk("header", "baris pertama = judul", true), optChk("typed", "tebak angka/boolean", true)],
      process: (t, o) => { if (!t.trim()) return ""; let delim = o.delim; if (delim === "auto") { const head = t.split(/\r?\n/)[0] || ""; delim = (head.split(";").length > head.split(",").length) ? ";" : (head.includes("\t") ? "\t" : ","); } const rows = parseCSV(t, delim); if (!rows.length) return "[]"; const conv = v => { if (!o.typed) return v; if (v === "") return ""; if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v); if (v === "true") return true; if (v === "false") return false; return v; }; let data; if (o.header) { const keys = rows[0]; data = rows.slice(1).map(r => { const obj = {}; keys.forEach((k, i) => obj[k] = conv(r[i] ?? "")); return obj; }); } else data = rows.map(r => r.map(conv)); return JSON.stringify(data, null, 2); } });
  }

  // 15. JSON -> CSV
  function json2csv() {
    return ioTool({ inLabel: "JSON (array objek)", outLabel: "CSV", mono: true, file: true, outName: "data",
      placeholder: '[\n  {"nama":"Budi","umur":21},\n  {"nama":"Siti","umur":25}\n]',
      opts: [optSel("delim", "Pemisah", [[",", "koma ,"], [";", "titik koma ;"], ["\t", "tab"]], ","), optChk("bom", "BOM UTF-8 (Excel)", true)],
      process: (t, o) => { if (!t.trim()) return ""; let data = JSON.parse(t); if (!Array.isArray(data)) data = [data]; const flat = obj => { const r = {}; (function walk(o, p) { for (const k in o) { const key = p ? p + "." + k : k; if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) walk(o[k], key); else r[key] = Array.isArray(o[k]) ? JSON.stringify(o[k]) : o[k]; } })(obj, ""); return r; }; const rows = data.map(flat); const cols = [...new Set(rows.flatMap(r => Object.keys(r)))]; const q = v => { v = v == null ? "" : String(v); return (/[\"\n\r]/.test(v) || v.includes(o.delim)) ? '"' + v.replace(/"/g, '""') + '"' : v; }; const lines = [cols.join(o.delim), ...rows.map(r => cols.map(c => q(r[c])).join(o.delim))]; return (o.bom ? "\uFEFF" : "") + lines.join("\n"); } });
  }

  // 16/17. Markdown
  const ensureMd = () => load("/assets/vendor/marked.min.js").then(() => load("/assets/vendor/purify.min.js"));
  function md2html() {
    const inp = h("textarea", { class: "mono", placeholder: "# Judul\n\nTeks **tebal**, *miring*, `kode`.\n\n- daftar\n- item" });
    const prev = h("div", { class: "preview" }), src = h("textarea", { class: "out mono", readonly: true });
    const run = () => ensureMd().then(() => { const clean = window.DOMPurify.sanitize(window.marked.parse(inp.value || "")); prev.innerHTML = clean; src.value = clean; }).catch(e => prev.textContent = "⚠ " + e.message);
    inp.addEventListener("input", debounce(run, 220));
    const toggle = h("div", { class: "row", style: "margin-bottom:10px" },
      h("button", { class: "btn sm pri", onclick: function () { this.classList.add("pri"); this.nextSibling.classList.remove("pri"); prev.style.display = ""; src.style.display = "none"; } }, "Pratinjau"),
      h("button", { class: "btn sm", onclick: function () { this.classList.add("pri"); this.previousSibling.classList.remove("pri"); prev.style.display = "none"; src.style.display = ""; } }, "HTML"));
    src.style.display = "none"; setTimeout(run, 0);
    return h("div", { class: "card" }, h("div", { class: "io" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Markdown"), inp), h("div", { class: "col" }, toggle, prev, src, actions(() => src.value, () => "konten.html"))));
  }
  function md2pdf() {
    const inp = h("textarea", { class: "mono", placeholder: "# Dokumen\n\nTulis Markdown, lalu klik Cetak/Simpan PDF." });
    const prev = h("div", { class: "preview" });
    const run = () => ensureMd().then(() => prev.innerHTML = window.DOMPurify.sanitize(window.marked.parse(inp.value || ""))).catch(e => prev.textContent = "⚠ " + e.message);
    inp.addEventListener("input", debounce(run, 220));
    const print = () => { const w = window.open("", "_blank"); if (!w) { toast("Popup diblokir"); return; } w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Dokumen</title><style>body{font-family:Georgia,serif;max-width:720px;margin:40px auto;padding:0 24px;line-height:1.6;color:#111}h1,h2,h3{font-family:system-ui,sans-serif;letter-spacing:-.02em}pre{background:#f4f4f4;padding:10px 12px;border-radius:6px;overflow:auto}code{font-family:monospace}table{border-collapse:collapse}th,td{border:1px solid #ccc;padding:5px 9px}img{max-width:100%}</style></head><body>' + prev.innerHTML + '</body></html>'); w.document.close(); w.focus(); setTimeout(() => w.print(), 300); };
    setTimeout(run, 0);
    return h("div", { class: "card" }, h("p", { class: "hint", style: "margin:0 0 12px" }, "Render Markdown lalu buka dialog cetak browser — pilih Simpan sebagai PDF."), h("div", { class: "io" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Markdown"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Pratinjau"), prev, h("div", { class: "row" }, h("button", { class: "btn pri", onclick: print }, h("i", { class: "fa-solid fa-file-pdf" }), " Cetak / Simpan PDF")))));
  }

  // 18. Text to speech
  function ttsTool() {
    if (!("speechSynthesis" in window)) return h("div", { class: "card" }, h("p", { class: "hint warn" }, "Browser ini tidak mendukung Web Speech API."));
    const ta = h("textarea", { placeholder: "Teks untuk dibacakan…" });
    const voice = h("select"), rate = h("input", { type: "range", min: "0.5", max: "2", step: "0.1", value: "1" }), pitch = h("input", { type: "range", min: "0", max: "2", step: "0.1", value: "1" });
    const rv = h("span", { class: "mono" }, "1.0"), pv = h("span", { class: "mono" }, "1.0");
    rate.addEventListener("input", () => rv.textContent = (+rate.value).toFixed(1)); pitch.addEventListener("input", () => pv.textContent = (+pitch.value).toFixed(1));
    let voices = [];
    const loadV = () => { voices = speechSynthesis.getVoices(); voice.replaceChildren(); voices.forEach((v, i) => voice.append(h("option", { value: i }, v.name + " (" + v.lang + ")"))); const id = voices.findIndex(v => /^id/i.test(v.lang)); if (id >= 0) voice.value = id; };
    loadV(); speechSynthesis.onvoiceschanged = loadV;
    const speak = () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(ta.value); if (voices[+voice.value]) u.voice = voices[+voice.value]; u.rate = +rate.value; u.pitch = +pitch.value; speechSynthesis.speak(u); };
    const node = h("div", { class: "card" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Teks"), ta),
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px;min-width:220px" }, h("span", { class: "lbl" }, "Suara"), voice), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kecepatan ", rv), rate), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Nada ", pv), pitch)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: speak }, h("i", { class: "fa-solid fa-play" }), " Putar"), h("button", { class: "btn", onclick: () => speechSynthesis.pause() }, h("i", { class: "fa-solid fa-pause" }), " Jeda"), h("button", { class: "btn", onclick: () => speechSynthesis.resume() }, h("i", { class: "fa-solid fa-forward" }), " Lanjut"), h("button", { class: "btn", onclick: () => speechSynthesis.cancel() }, h("i", { class: "fa-solid fa-stop" }), " Stop")),
      h("p", { class: "hint", style: "margin-top:10px" }, "Catatan: suara memakai mesin bawaan perangkat. Menyimpan ke file MP3 perlu layanan server, jadi belum tersedia."));
    return { node, cleanup: () => speechSynthesis.cancel() };
  }

  // 23. Konverter Basis Bilangan (BigInt)
  function baseConverter() {
    const inp = h("input", { class: "txt mono", placeholder: "mis. 255", value: "255" });
    const fromSel = h("select"); [["2", "Biner (2)"], ["8", "Oktal (8)"], ["10", "Desimal (10)"], ["16", "Heksadesimal (16)"], ["custom", "Basis lain…"]].forEach(([v, t]) => fromSel.append(h("option", { value: v }, t))); fromSel.value = "10";
    const fromN = h("input", { class: "txt", type: "number", min: 2, max: 36, value: 10, style: "width:80px;display:none" });
    const out = h("div", { class: "col", style: "gap:0;margin-top:14px" });
    const customOut = h("input", { class: "txt mono", type: "number", min: 2, max: 36, value: 36, style: "width:80px" });
    const kv = (k, v) => h("div", { class: "row", style: "gap:8px;align-items:baseline;padding:4px 0;border-bottom:1px solid var(--line)" }, h("span", { class: "lbl", style: "min-width:150px" }, k), h("span", { class: "mono", style: "font-size:14px;flex:1;word-break:break-all" }, v), h("button", { class: "btn sm", onclick: () => copyText(v) }, h("i", { class: "fa-regular fa-copy" })));
    function run() {
      out.replaceChildren(); const raw = inp.value.trim().toLowerCase().replace(/\s/g, ""); if (!raw) return;
      const base = fromSel.value === "custom" ? (+fromN.value || 10) : +fromSel.value;
      let val; try { const digits = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, base); const re = new RegExp("^-?[" + digits + "]+$"); if (!re.test(raw)) throw new Error("Digit tidak sesuai basis " + base); const neg = raw[0] === "-"; let s = neg ? raw.slice(1) : raw; val = 0n; const B = BigInt(base); for (const c of s) val = val * B + BigInt("0123456789abcdefghijklmnopqrstuvwxyz".indexOf(c)); if (neg) val = -val; } catch (e) { out.append(h("p", { class: "hint warn" }, "⚠ " + e.message)); return; }
      const toBase = b => val.toString(b);
      out.append(kv("Biner (2)", toBase(2)), kv("Oktal (8)", toBase(8)), kv("Desimal (10)", toBase(10)), kv("Heksadesimal (16)", toBase(16).toUpperCase()), kv("Basis " + (+customOut.value || 36), toBase(Math.max(2, Math.min(36, +customOut.value || 36)))));
    }
    fromSel.addEventListener("change", () => { fromN.style.display = fromSel.value === "custom" ? "" : "none"; run(); });
    [inp, fromN, customOut].forEach(e => e.addEventListener("input", debounce(run, 150))); setTimeout(run, 0);
    return h("div", { class: "card" }, h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px;flex:1" }, h("span", { class: "lbl" }, "Angka"), inp), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Basis asal"), fromSel), fromN, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Basis kustom hasil"), customOut)), out);
  }

  // 24. Konverter Angka Romawi
  function romanNumeral() {
    const MAP = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    const num = h("input", { class: "txt", type: "number", min: 1, max: 3999, placeholder: "1–3999" });
    const rom = h("input", { class: "txt mono", placeholder: "mis. MMXXVI", style: "text-transform:uppercase" });
    const msg = h("span", { class: "hint" });
    function toRoman(n) { if (n < 1 || n > 3999) return ""; let r = ""; for (const [v, s] of MAP) while (n >= v) { r += s; n -= v; } return r; }
    function fromRoman(s) { s = s.toUpperCase().trim(); if (!/^[MDCLXVI]+$/.test(s)) return null; const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; let n = 0; for (let i = 0; i < s.length; i++) { const c = V[s[i]], nx = V[s[i + 1]]; n += (nx > c ? -c : c); } return n; }
    num.addEventListener("input", () => { const n = +num.value; if (!n) { rom.value = ""; msg.textContent = ""; return; } if (n < 1 || n > 3999) { rom.value = ""; msg.textContent = "Rentang 1–3999"; msg.style.color = "var(--crit)"; return; } rom.value = toRoman(n); msg.textContent = ""; });
    rom.addEventListener("input", () => { const n = fromRoman(rom.value); if (rom.value.trim() === "") { num.value = ""; msg.textContent = ""; return; } if (n == null || toRoman(n) !== rom.value.toUpperCase().trim()) { msg.textContent = "Angka Romawi tidak valid"; msg.style.color = "var(--crit)"; return; } num.value = n; msg.textContent = ""; });
    return h("div", { class: "card" }, h("div", { class: "io" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Angka (1–3999)"), num), h("div", { class: "col" }, h("span", { class: "lbl" }, "Angka Romawi"), rom)), h("div", { class: "row", style: "margin-top:8px" }, msg));
  }

  // 25. Teks ke Alfabet NATO
  function textToNato() {
    const N = { a: "Alfa", b: "Bravo", c: "Charlie", d: "Delta", e: "Echo", f: "Foxtrot", g: "Golf", h: "Hotel", i: "India", j: "Juliett", k: "Kilo", l: "Lima", m: "Mike", n: "November", o: "Oscar", p: "Papa", q: "Quebec", r: "Romeo", s: "Sierra", t: "Tango", u: "Uniform", v: "Victor", w: "Whiskey", x: "X-ray", y: "Yankee", z: "Zulu", "0": "Nol", "1": "Satu", "2": "Dua", "3": "Tiga", "4": "Empat", "5": "Lima", "6": "Enam", "7": "Tujuh", "8": "Delapan", "9": "Sembilan" };
    return ioTool({ inLabel: "Teks", outLabel: "Ejaan NATO", placeholder: "JKT48", outName: "nato",
      process: (t) => [...t.toLowerCase()].map(c => c === " " ? "(spasi)" : N[c] || (/\s/.test(c) ? "" : c)).filter(Boolean).join(" ") });
  }

  // 26. Teks ⇄ Biner & Unicode
  function textEncoding() {
    const inp = h("textarea", { class: "mono", placeholder: "Teks atau kode…", spellcheck: "false" });
    const out = h("textarea", { class: "out mono", readonly: true });
    let mode = "t2b";
    function run() {
      const t = inp.value; try {
        if (mode === "t2b") out.value = [...t].map(c => c.codePointAt(0).toString(2).padStart(8, "0")).join(" ");
        else if (mode === "b2t") out.value = t.trim().split(/\s+/).filter(Boolean).map(b => String.fromCodePoint(parseInt(b, 2))).join("");
        else if (mode === "t2u") out.value = [...t].map(c => "U+" + c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")).join(" ");
        else if (mode === "u2t") out.value = t.trim().split(/\s+/).filter(Boolean).map(u => String.fromCodePoint(parseInt(u.replace(/^U\+/i, ""), 16))).join("");
        else if (mode === "t2h") out.value = [...new TextEncoder().encode(t)].map(b => b.toString(16).padStart(2, "0")).join(" ");
        else if (mode === "h2t") out.value = new TextDecoder().decode(new Uint8Array(t.trim().split(/\s+/).filter(Boolean).map(x => parseInt(x, 16))));
        out.style.color = "";
      } catch (e) { out.value = "⚠ " + e.message; out.style.color = "var(--crit)"; }
    }
    inp.addEventListener("input", debounce(run, 150));
    const sel = selInline("Mode", [["t2b", "Teks → Biner"], ["b2t", "Biner → Teks"], ["t2u", "Teks → Unicode (U+)"], ["u2t", "Unicode → Teks"], ["t2h", "Teks → Hex (UTF-8)"], ["h2t", "Hex → Teks"]], "t2b", v => { mode = v; run(); });
    setTimeout(run, 0);
    return h("div", { class: "card" }, h("div", { class: "opts" }, sel), h("div", { class: "io", style: "margin-top:12px" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Masukan"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, actions(() => out.value))));
  }

  // 27. Pembuat Numeronim
  function numeronym() {
    return ioTool({ inLabel: "Teks", outLabel: "Numeronim", mono: true, placeholder: "internationalization accessibility", outName: "numeronym",
      opts: [optNum("min", "panjang min", 4, 3, 50)],
      process: (t, o) => { const min = Math.max(3, o.min | 0); return t.replace(/\p{L}[\p{L}'-]*/gu, w => { const chars = [...w]; return chars.length >= min ? chars[0] + (chars.length - 2) + chars[chars.length - 1] : w; }); } });
  }

  // ASCII Art (figlet self-host + font di-preload)
  function asciiArt() {
    let font = "Standard";
    const inp = h("input", { class: "txt", placeholder: "Ketik teks…", value: "Halo", style: "width:260px" });
    const fontSel = h("select");
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:240px;white-space:pre;overflow:auto;font-size:12px;line-height:1.05" });
    const msg = h("span", { class: "hint" });
    async function run() {
      msg.textContent = "Memuat…"; msg.style.color = "";
      try { await need("figlet.min.js"); } catch { msg.textContent = "⚠ gagal memuat pustaka"; msg.style.color = "var(--crit)"; return; }
      if (!fontSel.options.length) { window.asciiArt.fonts.forEach(f => fontSel.append(h("option", { value: f }, f))); fontSel.value = font; }
      try { out.value = window.asciiArt.textSync(inp.value || " ", font); msg.textContent = ""; }
      catch (e) { out.value = ""; msg.textContent = "⚠ " + e.message; msg.style.color = "var(--crit)"; }
    }
    inp.addEventListener("input", debounce(run, 150));
    fontSel.addEventListener("change", () => { font = fontSel.value; run(); });
    setTimeout(run, 0);
    return h("div", { class: "card" },
      h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Teks"), inp), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Font"), fontSel), msg),
      h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Hasil ASCII"), out, actions(() => out.value, () => "ascii.txt")),
      h("p", { class: "hint", style: "margin-top:8px" }, "Paling rapi dengan huruf A–Z, angka & simbol dasar. Tempel di editor monospace agar sejajar."));
  }

  // Cek & Format Nomor Telepon (libphonenumber-js self-host)
  function phoneParser() {
    const COUNTRIES = [["ID", "Indonesia (+62)"], ["MY", "Malaysia (+60)"], ["SG", "Singapura (+65)"], ["US", "Amerika (+1)"], ["GB", "Inggris (+44)"], ["AU", "Australia (+61)"], ["IN", "India (+91)"], ["SA", "Arab Saudi (+966)"], ["AE", "Uni Emirat Arab (+971)"], ["JP", "Jepang (+81)"], ["CN", "Tiongkok (+86)"], ["NL", "Belanda (+31)"]];
    const TYPE = { MOBILE: "Ponsel", FIXED_LINE: "Telepon rumah", FIXED_LINE_OR_MOBILE: "Rumah / Ponsel", PREMIUM_RATE: "Tarif premium", TOLL_FREE: "Bebas pulsa", VOIP: "VoIP", PERSONAL_NUMBER: "Nomor personal", PAGER: "Pager", UAN: "UAN", SHARED_COST: "Berbagi biaya" };
    let country = "ID";
    const inp = h("input", { class: "txt", placeholder: "mis. 0812-3456-7890 atau +62 812…", style: "flex:1;min-width:200px" });
    const cSel = h("select"); COUNTRIES.forEach(([v, t]) => cSel.append(h("option", { value: v }, t))); cSel.value = country;
    const out = h("div", { style: "margin-top:14px" });
    function line(k, val) { return h("div", { class: "row", style: "gap:12px;align-items:baseline;border-bottom:1px solid var(--line);padding:6px 0" }, h("span", { class: "lbl", style: "min-width:120px" }, k), h("span", { class: "mono", style: "flex:1;word-break:break-all", html: val }), h("button", { class: "btn sm", title: "Salin", onclick: () => copyText(String(val).replace(/<[^>]+>/g, "")) }, h("i", { class: "fa-regular fa-copy" }))); }
    async function run() {
      out.replaceChildren(h("span", { class: "hint" }, "Memuat…"));
      try { await need("libphonenumber.min.js"); } catch { out.replaceChildren(h("span", { class: "hint warn" }, "⚠ gagal memuat pustaka")); return; }
      const v = inp.value.trim(); if (!v) { out.replaceChildren(); return; }
      let pn; try { pn = window.libphone.parsePhoneNumberFromString(v, country); } catch (e) { pn = null; }
      if (!pn) { out.replaceChildren(h("p", { class: "hint warn" }, "Belum bisa mengenali nomor — coba lengkapi atau pilih negara asal.")); return; }
      const valid = pn.isValid();
      const rows = [
        ["Status", valid ? '<span style="color:var(--ok)">✓ Valid</span>' : '<span style="color:var(--crit)">✗ Tidak valid</span>'],
        ["Negara", pn.country || "—"],
        ["Kode negara", "+" + pn.countryCallingCode],
        ["Jenis", TYPE[pn.getType()] || pn.getType() || "—"],
        ["Internasional", pn.formatInternational()],
        ["Nasional", pn.formatNational()],
        ["E.164", pn.number],
        ["URI tel", pn.getURI()],
      ];
      const grid = h("div", { class: "col", style: "gap:0" }); rows.forEach(([k, val]) => grid.append(line(k, val)));
      out.replaceChildren(grid);
    }
    inp.addEventListener("input", debounce(run, 220));
    cSel.addEventListener("change", () => { country = cSel.value; run(); });
    return h("div", { class: "card" },
      h("div", { class: "row", style: "gap:10px;align-items:flex-end;flex-wrap:wrap" }, inp, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Negara asal"), cSel)),
      out,
      h("p", { class: "hint", style: "margin-top:8px" }, "Format & validasi nomor (mis. ubah 08xx jadi +62). Semua diproses di perangkatmu."));
  }

  // Cek IBAN (ibantools self-host)
  function ibanValidator() {
    const inp = h("input", { class: "txt mono", placeholder: "mis. DE89 3704 0044 0532 0130 00", style: "flex:1;min-width:220px" });
    const out = h("div", { style: "margin-top:14px" });
    function line(k, val) { return h("div", { class: "row", style: "gap:12px;align-items:baseline;border-bottom:1px solid var(--line);padding:6px 0" }, h("span", { class: "lbl", style: "min-width:120px" }, k), h("span", { class: "mono", style: "flex:1;word-break:break-all", html: val }, )); }
    async function run() {
      out.replaceChildren(h("span", { class: "hint" }, "Memuat…"));
      try { await need("ibantools.min.js"); } catch { out.replaceChildren(h("span", { class: "hint warn" }, "⚠ gagal memuat pustaka")); return; }
      const v = inp.value.trim(); if (!v) { out.replaceChildren(); return; }
      const t = window.ibantools; let info; try { info = t.extractIBAN(v); } catch (e) { info = { valid: false }; }
      const valid = !!info.valid;
      const rows = [["Status", valid ? '<span style="color:var(--ok)">✓ IBAN valid</span>' : '<span style="color:var(--crit)">✗ Tidak valid</span>']];
      if (info.countryCode) rows.push(["Negara", info.countryCode]);
      if (valid) rows.push(["Format rapi", t.friendlyFormatIBAN(v)]);
      if (info.accountNumber) rows.push(["Nomor akun", info.accountNumber]);
      if (info.bankIdentifier) rows.push(["Kode bank", info.bankIdentifier]);
      if (info.branchIdentifier) rows.push(["Kode cabang", info.branchIdentifier]);
      const grid = h("div", { class: "col", style: "gap:0" }); rows.forEach(([k, val]) => grid.append(line(k, val)));
      if (valid) grid.append(h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "btn sm", onclick: () => copyText(t.friendlyFormatIBAN(v)) }, h("i", { class: "fa-regular fa-copy" }), " Salin format rapi")));
      out.replaceChildren(grid);
    }
    inp.addEventListener("input", debounce(run, 200));
    return h("div", { class: "card" }, inp, out,
      h("p", { class: "hint", style: "margin-top:8px" }, "IBAN dipakai bank di Eropa & Timur Tengah. Bank Indonesia tidak memakai IBAN — cukup nomor rekening biasa."));
  }

  // Pemilih Emoji (emojibase, label ms)
  function emojiPicker() {
    const search = h("input", { class: "txt", type: "search", placeholder: "Cari emoji… (mis. senyum, hati, kucing, heart)", style: "flex:1" });
    const info = h("span", { class: "hint" });
    const picked = h("input", { class: "txt mono", readonly: true, placeholder: "Emoji yang kamu klik muncul di sini", style: "flex:1" });
    const wrap = h("div", { style: "margin-top:12px;max-height:440px;overflow:auto" });
    let DATA = null;
    const cell = (e) => h("button", {
      class: "btn", type: "button", title: e.l,
      style: "font-size:22px;padding:3px 6px;line-height:1;min-width:0",
      onclick: () => { copyText(e.u); picked.value += e.u; toast("Disalin " + e.u); }
    }, e.u);
    function render(filter) {
      const f = (filter || "").trim().toLowerCase();
      wrap.replaceChildren();
      let total = 0;
      DATA.groups.forEach(([gi, gname]) => {
        let items = DATA.list.filter((e) => e.g === gi);
        if (f) items = items.filter((e) => e.l.toLowerCase().includes(f) || e.k.includes(f));
        if (!items.length) return;
        total += items.length;
        wrap.append(h("div", { class: "grp", style: "margin-top:10px" }, gname + " (" + items.length + ")"));
        const grid = h("div", { style: "display:flex;flex-wrap:wrap;gap:4px;margin-top:6px" });
        items.forEach((e) => grid.append(cell(e)));
        wrap.append(grid);
      });
      if (!total) wrap.append(h("p", { class: "hint" }, "Tak ada emoji yang cocok."));
    }
    async function init() {
      info.textContent = "Memuat emoji…";
      try { await need("emoji-data.js"); } catch { info.textContent = "⚠ gagal memuat data emoji"; return; }
      DATA = window.EMOJI; info.textContent = DATA.list.length + " emoji"; render("");
    }
    search.addEventListener("input", debounce(() => { if (DATA) render(search.value); }, 120));
    setTimeout(init, 0);
    return h("div", { class: "card" },
      h("div", { class: "row", style: "gap:8px" }, search, info),
      h("div", { class: "row", style: "gap:8px;margin-top:10px" }, picked,
        h("button", { class: "btn sm", onclick: () => { picked.value = ""; } }, "Kosongkan"),
        h("button", { class: "btn sm pri", onclick: () => copyText(picked.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin semua")),
      wrap,
      h("p", { class: "hint", style: "margin-top:8px" }, "Klik emoji untuk menyalin & menambah ke kotak. Label berbahasa Melayu (mirip Indonesia); pencarian mendukung kata Indonesia & Inggris. Diproses di perangkat."));
  }

  Suite.start({
    app: "Teks & Data",
    title: ["Teks &", "Data"],
    lead: "Alat teks &amp; data yang ringan dan jalan sepenuhnya di browser — <b>tidak ada yang diunggah</b>. Pilih alat di bawah.",
    search: "Cari alat… (mis. hash, slug, csv)",
    docTitle: "Teks & Data — rebornian48",
    groups: [
      { g: "Hitung & analisa", items: [
        { slug: "hitung-kata", name: "Hitung Kata & Karakter", icon: "fa-solid fa-calculator", desc: "Kata, karakter, kalimat, paragraf, waktu baca.", kw: "word count kata karakter", build: wordCounter },
        { slug: "uji-regex", name: "Uji Regex", icon: "fa-solid fa-asterisk", desc: "Uji pola regex, sorot kecocokan, grup, ganti.", kw: "regex regular expression pola", build: regexTool },
      ] },
      { g: "Ubah teks", items: [
        { slug: "ubah-huruf", name: "Ubah Huruf Besar/Kecil", icon: "fa-solid fa-font", desc: "UPPER, lower, Title, camelCase, snake_case, dll.", kw: "case upper lower camel snake kebab", build: caseConv },
        { slug: "slug-url", name: "Teks ke Slug URL", icon: "fa-solid fa-link", desc: "Ubah judul jadi slug yang rapi untuk URL.", kw: "slug url permalink", build: slugTool },
        { slug: "cari-ganti", name: "Cari & Ganti", icon: "fa-solid fa-magnifying-glass-arrow-right", desc: "Cari-ganti teks biasa atau regex, hitung penggantian.", kw: "find replace cari ganti", build: findReplace },
        { slug: "bersihkan-teks", name: "Bersihkan Teks", icon: "fa-solid fa-broom", desc: "Rapatkan spasi, buang baris kosong & karakter tak terlihat.", kw: "clean trim spasi", build: cleanText },
      ] },
      { g: "Baris", items: [
        { slug: "urutkan-baris", name: "Urutkan Baris", icon: "fa-solid fa-arrow-down-a-z", desc: "Urut A-Z, angka, panjang, atau acak.", kw: "sort urut baris lines", build: sortLines },
        { slug: "hapus-baris-ganda", name: "Hapus Baris Ganda", icon: "fa-solid fa-clone", desc: "Sisakan satu dari tiap baris yang sama.", kw: "duplicate unique baris ganda", build: dedupe },
      ] },
      { g: "Buat & konversi", items: [
        { slug: "lorem-ipsum", name: "Lorem Ipsum", icon: "fa-solid fa-paragraph", desc: "Teks pengisi (Latin / Indonesia) untuk layout.", kw: "lorem ipsum filler dummy", build: lorem },
        { slug: "emoji-picker", name: "Pemilih Emoji", icon: "fa-regular fa-face-smile", desc: "Cari & salin emoji — label ID/Melayu, 1900+ emoji.", kw: "emoji picker smiley simbol cari salin", build: emojiPicker },
        { slug: "uuid", name: "Pembuat UUID", icon: "fa-solid fa-fingerprint", desc: "Buat UUID v4/v7 sampai 500 sekaligus.", kw: "uuid guid id", build: uuidTool },
        { slug: "hash", name: "Pembuat Hash", icon: "fa-solid fa-hashtag", desc: "SHA-1, SHA-256, SHA-384, SHA-512 untuk teks/berkas.", kw: "hash sha checksum", build: hashTool },
        { slug: "waktu-unix", name: "Konverter Waktu Unix", icon: "fa-solid fa-clock", desc: "Timestamp ⇄ tanggal (lokal & UTC), jam berjalan.", kw: "unix timestamp epoch waktu", build: unixTool },
        { slug: "entitas-html", name: "Entitas HTML", icon: "fa-solid fa-code", desc: "Escape & unescape karakter HTML.", kw: "html entities escape", build: htmlEntities },
        { slug: "csv-ke-json", name: "CSV ke JSON", icon: "fa-solid fa-table", desc: "Baris CSV jadi array objek JSON.", kw: "csv json tabel", build: csv2json },
        { slug: "json-ke-csv", name: "JSON ke CSV", icon: "fa-solid fa-file-csv", desc: "Array objek JSON jadi CSV (BOM Excel).", kw: "json csv excel", build: json2csv },
        { slug: "markdown-html", name: "Markdown ke HTML", icon: "fa-brands fa-markdown", desc: "Markdown jadi HTML dengan pratinjau langsung.", kw: "markdown html md", build: md2html },
        { slug: "markdown-pdf", name: "Markdown ke PDF", icon: "fa-solid fa-file-pdf", desc: "Markdown → cetak / simpan sebagai PDF.", kw: "markdown pdf cetak", build: md2pdf },
      ] },
      { g: "Angka & kode", items: [
        { slug: "konverter-basis", name: "Konverter Basis Bilangan", icon: "fa-solid fa-1", desc: "Biner, oktal, desimal, hex & basis 2–36 (BigInt).", kw: "base converter biner hex oktal radix", build: baseConverter },
        { slug: "angka-romawi", name: "Konverter Angka Romawi", icon: "fa-solid fa-monument", desc: "Angka 1–3999 ⇄ angka Romawi, dua arah.", kw: "roman numeral romawi angka", build: romanNumeral },
        { slug: "teks-biner-unicode", name: "Teks ⇄ Biner & Unicode", icon: "fa-solid fa-0", desc: "Teks ke biner, hex UTF-8, atau titik kode Unicode & balik.", kw: "binary unicode hex encode biner", build: textEncoding },
        { slug: "nato", name: "Teks ke Alfabet NATO", icon: "fa-solid fa-tower-broadcast", desc: "Eja teks pakai Alfa, Bravo, Charlie…", kw: "nato phonetic alphabet eja fonetik", build: textToNato },
        { slug: "numeronim", name: "Pembuat Numeronim", icon: "fa-solid fa-hashtag", desc: "Singkat kata jadi numeronim (i18n, a11y).", kw: "numeronym i18n a11y singkat", build: numeronym },
        { slug: "ascii-art", name: "Teks ASCII Art", icon: "fa-solid fa-icons", desc: "Ubah teks jadi huruf raksasa ASCII (14 font).", kw: "ascii art figlet banner huruf besar font", build: asciiArt },
      ] },
      { g: "Validasi & data", items: [
        { slug: "cek-nomor-telepon", name: "Cek & Format Nomor Telepon", icon: "fa-solid fa-phone", desc: "Validasi & format nomor (08xx ⇄ +62), deteksi jenis.", kw: "telepon phone nomor validasi format e164 62", build: phoneParser },
        { slug: "cek-iban", name: "Cek IBAN", icon: "fa-solid fa-building-columns", desc: "Validasi nomor IBAN bank (Eropa/Timur Tengah).", kw: "iban bank rekening validasi eropa", build: ibanValidator },
      ] },
      { g: "Suara", items: [
        { slug: "teks-ke-suara", name: "Teks ke Suara", icon: "fa-solid fa-volume-high", desc: "Bacakan teks dengan suara bawaan perangkat.", kw: "tts text to speech suara", build: ttsTool },
      ] },
      { g: "Sudah ada di DevFormat", items: [
        { slug: "json", name: "Rapikan JSON", icon: "fa-solid fa-code", desc: "Format, minify & validasi JSON.", kw: "json format", out: "/devformat/?tab=json", outLabel: "Buka di DevFormat" },
        { slug: "base64", name: "Base64 Teks", icon: "fa-solid fa-right-left", desc: "Encode & decode Base64.", kw: "base64 encode", out: "/devformat/?tab=b64", outLabel: "Buka di DevFormat" },
        { slug: "url", name: "Encode/Decode URL", icon: "fa-solid fa-percent", desc: "Encode & decode komponen URL.", kw: "url encode", out: "/devformat/?tab=url", outLabel: "Buka di DevFormat" },
        { slug: "diff", name: "Cek Perbedaan Teks", icon: "fa-solid fa-not-equal", desc: "Bandingkan dua teks (diff).", kw: "diff bandingkan", out: "/devformat/?tab=diff", outLabel: "Buka di DevFormat" },
      ] },
    ],
  });
})();
