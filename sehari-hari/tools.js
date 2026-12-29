/* Sehari-hari — definisi alat. Memakai kerangka /assets/suite.js (window.Suite). */
(function () {
  "use strict";
  const { h, debounce, toast, copyText, download, esc, load, chkInline, numInline, selInline } = Suite;

  const nf = new Intl.NumberFormat("id-ID");
  const rp = n => "Rp " + nf.format(Math.round((+n || 0)));
  const num = v => { const n = parseFloat(String(v).replace(/[^\d.-]/g, "")); return isNaN(n) ? 0 : n; };

  // terbilang (bilangan → kata, Bahasa Indonesia)
  function terbilang(n) {
    n = Math.floor(Math.abs(n));
    const sat = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas"];
    function r(x) {
      if (x < 12) return sat[x];
      if (x < 20) return r(x - 10) + " belas";
      if (x < 100) return r(Math.floor(x / 10)) + " puluh" + (x % 10 ? " " + r(x % 10) : "");
      if (x < 200) return "seratus" + (x % 100 ? " " + r(x % 100) : "");
      if (x < 1000) return r(Math.floor(x / 100)) + " ratus" + (x % 100 ? " " + r(x % 100) : "");
      if (x < 2000) return "seribu" + (x % 1000 ? " " + r(x % 1000) : "");
      if (x < 1e6) return r(Math.floor(x / 1000)) + " ribu" + (x % 1000 ? " " + r(x % 1000) : "");
      if (x < 1e9) return r(Math.floor(x / 1e6)) + " juta" + (x % 1e6 ? " " + r(x % 1e6) : "");
      if (x < 1e12) return r(Math.floor(x / 1e9)) + " miliar" + (x % 1e9 ? " " + r(x % 1e9) : "");
      return r(Math.floor(x / 1e12)) + " triliun" + (x % 1e12 ? " " + r(x % 1e12) : "");
    }
    if (n === 0) return "nol";
    return r(n).replace(/\s+/g, " ").trim();
  }

  // ===== 1. QR generator =====
  function qrGen() {
    let type = "text";
    const fields = h("div", { class: "col", style: "gap:10px" });
    const canvas = h("canvas", { style: "image-rendering:pixelated;max-width:100%;border:1px solid var(--border);border-radius:10px;background:#fff" });
    const err = h("p", { class: "hint warn" });
    const fg = h("input", { type: "color", value: "#14213d", style: "width:46px;height:36px;padding:2px;border-radius:8px" });
    const bg = h("input", { type: "color", value: "#ffffff", style: "width:46px;height:36px;padding:2px;border-radius:8px" });
    const size = h("input", { class: "txt", type: "number", value: 320, min: 120, max: 1024, style: "width:90px" });
    const ec = h("select"); [["M", "M (15%)"], ["Q", "Q (25%)"], ["H", "H (30%)"], ["L", "L (7%)"]].forEach(([v, t]) => ec.append(h("option", { value: v }, t)));
    let logo = null;
    const logoF = h("input", { type: "file", accept: "image/*", style: "display:none" });
    logoF.addEventListener("change", () => { const f = logoF.files[0]; if (!f) { logo = null; make(); return; } const img = new Image(); img.onload = () => { logo = img; ec.value = "H"; make(); }; img.src = URL.createObjectURL(f); });

    const typeSel = h("select");
    [["text", "Teks / URL"], ["wifi", "Wi-Fi"], ["vcard", "Kontak (vCard)"], ["email", "Email"], ["sms", "SMS"], ["wa", "WhatsApp"]].forEach(([v, t]) => typeSel.append(h("option", { value: v }, t)));
    typeSel.addEventListener("change", () => { type = typeSel.value; buildFields(); make(); });

    const inp = {};
    function tf(key, label, ph = "") { const e = h("input", { class: "txt", type: "text", placeholder: ph }); e.addEventListener("input", debounce(make, 200)); inp[key] = e; return h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), e); }
    function buildFields() {
      inp.v = undefined; const f = [];
      if (type === "text") f.push(tf("text", "Teks atau URL", "https://contoh.com"));
      else if (type === "wifi") { f.push(tf("ssid", "Nama Wi-Fi (SSID)"), tf("pass", "Kata sandi")); const enc = h("select"); [["WPA", "WPA/WPA2"], ["WEP", "WEP"], ["nopass", "Tanpa sandi"]].forEach(([v, t]) => enc.append(h("option", { value: v }, t))); enc.addEventListener("change", make); inp.enc = enc; f.push(h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Enkripsi"), enc)); }
      else if (type === "vcard") f.push(tf("nama", "Nama"), tf("tel", "Telepon"), tf("email", "Email"), tf("org", "Organisasi"));
      else if (type === "email") f.push(tf("to", "Ke (email)"), tf("subject", "Subjek"), tf("body", "Isi"));
      else if (type === "sms") f.push(tf("no", "Nomor"), tf("msg", "Pesan"));
      else if (type === "wa") f.push(tf("no", "Nomor (62…)"), tf("msg", "Pesan"));
      fields.replaceChildren(...f);
    }
    function content() {
      const g = k => (inp[k] && inp[k].value) || "";
      if (type === "text") return g("text");
      if (type === "wifi") return "WIFI:T:" + (inp.enc ? inp.enc.value : "WPA") + ";S:" + g("ssid") + ";P:" + g("pass") + ";;";
      if (type === "vcard") return "BEGIN:VCARD\nVERSION:3.0\nFN:" + g("nama") + "\nTEL:" + g("tel") + "\nEMAIL:" + g("email") + "\nORG:" + g("org") + "\nEND:VCARD";
      if (type === "email") return "mailto:" + g("to") + "?subject=" + encodeURIComponent(g("subject")) + "&body=" + encodeURIComponent(g("body"));
      if (type === "sms") return "SMSTO:" + g("no") + ":" + g("msg");
      if (type === "wa") return "https://wa.me/" + g("no").replace(/[^\d]/g, "") + (g("msg") ? "?text=" + encodeURIComponent(g("msg")) : "");
      return "";
    }
    let modules = null, moduleCount = 0;
    function make() {
      const text = content(); err.textContent = "";
      if (!text) { modules = null; const ctx = canvas.getContext("2d"); canvas.width = canvas.height = 10; ctx.clearRect(0, 0, 10, 10); return; }
      try {
        const qr = window.qrcode(0, ec.value); qr.addData(text); qr.make();
        const n = qr.getModuleCount(); moduleCount = n; modules = qr;
        const margin = 4, px = Math.max(120, Math.min(1024, +size.value || 320));
        const cell = Math.max(1, Math.floor(px / (n + margin * 2))); const dim = cell * (n + margin * 2);
        canvas.width = dim; canvas.height = dim;
        const ctx = canvas.getContext("2d"); ctx.fillStyle = bg.value; ctx.fillRect(0, 0, dim, dim); ctx.fillStyle = fg.value;
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
        if (logo) { const ls = dim * 0.2, lx = (dim - ls) / 2; ctx.fillStyle = bg.value; ctx.fillRect(lx - 4, lx - 4, ls + 8, ls + 8); ctx.drawImage(logo, lx, lx, ls, ls); }
      } catch (e) { err.textContent = "⚠ Data terlalu panjang untuk QR. Kurangi teks atau turunkan koreksi error."; }
    }
    function svg() {
      if (!modules) return ""; const n = moduleCount, m = 4, d = n + m * 2; let rects = "";
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (modules.isDark(r, c)) rects += '<rect x="' + (c + m) + '" y="' + (r + m) + '" width="1" height="1"/>';
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + d + ' ' + d + '" shape-rendering="crispEdges"><rect width="' + d + '" height="' + d + '" fill="' + bg.value + '"/><g fill="' + fg.value + '">' + rects + "</g></svg>";
    }
    [fg, bg, ec].forEach(e => e.addEventListener("input", make)); size.addEventListener("input", debounce(make, 200));
    const ready = Suite.load("/assets/vendor/qrcode-generator.min.js").then(() => { buildFields(); make(); }).catch(() => err.textContent = "⚠ Gagal memuat library QR.");
    return h("div", { class: "card" },
      h("div", { class: "io" },
        h("div", { class: "col" },
          h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Jenis isi"), typeSel),
          fields,
          h("div", { class: "opts" },
            h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Depan"), fg),
            h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Latar"), bg),
            h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Ukuran px"), size),
            h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Koreksi error"), ec)),
          h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => logoF.click() }, h("i", { class: "fa-solid fa-image" }), " Logo tengah"), logoF, logo ? h("button", { class: "btn sm", onclick: () => { logo = null; logoF.value = ""; make(); } }, "Hapus logo") : null)),
        h("div", { class: "col", style: "align-items:center;justify-content:flex-start" },
          canvas, err,
          h("div", { class: "row" },
            h("button", { class: "btn pri", onclick: () => { if (!modules) { toast("Isi dulu"); return; } canvas.toBlob(b => download("qr.png", b, "image/png")); } }, h("i", { class: "fa-solid fa-download" }), " PNG"),
            h("button", { class: "btn", onclick: () => { const s = svg(); if (!s) { toast("Isi dulu"); return; } download("qr.svg", s, "image/svg+xml"); } }, " SVG")))));
  }

  // ===== 2. QR reader =====
  function qrRead() {
    const out = h("div", { class: "col", style: "gap:8px" });
    const canvas = h("canvas", { style: "display:none" });
    const drop = h("div", { class: "preview", style: "display:grid;place-items:center;min-height:180px;cursor:pointer;text-align:center" }, h("div", null, h("i", { class: "fa-solid fa-qrcode", style: "font-size:30px;color:var(--muted)" }), h("p", { class: "hint", style: "margin:8px 0 0" }, "Klik / jatuhkan / tempel gambar QR")));
    const file = h("input", { type: "file", accept: "image/*", style: "display:none" });
    function decode(img) {
      const ctx = canvas.getContext("2d"); const w = img.width, hh = img.height; canvas.width = w; canvas.height = hh; ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, w, hh);
      const res = window.jsQR(data.data, w, hh);
      if (!res) { out.replaceChildren(h("p", { class: "hint warn" }, "Tidak menemukan kode QR di gambar.")); return; }
      const t = res.data; const isUrl = /^https?:\/\//i.test(t);
      out.replaceChildren(
        h("span", { class: "lbl" }, "Isi QR"),
        h("textarea", { class: "out mono", readonly: true, style: "min-height:90px" }, t),
        h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: () => copyText(t) }, h("i", { class: "fa-regular fa-copy" }), " Salin"),
          isUrl ? h("a", { class: "btn sm", href: t, target: "_blank", rel: "noopener nofollow" }, "Buka tautan ↗") : null),
        isUrl ? h("p", { class: "hint warn" }, "Hati-hati: periksa tautan sebelum membuka.") : null);
    }
    function handle(f) { if (!f) return; const img = new Image(); img.onload = () => decode(img); img.src = URL.createObjectURL(f); }
    drop.addEventListener("click", () => file.click());
    file.addEventListener("change", () => handle(file.files[0]));
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.style.borderColor = "var(--accent)"; });
    drop.addEventListener("dragleave", () => drop.style.borderColor = "");
    drop.addEventListener("drop", e => { e.preventDefault(); drop.style.borderColor = ""; handle(e.dataTransfer.files[0]); });
    window.addEventListener("paste", onPaste);
    function onPaste(e) { const it = [...(e.clipboardData && e.clipboardData.items || [])].find(i => i.type.startsWith("image/")); if (it) handle(it.getAsFile()); }
    Suite.load("/assets/vendor/jsQR.min.js").catch(() => out.replaceChildren(h("p", { class: "hint warn" }, "Gagal memuat library pembaca QR.")));
    const node = h("div", { class: "card" }, drop, file, canvas, h("div", { style: "margin-top:12px" }, out));
    return { node, cleanup: () => window.removeEventListener("paste", onPaste) };
  }

  // ===== 3. Invoice =====
  function invoice() {
    const f = {};
    const mk = (k, ph, val = "") => { const e = h("input", { class: "txt", type: "text", placeholder: ph, value: val }); f[k] = e; return e; };
    const items = h("div", { class: "col", style: "gap:8px" });
    function addRow(d = "", q = 1, p = 0) {
      const desc = h("input", { class: "txt", type: "text", placeholder: "Deskripsi", value: d, style: "flex:3;min-width:140px" });
      const qty = h("input", { class: "txt", type: "number", value: q, min: 0, style: "flex:1;min-width:70px" });
      const price = h("input", { class: "txt", type: "number", value: p, min: 0, style: "flex:1.4;min-width:90px" });
      const sub = h("span", { class: "mono", style: "min-width:110px;text-align:right" }, "Rp 0");
      const row = h("div", { class: "row", style: "gap:6px;align-items:center" }, desc, qty, price, sub, h("button", { class: "btn sm", onclick: () => { row.remove(); calc(); } }, "×"));
      row._get = () => ({ d: desc.value, q: num(qty.value), p: num(price.value), sub: num(qty.value) * num(price.value), el: sub });
      [qty, price].forEach(e => e.addEventListener("input", calc));
      items.append(row); return row;
    }
    const discount = h("input", { class: "txt", type: "number", value: 0, min: 0, style: "width:110px" });
    const tax = h("input", { class: "txt", type: "number", value: 11, min: 0, style: "width:90px" });
    const totals = h("div", { class: "stats" });
    const terb = h("p", { class: "hint", style: "margin:8px 0 0" });
    function calc() {
      let subtotal = 0; items.querySelectorAll(".row").forEach(r => { const g = r._get(); g.el.textContent = rp(g.sub); subtotal += g.sub; });
      const disc = num(discount.value); const afterDisc = Math.max(0, subtotal - disc);
      const taxAmt = afterDisc * num(tax.value) / 100; const total = afterDisc + taxAmt;
      totals.replaceChildren(stat(rp(subtotal), "Subtotal"), stat(rp(disc), "Diskon"), stat(rp(taxAmt), "PPN " + num(tax.value) + "%"), stat(rp(total), "Total"));
      terb.textContent = "Terbilang: " + terbilang(total) + " rupiah";
      invoice._total = total;
    }
    const stat = (n, k) => h("div", { class: "stat" }, h("div", { class: "n", style: "font-size:18px" }, n), h("div", { class: "k" }, k));
    [discount, tax].forEach(e => e.addEventListener("input", calc));
    function print() {
      const esc2 = esc; const rows = [...items.querySelectorAll(".row")].map(r => r._get()).filter(g => g.d || g.sub);
      let subtotal = rows.reduce((a, g) => a + g.sub, 0); const disc = num(discount.value); const afterDisc = Math.max(0, subtotal - disc); const taxAmt = afterDisc * num(tax.value) / 100; const total = afterDisc + taxAmt;
      const w = window.open("", "_blank"); if (!w) { toast("Popup diblokir"); return; }
      const tr = rows.map(g => `<tr><td>${esc2(g.d)}</td><td style="text-align:center">${g.q}</td><td style="text-align:right">${rp(g.p)}</td><td style="text-align:right">${rp(g.sub)}</td></tr>`).join("");
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Invoice ${esc2(f.no.value)}</title><style>body{font-family:system-ui,Arial,sans-serif;max-width:760px;margin:30px auto;padding:0 24px;color:#111}h1{margin:0 0 4px}.muted{color:#666;font-size:13px}.hd{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;margin:18px 0}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border-bottom:1px solid #ddd;padding:8px;font-size:14px}th{text-align:left;background:#f6f6f6}.tot{margin-top:14px;margin-left:auto;width:280px}.tot div{display:flex;justify-content:space-between;padding:4px 0}.tot .g{font-weight:700;font-size:16px;border-top:2px solid #111;margin-top:6px;padding-top:8px}</style></head><body>
      <h1>INVOICE</h1><div class="muted">No: ${esc2(f.no.value || "-")} &nbsp;·&nbsp; Tanggal: ${esc2(f.tgl.value || "-")}</div>
      <div class="hd"><div><b>Dari</b><br>${esc2(f.dari.value).replace(/\n/g, "<br>") || "-"}</div><div><b>Kepada</b><br>${esc2(f.ke.value).replace(/\n/g, "<br>") || "-"}</div></div>
      <table><thead><tr><th>Deskripsi</th><th style="text-align:center">Qty</th><th style="text-align:right">Harga</th><th style="text-align:right">Jumlah</th></tr></thead><tbody>${tr}</tbody></table>
      <div class="tot"><div><span>Subtotal</span><span>${rp(subtotal)}</span></div><div><span>Diskon</span><span>${rp(disc)}</span></div><div><span>PPN ${num(tax.value)}%</span><span>${rp(taxAmt)}</span></div><div class="g"><span>Total</span><span>${rp(total)}</span></div></div>
      <p class="muted" style="margin-top:8px">Terbilang: <i>${esc2(terbilang(total))} rupiah</i></p>
      ${f.catatan.value ? '<p class="muted"><b>Catatan:</b> ' + esc2(f.catatan.value) + "</p>" : ""}
      </body></html>`);
      w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
    }
    addRow("Jasa / barang contoh", 1, 100000); calc();
    return h("div", { class: "card" },
      h("div", { class: "io" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "No. Invoice"), mk("no", "INV-001"), h("span", { class: "lbl" }, "Tanggal"), mk("tgl", "28 Des 2026")),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Dari (penjual)"), f.dari = h("textarea", { placeholder: "Nama & alamat penjual", style: "min-height:70px" }))),
      h("div", { class: "io", style: "margin-top:10px" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Kepada (pembeli)"), f.ke = h("textarea", { placeholder: "Nama & alamat pembeli", style: "min-height:70px" })),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Catatan"), f.catatan = h("textarea", { placeholder: "Catatan / termin pembayaran", style: "min-height:70px" }))),
      h("div", { style: "margin-top:14px" }, h("span", { class: "lbl" }, "Item"), items, h("button", { class: "btn sm", style: "margin-top:8px", onclick: () => addRow() }, h("i", { class: "fa-solid fa-plus" }), " Tambah baris")),
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Diskon (Rp)"), discount), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "PPN (%)"), tax)),
      h("div", { style: "margin-top:12px" }, totals, terb),
      h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn pri", onclick: print }, h("i", { class: "fa-solid fa-file-pdf" }), " Cetak / Simpan PDF")));
  }

  // ===== 4. Zip =====
  function zipFiles() {
    let files = [];
    const list = h("div", { class: "col", style: "gap:6px" });
    const drop = h("div", { class: "preview", style: "display:grid;place-items:center;min-height:120px;cursor:pointer;text-align:center" }, h("div", null, h("i", { class: "fa-solid fa-file-zipper", style: "font-size:26px;color:var(--muted)" }), h("p", { class: "hint", style: "margin:6px 0 0" }, "Klik / jatuhkan banyak berkas")));
    const picker = h("input", { type: "file", multiple: true, style: "display:none" });
    const name = h("input", { class: "txt", type: "text", value: "arsip.zip", style: "width:180px" });
    function render() { list.replaceChildren(...files.map((f, i) => h("div", { class: "row", style: "justify-content:space-between" }, h("span", null, h("i", { class: "fa-regular fa-file" }), " " + f.name + " "), h("span", { class: "hint" }, kb(f.size) + " "), h("button", { class: "btn sm", onclick: () => { files.splice(i, 1); render(); } }, "×")))); }
    const add = fl => { files = files.concat([...fl]); render(); };
    drop.addEventListener("click", () => picker.click());
    picker.addEventListener("change", () => add(picker.files));
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.style.borderColor = "var(--accent)"; });
    drop.addEventListener("dragleave", () => drop.style.borderColor = "");
    drop.addEventListener("drop", e => { e.preventDefault(); drop.style.borderColor = ""; add(e.dataTransfer.files); });
    const lvl = h("select"); [["6", "Normal"], ["0", "Simpan (tanpa kompres)"], ["9", "Maksimal"]].forEach(([v, t]) => lvl.append(h("option", { value: v }, t)));
    async function make() {
      if (!files.length) { toast("Pilih berkas dulu"); return; }
      await Suite.load("/assets/vendor/jszip.min.js");
      const zip = new window.JSZip(); files.forEach(f => zip.file(f.name, f));
      const blob = await zip.generateAsync({ type: "blob", compression: +lvl.value ? "DEFLATE" : "STORE", compressionOptions: { level: +lvl.value || 1 } });
      download(name.value || "arsip.zip", blob, "application/zip");
    }
    return h("div", { class: "card" }, drop, picker, h("div", { style: "margin-top:10px" }, list),
      h("div", { class: "opts", style: "margin-top:12px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Nama ZIP"), name), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Kompresi"), lvl), h("button", { class: "btn pri", onclick: make }, h("i", { class: "fa-solid fa-file-zipper" }), " Buat ZIP")));
  }
  const kb = n => n < 1024 ? n + " B" : n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(2) + " MB";

  // ===== 5. Unzip =====
  function unzipFiles() {
    const out = h("div", { class: "col", style: "gap:6px" });
    const drop = h("div", { class: "preview", style: "display:grid;place-items:center;min-height:120px;cursor:pointer;text-align:center" }, h("div", null, h("i", { class: "fa-solid fa-box-open", style: "font-size:26px;color:var(--muted)" }), h("p", { class: "hint", style: "margin:6px 0 0" }, "Klik / jatuhkan berkas .zip")));
    const picker = h("input", { type: "file", accept: ".zip,application/zip", style: "display:none" });
    let zip = null;
    async function openZip(f) {
      if (!f) return; await Suite.load("/assets/vendor/jszip.min.js");
      try { zip = await window.JSZip.loadAsync(f); } catch (e) { out.replaceChildren(h("p", { class: "hint warn" }, "Gagal membaca ZIP (mungkin berkata sandi).")); return; }
      const entries = Object.values(zip.files).filter(e => !e.dir);
      out.replaceChildren(
        h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "lbl" }, entries.length + " berkas"), h("button", { class: "btn sm", onclick: dlAll }, h("i", { class: "fa-solid fa-download" }), " Unduh semua")),
        ...entries.map(e => h("div", { class: "row", style: "justify-content:space-between" }, h("span", null, h("i", { class: "fa-regular fa-file" }), " " + e.name), h("button", { class: "btn sm", onclick: () => dl(e) }, "Unduh"))));
    }
    async function dl(e) { const blob = await e.async("blob"); download(e.name.split("/").pop(), blob); }
    async function dlAll() { for (const e of Object.values(zip.files).filter(x => !x.dir)) await dl(e); }
    drop.addEventListener("click", () => picker.click());
    picker.addEventListener("change", () => openZip(picker.files[0]));
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.style.borderColor = "var(--accent)"; });
    drop.addEventListener("dragleave", () => drop.style.borderColor = "");
    drop.addEventListener("drop", e => { e.preventDefault(); drop.style.borderColor = ""; openZip(e.dataTransfer.files[0]); });
    return h("div", { class: "card" }, drop, picker, h("p", { class: "hint", style: "margin:10px 0 0" }, "ZIP berkata sandi tidak didukung."), h("div", { style: "margin-top:10px" }, out));
  }

  // ===== 6. Percentage =====
  function percent() {
    const box = (title, inputs, calc) => { const ins = inputs.map(([lab, ph]) => h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, lab), h("input", { class: "txt", type: "number", placeholder: ph }))); const res = h("div", { class: "stat", style: "margin-top:8px" }, h("div", { class: "n", style: "font-size:20px" }, "—"), h("div", { class: "k" }, title)); const run = () => { const v = ins.map(l => num(l.querySelector("input").value)); res.querySelector(".n").textContent = calc(...v); }; ins.forEach(l => l.querySelector("input").addEventListener("input", run)); return h("div", { class: "card" }, h("div", { class: "opts" }, ...ins), res); };
    const g = n => isFinite(n) ? (Math.round(n * 100) / 100) : "—";
    return h("div", { class: "col", style: "gap:14px" },
      box("X% dari Y", [["X (%)", "20"], ["Y", "150"]], (x, y) => g(x * y / 100)),
      box("X berapa % dari Y", [["X", "30"], ["Y", "150"]], (x, y) => y ? g(x / y * 100) + "%" : "—"),
      box("Perubahan X → Y", [["X (awal)", "100"], ["Y (akhir)", "125"]], (x, y) => x ? g((y - x) / x * 100) + "%" : "—"),
      box("Harga setelah diskon", [["Harga", "200000"], ["Diskon (%)", "25"]], (p, d) => rp(p * (1 - d / 100))));
  }

  // ===== 7. Tip / bill split =====
  function tip() {
    const bill = numField("Total tagihan", 100000), tp = numField("Tip (%)", 10), tax = numField("Pajak (%)", 0), people = numField("Jumlah orang", 2);
    const out = h("div", { class: "stats" });
    const run = () => { const b = num(bill.q.value), t = b * num(tp.q.value) / 100, x = b * num(tax.q.value) / 100, total = b + t + x, pp = Math.max(1, num(people.q.value)); out.replaceChildren(stat(rp(t), "Tip"), stat(rp(x), "Pajak"), stat(rp(total), "Total"), stat(rp(total / pp), "Per orang")); };
    [bill, tp, tax, people].forEach(f => f.q.addEventListener("input", run)); run();
    const stat = (n, k) => h("div", { class: "stat" }, h("div", { class: "n", style: "font-size:18px" }, n), h("div", { class: "k" }, k));
    return h("div", { class: "card" }, h("div", { class: "opts" }, bill.el, tp.el, tax.el, people.el), h("div", { style: "margin-top:12px" }, out));
  }
  function numField(label, def) { const q = h("input", { class: "txt", type: "number", value: def }); return { q, el: h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, label), q) }; }
  const statTile = (n, k) => h("div", { class: "stat" }, h("div", { class: "n", style: "font-size:18px" }, n), h("div", { class: "k" }, k));

  // ===== 8. Loan =====
  function loan() {
    const P = numField("Pokok pinjaman (Rp)", 50000000), rate = numField("Bunga / tahun (%)", 6), tenor = numField("Tenor", 36);
    const unit = h("select"); [["bulan", "bulan"], ["tahun", "tahun"]].forEach(([v, t]) => unit.append(h("option", { value: v }, t)));
    const method = h("select"); [["anuitas", "Anuitas"], ["flat", "Flat"]].forEach(([v, t]) => method.append(h("option", { value: v }, t)));
    const out = h("div", { class: "stats" }); const note = h("p", { class: "hint", style: "margin:8px 0 0" }, "Hasil hanya perkiraan.");
    let schedule = [];
    const run = () => {
      const p = num(P.q.value), r = num(rate.q.value) / 100, n = Math.max(1, Math.round(num(tenor.q.value) * (unit.value === "tahun" ? 12 : 1)));
      let monthly, totalInt; schedule = [];
      if (method.value === "flat") { totalInt = p * r * (n / 12); monthly = (p + totalInt) / n; let bal = p; for (let i = 1; i <= n; i++) { const ip = p * r / 12, pp = monthly - ip; bal -= pp; schedule.push([i, monthly, ip, pp, Math.max(0, bal)]); } }
      else { const mr = r / 12; monthly = mr ? p * mr / (1 - Math.pow(1 + mr, -n)) : p / n; let bal = p; totalInt = monthly * n - p; for (let i = 1; i <= n; i++) { const ip = bal * mr, pp = monthly - ip; bal -= pp; schedule.push([i, monthly, ip, pp, Math.max(0, bal)]); } }
      out.replaceChildren(statTile(rp(monthly), "Angsuran / bulan"), statTile(rp(totalInt), "Total bunga"), statTile(rp(p + totalInt), "Total bayar"), statTile(n + " bln", "Tenor"));
    };
    [P, rate, tenor].forEach(f => f.q.addEventListener("input", run)); [unit, method].forEach(e => e.addEventListener("change", run)); run();
    const dlCsv = () => { if (!schedule.length) return; const rows = [["Bulan", "Angsuran", "Bunga", "Pokok", "Sisa"], ...schedule.map(r => [r[0], Math.round(r[1]), Math.round(r[2]), Math.round(r[3]), Math.round(r[4])])]; download("tabel-angsuran.csv", "\uFEFF" + rows.map(r => r.join(",")).join("\n"), "text/csv"); };
    return h("div", { class: "card" }, h("div", { class: "opts" }, P.el, rate.el, tenor.el, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Satuan tenor"), unit), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Metode"), method)), h("div", { style: "margin-top:12px" }, out, note), h("button", { class: "btn sm", style: "margin-top:10px", onclick: dlCsv }, h("i", { class: "fa-solid fa-download" }), " Unduh tabel angsuran (CSV)"));
  }

  // ===== 9. Timezone =====
  function tzOffset(tz, date) { const dtf = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }); const p = dtf.formatToParts(date).reduce((a, x) => (a[x.type] = x.value, a), {}); const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour === "24" ? 0 : p.hour, p.minute, p.second); return (asUTC - date.getTime()) / 60000; }
  function timezone() {
    const dIn = h("input", { class: "txt", type: "datetime-local", step: "60" });
    const now = new Date(); dIn.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    const baseZ = h("select");
    const zones = ["Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura", "UTC", "Asia/Singapore", "Asia/Tokyo", "Asia/Dubai", "Europe/London", "America/New_York", "America/Los_Angeles", "Australia/Sydney", "Asia/Riyadh"];
    try { (Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : zones).forEach(z => {}); } catch (e) {}
    zones.forEach(z => baseZ.append(h("option", { value: z }, z))); baseZ.value = "Asia/Jakarta";
    let targets = ["Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura", "UTC"];
    const out = h("div", { class: "col", style: "gap:6px" });
    const addSel = h("select"); zones.forEach(z => addSel.append(h("option", { value: z }, z)));
    const label = { "Asia/Jakarta": "WIB", "Asia/Makassar": "WITA", "Asia/Jayapura": "WIT" };
    function run() {
      const [d, t] = dIn.value.split("T"); if (!d) return; const [y, mo, da] = d.split("-").map(Number); const [hh, mi] = t.split(":").map(Number);
      const guess = Date.UTC(y, mo - 1, da, hh, mi); const off = tzOffset(baseZ.value, new Date(guess)); const instant = new Date(guess - off * 60000);
      out.replaceChildren(...targets.map(tz => { const s = new Intl.DateTimeFormat("id-ID", { timeZone: tz, dateStyle: "medium", timeStyle: "short" }).format(instant); return h("div", { class: "row", style: "justify-content:space-between" }, h("span", null, h("b", null, label[tz] || tz), " "), h("span", { class: "mono" }, s + " "), h("button", { class: "btn sm", onclick: () => { targets = targets.filter(x => x !== tz); run(); } }, "×")); }));
    }
    [dIn, baseZ].forEach(e => e.addEventListener("input", run)); run();
    return h("div", { class: "card" },
      h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Waktu"), dIn), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Zona asal"), baseZ)),
      h("div", { style: "margin-top:12px" }, out),
      h("div", { class: "row", style: "margin-top:10px" }, addSel, h("button", { class: "btn sm", onclick: () => { if (!targets.includes(addSel.value)) targets.push(addSel.value); run(); } }, h("i", { class: "fa-solid fa-plus" }), " Tambah zona")));
  }

  // ===== 10. Aspect ratio =====
  function aspect() {
    const mk = lab => { const q = h("input", { class: "txt", type: "number", placeholder: lab, style: "width:100%" }); return { q, el: h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, lab), q) }; };
    const w1 = mk("Lebar 1"), h1 = mk("Tinggi 1"), w2 = mk("Lebar 2"), h2 = mk("Tinggi 2");
    const res = h("p", { class: "hint", style: "margin-top:8px" });
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    function run(changed) {
      const a = num(w1.q.value), b = num(h1.q.value), c = num(w2.q.value), d = num(h2.q.value);
      if (a && b) { if (c && !d) h2.q.value = Math.round(b * c / a * 100) / 100; else if (d && !c) w2.q.value = Math.round(a * d / b * 100) / 100; const g = gcd(Math.round(a), Math.round(b)) || 1; res.textContent = "Rasio: " + Math.round(a / g) + ":" + Math.round(b / g); }
      else res.textContent = "Isi Lebar 1 & Tinggi 1, lalu salah satu dari Lebar 2 / Tinggi 2.";
    }
    [w1, h1, w2, h2].forEach(f => f.q.addEventListener("input", () => run()));
    const presets = h("div", { class: "row" }, ...[["16:9", 16, 9], ["4:3", 4, 3], ["1:1", 1, 1], ["9:16", 9, 16], ["4:5", 4, 5]].map(([t, a, b]) => h("button", { class: "btn sm", onclick: () => { w1.q.value = a; h1.q.value = b; run(); } }, t)));
    return h("div", { class: "card" }, h("div", { class: "opts" }, w1.el, h1.el, w2.el, h2.el), presets, res);
  }

  // ===== 11. Color converter =====
  function colorConv() {
    const pick = h("input", { type: "color", value: "#c2185b", style: "width:54px;height:40px;border-radius:8px" });
    const hex = h("input", { class: "txt mono", value: "#c2185b", style: "width:130px" });
    const rows = h("div", { class: "col", style: "gap:6px" });
    const sw = h("div", { style: "width:100%;height:60px;border-radius:10px;border:1px solid var(--border)" });
    function toRGB(x) { const m = x.replace("#", ""); const v = m.length === 3 ? m.split("").map(c => c + c).join("") : m; return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]; }
    function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let hh = 0, s = 0, l = (mx + mn) / 2; const d = mx - mn; if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; } return [Math.round(hh), Math.round(s * 100), Math.round(l * 100)]; }
    function rgb2hsv(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let hh = 0; if (d) hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [Math.round((hh * 60 + 360) % 360), Math.round((mx ? d / mx : 0) * 100), Math.round(mx * 100)]; }
    function rgb2cmyk(r, g, b) { const k = 1 - Math.max(r, g, b) / 255; if (k === 1) return [0, 0, 0, 100]; const c = (1 - r / 255 - k) / (1 - k), m = (1 - g / 255 - k) / (1 - k), y = (1 - b / 255 - k) / (1 - k); return [c, m, y, k].map(v => Math.round(v * 100)); }
    function lum([r, g, b]) { const a = [r, g, b].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
    function run(src) {
      let hx = src; if (!/^#?[0-9a-f]{3}([0-9a-f]{3})?$/i.test(hx.replace("#", ""))) return; if (hx[0] !== "#") hx = "#" + hx;
      const [r, g, b] = toRGB(hx); pick.value = rgbToHex(r, g, b); hex.value = hx; sw.style.background = hx;
      const hsl = rgb2hsl(r, g, b), hsv = rgb2hsv(r, g, b), cmyk = rgb2cmyk(r, g, b);
      const L = lum([r, g, b]); const cW = (1.05) / (L + .05), cB = (L + .05) / .05;
      const field = (lab, val) => h("div", { class: "row", style: "gap:8px" }, h("span", { class: "lbl", style: "min-width:54px" }, lab), h("input", { class: "txt mono", readonly: true, value: val, style: "flex:1" }), h("button", { class: "btn sm", onclick: () => copyText(val) }, h("i", { class: "fa-regular fa-copy" })));
      rows.replaceChildren(
        field("HEX", hx), field("RGB", `rgb(${r}, ${g}, ${b})`), field("HSL", `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`), field("HSV", `${hsv[0]}°, ${hsv[1]}%, ${hsv[2]}%`), field("CMYK", `${cmyk[0]}%, ${cmyk[1]}%, ${cmyk[2]}%, ${cmyk[3]}%`),
        h("p", { class: "hint", style: "margin-top:6px" }, "Kontras ke putih " + cW.toFixed(2) + ":1 " + wcag(cW) + " · ke hitam " + cB.toFixed(2) + ":1 " + wcag(cB)));
    }
    const wcag = c => c >= 7 ? "(AAA)" : c >= 4.5 ? "(AA)" : c >= 3 ? "(AA besar)" : "(gagal)";
    const rgbToHex = (r, g, b) => "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
    pick.addEventListener("input", () => run(pick.value)); hex.addEventListener("input", () => run(hex.value));
    run("#c2185b");
    return h("div", { class: "card" }, h("div", { class: "opts" }, pick, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "HEX / ketik"), hex)), sw, h("div", { style: "margin-top:12px" }, rows));
  }

  // ===== 12. Date difference =====
  function dateDiff() {
    const a = h("input", { class: "txt", type: "date" }), b = h("input", { class: "txt", type: "date" });
    const today = new Date().toISOString().slice(0, 10); a.value = today; b.value = today;
    const out = h("div", { class: "stats" });
    const workOnly = { v: false };
    function run() {
      if (!a.value || !b.value) return; let d1 = new Date(a.value), d2 = new Date(b.value); if (d1 > d2)[d1, d2] = [d2, d1];
      const ms = d2 - d1, days = Math.round(ms / 86400000);
      let y = d2.getFullYear() - d1.getFullYear(), m = d2.getMonth() - d1.getMonth(), dd = d2.getDate() - d1.getDate();
      if (dd < 0) { m--; dd += new Date(d2.getFullYear(), d2.getMonth(), 0).getDate(); } if (m < 0) { y--; m += 12; }
      let work = 0; for (let t = new Date(d1); t < d2; t.setDate(t.getDate() + 1)) { const w = t.getDay(); if (w !== 0 && w !== 6) work++; }
      out.replaceChildren(statTile(days, "Hari"), statTile(Math.floor(days / 7) + "m " + (days % 7) + "h", "Minggu"), statTile(y + "th " + m + "bl " + dd + "h", "Rentang"), statTile(work, "Hari kerja (Sen–Jum)"));
    }
    [a, b].forEach(e => e.addEventListener("input", run)); run();
    return h("div", { class: "card" }, h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Dari"), a), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Sampai"), b)), h("div", { style: "margin-top:12px" }, out));
  }

  // ===== 13. Timer & stopwatch =====
  function timer() {
    let mode = "timer";
    const wrap = h("div", { class: "col", style: "gap:14px" });
    const tabs = h("div", { class: "row" }, tabBtn("Timer", "timer"), tabBtn("Stopwatch", "stopwatch"));
    const body = h("div");
    function tabBtn(lab, m) { return h("button", { class: "btn sm" + (m === "timer" ? " pri" : ""), onclick: function () { mode = m;[...tabs.children].forEach(x => x.classList.remove("pri")); this.classList.add("pri"); render(); } }, lab); }
    let raf = null, beepCtx = null;
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    function beep() { try { beepCtx = beepCtx || new (window.AudioContext || window.webkitAudioContext)(); const o = beepCtx.createOscillator(), g = beepCtx.createGain(); o.connect(g); g.connect(beepCtx.destination); o.frequency.value = 880; o.start(); g.gain.setValueAtTime(.2, beepCtx.currentTime); let n = 0; const iv = setInterval(() => { g.gain.value = g.gain.value ? 0 : .2; if (++n > 6) { clearInterval(iv); o.stop(); } }, 200); } catch (e) {} }
    function render() {
      stop();
      if (mode === "timer") {
        const mm = h("input", { class: "txt", type: "number", value: 5, min: 0, style: "width:80px" }), ss = h("input", { class: "txt", type: "number", value: 0, min: 0, max: 59, style: "width:80px" });
        const disp = h("div", { class: "n mono", style: "font-size:48px;color:var(--accent)" }, "05:00");
        let endAt = 0, running = false;
        const show = ms => { ms = Math.max(0, ms); const s = Math.round(ms / 1000); disp.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); document.title = running ? disp.textContent + " — Timer" : "Sehari-hari — rebornian48"; };
        const tick = () => { const left = endAt - Date.now(); if (left <= 0) { show(0); running = false; beep(); toast("Waktu habis!"); document.title = "Sehari-hari — rebornian48"; return; } show(left); raf = requestAnimationFrame(tick); };
        const start = () => { if (running) return; endAt = Date.now() + (num(mm.value) * 60 + num(ss.value)) * 1000; running = true; tick(); };
        body.replaceChildren(h("div", { class: "card", style: "text-align:center" }, disp, h("div", { class: "opts", style: "justify-content:center;margin-top:10px" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Menit"), mm), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Detik"), ss)), h("div", { class: "row", style: "justify-content:center;margin-top:10px" }, h("button", { class: "btn pri", onclick: start }, h("i", { class: "fa-solid fa-play" }), " Mulai"), h("button", { class: "btn", onclick: () => { stop(); running = false; document.title = "Sehari-hari — rebornian48"; show((num(mm.value) * 60 + num(ss.value)) * 1000); } }, " Reset"))));
        show((num(mm.value) * 60 + num(ss.value)) * 1000);
      } else {
        const disp = h("div", { class: "n mono", style: "font-size:48px;color:var(--accent)" }, "00:00.0");
        const laps = h("div", { class: "col", style: "gap:4px" });
        let startAt = 0, acc = 0, running = false, lapN = 0;
        const fmt = ms => { const s = ms / 1000; return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(Math.floor(s % 60)).padStart(2, "0") + "." + Math.floor((ms % 1000) / 100); };
        const tick = () => { disp.textContent = fmt(acc + (running ? Date.now() - startAt : 0)); raf = requestAnimationFrame(tick); };
        const start = () => { if (running) return; running = true; startAt = Date.now(); tick(); };
        const pause = () => { if (!running) return; acc += Date.now() - startAt; running = false; stop(); disp.textContent = fmt(acc); };
        body.replaceChildren(h("div", { class: "card", style: "text-align:center" }, disp, h("div", { class: "row", style: "justify-content:center;margin-top:10px" }, h("button", { class: "btn pri", onclick: start }, h("i", { class: "fa-solid fa-play" }), " Mulai"), h("button", { class: "btn", onclick: pause }, " Jeda"), h("button", { class: "btn", onclick: () => { const cur = acc + (running ? Date.now() - startAt : 0); laps.prepend(h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "hint" }, "Lap " + (++lapN)), h("span", { class: "mono" }, fmt(cur)))); } }, " Lap"), h("button", { class: "btn", onclick: () => { stop(); acc = 0; running = false; lapN = 0; laps.replaceChildren(); disp.textContent = "00:00.0"; } }, " Reset")), h("div", { style: "margin-top:10px" }, laps)));
      }
    }
    render(); wrap.append(tabs, body);
    return { node: wrap, cleanup: () => { stop(); document.title = "Sehari-hari — rebornian48"; } };
  }

  // Kalkulator Ekspresi (evaluator aman, tanpa eval)
  function mathEval() {
    // shunting-yard → RPN, mendukung + - * / % ^, kurung, fungsi & konstanta umum
    const FUN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: x => Math.log10(x), log2: Math.log2, abs: Math.abs, round: Math.round, floor: Math.floor, ceil: Math.ceil, exp: Math.exp, sign: Math.sign };
    const CON = { pi: Math.PI, e: Math.E, tau: Math.PI * 2 };
    const OPS = { "+": [2, "L"], "-": [2, "L"], "*": [3, "L"], "/": [3, "L"], "%": [3, "L"], "^": [4, "R"] };
    function tokenize(s) { const t = []; const re = /\s*([A-Za-z_]\w*|\d+\.?\d*|\.\d+|[()+\-*/%^,])/g; let m, last = null; while ((m = re.exec(s))) { let tok = m[1]; if ((tok === "-" || tok === "+") && (last === null || last === "(" || last === "," || (last in OPS))) { t.push("u" + tok); } else t.push(tok); last = tok; } return t; }
    function evalExpr(s) {
      const toks = tokenize(s); const out = [], op = [];
      const prec = o => o === "u-" || o === "u+" ? 5 : OPS[o][0];
      for (let i = 0; i < toks.length; i++) { const tk = toks[i];
        if (/^(\d|\.)/.test(tk)) out.push(parseFloat(tk));
        else if (tk in CON) out.push(CON[tk]);
        else if (tk in FUN) op.push(tk);
        else if (tk === ",") { while (op.length && op[op.length - 1] !== "(") out.push(op.pop()); }
        else if (tk === "u-" || tk === "u+") op.push(tk);
        else if (tk in OPS) { while (op.length) { const top = op[op.length - 1]; if (top === "(") break; const tp = top in FUN ? 6 : (top === "u-" || top === "u+") ? 5 : OPS[top][0]; if (tp > OPS[tk][0] || (tp === OPS[tk][0] && OPS[tk][1] === "L")) out.push(op.pop()); else break; } op.push(tk); }
        else if (tk === "(") op.push(tk);
        else if (tk === ")") { while (op.length && op[op.length - 1] !== "(") out.push(op.pop()); if (!op.length) throw new Error("Kurung tidak seimbang"); op.pop(); if (op.length && op[op.length - 1] in FUN) out.push(op.pop()); }
        else throw new Error("Simbol tak dikenal: " + tk);
      }
      while (op.length) { const o = op.pop(); if (o === "(") throw new Error("Kurung tidak seimbang"); out.push(o); }
      const st = []; for (const x of out) {
        if (typeof x === "number") st.push(x);
        else if (x === "u-") st.push(-st.pop());
        else if (x === "u+") { }
        else if (x in FUN) { const a = st.pop(); st.push(FUN[x](a)); }
        else { const b = st.pop(), a = st.pop(); st.push(x === "+" ? a + b : x === "-" ? a - b : x === "*" ? a * b : x === "/" ? a / b : x === "%" ? a % b : Math.pow(a, b)); }
      }
      if (st.length !== 1) throw new Error("Ekspresi tidak valid"); return st[0];
    }
    const inp = h("input", { class: "txt mono", placeholder: "mis. (12 + 8) * 3 / sqrt(16) + 10%", style: "font-size:18px" });
    const res = h("div", { class: "n mono", style: "font-size:34px;margin-top:10px;word-break:break-all" }, "—");
    const msg = h("div", { class: "hint" });
    const run = () => { const s = inp.value.trim(); if (!s) { res.textContent = "—"; msg.textContent = ""; return; } try { const v = evalExpr(s); if (!isFinite(v)) throw new Error("Hasil tak hingga"); res.textContent = nf.format(Math.round(v * 1e10) / 1e10); res.style.color = ""; msg.textContent = ""; } catch (e) { res.textContent = "⚠"; res.style.color = "var(--crit)"; msg.textContent = e.message; } };
    inp.addEventListener("input", debounce(run, 120));
    const hints = h("div", { class: "chips", style: "margin-top:12px" }, ...["sqrt", "sin", "cos", "ln", "log", "abs", "^", "pi", "e", "%"].map(x => h("span", { class: "chip mono" }, x)));
    return h("div", { class: "card" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Ekspresi"), inp), h("div", { style: "text-align:center" }, res), msg, hints, h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "btn sm", onclick: () => copyText(res.textContent) }, h("i", { class: "fa-regular fa-copy" }), " Salin hasil")));
  }

  // Kalkulator Perkiraan Selesai (ETA)
  function etaCalc() {
    const done = h("input", { class: "txt", type: "number", min: 0, value: 30, style: "width:120px" });
    const total = h("input", { class: "txt", type: "number", min: 1, value: 100, style: "width:120px" });
    const mins = h("input", { class: "txt", type: "number", min: 0, step: "0.1", value: 15, style: "width:120px" });
    const out = h("div", { class: "col", style: "gap:0;margin-top:14px" });
    const kv = (k, v) => h("div", { class: "row", style: "gap:8px;align-items:baseline;padding:5px 0;border-bottom:1px solid var(--line)" }, h("span", { class: "lbl", style: "min-width:170px" }, k), h("span", { class: "mono", style: "font-size:14px" }, v));
    function fmtDur(ms) { if (!isFinite(ms) || ms < 0) return "—"; let s = Math.round(ms / 1000); const d = Math.floor(s / 86400); s %= 86400; const hh = Math.floor(s / 3600); s %= 3600; const mm = Math.floor(s / 60); s %= 60; const p = []; if (d) p.push(d + " hari"); if (hh) p.push(hh + " jam"); if (mm) p.push(mm + " mnt"); if (s && !d) p.push(s + " dtk"); return p.join(" ") || "0 dtk"; }
    function run() {
      out.replaceChildren(); const d = +done.value || 0, t = +total.value || 0, m = +mins.value || 0;
      if (t <= 0 || m <= 0) { out.append(h("p", { class: "hint" }, "Isi total item & waktu per item.")); return; }
      if (d > t) { out.append(h("p", { class: "hint warn" }, "Item selesai melebihi total.")); return; }
      const remain = t - d, perMs = m * 60000, leftMs = remain * perMs, eta = new Date(Date.now() + leftMs);
      out.append(kv("Sisa item", remain + " dari " + t), kv("Progres", (t ? Math.round(d / t * 100) : 0) + "%"), kv("Perkiraan sisa waktu", fmtDur(leftMs)), kv("Total durasi", fmtDur(t * perMs)), kv("Perkiraan selesai", eta.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })));
    }
    [done, total, mins].forEach(e => e.addEventListener("input", debounce(run, 150))); setTimeout(run, 0);
    return h("div", { class: "card" }, h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Item selesai"), done), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Total item"), total), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Menit / item"), mins)), out);
  }

  Suite.start({
    app: "Sehari-hari",
    title: ["Alat", "Harian"],
    lead: "Alat kecil sehari-hari — QR, kalkulator, berkas, warna, waktu — semua jalan di browser, <b>tanpa unggah</b>.",
    search: "Cari alat… (mis. qr, cicilan, zip)",
    docTitle: "Sehari-hari — rebornian48",
    groups: [
      { g: "Kode QR", items: [
        { slug: "qr-generator", name: "Pembuat Kode QR", icon: "fa-solid fa-qrcode", desc: "QR teks/URL, Wi-Fi, kontak, WhatsApp — warna & logo, PNG/SVG.", kw: "qr code generator wifi vcard", build: qrGen },
        { slug: "qr-reader", name: "Pembaca Kode QR", icon: "fa-solid fa-expand", desc: "Baca QR dari gambar / tempel / jatuhkan.", kw: "qr reader scan baca", build: qrRead },
      ] },
      { g: "Hitung", items: [
        { slug: "persen", name: "Kalkulator Persen", icon: "fa-solid fa-percent", desc: "X% dari Y, perubahan %, harga setelah diskon.", kw: "persen percentage diskon", build: percent },
        { slug: "bagi-tagihan", name: "Bagi Tagihan & Tip", icon: "fa-solid fa-receipt", desc: "Hitung tip, pajak, dan bagian tiap orang.", kw: "tip bill split tagihan", build: tip },
        { slug: "cicilan", name: "Kalkulator Cicilan", icon: "fa-solid fa-building-columns", desc: "Angsuran anuitas/flat + tabel angsuran (CSV).", kw: "loan cicilan kredit bunga", build: loan },
        { slug: "rasio", name: "Kalkulator Rasio", icon: "fa-solid fa-ruler-combined", desc: "Cari sisi yang hilang & rasio sederhana.", kw: "aspect ratio rasio", build: aspect },
        { slug: "kalkulator-ekspresi", name: "Kalkulator Ekspresi", icon: "fa-solid fa-square-root-variable", desc: "Hitung ekspresi matematika (sqrt, sin, pi, ^, %).", kw: "math expression kalkulator rumus hitung", build: mathEval },
        { slug: "eta", name: "Perkiraan Selesai (ETA)", icon: "fa-solid fa-hourglass-half", desc: "Hitung sisa waktu & jam selesai dari progres item.", kw: "eta estimasi selesai progress waktu", build: etaCalc },
      ] },
      { g: "Tanggal & waktu", items: [
        { slug: "selisih-tanggal", name: "Selisih Tanggal", icon: "fa-solid fa-calendar-days", desc: "Hari, minggu, rentang, dan hari kerja antar 2 tanggal.", kw: "date difference selisih tanggal", build: dateDiff },
        { slug: "zona-waktu", name: "Konverter Zona Waktu", icon: "fa-solid fa-globe", desc: "Satu waktu di banyak kota (WIB/WITA/WIT + lainnya).", kw: "timezone zona waktu", build: timezone },
        { slug: "timer", name: "Timer & Stopwatch", icon: "fa-solid fa-stopwatch", desc: "Hitung mundur berbunyi + stopwatch dengan lap.", kw: "timer stopwatch countdown", build: timer },
      ] },
      { g: "Warna", items: [
        { slug: "konverter-warna", name: "Konverter Warna", icon: "fa-solid fa-palette", desc: "HEX/RGB/HSL/HSV/CMYK + cek kontras WCAG.", kw: "color converter hex rgb warna", build: colorConv },
      ] },
      { g: "Berkas", items: [
        { slug: "zip", name: "Kompres ke ZIP", icon: "fa-solid fa-file-zipper", desc: "Kemas banyak berkas jadi satu ZIP.", kw: "zip arsip kompres", build: zipFiles },
        { slug: "unzip", name: "Buka ZIP", icon: "fa-solid fa-box-open", desc: "Buka ZIP & unduh isinya (satu / semua).", kw: "unzip extract buka zip", build: unzipFiles },
        { slug: "invoice", name: "Pembuat Invoice", icon: "fa-solid fa-file-invoice", desc: "Isi invoice (PPN, diskon, terbilang) → simpan PDF.", kw: "invoice kwitansi nota", build: invoice },
      ] },
      { g: "Sudah ada di tool lain", items: [
        { slug: "password", name: "Pembuat Kata Sandi", icon: "fa-solid fa-key", desc: "Buat kata sandi kuat (ada di Randomizer).", kw: "password sandi", out: "/randomizer/", outLabel: "Buka di Randomizer" },
        { slug: "pengacak", name: "Pengacak", icon: "fa-solid fa-shuffle", desc: "Acak nama/angka/dadu (ada di Randomizer).", kw: "random picker acak", out: "/randomizer/", outLabel: "Buka di Randomizer" },
        { slug: "satuan", name: "Konverter Satuan", icon: "fa-solid fa-ruler", desc: "Panjang, berat, suhu, dll. (ada di Calc).", kw: "unit converter satuan", out: "/calc/", outLabel: "Buka di Calc" },
        { slug: "umur", name: "Kalkulator Umur", icon: "fa-solid fa-cake-candles", desc: "Umur dalam tahun/bulan/hari (ada di Waktu).", kw: "age umur usia", out: "/waktu/", outLabel: "Buka di Waktu" },
      ] },
    ],
  });
})();
