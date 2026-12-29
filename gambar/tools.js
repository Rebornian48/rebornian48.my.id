/* Gambar — definisi alat. Memakai kerangka /assets/suite.js (window.Suite). */
(function () {
  "use strict";
  const { h, debounce, toast, copyText, download, esc, load } = Suite;

  const kb = n => n < 1024 ? n + " B" : n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(2) + " MB";
  const baseName = n => (n || "gambar").replace(/\.[^.]+$/, "");
  const isHeic = f => /image\/hei[cf]/.test(f.type) || /\.hei[cf]$/i.test(f.name || "");

  // Load file → ImageBitmap honoring EXIF orientation (HEIC decoded first)
  async function loadBmp(f) {
    let src = f;
    if (isHeic(f)) { await load("/assets/vendor/heic2any.min.js"); let o = await window.heic2any({ blob: f, toType: "image/png" }); src = Array.isArray(o) ? o[0] : o; }
    try { return await createImageBitmap(src, { imageOrientation: "from-image" }); }
    catch (e) { try { return await createImageBitmap(src); } catch (e2) { throw new Error("Tidak bisa membaca " + (f.name || "berkas")); } }
  }
  function newCanvas(w, h) { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function blobOf(canvas, fmt, q) { return new Promise(res => canvas.toBlob(res, fmt, fmt === "image/png" ? undefined : q)); }
  function outMeta(fmt, srcName) {
    if (fmt === "auto") { const m = (srcName || "").match(/\.(jpe?g|png|webp)$/i); if (m) { const l = m[1].toLowerCase(); return l === "png" ? ["image/png", "png"] : l === "webp" ? ["image/webp", "webp"] : ["image/jpeg", "jpg"]; } return ["image/png", "png"]; }
    return [fmt, fmt.split("/")[1].replace("jpeg", "jpg")];
  }

  // Reusable drop zone (multi/single)
  function dropZone(onFiles, opt) {
    opt = opt || {};
    const picker = h("input", { type: "file", style: "display:none" });
    if (opt.multiple) picker.multiple = true; picker.accept = opt.accept || "image/*,.heic,.heif";
    const el = h("div", { class: "preview", style: "display:grid;place-items:center;min-height:130px;cursor:pointer;text-align:center" },
      h("div", null, h("i", { class: (opt.icon || "fa-solid fa-image"), style: "font-size:28px;color:var(--muted)" }), h("p", { class: "hint", style: "margin:8px 0 0" }, opt.text || "Klik / jatuhkan / tempel gambar")));
    el.addEventListener("click", () => picker.click());
    picker.addEventListener("change", () => { if (picker.files.length) onFiles([...picker.files]); picker.value = ""; });
    el.addEventListener("dragover", e => { e.preventDefault(); el.style.borderColor = "var(--accent)"; });
    el.addEventListener("dragleave", () => el.style.borderColor = "");
    el.addEventListener("drop", e => { e.preventDefault(); el.style.borderColor = ""; if (e.dataTransfer.files.length) onFiles([...e.dataTransfer.files]); });
    return { el, picker };
  }

  // Result list with per-item download + optional ZIP
  function results() {
    const wrap = h("div", { class: "col", style: "gap:8px;margin-top:12px" }); const items = [];
    return { el: wrap,
      clear() { items.length = 0; wrap.replaceChildren(); },
      add(name, blob, info) { items.push([name, blob]); const t = blob.type.indexOf("image/") === 0 ? URL.createObjectURL(blob) : ""; wrap.append(h("div", { class: "row", style: "justify-content:space-between;align-items:center" }, h("span", { style: "display:flex;align-items:center;gap:10px;min-width:0" }, t ? h("img", { src: t, style: "width:42px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border)" }) : null, h("span", { style: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap" }, name)), h("span", { class: "row", style: "gap:8px;flex:0 0 auto" }, info ? h("span", { class: "hint" }, info) : null, h("button", { class: "btn sm", onclick: () => download(name, blob) }, h("i", { class: "fa-solid fa-download" }))))); },
      finish(zipName) { if (items.length > 1) wrap.append(h("button", { class: "btn pri", style: "margin-top:6px", onclick: async () => { await load("/assets/vendor/jszip.min.js"); const zip = new window.JSZip(); items.forEach(([n, b]) => zip.file(n, b)); download(zipName, await zip.generateAsync({ type: "blob" }), "application/zip"); } }, h("i", { class: "fa-solid fa-file-zipper" }), " Unduh semua (ZIP)")); } };
  }
  const fmtOptions = extra => { const s = h("select"); [["auto", "Sama seperti asal"], ["image/jpeg", "JPG"], ["image/png", "PNG"], ["image/webp", "WebP"]].forEach(([v, t]) => s.append(h("option", { value: v }, t))); return s; };
  const qualitySlider = () => { const q = h("input", { type: "range", min: "10", max: "100", value: "85", style: "width:130px" }); const v = h("span", { class: "mono" }, "85%"); q.addEventListener("input", () => v.textContent = q.value + "%"); return { q, v }; };

  // Draw-to-select overlay for crop/blur
  function selectable(base) {
    base.style.maxWidth = "100%"; base.style.height = "auto"; base.style.display = "block"; base.style.borderRadius = "10px";
    const wrap = h("div", { style: "position:relative;display:inline-block;max-width:100%;touch-action:none" });
    const ov = newCanvas(base.width, base.height); ov.style.position = "absolute"; ov.style.left = "0"; ov.style.top = "0"; ov.style.width = "100%"; ov.style.height = "100%"; ov.style.cursor = "crosshair"; ov.style.borderRadius = "10px";
    wrap.append(base, ov); const ctx = ov.getContext("2d"); let sel = null, aspect = 0, drag = null;
    function draw() { ctx.clearRect(0, 0, ov.width, ov.height); if (!sel) return; ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(0, 0, ov.width, ov.height); ctx.clearRect(sel.x, sel.y, sel.w, sel.h); ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(2, ov.width / 320); ctx.strokeRect(sel.x, sel.y, sel.w, sel.h); }
    function pt(e) { const r = ov.getBoundingClientRect(); return { x: (e.clientX - r.left) * (ov.width / r.width), y: (e.clientY - r.top) * (ov.height / r.height) }; }
    ov.addEventListener("pointerdown", e => { ov.setPointerCapture(e.pointerId); const p = pt(e); drag = { x0: p.x, y0: p.y }; });
    ov.addEventListener("pointermove", e => { if (!drag) return; const p = pt(e); let x = Math.min(drag.x0, p.x), y = Math.min(drag.y0, p.y), w = Math.abs(p.x - drag.x0), hh = Math.abs(p.y - drag.y0); if (aspect) hh = w / aspect; x = Math.max(0, x); y = Math.max(0, y); w = Math.min(w, ov.width - x); hh = Math.min(hh, ov.height - y); sel = { x, y, w, h: hh }; draw(); });
    ov.addEventListener("pointerup", () => { drag = null; });
    return { wrap, get: () => (sel && sel.w > 4 && sel.h > 4) ? sel : null, setAspect: a => { aspect = a; }, selectAll: () => { sel = { x: 0, y: 0, w: ov.width, h: ov.height }; draw(); }, reset: () => { sel = null; draw(); } };
  }

  // Generic single-file loader widget: calls cb(bitmap, file) once loaded
  function singleLoader(cb, opt) {
    const host = h("div");
    const dz = dropZone(async fl => { try { const f = fl[0]; const bmp = await loadBmp(f); cb(bmp, f, host); } catch (e) { host.replaceChildren(h("p", { class: "hint warn" }, "⚠ " + e.message)); } }, opt || {});
    host.append(dz.el, dz.picker);
    return host;
  }

  // ===== 1. Compress =====
  function compress() {
    let files = [];
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; }, { multiple: true, icon: "fa-solid fa-compress", text: "Klik / jatuhkan banyak gambar untuk dikompres" });
    const fmt = h("select"); [["image/jpeg", "JPG"], ["image/webp", "WebP"], ["auto", "Sama seperti asal"]].forEach(([v, t]) => fmt.append(h("option", { value: v }, t)));
    const qs = qualitySlider();
    const maxSide = h("input", { class: "txt", type: "number", placeholder: "mis. 1920", min: "100", style: "width:110px" });
    const target = h("input", { class: "txt", type: "number", placeholder: "mis. 200", min: "10", style: "width:100px" });
    const res = results(); const prog = h("p", { class: "hint" });
    async function run() {
      if (!files.length) { toast("Pilih gambar dulu"); return; } res.clear();
      const ms = +maxSide.value || 0, tkb = +target.value || 0;
      for (let i = 0; i < files.length; i++) {
        const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…";
        try {
          const bmp = await loadBmp(f); let w = bmp.width, hh = bmp.height;
          if (ms && Math.max(w, hh) > ms) { const s = ms / Math.max(w, hh); w = Math.round(w * s); hh = Math.round(hh * s); }
          const cv = newCanvas(w, hh); const ctx = cv.getContext("2d"); ctx.imageSmoothingQuality = "high";
          if ((fmt.value === "image/jpeg") || (fmt.value === "auto" && /\.jpe?g$/i.test(f.name))) { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, hh); }
          ctx.drawImage(bmp, 0, 0, w, hh);
          const [type, ext] = fmt.value === "auto" ? outMeta("auto", f.name) : [fmt.value, fmt.value.split("/")[1].replace("jpeg", "jpg")];
          let blob;
          if (tkb && type !== "image/png") { let lo = 0.1, hi = 0.95, best = null; for (let k = 0; k < 7; k++) { const q = (lo + hi) / 2; const b = await blobOf(cv, type, q); if (b.size <= tkb * 1024) { best = b; lo = q; } else { hi = q; } } blob = best || await blobOf(cv, type, 0.1); }
          else blob = await blobOf(cv, type, (+qs.q.value) / 100);
          if (blob.size >= f.size && fmt.value === "auto") { blob = f; } // keep original if bigger
          const pct = f.size ? Math.round((1 - blob.size / f.size) * 100) : 0;
          res.add(baseName(f.name) + "." + ext, blob, kb(f.size) + " → " + kb(blob.size) + (pct > 0 ? " (−" + pct + "%)" : ""));
        } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); }
      }
      prog.textContent = "Selesai."; res.finish("kompres.zip");
    }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kualitas ", qs.v), qs.q), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sisi maks (px)"), maxSide), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Target (KB)"), target)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-compress" }), " Kompres"), prog),
      res.el, h("p", { class: "hint", style: "margin-top:8px" }, "Target KB memakai pencarian kualitas otomatis (JPG/WebP). PNG bersifat lossless — pilih WebP untuk kompres kuat."));
  }

  // ===== 2. Resize =====
  function resize() {
    let files = [];
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; }, { multiple: true, icon: "fa-solid fa-up-right-and-down-left-from-center", text: "Klik / jatuhkan gambar untuk diubah ukurannya" });
    const mode = h("select"); [["px", "Lebar × Tinggi (px)"], ["pct", "Persen (%)"]].forEach(([v, t]) => mode.append(h("option", { value: v }, t)));
    const w = h("input", { class: "txt", type: "number", placeholder: "lebar", min: "1", style: "width:90px" });
    const hh = h("input", { class: "txt", type: "number", placeholder: "tinggi", min: "1", style: "width:90px" });
    const pct = h("input", { class: "txt", type: "number", value: "50", min: "1", max: "400", style: "width:80px" });
    const lock = h("input", { type: "checkbox" }); lock.checked = true;
    const preset = h("select"); [["", "Preset ukuran…"], ["1080x1080", "Instagram 1:1 (1080²)"], ["1080x1350", "Instagram 4:5"], ["1080x1920", "Story/Reels 9:16"], ["1280x720", "YouTube thumb 16:9"], ["820x312", "FB cover"], ["400x400", "Foto profil 400²"], ["640x640", "WhatsApp DP"]].forEach(([v, t]) => preset.append(h("option", { value: v }, t)));
    preset.addEventListener("change", () => { if (!preset.value) return; const [a, b] = preset.value.split("x"); mode.value = "px"; sync(); w.value = a; hh.value = b; lock.checked = false; });
    const fmt = fmtOptions(); const qs = qualitySlider(); const res = results(); const prog = h("p", { class: "hint" });
    const pxRow = h("div", { class: "row" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Lebar"), w), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Tinggi"), hh), h("label", { class: "chk" }, lock, "kunci rasio"));
    const pctRow = h("div", { class: "row" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Persen"), pct));
    function sync() { pxRow.style.display = mode.value === "px" ? "" : "none"; pctRow.style.display = mode.value === "pct" ? "" : "none"; }
    mode.addEventListener("change", sync); sync();
    function target(bw, bh) { if (mode.value === "pct") { const p = (+pct.value || 100) / 100; return [bw * p, bh * p]; } let tw = +w.value || 0, th = +hh.value || 0; if (lock.checked) { if (tw && !th) th = tw * bh / bw; else if (th && !tw) tw = th * bw / bh; else if (tw && th) th = tw * bh / bw; } if (!tw) tw = bw; if (!th) th = bh; return [tw, th]; }
    function stepDown(bmp, tw, th) { let cw = bmp.width, ch = bmp.height; let cv = newCanvas(cw, ch); cv.getContext("2d").drawImage(bmp, 0, 0); while (cw > tw * 2 || ch > th * 2) { cw = Math.max(tw, Math.floor(cw / 2)); ch = Math.max(th, Math.floor(ch / 2)); const n = newCanvas(cw, ch); const c = n.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(cv, 0, 0, cw, ch); cv = n; } const fin = newCanvas(tw, th); const fc = fin.getContext("2d"); fc.imageSmoothingQuality = "high"; fc.drawImage(cv, 0, 0, tw, th); return fin; }
    async function run() {
      if (!files.length) { toast("Pilih gambar dulu"); return; } res.clear();
      for (let i = 0; i < files.length; i++) { const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…";
        try { const bmp = await loadBmp(f); let [tw, th] = target(bmp.width, bmp.height); tw = Math.max(1, Math.round(tw)); th = Math.max(1, Math.round(th)); let cv = stepDown(bmp, tw, th); const [type, ext] = outMeta(fmt.value, f.name); if (type === "image/jpeg") { const flat = newCanvas(tw, th); const fc = flat.getContext("2d"); fc.fillStyle = "#fff"; fc.fillRect(0, 0, tw, th); fc.drawImage(cv, 0, 0); cv = flat; } const blob = await blobOf(cv, type, (+qs.q.value) / 100); res.add(baseName(f.name) + "-" + tw + "x" + th + "." + ext, blob, tw + "×" + th + " · " + kb(blob.size)); } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); } }
      prog.textContent = "Selesai."; res.finish("resize.zip");
    }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Mode"), mode), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Preset"), preset)),
      h("div", { style: "margin-top:10px" }, pxRow, pctRow),
      h("div", { class: "opts", style: "margin-top:10px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kualitas ", qs.v), qs.q)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-expand" }), " Ubah ukuran"), prog), res.el);
  }

  // ===== 3. Crop & shape =====
  function cropShape() {
    const host = h("div", { class: "card" });
    let cur = null, srcName = "gambar";
    const loaderBox = dropZone(async fl => { try { const bmp = await loadBmp(fl[0]); srcName = baseName(fl[0].name); mount(bmp); } catch (e) { toast(e.message); } }, { icon: "fa-solid fa-crop", text: "Klik / jatuhkan gambar untuk dipotong" });
    host.append(loaderBox.el, loaderBox.picker);
    function mount(bmp) {
      const base = newCanvas(bmp.width, bmp.height); base.getContext("2d").drawImage(bmp, 0, 0);
      const sb = selectable(base);
      let modeV = "rect";
      const aspects = [["0", "Bebas"], ["1", "1:1"], ["1.3333", "4:3"], ["1.7778", "16:9"], ["0.5625", "9:16"], ["0.8", "4:5"]];
      const asel = h("select"); aspects.forEach(([v, t]) => asel.append(h("option", { value: v }, t))); asel.addEventListener("change", () => sb.setAspect(+asel.value));
      const radius = h("input", { type: "range", min: "0", max: "50", value: "20", style: "width:140px" }); const rv = h("span", { class: "mono" }, "20%"); radius.addEventListener("input", () => rv.textContent = radius.value + "%");
      const tabs = h("div", { class: "row" });
      const mk = (v, label) => h("button", { class: "btn sm" + (v === "rect" ? " pri" : ""), onclick: function () { modeV = v; [...tabs.children].forEach(x => x.classList.remove("pri")); this.classList.add("pri"); rwrap.style.display = v === "round" ? "" : "none"; awrap.style.display = v === "rect" ? "" : "none"; } }, label);
      tabs.append(mk("rect", "Persegi"), mk("circle", "Lingkaran"), mk("round", "Sudut bulat"));
      const awrap = h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Rasio"), asel);
      const rwrap = h("label", { class: "field", style: "gap:5px;display:none" }, h("span", { class: "lbl" }, "Radius ", rv), radius);
      const out = h("div", { style: "margin-top:12px" });
      function doCrop() {
        let s = sb.get(); if (!s) { if (modeV === "rect") { toast("Seret di gambar untuk memilih area"); return; } s = { x: 0, y: 0, w: base.width, h: base.height }; }
        if (modeV === "circle") { const d = Math.min(s.w, s.h); const cv = newCanvas(d, d); const c = cv.getContext("2d"); c.save(); c.beginPath(); c.arc(d / 2, d / 2, d / 2, 0, Math.PI * 2); c.clip(); c.drawImage(base, s.x + (s.w - d) / 2, s.y + (s.h - d) / 2, d, d, 0, 0, d, d); c.restore(); finish(cv, "png"); }
        else if (modeV === "round") { const cv = newCanvas(s.w, s.h); const c = cv.getContext("2d"); const rad = Math.min(s.w, s.h) * (+radius.value / 100); c.beginPath(); rr(c, 0, 0, s.w, s.h, rad); c.clip(); c.drawImage(base, s.x, s.y, s.w, s.h, 0, 0, s.w, s.h); finish(cv, "png"); }
        else { const cv = newCanvas(s.w, s.h); cv.getContext("2d").drawImage(base, s.x, s.y, s.w, s.h, 0, 0, s.w, s.h); finish(cv, "png"); }
      }
      function rr(c, x, y, w, hh, r) { r = Math.min(r, w / 2, hh / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
      async function finish(cv, ext) { const blob = await blobOf(cv, "image/png"); out.replaceChildren(h("div", { class: "col", style: "gap:8px" }, h("img", { src: URL.createObjectURL(blob), style: "max-width:220px;border-radius:10px;border:1px solid var(--border)" }), h("button", { class: "btn sm pri", style: "align-self:flex-start", onclick: () => download(srcName + "-crop." + ext, blob, "image/png") }, h("i", { class: "fa-solid fa-download" }), " Unduh PNG"))); }
      host.replaceChildren(h("p", { class: "hint", style: "margin:0 0 10px" }, "Seret di gambar untuk memilih area."), sb.wrap, tabs, h("div", { class: "opts", style: "margin-top:10px" }, awrap, rwrap, h("button", { class: "btn pri", onclick: doCrop }, h("i", { class: "fa-solid fa-scissors" }), " Potong"), h("button", { class: "btn", onclick: () => sb.reset() }, "Reset"), h("button", { class: "btn", onclick: () => host.replaceChildren(loaderBox.el, loaderBox.picker) }, "Ganti gambar")), out);
    }
    return host;
  }

  // ===== 4. Rotate & flip =====
  function rotateFlip() {
    let files = [];
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; }, { multiple: true, icon: "fa-solid fa-rotate", text: "Klik / jatuhkan gambar" });
    const rot = h("select"); [["0", "0°"], ["90", "90°"], ["180", "180°"], ["270", "270°"], ["free", "Sudut bebas…"]].forEach(([v, t]) => rot.append(h("option", { value: v }, t)));
    const angle = h("input", { class: "txt", type: "number", value: "0", style: "width:80px" });
    const bg = h("input", { type: "color", value: "#ffffff", style: "width:46px;height:34px;border-radius:8px" });
    const flipH = h("input", { type: "checkbox" }), flipV = h("input", { type: "checkbox" });
    const fmt = fmtOptions(); const res = results(); const prog = h("p", { class: "hint" });
    function render(bmp) {
      let deg = rot.value === "free" ? (+angle.value || 0) : +rot.value; const rad = deg * Math.PI / 180;
      const w = bmp.width, hh = bmp.height; const sin = Math.abs(Math.sin(rad)), cos = Math.abs(Math.cos(rad));
      const cw = Math.round(w * cos + hh * sin), ch = Math.round(w * sin + hh * cos);
      const cv = newCanvas(cw, ch); const c = cv.getContext("2d");
      if (rot.value === "free" && deg % 90 !== 0) { c.fillStyle = bg.value; c.fillRect(0, 0, cw, ch); }
      c.translate(cw / 2, ch / 2); c.rotate(rad); c.scale(flipH.checked ? -1 : 1, flipV.checked ? -1 : 1); c.drawImage(bmp, -w / 2, -hh / 2); return cv;
    }
    async function run() { if (!files.length) { toast("Pilih gambar dulu"); return; } res.clear(); for (let i = 0; i < files.length; i++) { const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…"; try { const bmp = await loadBmp(f); const cv = render(bmp); const [type, ext] = outMeta(fmt.value, f.name); const blob = await blobOf(cv, type, 0.9); res.add(baseName(f.name) + "." + ext, blob, cv.width + "×" + cv.height); } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); } } prog.textContent = "Selesai."; res.finish("putar.zip"); }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Putar"), rot), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sudut bebas"), angle), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Latar"), bg), h("label", { class: "chk" }, flipH, "cermin ↔"), h("label", { class: "chk" }, flipV, "cermin ↕"), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-rotate" }), " Terapkan"), prog), res.el);
  }

  // ===== 5. Filter =====
  function filterTool() {
    let files = [];
    const list = h("p", { class: "hint" });
    const prevWrap = h("div", { class: "io", style: "margin-top:12px;display:none" });
    let firstBmp = null;
    const dz = dropZone(async fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; if (!firstBmp) { try { firstBmp = await loadBmp(files[0]); prevWrap.style.display = ""; updatePreview(); } catch (e) {} } }, { multiple: true, icon: "fa-solid fa-sliders", text: "Klik / jatuhkan gambar" });
    const mk = (lab, min, max, val) => { const r = h("input", { type: "range", min: String(min), max: String(max), value: String(val), style: "width:130px" }); const v = h("span", { class: "mono" }, val + ""); r.addEventListener("input", () => { v.textContent = r.value; updatePreview(); }); return { r, v, lab }; };
    const bright = mk("Kecerahan", 0, 200, 100), contrast = mk("Kontras", 0, 200, 100), sat = mk("Saturasi", 0, 200, 100), hue = mk("Rona", -180, 180, 0), blur = mk("Kabur", 0, 10, 0);
    let gray = false, invert = false;
    function filterStr() { let f = `brightness(${bright.r.value}%) contrast(${contrast.r.value}%) saturate(${sat.r.value}%) hue-rotate(${hue.r.value}deg)`; if (+blur.r.value) f += ` blur(${blur.r.value}px)`; if (gray) f += " grayscale(1)"; if (invert) f += " invert(1)"; return f; }
    const before = h("canvas", { style: "max-width:100%;border-radius:10px;border:1px solid var(--border)" });
    const after = h("canvas", { style: "max-width:100%;border-radius:10px;border:1px solid var(--border)" });
    prevWrap.append(h("div", { class: "col" }, h("span", { class: "lbl" }, "Sebelum"), before), h("div", { class: "col" }, h("span", { class: "lbl" }, "Sesudah"), after));
    function updatePreview() { if (!firstBmp) return; const scale = Math.min(1, 360 / firstBmp.width); const w = Math.round(firstBmp.width * scale), hh = Math.round(firstBmp.height * scale); [before, after].forEach(cv => { cv.width = w; cv.height = hh; }); before.getContext("2d").drawImage(firstBmp, 0, 0, w, hh); const c = after.getContext("2d"); c.filter = filterStr(); c.drawImage(firstBmp, 0, 0, w, hh); c.filter = "none"; }
    const fmt = fmtOptions(); const res = results(); const prog = h("p", { class: "hint" });
    async function run() { if (!files.length) { toast("Pilih gambar dulu"); return; } res.clear(); for (let i = 0; i < files.length; i++) { const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…"; try { const bmp = i === 0 && firstBmp ? firstBmp : await loadBmp(f); const cv = newCanvas(bmp.width, bmp.height); const c = cv.getContext("2d"); c.filter = filterStr(); c.drawImage(bmp, 0, 0); c.filter = "none"; const [type, ext] = outMeta(fmt.value, f.name); const blob = await blobOf(cv, type, 0.9); res.add(baseName(f.name) + "." + ext, blob, kb(blob.size)); } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); } } prog.textContent = "Selesai."; res.finish("filter.zip"); }
    const slider = o => h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, o.lab, " ", o.v), o.r);
    const btnGray = h("button", { class: "btn sm", onclick: function () { gray = !gray; this.classList.toggle("pri", gray); updatePreview(); } }, "Hitam putih");
    const btnInv = h("button", { class: "btn sm", onclick: function () { invert = !invert; this.classList.toggle("pri", invert); updatePreview(); } }, "Balik warna");
    const btnReset = h("button", { class: "btn sm", onclick: () => { bright.r.value = 100; contrast.r.value = 100; sat.r.value = 100; hue.r.value = 0; blur.r.value = 0; [bright, contrast, sat, hue, blur].forEach(o => o.v.textContent = o.r.value); gray = invert = false; btnGray.classList.remove("pri"); btnInv.classList.remove("pri"); updatePreview(); } }, "Reset");
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      prevWrap,
      h("div", { class: "opts", style: "margin-top:12px" }, slider(bright), slider(contrast), slider(sat), slider(hue), slider(blur)),
      h("div", { class: "row", style: "margin-top:10px" }, btnGray, btnInv, btnReset),
      h("div", { class: "opts", style: "margin-top:10px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-wand-magic-sparkles" }), " Terapkan ke semua"), prog), res.el);
  }

  // ===== 6. Blur / pixelate area =====
  function blurArea() {
    const host = h("div", { class: "card" }); let srcName = "gambar";
    const lb = dropZone(async fl => { try { const bmp = await loadBmp(fl[0]); srcName = baseName(fl[0].name); mount(bmp); } catch (e) { toast(e.message); } }, { icon: "fa-solid fa-eye-slash", text: "Klik / jatuhkan gambar lalu seret area" });
    host.append(lb.el, lb.picker);
    function mount(bmp) {
      const base = newCanvas(bmp.width, bmp.height); base.getContext("2d").drawImage(bmp, 0, 0); const sb = selectable(base);
      const modeS = h("select"); [["blur", "Kabur (blur)"], ["pixel", "Pixelate"]].forEach(([v, t]) => modeS.append(h("option", { value: v }, t)));
      const strength = h("input", { type: "range", min: "2", max: "40", value: "12", style: "width:150px" }); const sv = h("span", { class: "mono" }, "12"); strength.addEventListener("input", () => sv.textContent = strength.value);
      const out = h("div", { style: "margin-top:12px" });
      async function apply() { const s = sb.get(); if (!s) { toast("Seret area di gambar dulu"); return; } const cv = newCanvas(base.width, base.height); const c = cv.getContext("2d"); c.drawImage(base, 0, 0); const k = +strength.value; const x = Math.round(s.x), y = Math.round(s.y), w = Math.round(s.w), hh = Math.round(s.h);
        if (modeS.value === "blur") { c.save(); c.beginPath(); c.rect(x, y, w, hh); c.clip(); c.filter = "blur(" + k + "px)"; c.drawImage(base, 0, 0); c.filter = "none"; c.restore(); }
        else { const pw = Math.max(1, Math.round(w / k)), ph = Math.max(1, Math.round(hh / k)); const tmp = newCanvas(pw, ph); const tc = tmp.getContext("2d"); tc.imageSmoothingEnabled = false; tc.drawImage(base, x, y, w, hh, 0, 0, pw, ph); c.imageSmoothingEnabled = false; c.drawImage(tmp, 0, 0, pw, ph, x, y, w, hh); c.imageSmoothingEnabled = true; }
        const blob = await blobOf(cv, "image/png"); out.replaceChildren(h("div", { class: "col", style: "gap:8px" }, h("img", { src: URL.createObjectURL(blob), style: "max-width:260px;border-radius:10px;border:1px solid var(--border)" }), h("button", { class: "btn sm pri", style: "align-self:flex-start", onclick: () => download(srcName + "-blur.png", blob, "image/png") }, h("i", { class: "fa-solid fa-download" }), " Unduh PNG")));
      }
      host.replaceChildren(h("p", { class: "hint", style: "margin:0 0 10px" }, "Seret di gambar untuk pilih area yang disamarkan."), sb.wrap, h("div", { class: "opts", style: "margin-top:10px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Mode"), modeS), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kekuatan ", sv), strength), h("button", { class: "btn pri", onclick: apply }, h("i", { class: "fa-solid fa-eye-slash" }), " Terapkan"), h("button", { class: "btn", onclick: () => sb.reset() }, "Reset"), h("button", { class: "btn", onclick: () => host.replaceChildren(lb.el, lb.picker) }, "Ganti")), out);
    }
    return host;
  }

  // ===== 7. Watermark =====
  function watermark() {
    let files = []; let logo = null;
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; }, { multiple: true, icon: "fa-solid fa-stamp", text: "Klik / jatuhkan foto yang diberi watermark" });
    const typeS = h("select"); [["text", "Teks"], ["logo", "Logo (gambar)"]].forEach(([v, t]) => typeS.append(h("option", { value: v }, t)));
    const text = h("input", { class: "txt", type: "text", value: "© rebornian48", placeholder: "teks watermark" });
    const logoBtn = h("button", { class: "btn sm", onclick: () => logoPick.click() }, h("i", { class: "fa-solid fa-image" }), " Pilih logo");
    const logoPick = h("input", { type: "file", accept: "image/*", style: "display:none" }); logoPick.addEventListener("change", async () => { if (logoPick.files[0]) { try { logo = await loadBmp(logoPick.files[0]); toast("Logo dimuat"); } catch (e) { toast(e.message); } } });
    const pos = h("select"); [["se", "Kanan bawah"], ["sw", "Kiri bawah"], ["ne", "Kanan atas"], ["nw", "Kiri atas"], ["c", "Tengah"], ["tile", "Berulang (tile)"]].forEach(([v, t]) => pos.append(h("option", { value: v }, t)));
    const size = h("input", { type: "range", min: "2", max: "40", value: "12", style: "width:120px" }); const sv = h("span", { class: "mono" }, "12%"); size.addEventListener("input", () => sv.textContent = size.value + "%");
    const opacity = h("input", { type: "range", min: "5", max: "100", value: "50", style: "width:120px" }); const ov = h("span", { class: "mono" }, "50%"); opacity.addEventListener("input", () => ov.textContent = opacity.value + "%");
    const color = h("input", { type: "color", value: "#ffffff", style: "width:46px;height:34px;border-radius:8px" });
    const angle = h("input", { class: "txt", type: "number", value: "0", style: "width:70px" });
    const fmt = fmtOptions(); const res = results(); const prog = h("p", { class: "hint" });
    function place(ctx, W, H, drawFn, mw, mh) { const m = Math.round(Math.min(W, H) * 0.03); const map = { se: [W - mw - m, H - mh - m], sw: [m, H - mh - m], ne: [W - mw - m, m], nw: [m, m], c: [(W - mw) / 2, (H - mh) / 2] }; if (pos.value === "tile") { for (let y = 0; y < H + mh; y += mh * 2) for (let x = 0; x < W + mw; x += mw * 2) drawFn(x, y); } else { const [x, y] = map[pos.value] || map.se; drawFn(x, y); } }
    async function run() { if (!files.length) { toast("Pilih gambar dulu"); return; } if (typeS.value === "logo" && !logo) { toast("Pilih logo dulu"); return; } res.clear();
      for (let i = 0; i < files.length; i++) { const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…"; try { const bmp = await loadBmp(f); const cv = newCanvas(bmp.width, bmp.height); const c = cv.getContext("2d"); c.drawImage(bmp, 0, 0); const W = cv.width, H = cv.height; c.globalAlpha = (+opacity.value) / 100; const rad = (+angle.value || 0) * Math.PI / 180;
        if (typeS.value === "text") { const fs = Math.round(Math.min(W, H) * (+size.value) / 100); c.font = "bold " + fs + "px Plus Jakarta Sans, sans-serif"; c.fillStyle = color.value; c.textBaseline = "top"; const tw = c.measureText(text.value).width, th = fs; place(c, W, H, (x, y) => { c.save(); c.translate(x, y); c.rotate(rad); c.fillText(text.value, 0, 0); c.restore(); }, tw, th); }
        else { const lw = Math.round(W * (+size.value) / 100 * 2); const lh = Math.round(lw * logo.height / logo.width); place(c, W, H, (x, y) => { c.save(); c.translate(x, y); c.rotate(rad); c.drawImage(logo, 0, 0, lw, lh); c.restore(); }, lw, lh); }
        c.globalAlpha = 1; const [type, ext] = outMeta(fmt.value, f.name); const blob = await blobOf(cv, type, 0.9); res.add(baseName(f.name) + "-wm." + ext, blob, kb(blob.size)); } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); } }
      prog.textContent = "Selesai."; res.finish("watermark.zip"); }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Jenis"), typeS), h("label", { class: "field", style: "gap:5px;flex:1;min-width:160px" }, h("span", { class: "lbl" }, "Teks"), text), logoBtn, logoPick),
      h("div", { class: "opts", style: "margin-top:10px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Posisi"), pos), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Ukuran ", sv), size), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Transparan ", ov), opacity), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Warna teks"), color), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sudut"), angle), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-stamp" }), " Beri watermark"), prog), res.el);
  }

  // ===== 8. Add border =====
  function addBorder() {
    let files = [];
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; }, { multiple: true, icon: "fa-solid fa-border-all", text: "Klik / jatuhkan gambar" });
    const thick = h("input", { class: "txt", type: "number", value: "20", min: "0", style: "width:80px" });
    const unit = h("select"); [["px", "px"], ["pct", "%"]].forEach(([v, t]) => unit.append(h("option", { value: v }, t)));
    const color = h("input", { type: "color", value: "#ffffff", style: "width:46px;height:34px;border-radius:8px" });
    const radius = h("input", { class: "txt", type: "number", value: "0", min: "0", style: "width:80px" });
    const fmt = fmtOptions(); const res = results(); const prog = h("p", { class: "hint" });
    async function run() { if (!files.length) { toast("Pilih gambar dulu"); return; } res.clear(); for (let i = 0; i < files.length; i++) { const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…"; try { const bmp = await loadBmp(f); const b = unit.value === "pct" ? Math.round(Math.min(bmp.width, bmp.height) * (+thick.value) / 100) : (+thick.value || 0); const rad = +radius.value || 0; const cv = newCanvas(bmp.width + b * 2, bmp.height + b * 2); const c = cv.getContext("2d"); c.fillStyle = color.value; if (rad) { c.beginPath(); rr(c, 0, 0, cv.width, cv.height, rad + b); c.fill(); } else c.fillRect(0, 0, cv.width, cv.height); if (rad) { c.save(); c.beginPath(); rr(c, b, b, bmp.width, bmp.height, rad); c.clip(); c.drawImage(bmp, b, b); c.restore(); } else c.drawImage(bmp, b, b); const [type, ext] = outMeta(fmt.value, f.name); const blob = await blobOf(cv, type, 0.9); res.add(baseName(f.name) + "-border." + ext, blob, cv.width + "×" + cv.height); } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); } } prog.textContent = "Selesai."; res.finish("border.zip"); }
    function rr(c, x, y, w, hh, r) { r = Math.min(r, w / 2, hh / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Tebal"), thick), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Satuan"), unit), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Warna"), color), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sudut bulat (px)"), radius), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-border-all" }), " Tambah bingkai"), prog), res.el);
  }

  // ===== 9. Join images =====
  function joinImages() {
    let files = [];
    const listEl = h("div", { class: "col", style: "gap:6px" });
    const dz = dropZone(fl => { fl.forEach(f => files.push(f)); render(); }, { multiple: true, icon: "fa-solid fa-object-group", text: "Klik / jatuhkan ≥2 gambar (urutan bisa diatur)" });
    function render() { listEl.replaceChildren(...files.map((f, i) => h("div", { class: "row", style: "justify-content:space-between" }, h("span", { style: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap" }, (i + 1) + ". " + f.name), h("span", { class: "row", style: "gap:4px;flex:0 0 auto" }, h("button", { class: "btn sm", onclick: () => { if (i > 0) { [files[i - 1], files[i]] = [files[i], files[i - 1]]; render(); } } }, "↑"), h("button", { class: "btn sm", onclick: () => { if (i < files.length - 1) { [files[i + 1], files[i]] = [files[i], files[i + 1]]; render(); } } }, "↓"), h("button", { class: "btn sm", onclick: () => { files.splice(i, 1); render(); } }, "×"))))); }
    const dir = h("select"); [["h", "Berdampingan →"], ["v", "Bertumpuk ↓"]].forEach(([v, t]) => dir.append(h("option", { value: v }, t)));
    const gap = h("input", { class: "txt", type: "number", value: "0", min: "0", style: "width:80px" });
    const bg = h("input", { type: "color", value: "#ffffff", style: "width:46px;height:34px;border-radius:8px" });
    const fmt = fmtOptions(); const out = h("div", { style: "margin-top:12px" }); const prog = h("p", { class: "hint" });
    async function run() { if (files.length < 2) { toast("Butuh ≥2 gambar"); return; } prog.textContent = "Menggabung…"; try { const bmps = []; for (const f of files) bmps.push(await loadBmp(f)); const g = +gap.value || 0; let W, H;
      if (dir.value === "h") { H = Math.max(...bmps.map(b => b.height)); W = bmps.reduce((a, b) => a + b.width, 0) + g * (bmps.length - 1); } else { W = Math.max(...bmps.map(b => b.width)); H = bmps.reduce((a, b) => a + b.height, 0) + g * (bmps.length - 1); }
      const cv = newCanvas(W, H); const c = cv.getContext("2d"); c.fillStyle = bg.value; c.fillRect(0, 0, W, H); let o = 0; for (const b of bmps) { if (dir.value === "h") { c.drawImage(b, o, Math.round((H - b.height) / 2)); o += b.width + g; } else { c.drawImage(b, Math.round((W - b.width) / 2), o); o += b.height + g; } }
      const [type, ext] = outMeta(fmt.value, files[0].name); const blob = await blobOf(cv, type, 0.92); out.replaceChildren(h("div", { class: "col", style: "gap:8px" }, h("img", { src: URL.createObjectURL(blob), style: "max-width:100%;border-radius:10px;border:1px solid var(--border)" }), h("button", { class: "btn sm pri", style: "align-self:flex-start", onclick: () => download("gabung." + ext, blob, type) }, h("i", { class: "fa-solid fa-download" }), " Unduh · " + kb(blob.size)))); prog.textContent = ""; } catch (e) { prog.innerHTML = "<span class='warn'>⚠ " + esc(e.message) + "</span>"; } }
    return h("div", { class: "card" }, dz.el, dz.picker, h("div", { style: "margin-top:10px" }, listEl),
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Arah"), dir), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Jarak (px)"), gap), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Latar"), bg), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-object-group" }), " Gabung"), prog), out);
  }

  // ===== 10. Split grid =====
  function splitImage() {
    const host = h("div", { class: "card" }); let srcName = "gambar";
    const lb = dropZone(async fl => { try { const bmp = await loadBmp(fl[0]); srcName = baseName(fl[0].name); mount(bmp); } catch (e) { toast(e.message); } }, { icon: "fa-solid fa-table-cells", text: "Klik / jatuhkan gambar untuk dipecah" });
    host.append(lb.el, lb.picker);
    function mount(bmp) {
      const rows = h("input", { class: "txt", type: "number", value: "3", min: "1", max: "10", style: "width:70px" });
      const cols = h("input", { class: "txt", type: "number", value: "3", min: "1", max: "10", style: "width:70px" });
      const presets = h("div", { class: "row" }, ...[["1×3", 1, 3], ["3×1", 3, 1], ["3×3", 3, 3], ["2×2", 2, 2]].map(([t, r, c]) => h("button", { class: "btn sm", onclick: () => { rows.value = r; cols.value = c; } }, t)));
      const prog = h("p", { class: "hint" });
      async function run() { const R = Math.max(1, +rows.value), C = Math.max(1, +cols.value); const tw = Math.floor(bmp.width / C), th = Math.floor(bmp.height / R); await load("/assets/vendor/jszip.min.js"); const zip = new window.JSZip(); let n = 1; prog.textContent = "Memotong " + (R * C) + " bagian…"; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const cv = newCanvas(tw, th); cv.getContext("2d").drawImage(bmp, c * tw, r * th, tw, th, 0, 0, tw, th); const blob = await blobOf(cv, "image/png"); zip.file(srcName + "-" + String(n).padStart(2, "0") + ".png", blob); n++; } download(srcName + "-grid.zip", await zip.generateAsync({ type: "blob" }), "application/zip"); prog.textContent = "Selesai — " + (R * C) + " potong (ZIP)."; }
      host.replaceChildren(h("p", { class: "hint", style: "margin:0 0 10px" }, "Gambar " + bmp.width + "×" + bmp.height + ". Pilih jumlah baris × kolom."), presets, h("div", { class: "opts", style: "margin-top:10px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Baris"), rows), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kolom"), cols), h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-scissors" }), " Pecah & unduh ZIP"), h("button", { class: "btn", onclick: () => host.replaceChildren(lb.el, lb.picker) }, "Ganti")), prog);
    }
    return host;
  }

  // ===== 11. Remove EXIF =====
  function removeExif() {
    let files = [];
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl); list.textContent = files.length + " berkas"; }, { multiple: true, accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg", icon: "fa-solid fa-location-crosshairs", text: "Klik / jatuhkan foto (JPEG) untuk hapus GPS & metadata" });
    const res = results(); const prog = h("p", { class: "hint" }); const info = h("div", { class: "col", style: "gap:4px;margin-top:8px" });
    function stripJpeg(buf) { const d = new DataView(buf); if (d.getUint16(0) !== 0xFFD8) return null; const keep = [[0, 2]]; let o = 2; while (o < buf.byteLength) { if (d.getUint8(o) !== 0xFF) break; const marker = d.getUint16(o); if (marker === 0xFFDA) { keep.push([o, buf.byteLength - o]); break; } const size = d.getUint16(o + 2); const drop = (marker === 0xFFE1 || marker === 0xFFED || marker === 0xFFEE); if (!drop) keep.push([o, 2 + size]); o += 2 + size; } let len = keep.reduce((a, x) => a + x[1], 0); const r = new Uint8Array(len); let p = 0; for (const [s, l] of keep) { r.set(new Uint8Array(buf, s, l), p); p += l; } return r; }
    function readExif(buf) { // light: detect APP1 + a few tags
      const d = new DataView(buf); if (d.getUint16(0) !== 0xFFD8) return null; let o = 2, app1 = -1, size = 0; while (o < buf.byteLength) { if (d.getUint8(o) !== 0xFF) break; const m = d.getUint16(o); if (m === 0xFFDA) break; size = d.getUint16(o + 2); if (m === 0xFFE1) { app1 = o + 4; break; } o += 2 + size; } if (app1 < 0) return null; if (d.getUint32(app1) !== 0x45786966) return { present: true }; const tiff = app1 + 6; const le = d.getUint16(tiff) === 0x4949; const g16 = p => le ? d.getUint16(p, true) : d.getUint16(p, false); const g32 = p => le ? d.getUint32(p, true) : d.getUint32(p, false); const found = { present: true }; try { let ifd = tiff + g32(tiff + 4); const n = g16(ifd); for (let i = 0; i < n; i++) { const e = ifd + 2 + i * 12; const tag = g16(e); const cnt = g32(e + 4); const vo = cnt > 4 ? tiff + g32(e + 8) : e + 8; const str = () => { let s = ""; for (let k = 0; k < cnt - 1; k++) s += String.fromCharCode(d.getUint8(vo + k)); return s.trim(); }; if (tag === 0x010F) found.make = str(); else if (tag === 0x0110) found.model = str(); else if (tag === 0x0132) found.date = str(); else if (tag === 0x8825) found.gps = true; } } catch (e) {} return found; }
    async function run() { if (!files.length) { toast("Pilih gambar dulu"); return; } res.clear(); info.replaceChildren(); for (let i = 0; i < files.length; i++) { const f = files[i]; prog.textContent = "Memproses " + (i + 1) + "/" + files.length + "…"; try { const buf = await f.arrayBuffer(); if (/jpe?g/i.test(f.type) || /\.jpe?g$/i.test(f.name)) { const ex = readExif(buf); const out = stripJpeg(buf); const blob = new Blob([out], { type: "image/jpeg" }); res.add(baseName(f.name) + "-clean.jpg", blob, kb(f.size) + " → " + kb(blob.size)); if (ex) { const bits = []; if (ex.gps) bits.push("GPS/lokasi"); if (ex.make || ex.model) bits.push("kamera " + [ex.make, ex.model].filter(Boolean).join(" ")); if (ex.date) bits.push("tanggal " + ex.date); info.append(h("p", { class: "hint" }, "• " + f.name + ": dihapus " + (bits.length ? bits.join(", ") : "metadata EXIF"))); } else info.append(h("p", { class: "hint" }, "• " + f.name + ": tak ada EXIF (sudah bersih)")); } else { const bmp = await loadBmp(f); const cv = newCanvas(bmp.width, bmp.height); cv.getContext("2d").drawImage(bmp, 0, 0); const blob = await blobOf(cv, f.type === "image/webp" ? "image/webp" : "image/png", 0.95); res.add(baseName(f.name) + "-clean." + (f.type === "image/webp" ? "webp" : "png"), blob, kb(blob.size)); info.append(h("p", { class: "hint" }, "• " + f.name + ": digambar ulang (metadata hilang)")); } } catch (e) { res.add(f.name, new Blob(), "⚠ " + e.message); } } prog.textContent = "Selesai."; res.finish("tanpa-exif.zip"); }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-eraser" }), " Hapus metadata"), prog), info, res.el,
      h("p", { class: "hint", style: "margin-top:8px" }, "JPEG: segmen EXIF (APP1) dibuang langsung dari byte — kualitas gambar tak berubah."));
  }

  // ===== 12. Color picker from image =====
  function colorPicker() {
    const host = h("div", { class: "card" });
    const lb = dropZone(async fl => { try { const bmp = await loadBmp(fl[0]); mount(bmp); } catch (e) { toast(e.message); } }, { icon: "fa-solid fa-eye-dropper", text: "Klik / jatuhkan gambar lalu klik untuk ambil warna" });
    host.append(lb.el, lb.picker);
    const hex = (r, g, b) => "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
    function mount(bmp) {
      const scale = Math.min(1, 480 / bmp.width); const cv = newCanvas(bmp.width * scale, bmp.height * scale); cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height); cv.style.maxWidth = "100%"; cv.style.cursor = "crosshair"; cv.style.borderRadius = "10px"; cv.style.height = "auto";
      const ctx = cv.getContext("2d"); const picked = h("div", { class: "col", style: "gap:6px;margin-top:10px" });
      cv.addEventListener("click", e => { const r = cv.getBoundingClientRect(); const x = Math.round((e.clientX - r.left) * (cv.width / r.width)), y = Math.round((e.clientY - r.top) * (cv.height / r.height)); const p = ctx.getImageData(x, y, 1, 1).data; const hx = hex(p[0], p[1], p[2]); const rgb = "rgb(" + p[0] + ", " + p[1] + ", " + p[2] + ")"; picked.replaceChildren(h("div", { class: "row", style: "gap:10px;align-items:center" }, h("span", { style: "width:36px;height:36px;border-radius:8px;border:1px solid var(--border);background:" + hx }), h("input", { class: "txt mono", readonly: true, value: hx, style: "width:120px" }), h("input", { class: "txt mono", readonly: true, value: rgb, style: "flex:1" }), h("button", { class: "btn sm", onclick: () => copyText(hx) }, h("i", { class: "fa-regular fa-copy" })))); });
      const palette = h("div", { class: "row", style: "gap:6px;margin-top:10px;flex-wrap:wrap" });
      // dominant palette via coarse quantization
      const sc = newCanvas(Math.min(80, bmp.width), Math.min(80, bmp.height)); sc.getContext("2d").drawImage(bmp, 0, 0, sc.width, sc.height); const data = sc.getContext("2d").getImageData(0, 0, sc.width, sc.height).data; const map = {};
      for (let i = 0; i < data.length; i += 4) { if (data[i + 3] < 128) continue; const key = (data[i] >> 4) + "," + (data[i + 1] >> 4) + "," + (data[i + 2] >> 4); if (!map[key]) map[key] = [0, 0, 0, 0]; map[key][0] += data[i]; map[key][1] += data[i + 1]; map[key][2] += data[i + 2]; map[key][3]++; }
      const top = Object.values(map).sort((a, b) => b[3] - a[3]).slice(0, 8).map(a => hex(Math.round(a[0] / a[3]), Math.round(a[1] / a[3]), Math.round(a[2] / a[3])));
      palette.append(h("span", { class: "lbl", style: "width:100%" }, "Palet dominan"), ...top.map(hx => h("button", { class: "btn sm", style: "padding:4px 8px", onclick: () => copyText(hx), title: hx }, h("span", { style: "display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:middle;margin-right:6px;background:" + hx }), hx)));
      host.replaceChildren(h("p", { class: "hint", style: "margin:0 0 10px" }, "Klik titik di gambar untuk membaca warnanya."), cv, picked, palette, h("button", { class: "btn sm", style: "margin-top:12px", onclick: () => host.replaceChildren(lb.el, lb.picker) }, "Ganti gambar"));
    }
    return host;
  }

  // ===== 13. Favicon =====
  function makeFavicon() {
    const host = h("div", { class: "card" });
    const lb = dropZone(async fl => { try { const bmp = await loadBmp(fl[0]); mount(bmp); } catch (e) { toast(e.message); } }, { icon: "fa-solid fa-icons", text: "Klik / jatuhkan logo/gambar persegi" });
    host.append(lb.el, lb.picker);
    function sq(bmp, size) { const cv = newCanvas(size, size); const c = cv.getContext("2d"); c.imageSmoothingQuality = "high"; const s = Math.min(bmp.width, bmp.height); c.drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, size, size); return cv; }
    function icoFromPngs(pngs) { // pngs: [{size, bytes(Uint8Array)}]
      const n = pngs.length; let body = 6 + n * 16; const parts = []; const header = new DataView(new ArrayBuffer(6 + n * 16)); header.setUint16(0, 0, true); header.setUint16(2, 1, true); header.setUint16(4, n, true); let offset = 6 + n * 16;
      pngs.forEach((p, i) => { const e = 6 + i * 16; header.setUint8(e, p.size >= 256 ? 0 : p.size); header.setUint8(e + 1, p.size >= 256 ? 0 : p.size); header.setUint8(e + 2, 0); header.setUint8(e + 3, 0); header.setUint16(e + 4, 1, true); header.setUint16(e + 6, 32, true); header.setUint32(e + 8, p.bytes.length, true); header.setUint32(e + 12, offset, true); offset += p.bytes.length; });
      const total = offset; const out = new Uint8Array(total); out.set(new Uint8Array(header.buffer), 0); let o = 6 + n * 16; pngs.forEach(p => { out.set(p.bytes, o); o += p.bytes.length; }); return out;
    }
    function mount(bmp) {
      const prog = h("p", { class: "hint" }); const out = h("div", { style: "margin-top:12px" });
      async function run() { prog.textContent = "Membuat…"; await load("/assets/vendor/jszip.min.js"); const zip = new window.JSZip(); const pngBytes = async size => new Uint8Array(await (await blobOf(sq(bmp, size), "image/png")).arrayBuffer());
        const ico = icoFromPngs([{ size: 16, bytes: await pngBytes(16) }, { size: 32, bytes: await pngBytes(32) }, { size: 48, bytes: await pngBytes(48) }]);
        zip.file("favicon.ico", ico);
        for (const s of [180, 192, 512]) zip.file((s === 180 ? "apple-touch-icon" : "icon-" + s) + ".png", await pngBytes(s));
        const html = '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" href="/icon-192.png" sizes="192x192">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">';
        zip.file("snippet.html", html); zip.file("site.webmanifest", JSON.stringify({ icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 2));
        download("favicon.zip", await zip.generateAsync({ type: "blob" }), "application/zip"); prog.textContent = "Selesai — ZIP berisi favicon.ico + PNG 180/192/512 + snippet HTML.";
        out.replaceChildren(h("div", { class: "row", style: "gap:10px;align-items:center" }, ...[16, 32, 48].map(s => { const c = sq(bmp, s); c.style.border = "1px solid var(--border)"; c.style.borderRadius = "4px"; return c; })), h("pre", { class: "preview mono", style: "margin-top:10px;white-space:pre-wrap;font-size:12px" }, html));
      }
      host.replaceChildren(h("p", { class: "hint", style: "margin:0 0 10px" }, "Dari gambar persegi terbaik. Menghasilkan favicon.ico (16/32/48) + PNG 180/192/512 + potongan HTML."), h("div", { class: "row" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-icons" }), " Buat favicon (ZIP)"), h("button", { class: "btn", onclick: () => host.replaceChildren(lb.el, lb.picker) }, "Ganti")), prog, out);
    }
    return host;
  }

  // ===== 14. Mockup frame =====
  function mockupFrame() {
    const host = h("div", { class: "card" });
    const lb = dropZone(async fl => { try { const bmp = await loadBmp(fl[0]); mount(bmp); } catch (e) { toast(e.message); } }, { icon: "fa-solid fa-image", text: "Klik / jatuhkan screenshot/gambar" });
    host.append(lb.el, lb.picker);
    function mount(bmp) {
      const bgType = h("select"); [["grad", "Gradasi"], ["solid", "Warna solid"], ["none", "Transparan"]].forEach(([v, t]) => bgType.append(h("option", { value: v }, t)));
      const c1 = h("input", { type: "color", value: "#c2185b", style: "width:46px;height:34px;border-radius:8px" });
      const c2 = h("input", { type: "color", value: "#ff6b90", style: "width:46px;height:34px;border-radius:8px" });
      const pad = h("input", { type: "range", min: "0", max: "30", value: "12", style: "width:120px" }); const pv = h("span", { class: "mono" }, "12%"); pad.addEventListener("input", () => pv.textContent = pad.value + "%");
      const radius = h("input", { type: "range", min: "0", max: "40", value: "14", style: "width:120px" }); const rv2 = h("span", { class: "mono" }, "14"); radius.addEventListener("input", () => rv2.textContent = radius.value);
      const shadow = h("input", { type: "checkbox" }); shadow.checked = true;
      const frame = h("select"); [["none", "Tanpa bingkai"], ["browser", "Jendela browser"], ["phone", "HP"]].forEach(([v, t]) => frame.append(h("option", { value: v }, t)));
      const out = h("div", { style: "margin-top:12px" });
      function rr(c, x, y, w, hh, r) { r = Math.min(r, w / 2, hh / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
      async function run() {
        const p = Math.round(Math.max(bmp.width, bmp.height) * (+pad.value) / 100); const chrome = frame.value === "browser" ? Math.round(bmp.width * 0.06) : 0; const rad = +radius.value;
        const W = bmp.width + p * 2, H = bmp.height + p * 2 + chrome; const cv = newCanvas(W, H); const c = cv.getContext("2d");
        if (bgType.value === "grad") { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, c1.value); g.addColorStop(1, c2.value); c.fillStyle = g; c.fillRect(0, 0, W, H); } else if (bgType.value === "solid") { c.fillStyle = c1.value; c.fillRect(0, 0, W, H); }
        if (shadow.checked) { c.save(); c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = p * 0.8; c.shadowOffsetY = p * 0.3; c.fillStyle = "#fff"; rr(c, p, p, bmp.width, bmp.height + chrome, rad); c.fill(); c.restore(); }
        c.save(); rr(c, p, p, bmp.width, bmp.height + chrome, rad); c.clip();
        if (frame.value === "browser") { c.fillStyle = "#e9ecef"; c.fillRect(p, p, bmp.width, chrome); c.fillStyle = "#ff5f57"; c.beginPath(); c.arc(p + chrome * 0.4, p + chrome / 2, chrome * 0.12, 0, 7); c.fill(); c.fillStyle = "#febc2e"; c.beginPath(); c.arc(p + chrome * 0.8, p + chrome / 2, chrome * 0.12, 0, 7); c.fill(); c.fillStyle = "#28c840"; c.beginPath(); c.arc(p + chrome * 1.2, p + chrome / 2, chrome * 0.12, 0, 7); c.fill(); c.drawImage(bmp, p, p + chrome); }
        else c.drawImage(bmp, p, p);
        c.restore();
        const blob = await blobOf(cv, bgType.value === "none" ? "image/png" : "image/png"); out.replaceChildren(h("div", { class: "col", style: "gap:8px" }, h("img", { src: URL.createObjectURL(blob), style: "max-width:100%;border-radius:10px;border:1px solid var(--border)" }), h("button", { class: "btn sm pri", style: "align-self:flex-start", onclick: () => download("mockup.png", blob, "image/png") }, h("i", { class: "fa-solid fa-download" }), " Unduh PNG")));
      }
      host.replaceChildren(h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Latar"), bgType), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Warna 1"), c1), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Warna 2"), c2), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Padding ", pv), pad), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sudut ", rv2), radius), h("label", { class: "chk" }, shadow, "bayangan"), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Bingkai"), frame)), h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-wand-magic-sparkles" }), " Buat mockup"), h("button", { class: "btn", onclick: () => host.replaceChildren(lb.el, lb.picker) }, "Ganti")), out);
    }
    return host;
  }

  // ===== 15. Image <-> Base64 =====
  function imageBase64() {
    const toArea = h("textarea", { class: "out mono", readonly: true, style: "min-height:120px" });
    const imgSnip = h("textarea", { class: "out mono", readonly: true, style: "min-height:60px" });
    const cssSnip = h("textarea", { class: "out mono", readonly: true, style: "min-height:60px" });
    const warn = h("p", { class: "hint" });
    const dz = dropZone(fl => { const f = fl[0]; const r = new FileReader(); r.onload = () => { const uri = r.result; toArea.value = uri; imgSnip.value = '<img src="' + uri.slice(0, 48) + '…" alt="">'; cssSnip.value = "background-image:url('" + uri.slice(0, 48) + "…');"; imgSnip.value = '<img src="' + uri + '" alt="">'; cssSnip.value = "background-image:url(" + uri + ");"; warn.textContent = f.size > 102400 ? "⚠ Gambar " + kb(f.size) + " → data URI ±" + kb(uri.length) + " (lebih besar ~33%)." : ""; }; r.readAsDataURL(f); }, { icon: "fa-solid fa-file-code", text: "Jatuhkan gambar → data URI" });
    // decode side
    const inB64 = h("textarea", { class: "mono", placeholder: "Tempel data URI atau Base64 di sini…", style: "min-height:100px" });
    const prev = h("div", { class: "preview", style: "min-height:120px;display:grid;place-items:center" });
    function decode() { let v = inB64.value.trim(); if (!v) { prev.replaceChildren(); return; } let uri = v; if (!/^data:/.test(v)) { const sig = v.slice(0, 8); let mime = "image/png"; if (/^\/9j\//.test(v)) mime = "image/jpeg"; else if (/^R0lGOD/.test(v)) mime = "image/gif"; else if (/^UklGR/.test(v)) mime = "image/webp"; uri = "data:" + mime + ";base64," + v.replace(/\s/g, ""); } const img = h("img", { src: uri, style: "max-width:100%;max-height:260px;border-radius:8px" }); const dl = h("button", { class: "btn sm pri", style: "margin-top:8px", onclick: () => { fetch(uri).then(r => r.blob()).then(b => download("gambar." + ((uri.match(/data:image\/(\w+)/) || [])[1] || "png").replace("jpeg", "jpg"), b)); } }, h("i", { class: "fa-solid fa-download" }), " Unduh"); img.onerror = () => prev.replaceChildren(h("p", { class: "hint warn" }, "Base64 tidak valid.")); img.onload = () => prev.replaceChildren(h("div", { class: "col", style: "gap:6px;place-items:center" }, img, dl)); }
    inB64.addEventListener("input", debounce(decode, 300));
    return h("div", { class: "card" },
      h("div", { class: "io" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Gambar → Base64"), dz.el, dz.picker, h("span", { class: "lbl", style: "margin-top:8px" }, "Data URI"), toArea, h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => copyText(toArea.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin URI"), h("button", { class: "btn sm", onclick: () => copyText(imgSnip.value) }, "<img>"), h("button", { class: "btn sm", onclick: () => copyText(cssSnip.value) }, "CSS")), warn),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Base64 → Gambar"), inB64, prev)));
  }

  Suite.start({
    app: "Gambar",
    title: ["Alat", "Gambar"],
    lead: "Alat gambar lengkap yang jalan di browser — <b>tanpa unggah</b>: kompres, ubah ukuran, potong, filter, watermark, dan lainnya.",
    search: "Cari alat… (mis. kompres, crop, watermark)",
    docTitle: "Gambar — rebornian48",
    groups: [
      { g: "Ukuran & kualitas", items: [
        { slug: "kompres", name: "Kompres Gambar", icon: "fa-solid fa-compress", desc: "Perkecil ukuran file (kualitas / target KB), banyak file + ZIP.", kw: "compress kompres ukuran jpg webp", build: compress },
        { slug: "ubah-ukuran", name: "Ubah Ukuran", icon: "fa-solid fa-expand", desc: "Resize px/persen, kunci rasio, preset IG/WA/YouTube.", kw: "resize ubah ukuran dimensi", build: resize },
        { slug: "potong", name: "Potong & Bentuk", icon: "fa-solid fa-crop", desc: "Potong (rasio), lingkaran, atau sudut bulat.", kw: "crop potong lingkaran circle rounded sudut", build: cropShape },
      ] },
      { g: "Edit & efek", items: [
        { slug: "putar-cermin", name: "Putar & Cermin", icon: "fa-solid fa-rotate", desc: "Putar 90/180/270 atau sudut bebas, cermin ↔ ↕, batch.", kw: "rotate flip putar cermin", build: rotateFlip },
        { slug: "filter", name: "Filter Gambar", icon: "fa-solid fa-sliders", desc: "Kecerahan, kontras, saturasi, rona + hitam-putih / balik warna.", kw: "filter brightness contrast grayscale invert adjust", build: filterTool },
        { slug: "blur", name: "Blur / Pixelate Area", icon: "fa-solid fa-eye-slash", desc: "Samarkan area tertentu (blur atau pixelate).", kw: "blur pixelate sensor sensor sembunyikan", build: blurArea },
        { slug: "watermark", name: "Watermark", icon: "fa-solid fa-stamp", desc: "Teks/logo, 9 posisi atau tile, transparansi, sudut, batch.", kw: "watermark teks logo cap", build: watermark },
        { slug: "bingkai", name: "Tambah Bingkai", icon: "fa-solid fa-border-all", desc: "Bingkai warna, tebal px/%, sudut bulat opsional.", kw: "border bingkai frame", build: addBorder },
      ] },
      { g: "Susun", items: [
        { slug: "gabung", name: "Gabung Gambar", icon: "fa-solid fa-object-group", desc: "Berdampingan / bertumpuk, jarak, warna latar.", kw: "join merge gabung collage", build: joinImages },
        { slug: "pecah-grid", name: "Pecah jadi Grid", icon: "fa-solid fa-table-cells", desc: "Potong jadi baris × kolom (carousel/feed IG) → ZIP.", kw: "split grid pecah carousel instagram", build: splitImage },
        { slug: "mockup", name: "Bingkai Mockup", icon: "fa-solid fa-image", desc: "Latar gradasi, padding, bayangan, bingkai browser/HP.", kw: "mockup frame screenshot shadow", build: mockupFrame },
      ] },
      { g: "Warna, data & lainnya", items: [
        { slug: "hapus-exif", name: "Hapus Data EXIF", icon: "fa-solid fa-location-crosshairs", desc: "Buang GPS & info kamera dari JPEG (tanpa encode ulang).", kw: "exif metadata gps privasi hapus", build: removeExif },
        { slug: "ambil-warna", name: "Ambil Warna & Palet", icon: "fa-solid fa-eye-dropper", desc: "Klik foto ambil warna (HEX/RGB) + palet dominan.", kw: "color picker eyedropper palet warna", build: colorPicker },
        { slug: "favicon", name: "Buat Favicon", icon: "fa-solid fa-icons", desc: "favicon.ico (16/32/48) + PNG 180/192/512 + snippet HTML.", kw: "favicon ico icon apple touch", build: makeFavicon },
        { slug: "base64", name: "Gambar ⇄ Base64", icon: "fa-solid fa-file-code", desc: "Gambar → data URI (+<img>/CSS) dan Base64 → gambar.", kw: "base64 data uri gambar encode decode", build: imageBase64 },
      ] },
    ],
  });
})();
