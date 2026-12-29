/* Konverter — definisi alat. Memakai kerangka /assets/suite.js (window.Suite). */
(function () {
  "use strict";
  const { h, debounce, toast, copyText, download, esc, load, chkInline, numInline, selInline } = Suite;

  const kb = n => n < 1024 ? n + " B" : n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(2) + " MB";
  const baseName = n => (n || "gambar").replace(/\.[^.]+$/, "");

  // Reusable drop zone
  function dropZone(onFiles, opt) {
    opt = opt || {};
    const picker = h("input", { type: "file", style: "display:none" });
    if (opt.multiple) picker.multiple = true;
    if (opt.accept) picker.accept = opt.accept;
    const el = h("div", { class: "preview", style: "display:grid;place-items:center;min-height:140px;cursor:pointer;text-align:center" },
      h("div", null, h("i", { class: (opt.icon || "fa-solid fa-image") + "", style: "font-size:30px;color:var(--muted)" }), h("p", { class: "hint", style: "margin:8px 0 0" }, opt.text || "Klik / jatuhkan / tempel berkas")));
    el.addEventListener("click", () => picker.click());
    picker.addEventListener("change", () => { if (picker.files.length) onFiles([...picker.files]); picker.value = ""; });
    el.addEventListener("dragover", e => { e.preventDefault(); el.style.borderColor = "var(--accent)"; });
    el.addEventListener("dragleave", () => el.style.borderColor = "");
    el.addEventListener("drop", e => { e.preventDefault(); el.style.borderColor = ""; if (e.dataTransfer.files.length) onFiles([...e.dataTransfer.files]); });
    return { el, picker };
  }

  // Load an image file to an HTMLImageElement, converting HEIC first
  const isHeic = f => /image\/hei[cf]/.test(f.type) || /\.hei[cf]$/i.test(f.name || "");
  const isSvg = f => f.type === "image/svg+xml" || /\.svg$/i.test(f.name || "");
  async function fileToImage(f) {
    let blob = f;
    if (isHeic(f)) { await load("/assets/vendor/heic2any.min.js"); let out = await window.heic2any({ blob: f, toType: "image/png" }); blob = Array.isArray(out) ? out[0] : out; }
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error("Tidak bisa membaca " + (f.name || "berkas") + " (format mungkin tak didukung browser).")); img.src = url; });
      return img;
    } finally { /* keep url alive until drawn; revoke by caller via img.src */ }
  }

  // ===== 1. Image converter =====
  function imageConverter() {
    let files = [];
    const results = h("div", { class: "col", style: "gap:8px" });
    const list = h("div", { class: "hint", style: "margin-top:8px" });
    const dz = dropZone(add, { multiple: true, accept: "image/*,.heic,.heif,.avif", icon: "fa-solid fa-images", text: "Klik / jatuhkan banyak gambar (HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG)" });
    function add(fl) { files = files.concat(fl.filter(f => /^image\//.test(f.type) || isHeic(f) || isSvg(f) || /\.(avif|bmp|gif)$/i.test(f.name || ""))); renderList(); }
    function renderList() { list.textContent = files.length ? files.length + " berkas dipilih" : ""; }

    const fmt = h("select"); [["image/jpeg", "JPG"], ["image/png", "PNG"], ["image/webp", "WebP"]].forEach(([v, t]) => fmt.append(h("option", { value: v }, t)));
    const quality = h("input", { type: "range", min: "10", max: "100", value: "85", style: "width:140px" });
    const qv = h("span", { class: "mono" }, "85%");
    quality.addEventListener("input", () => qv.textContent = quality.value + "%");
    const bg = h("input", { type: "color", value: "#ffffff", style: "width:46px;height:34px;border-radius:8px" });
    const svgScale = h("input", { class: "txt", type: "number", value: "2", min: "1", max: "8", step: "1", style: "width:70px" });
    const prog = h("p", { class: "hint" });
    let zipBlobs = [];

    async function run() {
      if (!files.length) { toast("Pilih gambar dulu"); return; }
      results.replaceChildren(); zipBlobs = []; const opt = { fmt: fmt.value, q: (+quality.value) / 100, bg: bg.value, svgScale: Math.max(1, +svgScale.value || 1) };
      const ext = opt.fmt.split("/")[1].replace("jpeg", "jpg");
      let done = 0;
      for (const f of files) {
        prog.textContent = "Memproses " + (done + 1) + "/" + files.length + "…";
        try {
          const img = await fileToImage(f);
          let w = img.naturalWidth || img.width || 512, hh = img.naturalHeight || img.height || 512;
          if (isSvg(f)) { w = Math.round(w * opt.svgScale); hh = Math.round(hh * opt.svgScale); }
          const cv = document.createElement("canvas"); cv.width = w; cv.height = hh; const ctx = cv.getContext("2d");
          if (opt.fmt === "image/jpeg") { ctx.fillStyle = opt.bg; ctx.fillRect(0, 0, w, hh); }
          ctx.drawImage(img, 0, 0, w, hh);
          const blob = await new Promise(res => cv.toBlob(res, opt.fmt, opt.fmt === "image/png" ? undefined : opt.q));
          if (img.src) URL.revokeObjectURL(img.src);
          if (!blob) throw new Error("Encode gagal (format tujuan mungkin tak didukung).");
          const name = baseName(f.name) + "." + ext; zipBlobs.push([name, blob]);
          const thumb = URL.createObjectURL(blob);
          results.append(h("div", { class: "row", style: "justify-content:space-between;align-items:center" },
            h("span", { style: "display:flex;align-items:center;gap:10px;min-width:0" }, h("img", { src: thumb, style: "width:42px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border)" }), h("span", { style: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap" }, name)),
            h("span", { class: "row", style: "gap:8px;flex:0 0 auto" }, h("span", { class: "hint" }, w + "×" + hh + " · " + kb(blob.size)), h("button", { class: "btn sm", onclick: () => download(name, blob) }, h("i", { class: "fa-solid fa-download" })))));
        } catch (e) { results.append(h("div", { class: "row" }, h("span", { class: "hint warn" }, "⚠ " + (f.name || "berkas") + ": " + e.message))); }
        done++;
      }
      prog.textContent = "Selesai: " + zipBlobs.length + "/" + files.length + " berhasil.";
      if (zipBlobs.length > 1) results.append(h("button", { class: "btn pri", style: "margin-top:6px", onclick: dlZip }, h("i", { class: "fa-solid fa-file-zipper" }), " Unduh semua (ZIP)"));
    }
    async function dlZip() { await load("/assets/vendor/jszip.min.js"); const zip = new window.JSZip(); zipBlobs.forEach(([n, b]) => zip.file(n, b)); const blob = await zip.generateAsync({ type: "blob" }); download("gambar-konversi.zip", blob, "application/zip"); }

    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" },
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format tujuan"), fmt),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kualitas ", qv), quality),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Latar (→JPG)"), bg),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Skala SVG"), svgScale)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-wand-magic-sparkles" }), " Konversi"), prog),
      h("div", { style: "margin-top:12px" }, results),
      h("p", { class: "hint", style: "margin-top:10px" }, "GIF hanya frame pertama. AVIF perlu dukungan browser. Transparansi dijaga untuk PNG & WebP."));
  }

  // ===== 2. Image to PDF =====
  function imageToPdf() {
    let items = []; // {file}
    const listEl = h("div", { class: "col", style: "gap:6px" });
    const dz = dropZone(add, { multiple: true, accept: "image/*,.heic,.heif", icon: "fa-solid fa-file-image", text: "Klik / jatuhkan gambar (urutan bisa diatur)" });
    function add(fl) { fl.filter(f => /^image\//.test(f.type) || isHeic(f)).forEach(f => items.push({ file: f })); render(); }
    function render() {
      listEl.replaceChildren(...items.map((it, i) => h("div", { class: "row", style: "justify-content:space-between;align-items:center" },
        h("span", { style: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap" }, (i + 1) + ". " + it.file.name),
        h("span", { class: "row", style: "gap:4px;flex:0 0 auto" },
          h("button", { class: "btn sm", onclick: () => { if (i > 0) { [items[i - 1], items[i]] = [items[i], items[i - 1]]; render(); } } }, "↑"),
          h("button", { class: "btn sm", onclick: () => { if (i < items.length - 1) { [items[i + 1], items[i]] = [items[i], items[i + 1]]; render(); } } }, "↓"),
          h("button", { class: "btn sm", onclick: () => { items.splice(i, 1); render(); } }, "×")))));
    }
    const pageSize = h("select"); [["fit", "Sesuai gambar"], ["a4", "A4"], ["letter", "Letter"]].forEach(([v, t]) => pageSize.append(h("option", { value: v }, t)));
    const orient = h("select"); [["potrait", "Potret"], ["landscape", "Lanskap"]].forEach(([v, t]) => orient.append(h("option", { value: v }, t)));
    const margin = h("input", { class: "txt", type: "number", value: "0", min: "0", max: "200", style: "width:80px" });
    const status = h("p", { class: "hint" });
    const SIZES = { a4: [595.28, 841.89], letter: [612, 792] };

    async function run() {
      if (!items.length) { toast("Tambahkan gambar dulu"); return; }
      status.textContent = "Membuat PDF…";
      await load("/assets/vendor/pdf-lib.min.js");
      const { PDFDocument } = window.PDFLib; const doc = await PDFDocument.create();
      const m = Math.max(0, +margin.value || 0);
      try {
        for (const it of items) {
          const f = it.file; let bytes, type;
          if (/image\/jpe?g/.test(f.type)) { bytes = await f.arrayBuffer(); type = "jpg"; }
          else if (f.type === "image/png") { bytes = await f.arrayBuffer(); type = "png"; }
          else { const img = await fileToImage(f); const cv = document.createElement("canvas"); cv.width = img.naturalWidth || img.width; cv.height = img.naturalHeight || img.height; cv.getContext("2d").drawImage(img, 0, 0); const blob = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.92)); bytes = await blob.arrayBuffer(); type = "jpg"; if (img.src) URL.revokeObjectURL(img.src); }
          const emb = type === "png" ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
          let pw, ph;
          if (pageSize.value === "fit") { pw = emb.width + m * 2; ph = emb.height + m * 2; }
          else { let [a, b] = SIZES[pageSize.value]; if (orient.value === "landscape") [a, b] = [b, a]; pw = a; ph = b; }
          const page = doc.addPage([pw, ph]);
          const availW = pw - m * 2, availH = ph - m * 2; const sc = Math.min(availW / emb.width, availH / emb.height, 1) || 1;
          const dw = emb.width * sc, dh = emb.height * sc;
          page.drawImage(emb, { x: (pw - dw) / 2, y: (ph - dh) / 2, width: dw, height: dh });
        }
        const out = await doc.save();
        const blob = new Blob([out], { type: "application/pdf" });
        status.replaceChildren(h("span", null, "PDF siap — " + items.length + " halaman · " + kb(blob.size) + " "), h("button", { class: "btn sm pri", onclick: () => download("gambar.pdf", blob, "application/pdf") }, h("i", { class: "fa-solid fa-download" }), " Unduh PDF"));
      } catch (e) { status.innerHTML = "<span class='warn'>⚠ " + esc(e.message) + "</span>"; }
    }
    return h("div", { class: "card" }, dz.el, dz.picker, h("div", { style: "margin-top:10px" }, listEl),
      h("div", { class: "opts", style: "margin-top:12px" },
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Ukuran halaman"), pageSize),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Orientasi"), orient),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Margin (pt)"), margin)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-file-pdf" }), " Buat PDF"), status),
      h("p", { class: "hint", style: "margin-top:10px" }, "Satu gambar per halaman. JPG/PNG langsung disematkan; format lain dikonversi ke JPG dulu."));
  }

  // ===== 3. PDF to image =====
  function pdfToImage() {
    let pdfFile = null;
    const results = h("div", { class: "col", style: "gap:8px" });
    const info = h("p", { class: "hint" });
    const dz = dropZone(fl => { pdfFile = fl.find(f => f.type === "application/pdf" || /\.pdf$/i.test(f.name)); info.textContent = pdfFile ? pdfFile.name : "Bukan berkas PDF."; }, { accept: ".pdf,application/pdf", icon: "fa-solid fa-file-pdf", text: "Klik / jatuhkan berkas PDF" });
    const fmt = h("select"); [["image/jpeg", "JPG"], ["image/png", "PNG"], ["image/webp", "WebP"]].forEach(([v, t]) => fmt.append(h("option", { value: v }, t)));
    const dpi = h("select"); [["150", "150 dpi"], ["72", "72 dpi (layar)"], ["300", "300 dpi (cetak)"]].forEach(([v, t]) => dpi.append(h("option", { value: v }, t)));
    const quality = h("input", { type: "range", min: "10", max: "100", value: "90", style: "width:120px" });
    const qv = h("span", { class: "mono" }, "90%"); quality.addEventListener("input", () => qv.textContent = quality.value + "%");
    const pages = h("input", { class: "txt", type: "text", placeholder: "semua, mis. 1-3,5", style: "width:140px" });
    const prog = h("p", { class: "hint" });
    let outBlobs = [];

    function parsePages(spec, total) { spec = (spec || "").trim(); if (!spec) return Array.from({ length: total }, (_, i) => i + 1); const set = new Set(); spec.split(",").forEach(part => { part = part.trim(); const m = part.match(/^(\d+)\s*-\s*(\d+)$/); if (m) { for (let i = +m[1]; i <= +m[2]; i++) if (i >= 1 && i <= total) set.add(i); } else if (/^\d+$/.test(part)) { const n = +part; if (n >= 1 && n <= total) set.add(n); } }); return [...set].sort((a, b) => a - b); }

    async function run() {
      if (!pdfFile) { toast("Pilih PDF dulu"); return; }
      results.replaceChildren(); outBlobs = []; prog.textContent = "Memuat PDF…";
      await load("/assets/vendor/pdf.min.js");
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "/assets/vendor/pdf.worker.min.js";
      try {
        const data = await pdfFile.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data }).promise;
        const list = parsePages(pages.value, pdf.numPages);
        const scale = (+dpi.value) / 72, ext = fmt.value.split("/")[1].replace("jpeg", "jpg"), q = (+quality.value) / 100;
        for (let idx = 0; idx < list.length; idx++) {
          const n = list[idx]; prog.textContent = "Render halaman " + (idx + 1) + "/" + list.length + "…";
          const page = await pdf.getPage(n); const vp = page.getViewport({ scale });
          const cv = document.createElement("canvas"); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
          const ctx = cv.getContext("2d"); if (fmt.value === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height); }
          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          const blob = await new Promise(res => cv.toBlob(res, fmt.value, fmt.value === "image/png" ? undefined : q));
          const name = baseName(pdfFile.name) + "-hal" + n + "." + ext; outBlobs.push([name, blob]);
          const thumb = URL.createObjectURL(blob);
          results.append(h("div", { class: "row", style: "justify-content:space-between;align-items:center" },
            h("span", { style: "display:flex;align-items:center;gap:10px;min-width:0" }, h("img", { src: thumb, style: "width:42px;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--border)" }), h("span", null, "Halaman " + n)),
            h("span", { class: "row", style: "gap:8px;flex:0 0 auto" }, h("span", { class: "hint" }, cv.width + "×" + cv.height + " · " + kb(blob.size)), h("button", { class: "btn sm", onclick: () => download(name, blob) }, h("i", { class: "fa-solid fa-download" })))));
        }
        prog.textContent = "Selesai: " + outBlobs.length + " gambar.";
        if (outBlobs.length > 1) results.append(h("button", { class: "btn pri", style: "margin-top:6px", onclick: dlZip }, h("i", { class: "fa-solid fa-file-zipper" }), " Unduh semua (ZIP)"));
      } catch (e) { prog.innerHTML = "<span class='warn'>⚠ " + esc(e.message) + "</span>"; }
    }
    async function dlZip() { await load("/assets/vendor/jszip.min.js"); const zip = new window.JSZip(); outBlobs.forEach(([n, b]) => zip.file(n, b)); const blob = await zip.generateAsync({ type: "blob" }); download(baseName(pdfFile.name) + "-gambar.zip", blob, "application/zip"); }

    return h("div", { class: "card" }, dz.el, dz.picker, info,
      h("div", { class: "opts", style: "margin-top:12px" },
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Resolusi"), dpi),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kualitas ", qv), quality),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Halaman"), pages)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-images" }), " Ubah ke gambar"), prog),
      h("div", { style: "margin-top:12px" }, results));
  }

  // ===== Shared media (ffmpeg) helpers =====
  const extOf = f => ((f.name || "").match(/\.([a-z0-9]+)$/i) || [])[1] || "bin";
  function progUI() {
    const fill = h("div", { style: "height:100%;width:0;background:var(--accent);transition:width .2s" });
    const bar = h("div", { style: "height:8px;background:var(--surface-2);border:1px solid var(--border);border-radius:6px;overflow:hidden;display:none;margin-top:10px" }, fill);
    const status = h("p", { class: "hint", style: "margin-top:8px" });
    const logp = h("p", { class: "hint mono", style: "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.65;margin-top:4px" });
    return { bar, status, logp,
      start(m) { bar.style.display = ""; fill.style.width = "0"; status.textContent = m || "Memproses…"; },
      prog(f) { if (f >= 0 && f <= 1) fill.style.width = Math.round(f * 100) + "%"; },
      done(m) { fill.style.width = "100%"; status.textContent = m; setTimeout(() => { bar.style.display = "none"; }, 800); },
      fail(m) { bar.style.display = "none"; status.innerHTML = "<span class='warn'>⚠ " + esc(m) + "</span>"; },
      log(m) { logp.textContent = m; } };
  }
  const ffBtnNote = h("p", { class: "hint", style: "margin-top:10px" }, "Pertama kali dipakai, mesin ffmpeg (~31 MB) diunduh sekali lalu di-cache. Semua proses tetap di browser — berkas tidak diunggah.");

  // ===== 4. Video to MP4 =====
  function videoToMp4() {
    let file = null;
    const info = h("p", { class: "hint" });
    const dz = dropZone(fl => { file = fl.find(f => /^video\//.test(f.type) || /\.(mov|webm|mkv|avi|gif|m4v|flv|wmv|mp4)$/i.test(f.name)); info.textContent = file ? file.name : "Bukan berkas video."; }, { accept: "video/*,.mkv,.mov,.avi", icon: "fa-solid fa-film", text: "Klik / jatuhkan berkas video (MOV, WebM, MKV, AVI, …)" });
    const crf = h("select"); [["23", "Sedang (seimbang)"], ["18", "Tinggi (file besar)"], ["28", "Hemat (file kecil)"]].forEach(([v, t]) => crf.append(h("option", { value: v }, t)));
    const maxh = h("select"); [["0", "Ukuran asli"], ["1080", "maks 1080p"], ["720", "maks 720p"], ["480", "maks 480p"]].forEach(([v, t]) => maxh.append(h("option", { value: v }, t)));
    const ui = progUI(); const outWrap = h("div", { style: "margin-top:10px" });
    async function run() {
      if (!file) { toast("Pilih video dulu"); return; }
      outWrap.replaceChildren(); ui.start("Menyiapkan…");
      try {
        await load("/assets/ffmpeg.js");
        const inName = "input." + extOf(file);
        const data = await window.RFFmpeg.fetchFile(file);
        const args = ["-i", inName, "-c:v", "libx264", "-preset", "veryfast", "-crf", crf.value, "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "128k"];
        if (+maxh.value) args.push("-vf", "scale=-2:'min(" + maxh.value + "\\,ih)'");
        args.push("out.mp4");
        const out = await window.RFFmpeg.convert({ writes: [[inName, data]], args, outName: "out.mp4", onStatus: m => ui.start(m), onProgress: f => { ui.prog(f); ui.status && (ui.bar.style.display = ""); }, onLog: m => ui.log(m) });
        const blob = new Blob([out], { type: "video/mp4" });
        ui.done("Selesai · " + kb(blob.size));
        outWrap.append(h("div", { class: "row", style: "justify-content:space-between;align-items:center" }, h("span", null, baseName(file.name) + ".mp4"), h("button", { class: "btn sm pri", onclick: () => download(baseName(file.name) + ".mp4", blob, "video/mp4") }, h("i", { class: "fa-solid fa-download" }), " Unduh")));
      } catch (e) { ui.fail(e.message); }
    }
    return h("div", { class: "card" }, dz.el, dz.picker, info,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kualitas"), crf), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Resolusi maks"), maxh)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-film" }), " Ubah ke MP4")),
      ui.bar, ui.status, ui.logp, outWrap, ffBtnNote.cloneNode(true));
  }

  // ===== 5. Audio converter =====
  function audioConverter() {
    let files = [];
    const list = h("p", { class: "hint" });
    const dz = dropZone(fl => { files = files.concat(fl.filter(f => /^audio\//.test(f.type) || /\.(mp3|wav|ogg|m4a|flac|aac|opus|wma|aiff?)$/i.test(f.name))); list.textContent = files.length + " berkas"; }, { multiple: true, accept: "audio/*,.m4a,.flac,.opus", icon: "fa-solid fa-music", text: "Klik / jatuhkan berkas audio (banyak sekaligus)" });
    const fmt = h("select"); [["mp3", "MP3"], ["wav", "WAV"], ["ogg", "OGG"], ["m4a", "M4A (AAC)"], ["flac", "FLAC"]].forEach(([v, t]) => fmt.append(h("option", { value: v }, t)));
    const br = h("select"); [["192k", "192 kbps"], ["320k", "320 kbps"], ["128k", "128 kbps"], ["96k", "96 kbps"]].forEach(([v, t]) => br.append(h("option", { value: v }, t)));
    const sr = h("select"); [["0", "Sample rate asli"], ["44100", "44.1 kHz"], ["48000", "48 kHz"], ["22050", "22.05 kHz"]].forEach(([v, t]) => sr.append(h("option", { value: v }, t)));
    const ch = h("select"); [["0", "Channel asli"], ["2", "Stereo"], ["1", "Mono"]].forEach(([v, t]) => ch.append(h("option", { value: v }, t)));
    const ui = progUI(); const outWrap = h("div", { class: "col", style: "gap:6px;margin-top:10px" }); let outBlobs = [];
    function argsFor(f, inName) {
      const a = ["-i", inName, "-vn"]; const t = fmt.value;
      if (t === "mp3") a.push("-c:a", "libmp3lame", "-b:a", br.value);
      else if (t === "ogg") a.push("-c:a", "libvorbis", "-b:a", br.value);
      else if (t === "m4a") a.push("-c:a", "aac", "-b:a", br.value);
      else if (t === "flac") a.push("-c:a", "flac");
      else a.push("-c:a", "pcm_s16le");
      if (+sr.value) a.push("-ar", sr.value);
      if (+ch.value) a.push("-ac", ch.value);
      a.push("out." + t); return a;
    }
    async function run() {
      if (!files.length) { toast("Pilih audio dulu"); return; }
      outWrap.replaceChildren(); outBlobs = []; ui.start("Menyiapkan…");
      try {
        await load("/assets/ffmpeg.js");
        const t = fmt.value, mime = { mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", m4a: "audio/mp4", flac: "audio/flac" }[t];
        for (let i = 0; i < files.length; i++) {
          const f = files[i]; ui.start("Memproses " + (i + 1) + "/" + files.length + "…");
          const inName = "input." + extOf(f); const data = await window.RFFmpeg.fetchFile(f);
          const out = await window.RFFmpeg.convert({ writes: [[inName, data]], args: argsFor(f, inName), outName: "out." + t, onProgress: fr => ui.prog(fr), onLog: m => ui.log(m) });
          const blob = new Blob([out], { type: mime }); const name = baseName(f.name) + "." + t; outBlobs.push([name, blob]);
          outWrap.append(h("div", { class: "row", style: "justify-content:space-between;align-items:center" }, h("span", null, name), h("span", { class: "row", style: "gap:8px" }, h("span", { class: "hint" }, kb(blob.size)), h("button", { class: "btn sm", onclick: () => download(name, blob, mime) }, h("i", { class: "fa-solid fa-download" })))));
        }
        ui.done("Selesai: " + outBlobs.length + "/" + files.length + " berkas.");
        if (outBlobs.length > 1) outWrap.append(h("button", { class: "btn pri", onclick: dlZip }, h("i", { class: "fa-solid fa-file-zipper" }), " Unduh semua (ZIP)"));
      } catch (e) { ui.fail(e.message); }
    }
    async function dlZip() { await load("/assets/vendor/jszip.min.js"); const zip = new window.JSZip(); outBlobs.forEach(([n, b]) => zip.file(n, b)); const blob = await zip.generateAsync({ type: "blob" }); download("audio-konversi.zip", blob, "application/zip"); }
    return h("div", { class: "card" }, dz.el, dz.picker, list,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Format"), fmt), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Bitrate"), br), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sample rate"), sr), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Channel"), ch)),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-music" }), " Konversi audio")),
      ui.bar, ui.status, ui.logp, outWrap, ffBtnNote.cloneNode(true));
  }

  // ===== 6. Video to GIF =====
  function videoToGif() {
    let file = null;
    const info = h("p", { class: "hint" });
    const dz = dropZone(fl => { file = fl.find(f => /^video\//.test(f.type) || /\.(mov|webm|mkv|avi|m4v|mp4)$/i.test(f.name)); info.textContent = file ? file.name : "Bukan berkas video."; }, { accept: "video/*,.mkv,.mov", icon: "fa-solid fa-clapperboard", text: "Klik / jatuhkan berkas video" });
    const start = h("input", { class: "txt", type: "number", value: "0", min: "0", step: "0.5", style: "width:80px" });
    const dur = h("input", { class: "txt", type: "number", value: "5", min: "0.5", max: "15", step: "0.5", style: "width:80px" });
    const width = h("input", { class: "txt", type: "number", value: "480", min: "80", max: "1024", step: "20", style: "width:90px" });
    const fps = h("select"); [["15", "15 fps"], ["10", "10 fps"], ["20", "20 fps"]].forEach(([v, t]) => fps.append(h("option", { value: v }, t)));
    const loop = h("input", { type: "checkbox" }); loop.checked = true;
    const ui = progUI(); const outWrap = h("div", { style: "margin-top:10px" });
    async function run() {
      if (!file) { toast("Pilih video dulu"); return; }
      outWrap.replaceChildren(); ui.start("Menyiapkan…");
      try {
        await load("/assets/ffmpeg.js");
        const inName = "input." + extOf(file); const data = await window.RFFmpeg.fetchFile(file);
        const d = Math.min(15, Math.max(0.5, +dur.value || 5)), w = Math.max(80, +width.value || 480);
        const vf = "fps=" + fps.value + ",scale=" + w + ":-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3";
        const args = ["-ss", String(+start.value || 0), "-t", String(d), "-i", inName, "-vf", vf, "-loop", loop.checked ? "0" : "-1", "out.gif"];
        const out = await window.RFFmpeg.convert({ writes: [[inName, data]], args, outName: "out.gif", onStatus: m => ui.start(m), onProgress: f => ui.prog(f), onLog: m => ui.log(m) });
        const blob = new Blob([out], { type: "image/gif" });
        ui.done("Selesai · " + kb(blob.size));
        outWrap.append(h("div", { class: "col", style: "gap:8px" }, h("img", { src: URL.createObjectURL(blob), style: "max-width:100%;border-radius:10px;border:1px solid var(--border)" }), h("button", { class: "btn sm pri", style: "align-self:flex-start", onclick: () => download(baseName(file.name) + ".gif", blob, "image/gif") }, h("i", { class: "fa-solid fa-download" }), " Unduh GIF")));
      } catch (e) { ui.fail(e.message); }
    }
    return h("div", { class: "card" }, dz.el, dz.picker, info,
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Mulai (dtk)"), start), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Durasi (dtk, ≤15)"), dur), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Lebar (px)"), width), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "FPS"), fps), h("label", { class: "chk" }, loop, "Ulang terus")),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: run }, h("i", { class: "fa-solid fa-clapperboard" }), " Ubah ke GIF")),
      ui.bar, ui.status, ui.logp, outWrap, ffBtnNote.cloneNode(true));
  }

  Suite.start({
    app: "Konverter",
    title: ["Konverter", "Berkas"],
    lead: "Konversi gambar &amp; PDF langsung di browser — <b>tanpa unggah ke server</b>. Pilih alat di bawah.",
    search: "Cari alat… (mis. heic, pdf)",
    docTitle: "Konverter — rebornian48",
    groups: [
      { g: "Gambar", items: [
        { slug: "konverter-gambar", name: "Konverter Gambar", icon: "fa-solid fa-images", desc: "HEIC/WebP/AVIF/PNG/JPG/GIF/BMP/SVG → JPG/PNG/WebP, banyak file + ZIP.", kw: "image converter heic webp avif svg gambar", build: imageConverter },
      ] },
      { g: "PDF", items: [
        { slug: "gambar-ke-pdf", name: "Gambar ke PDF", icon: "fa-solid fa-file-pdf", desc: "Gabung banyak gambar jadi satu PDF (A4/Letter/sesuai gambar).", kw: "image to pdf jpg png gabung", build: imageToPdf },
        { slug: "pdf-ke-gambar", name: "PDF ke Gambar", icon: "fa-solid fa-file-image", desc: "Render halaman PDF jadi JPG/PNG/WebP (72–300 dpi) + ZIP.", kw: "pdf to image jpg png render", build: pdfToImage },
      ] },
      { g: "Video & audio (ffmpeg)", items: [
        { slug: "video-ke-mp4", name: "Video ke MP4", icon: "fa-solid fa-film", desc: "MOV/WebM/MKV/AVI → MP4 (H.264) yang kompatibel. Via ffmpeg.wasm.", kw: "video mp4 mov webm mkv avi konversi ffmpeg", build: videoToMp4 },
        { slug: "konverter-audio", name: "Konverter Audio", icon: "fa-solid fa-music", desc: "MP3/WAV/OGG/M4A/FLAC — bitrate, sample rate, mono/stereo, batch. Via ffmpeg.wasm.", kw: "audio mp3 wav ogg m4a flac konversi ffmpeg", build: audioConverter },
        { slug: "video-ke-gif", name: "Video ke GIF", icon: "fa-solid fa-clapperboard", desc: "Potongan video jadi GIF (palet optimal). Via ffmpeg.wasm.", kw: "video gif animasi ffmpeg", build: videoToGif },
      ] },
    ],
  });
})();
