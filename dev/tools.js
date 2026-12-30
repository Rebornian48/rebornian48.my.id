/* Developer & Keamanan — definisi alat. Memakai kerangka /assets/suite.js (window.Suite).
   Semua alat jalan 100% di browser, tanpa unggah & tanpa kirim ke server. */
(function () {
  "use strict";
  const { h, debounce, toast, copyText, download, esc, actions, ioTool, optChk, optSel, optNum, optTxt,
    chkInline, numInline, selInline, load } = Suite;

  // ---- helper kecil bersama ----
  const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
  const unb64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const hex = (bytes) => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
  const privacyNote = (t) => h("p", { class: "hint", style: "margin-top:10px" },
    h("i", { class: "fa-solid fa-lock", style: "margin-right:6px" }),
    t || "Semua diproses di perangkatmu. Tidak ada data yang dikirim ke mana pun.");

  // 1. Enkripsi & Dekripsi Teks (AES-GCM + PBKDF2)
  function encryptText() {
    const inp = h("textarea", { class: "mono", placeholder: "Teks yang mau dienkripsi / teks terenkripsi (Base64)…", spellcheck: "false" });
    const pass = h("input", { class: "txt", type: "password", placeholder: "kata sandi" });
    const out = h("textarea", { class: "out mono", readonly: true, placeholder: "Hasil…" });
    const msg = h("span", { class: "hint" });
    async function deriveKey(password, salt, usage) {
      const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, [usage]);
    }
    async function enc() {
      msg.textContent = ""; out.value = "";
      if (!inp.value || !pass.value) { msg.textContent = "Isi teks dan kata sandi."; return; }
      try {
        const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveKey(pass.value, salt, "encrypt");
        const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(inp.value));
        const buf = new Uint8Array(16 + 12 + ct.byteLength); buf.set(salt, 0); buf.set(iv, 16); buf.set(new Uint8Array(ct), 28);
        out.value = b64(buf); msg.textContent = "Terenkripsi (AES-256-GCM)."; msg.style.color = "var(--ok)";
      } catch (e) { msg.textContent = "⚠ " + e.message; msg.style.color = "var(--crit)"; }
    }
    async function dec() {
      msg.textContent = ""; out.value = "";
      if (!inp.value || !pass.value) { msg.textContent = "Isi teks terenkripsi dan kata sandi."; return; }
      try {
        const buf = unb64(inp.value.trim());
        const salt = buf.slice(0, 16), iv = buf.slice(16, 28), ct = buf.slice(28);
        const key = await deriveKey(pass.value, salt, "decrypt");
        const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct);
        out.value = new TextDecoder().decode(pt); msg.textContent = "Berhasil didekripsi."; msg.style.color = "var(--ok)";
      } catch (e) { msg.textContent = "⚠ Gagal — kata sandi salah atau data rusak."; msg.style.color = "var(--crit)"; }
    }
    return h("div", { class: "card" },
      h("div", { class: "col", style: "margin-bottom:10px" }, h("span", { class: "lbl" }, "Teks / Ciphertext"), inp),
      h("div", { class: "row", style: "align-items:flex-end;gap:10px;margin-bottom:12px" },
        h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "Kata sandi"), pass),
        h("button", { class: "btn sm pri", onclick: enc }, h("i", { class: "fa-solid fa-lock" }), " Enkripsi"),
        h("button", { class: "btn sm", onclick: dec }, h("i", { class: "fa-solid fa-lock-open" }), " Dekripsi")),
      h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, h("div", { class: "row" }, actions(() => out.value), msg)),
      privacyNote("AES-256-GCM dengan kunci diturunkan PBKDF2 (150.000 iterasi). Kata sandi tidak disimpan."));
  }

  // 2. Pembuat Kunci RSA (PEM)
  function rsaKeygen() {
    const out1 = h("textarea", { class: "out mono", readonly: true, style: "min-height:150px" });
    const out2 = h("textarea", { class: "out mono", readonly: true, style: "min-height:150px" });
    const msg = h("span", { class: "hint" }); let bits = 2048;
    function pem(label, buf) { const b = b64(buf).replace(/(.{64})/g, "$1\n"); return "-----BEGIN " + label + "-----\n" + b + "\n-----END " + label + "-----"; }
    async function gen() {
      msg.textContent = "Membuat…"; msg.style.color = "";
      try {
        const kp = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
        const pub = await crypto.subtle.exportKey("spki", kp.publicKey);
        const prv = await crypto.subtle.exportKey("pkcs8", kp.privateKey);
        out1.value = pem("PUBLIC KEY", pub); out2.value = pem("PRIVATE KEY", prv);
        msg.textContent = "Selesai — kunci " + bits + " bit."; msg.style.color = "var(--ok)";
      } catch (e) { msg.textContent = "⚠ " + e.message; msg.style.color = "var(--crit)"; }
    }
    const opt = h("div", { class: "opts" }, selInline("Ukuran kunci", [["2048", "2048 bit"], ["3072", "3072 bit"], ["4096", "4096 bit (lambat)"]], "2048", v => bits = +v),
      h("button", { class: "btn sm pri", onclick: gen }, h("i", { class: "fa-solid fa-key" }), " Buat kunci"), msg);
    setTimeout(gen, 0);
    return h("div", { class: "card" }, opt,
      h("div", { class: "io", style: "margin-top:12px" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Kunci publik (PEM)"), out1, actions(() => out1.value, () => "public.pem")),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Kunci privat (PEM)"), out2, actions(() => out2.value, () => "private.pem"))),
      privacyNote("Kunci dibuat dengan Web Crypto di perangkatmu. Jangan pernah bagikan kunci privat."));
  }

  // 3. Pembuat HMAC
  function hmacGen() {
    const inp = h("textarea", { placeholder: "Pesan…", spellcheck: "false" });
    const key = h("input", { class: "txt mono", placeholder: "kunci rahasia" });
    const out = h("input", { class: "txt mono", readonly: true });
    let algo = "SHA-256";
    async function run() {
      if (!inp.value && !key.value) { out.value = ""; return; }
      try {
        const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key.value), { name: "HMAC", hash: algo }, false, ["sign"]);
        const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(inp.value));
        out.value = hex(sig);
      } catch (e) { out.value = "⚠ " + e.message; }
    }
    const deb = debounce(run, 160);[inp, key].forEach(e => e.addEventListener("input", deb));
    const opt = h("div", { class: "opts" }, selInline("Algoritma", [["SHA-1", "HMAC-SHA-1"], ["SHA-256", "HMAC-SHA-256"], ["SHA-384", "HMAC-SHA-384"], ["SHA-512", "HMAC-SHA-512"]], "SHA-256", v => { algo = v; run(); }));
    return h("div", { class: "card" }, opt,
      h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Pesan"), inp),
      h("div", { class: "col", style: "margin-top:10px" }, h("span", { class: "lbl" }, "Kunci"), key),
      h("div", { class: "col", style: "margin-top:10px" }, h("span", { class: "lbl" }, "HMAC (hex)"), out, actions(() => out.value)),
      privacyNote());
  }

  // 4. Pembuat Kode OTP (TOTP)
  function otpGen() {
    function b32dec(s) { s = s.replace(/[=\s]/g, "").toUpperCase(); const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"; let bits = "", out = []; for (const c of s) { const i = A.indexOf(c); if (i < 0) throw new Error("Bukan Base32"); bits += i.toString(2).padStart(5, "0"); } for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2)); return new Uint8Array(out); }
    function b32enc(bytes) { const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"; let bits = "", out = ""; for (const b of bytes) bits += b.toString(2).padStart(8, "0"); for (let i = 0; i + 5 <= bits.length; i += 5) out += A[parseInt(bits.slice(i, i + 5), 2)]; const r = bits.length % 5; if (r) out += A[parseInt(bits.slice(-r).padEnd(5, "0"), 2)]; return out; }
    const secret = h("input", { class: "txt mono", placeholder: "secret Base32, mis. JBSWY3DPEHPK3PXP" });
    const label = h("input", { class: "txt", placeholder: "nama akun (opsional)" });
    const code = h("div", { class: "n mono", style: "font-size:40px;letter-spacing:4px" }, "––– –––");
    const bar = h("div", { style: "height:6px;border-radius:4px;background:var(--line);overflow:hidden;margin-top:8px" });
    const fill = h("div", { style: "height:100%;background:var(--accent);width:100%;transition:width .3s linear" }); bar.append(fill);
    const uri = h("input", { class: "txt mono", readonly: true });
    const qrBox = h("div", { style: "margin-top:10px" });
    let timer;
    async function totp(now) {
      const key = b32dec(secret.value); const counter = Math.floor(now / 30000);
      const buf = new ArrayBuffer(8), dv = new DataView(buf); dv.setUint32(4, counter >>> 0); dv.setUint32(0, Math.floor(counter / 2 ** 32));
      const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
      const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, buf));
      const o = sig[19] & 0xf; const bin = ((sig[o] & 0x7f) << 24) | (sig[o + 1] << 16) | (sig[o + 2] << 8) | sig[o + 3];
      return (bin % 1000000).toString().padStart(6, "0");
    }
    function renderQR() {
      qrBox.replaceChildren(); if (!secret.value) { uri.value = ""; return; }
      const u = "otpauth://totp/" + encodeURIComponent(label.value || "akun") + "?secret=" + secret.value.replace(/\s/g, "") + "&issuer=rebornian48";
      uri.value = u;
      Suite.load("/assets/vendor/qrcode-generator.min.js").then(() => {
        try { const qr = window.qrcode(0, "M"); qr.addData(u); qr.make(); qrBox.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 4, scalable: true }); const svg = qrBox.querySelector("svg"); if (svg) { svg.style.width = "160px"; svg.style.height = "160px"; svg.style.background = "#fff"; svg.style.borderRadius = "8px"; svg.style.padding = "6px"; } } catch (e) {}
      });
    }
    async function tick() {
      if (!secret.value.trim()) { code.textContent = "––– –––"; fill.style.width = "100%"; return; }
      try { const now = Date.now(); const c = await totp(now); code.textContent = c.slice(0, 3) + " " + c.slice(3); code.style.color = ""; const rem = 30 - Math.floor((now / 1000) % 30); fill.style.width = (rem / 30 * 100) + "%"; }
      catch (e) { code.textContent = "⚠"; code.style.color = "var(--crit)"; }
    }
    const deb = debounce(() => { tick(); renderQR(); }, 200); secret.addEventListener("input", deb); label.addEventListener("input", debounce(renderQR, 300));
    const randBtn = h("button", { class: "btn sm", onclick: () => { secret.value = b32enc(crypto.getRandomValues(new Uint8Array(20))); tick(); renderQR(); } }, h("i", { class: "fa-solid fa-dice" }), " Secret acak");
    timer = setInterval(tick, 1000); setTimeout(() => { tick(); renderQR(); }, 0);
    const node = h("div", { class: "card" },
      h("div", { class: "col" }, h("span", { class: "lbl" }, "Secret (Base32)"), h("div", { class: "row" }, secret, randBtn)),
      h("div", { class: "col", style: "margin-top:10px" }, h("span", { class: "lbl" }, "Nama akun"), label),
      h("div", { style: "text-align:center;margin:18px 0;padding:16px;border:1px solid var(--line);border-radius:12px" }, h("div", { class: "lbl", style: "margin-bottom:6px" }, "Kode TOTP (periode 30 dtk)"), code, bar),
      h("div", { style: "text-align:center" }, qrBox),
      h("div", { class: "col", style: "margin-top:10px" }, h("span", { class: "lbl" }, "otpauth URI"), uri, actions(() => uri.value)),
      privacyNote("Secret tidak disimpan. Jangan ketik secret OTP akun aslimu di situs mana pun yang tidak kamu percaya."));
    return { node, cleanup: () => clearInterval(timer) };
  }

  // 5. Header Basic Auth
  function basicAuth() {
    const u = h("input", { class: "txt", placeholder: "username" }), p = h("input", { class: "txt", placeholder: "password" });
    const out = h("input", { class: "txt mono", readonly: true });
    const run = () => { try { const t = btoa(u.value + ":" + p.value); out.value = "Authorization: Basic " + t; } catch (e) { out.value = "⚠ karakter non-Latin, pakai mode UTF-8"; } };
    [u, p].forEach(e => e.addEventListener("input", debounce(run, 120))); setTimeout(run, 0);
    return h("div", { class: "card" },
      h("div", { class: "row", style: "margin-bottom:12px" }, h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "Username"), u), h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "Password"), p)),
      h("div", { class: "col" }, h("span", { class: "lbl" }, "Header"), out, actions(() => out.value)), privacyNote());
  }

  // 6. Samarkan Teks
  function obfuscator() {
    return ioTool({ inLabel: "Teks asli", outLabel: "Tersamar", mono: true, placeholder: "0812-3456-7890",
      opts: [optNum("keepS", "tampil depan", 2, 0, 50), optNum("keepE", "tampil belakang", 2, 0, 50), optTxt("ch", "karakter samar"), optChk("space", "samarkan spasi juga")],
      process: (t, o) => { const ch = o.ch || "*"; const chars = [...t]; const n = chars.length; const s = Math.max(0, o.keepS | 0), e = Math.max(0, o.keepE | 0); return chars.map((c, i) => { if (i < s || i >= n - e) return c; if (!o.space && /\s/.test(c)) return c; return ch[0]; }).join(""); } });
  }

  // 7. Bedah URL
  function urlParser() {
    const inp = h("input", { class: "txt mono", placeholder: "https://user:pass@contoh.com:8080/jalur/ke?a=1&b=2#bagian" });
    const out = h("div", { class: "col", style: "gap:6px" });
    const kv = (k, v) => h("div", { class: "row", style: "gap:8px;align-items:center" }, h("span", { class: "lbl", style: "min-width:92px" }, k), h("span", { class: "mono", style: "font-size:13px;word-break:break-all" }, v || h("em", { class: "hint" }, "—")));
    const run = () => {
      out.replaceChildren(); const v = inp.value.trim(); if (!v) return;
      let u; try { u = new URL(v); } catch (e) { out.append(h("p", { class: "hint warn" }, "⚠ URL tidak valid.")); return; }
      out.append(kv("Protokol", u.protocol.replace(":", "")), kv("Host", u.hostname), kv("Port", u.port), kv("Jalur", u.pathname), kv("Fragment", u.hash.replace("#", "")), u.username ? kv("User", u.username) : null, u.password ? kv("Password", u.password) : null);
      const params = [...u.searchParams.entries()];
      if (params.length) { out.append(h("span", { class: "lbl", style: "margin-top:8px" }, "Parameter query (" + params.length + ")")); params.forEach(([k, val]) => out.append(h("div", { class: "row", style: "gap:8px" }, h("span", { class: "chip mono" }, k), h("span", { class: "mono", style: "font-size:13px;word-break:break-all" }, "= " + val)))); }
    };
    inp.addEventListener("input", debounce(run, 150));
    return h("div", { class: "card" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "URL"), inp), h("div", { style: "margin-top:14px" }, out));
  }

  // 8. Pembuat Meta Open Graph
  function ogMeta() {
    const f = {};
    const field = (k, label, ph) => { const i = h("input", { class: "txt", placeholder: ph }); f[k] = i; i.addEventListener("input", debounce(run, 150)); return h("div", { class: "col", style: "flex:1;min-width:200px" }, h("span", { class: "lbl" }, label), i); };
    const typeSel = h("select"); [["website", "website"], ["article", "article"], ["product", "product"], ["profile", "profile"]].forEach(([v, t]) => typeSel.append(h("option", { value: v }, t))); typeSel.addEventListener("change", run);
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:200px" });
    function run() {
      const g = (k) => esc((f[k] && f[k].value || "").trim()); const L = [];
      const add = (p, c) => { if (c) L.push('<meta property="' + p + '" content="' + c + '">'); };
      const addN = (n, c) => { if (c) L.push('<meta name="' + n + '" content="' + c + '">'); };
      if (g("title")) L.push("<title>" + g("title") + "</title>");
      addN("description", g("desc"));
      add("og:type", esc(typeSel.value)); add("og:title", g("title")); add("og:description", g("desc")); add("og:url", g("url")); add("og:image", g("image")); add("og:site_name", g("site"));
      L.push(""); addN("twitter:card", g("image") ? "summary_large_image" : "summary"); addN("twitter:title", g("title")); addN("twitter:description", g("desc")); addN("twitter:image", g("image"));
      out.value = L.join("\n");
    }
    const fields = h("div", { class: "row", style: "flex-wrap:wrap;gap:10px" }, field("title", "Judul", "Judul halaman"), field("site", "Nama situs", "rebornian48"), field("desc", "Deskripsi", "Ringkasan singkat"), field("url", "URL", "https://…"), field("image", "Gambar (URL)", "https://…/og.png"), h("div", { class: "col", style: "min-width:160px" }, h("span", { class: "lbl" }, "Tipe"), typeSel));
    setTimeout(run, 0);
    return h("div", { class: "card" }, fields, h("div", { class: "col", style: "margin-top:14px" }, h("span", { class: "lbl" }, "Tag <head>"), out, actions(() => out.value)));
  }

  // 9. Info Perangkat
  function deviceInfo() {
    const box = h("div", { class: "col", style: "gap:6px" });
    const kv = (k, v) => h("div", { class: "row", style: "gap:8px;align-items:baseline" }, h("span", { class: "lbl", style: "min-width:150px" }, k), h("span", { class: "mono", style: "font-size:13px;word-break:break-all" }, String(v)));
    const n = navigator, s = screen;
    const rows = [
      ["User-Agent", n.userAgent], ["Platform", n.platform || "—"], ["Bahasa", (n.languages || [n.language]).join(", ")],
      ["Layar", s.width + " × " + s.height + " px"], ["Area layar", s.availWidth + " × " + s.availHeight + " px"], ["Viewport", innerWidth + " × " + innerHeight + " px"],
      ["Device pixel ratio", devicePixelRatio], ["Kedalaman warna", s.colorDepth + " bit"], ["Inti CPU (logis)", n.hardwareConcurrency || "tidak diketahui"],
      ["Memori perkiraan", n.deviceMemory ? n.deviceMemory + " GB" : "tidak diungkap"], ["Titik sentuh maks", n.maxTouchPoints || 0],
      ["Online", n.onLine ? "ya" : "tidak"], ["Cookie aktif", n.cookieEnabled ? "ya" : "tidak"], ["Zona waktu", Intl.DateTimeFormat().resolvedOptions().timeZone],
      ["Do Not Track", n.doNotTrack || "tidak diatur"]
    ];
    rows.forEach(([k, v]) => box.append(kv(k, v)));
    return h("div", { class: "card" }, box, privacyNote("Semua data dibaca lokal dari browser-mu dan hanya ditampilkan di sini."));
  }

  // 10. Kode Status HTTP
  const HTTP = {
    "100": "Continue — server menerima header, lanjutkan kirim body.", "101": "Switching Protocols — ganti protokol (mis. ke WebSocket).", "103": "Early Hints — kirim sebagian header lebih awal.",
    "200": "OK — permintaan berhasil.", "201": "Created — sumber daya baru dibuat.", "202": "Accepted — diterima tapi belum diproses.", "204": "No Content — berhasil, tanpa isi balasan.", "206": "Partial Content — sebagian isi (unduhan lanjut/stream).",
    "301": "Moved Permanently — pindah permanen ke URL baru.", "302": "Found — pengalihan sementara.", "303": "See Other — lihat URL lain (GET).", "304": "Not Modified — pakai versi cache.", "307": "Temporary Redirect — alihkan sementara, metode tetap.", "308": "Permanent Redirect — alihkan permanen, metode tetap.",
    "400": "Bad Request — permintaan salah bentuk.", "401": "Unauthorized — perlu autentikasi.", "402": "Payment Required — perlu pembayaran (jarang).", "403": "Forbidden — dilarang meski sudah login.", "404": "Not Found — sumber daya tidak ada.", "405": "Method Not Allowed — metode HTTP tidak diizinkan.", "408": "Request Timeout — kehabisan waktu.", "409": "Conflict — bentrok state (mis. versi).", "410": "Gone — sudah dihapus permanen.", "413": "Payload Too Large — body terlalu besar.", "415": "Unsupported Media Type — tipe konten tak didukung.", "418": "I'm a teapot — lelucon RFC 2324.", "422": "Unprocessable Entity — validasi gagal.", "429": "Too Many Requests — kena rate limit.",
    "500": "Internal Server Error — kesalahan server umum.", "501": "Not Implemented — fitur belum ada.", "502": "Bad Gateway — balasan buruk dari server hulu.", "503": "Service Unavailable — server sibuk/maintenance.", "504": "Gateway Timeout — server hulu lambat.", "507": "Insufficient Storage — penyimpanan server penuh."
  };
  function httpStatus() {
    const q = h("input", { class: "txt", type: "search", placeholder: "cari kode atau kata, mis. 404 / redirect / timeout" });
    const list = h("div", { class: "col", style: "gap:4px;margin-top:12px" });
    const cls = (c) => ({ "1": "Info", "2": "Sukses", "3": "Pengalihan", "4": "Error klien", "5": "Error server" }[c[0]] || "");
    function run() {
      list.replaceChildren(); const f = q.value.trim().toLowerCase();
      Object.entries(HTTP).filter(([c, d]) => !f || c.includes(f) || d.toLowerCase().includes(f)).forEach(([c, d]) => {
        list.append(h("div", { class: "row", style: "gap:10px;align-items:baseline;padding:6px 0;border-bottom:1px solid var(--line)" }, h("b", { class: "mono", style: "min-width:46px;font-size:16px" }, c), h("span", { class: "chip", style: "min-width:92px" }, cls(c)), h("span", { style: "flex:1;font-size:14px" }, d)));
      });
      if (!list.children.length) list.append(h("p", { class: "hint" }, "Tidak ada kode cocok."));
    }
    q.addEventListener("input", debounce(run, 120)); setTimeout(run, 0);
    return h("div", { class: "card" }, q, list);
  }

  // 11. Info Tombol Keyboard
  function keycodeInfo() {
    const hint = h("div", { style: "text-align:center;padding:30px;border:2px dashed var(--line);border-radius:12px;font-size:17px" }, "Tekan tombol apa pun…");
    const box = h("div", { class: "col", style: "gap:6px;margin-top:14px" });
    const kv = (k, v) => h("div", { class: "row", style: "gap:8px" }, h("span", { class: "lbl", style: "min-width:120px" }, k), h("span", { class: "mono" }, v));
    function on(e) {
      e.preventDefault(); hint.textContent = e.key === " " ? "(Spasi)" : e.key;
      box.replaceChildren(kv("event.key", JSON.stringify(e.key)), kv("event.code", e.code), kv("keyCode", e.keyCode), kv("which", e.which), kv("location", e.location), kv("Modifier", ["ctrl:" + e.ctrlKey, "alt:" + e.altKey, "shift:" + e.shiftKey, "meta:" + e.metaKey].join("  ")));
    }
    window.addEventListener("keydown", on);
    const node = h("div", { class: "card", tabindex: "0" }, hint, box, privacyNote("Klik di halaman ini lalu tekan tombol. Tidak ada tombol yang direkam."));
    return { node, cleanup: () => window.removeEventListener("keydown", on) };
  }

  // 12. Buka Outlook SafeLink / redirect
  function safelink() {
    return ioTool({ inLabel: "Tautan SafeLink / redirect", outLabel: "Tautan asli", mono: true, placeholder: "https://…safelinks.protection.outlook.com/?url=https%3A%2F%2Fcontoh.com…",
      process: (t) => { const v = t.trim(); if (!v) return ""; let u; try { u = new URL(v); } catch (e) { return "⚠ URL tidak valid"; } for (const p of ["url", "u", "q", "target", "dest", "redirect", "to"]) { const x = u.searchParams.get(p); if (x) { try { return decodeURIComponent(x); } catch (e) { return x; } } } return "Tidak menemukan parameter redirect. URL ini mungkin sudah asli."; } });
  }

  // 13. Normalisasi Email
  function emailNorm() {
    const inp = h("textarea", { class: "mono", placeholder: "satu email per baris…\nBu.Di+promo@Gmail.Com", spellcheck: "false" });
    const out = h("textarea", { class: "out mono", readonly: true }); const info = h("span", { class: "hint" });
    let dropTags = true, gmailDots = true;
    function norm(e) {
      e = e.trim().toLowerCase(); if (!e.includes("@")) return null; let [loc, dom] = e.split("@"); if (!dom) return null;
      if (dom === "googlemail.com") dom = "gmail.com";
      if (dropTags) loc = loc.split("+")[0];
      if (gmailDots && dom === "gmail.com") loc = loc.replace(/\./g, "");
      return loc + "@" + dom;
    }
    function run() {
      const lines = inp.value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
      const seen = new Set(), res = []; let dup = 0;
      lines.forEach(l => { const n = norm(l); if (!n) { res.push("⚠ " + l); return; } if (seen.has(n)) { dup++; return; } seen.add(n); res.push(n); });
      out.value = res.join("\n"); info.textContent = seen.size + " unik" + (dup ? " · " + dup + " duplikat dibuang" : "");
    }
    inp.addEventListener("input", debounce(run, 160));
    const opt = h("div", { class: "opts" }, chkInline("buang tag +label", v => { dropTags = v; run(); }, true), chkInline("buang titik (Gmail)", v => { gmailDots = v; run(); }, true), info);
    return h("div", { class: "card" }, opt, h("div", { class: "io", style: "margin-top:12px" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Email"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Ternormalisasi"), out, actions(() => out.value))), privacyNote());
  }

  // 14. Tipe MIME
  const MIME = {
    "txt": "text/plain", "html": "text/html", "htm": "text/html", "css": "text/css", "csv": "text/csv", "md": "text/markdown", "xml": "application/xml", "json": "application/json", "js": "text/javascript", "mjs": "text/javascript",
    "jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "gif": "image/gif", "webp": "image/webp", "avif": "image/avif", "svg": "image/svg+xml", "bmp": "image/bmp", "ico": "image/x-icon", "heic": "image/heic", "tif": "image/tiff", "tiff": "image/tiff",
    "mp3": "audio/mpeg", "wav": "audio/wav", "ogg": "audio/ogg", "oga": "audio/ogg", "m4a": "audio/mp4", "flac": "audio/flac", "aac": "audio/aac", "weba": "audio/webm",
    "mp4": "video/mp4", "m4v": "video/mp4", "webm": "video/webm", "mov": "video/quicktime", "avi": "video/x-msvideo", "mkv": "video/x-matroska", "mpeg": "video/mpeg", "3gp": "video/3gpp",
    "pdf": "application/pdf", "zip": "application/zip", "gz": "application/gzip", "tar": "application/x-tar", "rar": "application/vnd.rar", "7z": "application/x-7z-compressed",
    "doc": "application/msword", "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "xls": "application/vnd.ms-excel", "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "ppt": "application/vnd.ms-powerpoint", "pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "woff": "font/woff", "woff2": "font/woff2", "ttf": "font/ttf", "otf": "font/otf", "eot": "application/vnd.ms-fontobject",
    "wasm": "application/wasm", "bin": "application/octet-stream", "apk": "application/vnd.android.package-archive", "epub": "application/epub+zip", "rtf": "application/rtf", "ics": "text/calendar"
  };
  function mimeTypes() {
    const q = h("input", { class: "txt", type: "search", placeholder: "cari ekstensi (png) atau tipe (image/…)" });
    const list = h("div", { class: "col", style: "gap:3px;margin-top:12px" });
    function run() {
      list.replaceChildren(); const f = q.value.trim().toLowerCase().replace(/^\./, "");
      const rows = Object.entries(MIME).filter(([e, m]) => !f || e.includes(f) || m.includes(f));
      rows.slice(0, 200).forEach(([e, m]) => list.append(h("div", { class: "row", style: "gap:10px;padding:5px 0;border-bottom:1px solid var(--line)" }, h("span", { class: "chip mono", style: "min-width:60px" }, "." + e), h("span", { class: "mono", style: "flex:1;font-size:13px" }, m), h("button", { class: "btn sm", onclick: () => copyText(m) }, h("i", { class: "fa-regular fa-copy" })))));
      if (!rows.length) list.append(h("p", { class: "hint" }, "Tidak ada yang cocok."));
    }
    q.addEventListener("input", debounce(run, 120)); setTimeout(run, 0);
    return h("div", { class: "card" }, q, list);
  }

  // 15. Kalkulator Chmod
  function chmod() {
    const grid = h("div", { style: "display:grid;grid-template-columns:auto repeat(3,1fr);gap:8px;align-items:center;max-width:380px" });
    const state = { u: { r: 1, w: 1, x: 0 }, g: { r: 1, w: 0, x: 0 }, o: { r: 1, w: 0, x: 0 } };
    const octalOut = h("input", { class: "txt mono", style: "font-size:22px;width:120px;text-align:center" });
    const symOut = h("input", { class: "txt mono", readonly: true, style: "width:140px;text-align:center" });
    const cmdOut = h("input", { class: "txt mono", readonly: true });
    const names = { u: "Pemilik", g: "Grup", o: "Lainnya" }, perms = ["r", "w", "x"];
    function sync() {
      let oct = "", sym = "";
      for (const who of ["u", "g", "o"]) { const s = state[who]; oct += (s.r * 4 + s.w * 2 + s.x * 1); sym += (s.r ? "r" : "-") + (s.w ? "w" : "-") + (s.x ? "x" : "-"); }
      octalOut.value = oct; symOut.value = sym; cmdOut.value = "chmod " + oct + " berkas";
    }
    function build() {
      grid.replaceChildren(h("span", null, ""), h("span", { class: "lbl", style: "text-align:center" }, "baca r"), h("span", { class: "lbl", style: "text-align:center" }, "tulis w"), h("span", { class: "lbl", style: "text-align:center" }, "jalan x"));
      for (const who of ["u", "g", "o"]) { grid.append(h("span", { class: "lbl" }, names[who])); perms.forEach(p => { const c = h("input", { type: "checkbox" }); c.checked = !!state[who][p]; c.addEventListener("change", () => { state[who][p] = c.checked ? 1 : 0; sync(); }); grid.append(h("label", { style: "display:flex;justify-content:center" }, c)); }); }
      sync();
    }
    octalOut.addEventListener("input", () => { const v = octalOut.value.replace(/[^0-7]/g, "").slice(-3).padStart(3, "0"); if (!/^[0-7]{3}$/.test(v)) return; ["u", "g", "o"].forEach((who, i) => { const d = +v[i]; state[who] = { r: d >= 4 ? 1 : 0, w: d % 4 >= 2 ? 1 : 0, x: d % 2 }; }); build(); });
    build();
    return h("div", { class: "card" }, grid,
      h("div", { class: "row", style: "margin-top:16px;gap:16px;align-items:flex-end;flex-wrap:wrap" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Oktal"), octalOut), h("div", { class: "col" }, h("span", { class: "lbl" }, "Simbolik"), symOut), h("div", { class: "col", style: "flex:1;min-width:200px" }, h("span", { class: "lbl" }, "Perintah"), cmdOut)),
      privacyNote("Centang izin atau ketik angka oktal (mis. 755). Keduanya sinkron."));
  }

  // 16. Pembuat Placeholder SVG
  function svgPlaceholder() {
    const mk = (w, h2, bg, fg, txt) => { const t = txt || (w + "×" + h2); return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h2 + '" viewBox="0 0 ' + w + ' ' + h2 + '"><rect width="' + w + '" height="' + h2 + '" fill="' + bg + '"/><text x="50%" y="50%" fill="' + fg + '" font-family="sans-serif" font-size="' + Math.max(10, Math.round(Math.min(w, h2) / 6)) + '" dominant-baseline="middle" text-anchor="middle">' + esc(t) + '</text></svg>'; };
    const wIn = h("input", { class: "txt", type: "number", value: 640, min: 1, style: "width:100px" }), hIn = h("input", { class: "txt", type: "number", value: 360, min: 1, style: "width:100px" });
    const bgIn = h("input", { type: "color", value: "#e2e2e2", style: "width:48px;height:34px" }), fgIn = h("input", { type: "color", value: "#555555", style: "width:48px;height:34px" });
    const txtIn = h("input", { class: "txt", placeholder: "(otomatis: lebar×tinggi)" });
    const prev = h("div", { style: "margin-top:12px;text-align:center;overflow:auto;max-height:260px;border:1px solid var(--line);border-radius:10px;padding:8px" });
    const code = h("textarea", { class: "out mono", readonly: true });
    function run() { const w = Math.max(1, +wIn.value || 1), h2 = Math.max(1, +hIn.value || 1); const svg = mk(w, h2, bgIn.value, fgIn.value, txtIn.value.trim()); prev.innerHTML = svg; const img = prev.querySelector("svg"); if (img) { img.style.maxWidth = "100%"; img.style.height = "auto"; } code.value = svg; }
    [wIn, hIn, txtIn].forEach(e => e.addEventListener("input", debounce(run, 150)));[bgIn, fgIn].forEach(e => e.addEventListener("input", run)); setTimeout(run, 0);
    const dataUri = () => "data:image/svg+xml," + encodeURIComponent(code.value);
    return h("div", { class: "card" },
      h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Lebar"), wIn), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Tinggi"), hIn), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Latar"), bgIn), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Teks"), fgIn), h("label", { class: "field", style: "gap:5px;flex:1" }, h("span", { class: "lbl" }, "Label"), txtIn)),
      prev, h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Kode SVG"), code, h("div", { class: "row" }, actions(() => code.value, () => "placeholder.svg"), h("button", { class: "btn sm", onclick: () => copyText(dataUri()) }, "Salin data URI"))));
  }

  // 17. Olah Daftar
  function listConverter() {
    const inp = h("textarea", { placeholder: "satu item per baris…", spellcheck: "false" });
    const out = h("textarea", { class: "out mono", readonly: true });
    let o = { split: "nl", trim: true, blank: true, dedupe: false, sort: "none", num: false, pre: "", suf: "", join: "nl", wrap: "none" };
    const sep = { nl: "\n", comma: ",", scomma: ", ", space: " ", semi: "; ", tab: "\t", pipe: " | " };
    function run() {
      let items; const src = inp.value;
      if (o.split === "nl") items = src.split(/\r?\n/); else if (o.split === "comma") items = src.split(","); else if (o.split === "space") items = src.split(/\s+/); else items = src.split(/[\n,;\s]+/);
      if (o.trim) items = items.map(x => x.trim());
      if (o.blank) items = items.filter(x => x !== "");
      if (o.dedupe) { const s = new Set(), r = []; items.forEach(x => { const k = x.toLowerCase(); if (!s.has(k)) { s.add(k); r.push(x); } }); items = r; }
      if (o.sort === "az") items = items.slice().sort(new Intl.Collator("id", { numeric: true }).compare);
      else if (o.sort === "za") items = items.slice().sort(new Intl.Collator("id", { numeric: true }).compare).reverse();
      else if (o.sort === "rev") items = items.slice().reverse();
      const wrap = { none: x => x, quote: x => '"' + x.replace(/"/g, '\\"') + '"', squote: x => "'" + x + "'", paren: x => "(" + x + ")", bracket: x => "[" + x + "]" }[o.wrap];
      items = items.map((x, i) => o.pre + (o.num ? (i + 1) + ". " : "") + wrap(x) + o.suf);
      out.value = items.join(sep[o.join]);
    }
    inp.addEventListener("input", debounce(run, 150));
    const opts = h("div", { class: "opts" },
      selInline("Pisah dari", [["nl", "baris baru"], ["comma", "koma"], ["space", "spasi"], ["any", "apa saja"]], "nl", v => { o.split = v; run(); }),
      selInline("Gabung dengan", [["nl", "baris baru"], ["comma", "koma"], ["scomma", "koma+spasi"], ["space", "spasi"], ["semi", "titik koma"], ["pipe", "pipa |"], ["tab", "tab"]], "nl", v => { o.join = v; run(); }),
      selInline("Urutkan", [["none", "—"], ["az", "A→Z"], ["za", "Z→A"], ["rev", "balik"]], "none", v => { o.sort = v; run(); }),
      selInline("Bungkus", [["none", "—"], ["quote", '"..."'], ["squote", "'...'"], ["paren", "(...)"], ["bracket", "[...]"]], "none", v => { o.wrap = v; run(); }),
      chkInline("trim", v => { o.trim = v; run(); }, true), chkInline("buang kosong", v => { o.blank = v; run(); }, true), chkInline("hapus duplikat", v => { o.dedupe = v; run(); }), chkInline("beri nomor", v => { o.num = v; run(); }));
    const prefx = h("input", { class: "txt", placeholder: "awalan", style: "width:120px" }), suff = h("input", { class: "txt", placeholder: "akhiran", style: "width:120px" });
    prefx.addEventListener("input", debounce(() => { o.pre = prefx.value; run(); }, 150)); suff.addEventListener("input", debounce(() => { o.suf = suff.value; run(); }, 150));
    return h("div", { class: "card" }, opts, h("div", { class: "opts" }, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Awalan"), prefx), h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Akhiran"), suff)),
      h("div", { class: "io", style: "margin-top:12px" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Daftar"), inp), h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, actions(() => out.value))));
  }

  // 18. Base64 Berkas (semua jenis)
  function base64File() {
    const drop = h("div", { style: "padding:28px;border:2px dashed var(--line);border-radius:12px;text-align:center;cursor:pointer" }, "Jatuhkan berkas di sini atau klik untuk memilih");
    const fInp = h("input", { type: "file", style: "display:none" });
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:140px" });
    const info = h("span", { class: "hint" }); const prev = h("div", { style: "margin-top:10px" });
    function handle(file) {
      if (!file) return; const r = new FileReader();
      r.onload = () => { out.value = r.result; const kb = (file.size / 1024).toFixed(1); info.textContent = file.name + " · " + (file.type || "tipe tak dikenal") + " · " + kb + " KB"; prev.replaceChildren(); if (/^image\//.test(file.type)) prev.append(h("img", { src: r.result, style: "max-width:200px;max-height:160px;border-radius:8px;border:1px solid var(--line)" })); };
      r.readAsDataURL(file);
    }
    drop.addEventListener("click", () => fInp.click());
    fInp.addEventListener("change", () => handle(fInp.files[0]));
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.style.borderColor = "var(--accent)"; });
    drop.addEventListener("dragleave", () => drop.style.borderColor = "");
    drop.addEventListener("drop", e => { e.preventDefault(); drop.style.borderColor = ""; handle(e.dataTransfer.files[0]); });
    // decode side
    const dIn = h("textarea", { class: "mono", placeholder: "data:...;base64,…  → unduh sebagai berkas", spellcheck: "false" });
    const dName = h("input", { class: "txt", placeholder: "nama-berkas.bin", value: "berkas.bin", style: "width:200px" });
    function dl() {
      const v = dIn.value.trim(); if (!v) { toast("Kosong"); return; }
      try { const m = v.match(/^data:([^;,]*)?(;base64)?,(.*)$/s); let mime = "application/octet-stream", data; if (m) { mime = m[1] || mime; data = m[2] ? unb64(m[3]) : new TextEncoder().encode(decodeURIComponent(m[3])); } else { data = unb64(v); } download(dName.value || "berkas.bin", new Blob([data], { type: mime })); }
      catch (e) { toast("Base64 tidak valid"); }
    }
    return h("div", { class: "card" }, drop, fInp, h("div", { class: "row", style: "margin-top:8px" }, info), prev,
      h("div", { class: "col", style: "margin-top:10px" }, h("span", { class: "lbl" }, "Data URI (Base64)"), out, actions(() => out.value)),
      h("hr", { style: "border:none;border-top:1px solid var(--line);margin:16px 0" }),
      h("div", { class: "col" }, h("span", { class: "lbl" }, "Base64 / data URI → berkas"), dIn, h("div", { class: "row", style: "margin-top:8px" }, dName, h("button", { class: "btn sm pri", onclick: dl }, h("i", { class: "fa-solid fa-download" }), " Unduh berkas"))),
      privacyNote());
  }

  // 19. Contekan Git
  function gitCheat() {
    const data = [
      ["Dasar", [["git init", "mulai repo baru"], ["git clone <url>", "salin repo"], ["git status", "lihat perubahan"], ["git add <berkas>", "stage berkas (`.` untuk semua)"], ["git commit -m \"pesan\"", "simpan commit"], ["git log --oneline --graph", "riwayat ringkas"]]],
      ["Cabang", [["git branch", "daftar cabang"], ["git switch -c <nama>", "buat & pindah cabang"], ["git switch <nama>", "pindah cabang"], ["git merge <nama>", "gabungkan cabang"], ["git branch -d <nama>", "hapus cabang"]]],
      ["Remote & sinkron", [["git remote -v", "lihat remote"], ["git fetch", "ambil tanpa gabung"], ["git pull", "ambil & gabung"], ["git push", "kirim commit"], ["git push -u origin <cabang>", "kirim + set upstream"]]],
      ["Batalkan", [["git restore <berkas>", "buang perubahan belum di-stage"], ["git restore --staged <berkas>", "batalkan stage"], ["git reset --soft HEAD~1", "batalkan commit terakhir, simpan perubahan"], ["git revert <hash>", "buat commit kebalikan"], ["git stash / git stash pop", "simpan sementara / ambil lagi"]]],
      ["Inspeksi", [["git diff", "beda belum di-stage"], ["git diff --staged", "beda yang di-stage"], ["git show <hash>", "detail satu commit"], ["git blame <berkas>", "siapa mengubah tiap baris"]]]
    ];
    return refCheat(data, "Cari perintah git…");
  }

  // 20. Contekan Regex
  function regexCheat() {
    const data = [
      ["Karakter", [["."   , "karakter apa pun (kecuali newline)"], ["\\d \\D", "digit / bukan digit"], ["\\w \\W", "huruf-angka-_ / bukan"], ["\\s \\S", "spasi / bukan spasi"], ["[abc]", "salah satu a, b, c"], ["[^abc]", "selain a, b, c"], ["[a-z]", "rentang a sampai z"]]],
      ["Jumlah", [["*", "0 atau lebih"], ["+", "1 atau lebih"], ["?", "0 atau 1 (opsional)"], ["{n}", "tepat n kali"], ["{n,}", "n kali atau lebih"], ["{n,m}", "antara n dan m"], ["*?  +?", "versi malas (sesedikit mungkin)"]]],
      ["Jangkar & grup", [["^", "awal baris/teks"], ["$", "akhir baris/teks"], ["\\b", "batas kata"], ["(...)", "grup penangkap"], ["(?:...)", "grup tanpa tangkap"], ["(?<nama>...)", "grup bernama"], ["a|b", "a atau b"]]],
      ["Lanjutan", [["(?=...)", "lookahead positif"], ["(?!...)", "lookahead negatif"], ["(?<=...)", "lookbehind positif"], ["\\1", "referensi balik grup 1"], ["\\. \\* \\+", "escape karakter khusus"]]],
      ["Flag", [["g", "global (semua kecocokan)"], ["i", "abaikan huruf besar/kecil"], ["m", "multiline (^ $ per baris)"], ["s", "dotall (. termasuk newline)"], ["u", "unicode"]]]
    ];
    const node = refCheat(data, "Cari pola regex…", h("a", { class: "btn sm", href: "/teks/#uji-regex" }, h("i", { class: "fa-solid fa-flask" }), " Uji di Uji Regex →"));
    return node;
  }

  // generic cheatsheet renderer
  function refCheat(groups, ph, extra) {
    const q = h("input", { class: "txt", type: "search", placeholder: ph });
    const wrap = h("div", { style: "margin-top:12px" });
    function run() {
      wrap.replaceChildren(); const f = q.value.trim().toLowerCase(); let any = false;
      groups.forEach(([title, rows]) => {
        const filtered = rows.filter(([c, d]) => !f || c.toLowerCase().includes(f) || d.toLowerCase().includes(f));
        if (!filtered.length) return; any = true;
        wrap.append(h("div", { class: "grp", style: "margin-top:14px" }, title));
        filtered.forEach(([c, d]) => wrap.append(h("div", { class: "row", style: "gap:12px;padding:5px 0;border-bottom:1px solid var(--line);align-items:baseline" }, h("code", { class: "chip mono", style: "min-width:150px;white-space:nowrap" }, c), h("span", { style: "flex:1;font-size:14px", html: esc(d).replace(/`([^`]+)`/g, "<code class='mono'>$1</code>") }))));
      });
      if (!any) wrap.append(h("p", { class: "hint" }, "Tidak ada yang cocok."));
    }
    q.addEventListener("input", debounce(run, 120)); setTimeout(run, 0);
    return h("div", { class: "card" }, h("div", { class: "row" }, q, extra || null), wrap);
  }

  // ====== GELOMBANG B — alat dengan pustaka di-self-host (assets/vendor) ======
  const VENDOR = "/assets/vendor/";
  const shortErr = (e) => String((e && e.message) || e).split("\n")[0].slice(0, 220);
  // lazy loader per-pustaka (cache promise)
  const _p = {};
  const need = (file) => _p[file] || (_p[file] = load(VENDOR + file));
  const needFmt = () => Promise.all([need("js-yaml.min.js"), need("smol-toml.min.js"), need("fast-xml-parser.min.js")]);
  const _css = {};
  const loadCss = (file) => { if (_css[file]) return; _css[file] = 1; document.head.append(h("link", { rel: "stylesheet", href: VENDOR + file })); };

  // 21. Konverter Format Data (JSON / YAML / TOML / XML)
  function dataFormatConverter() {
    const FORMATS = [["json", "JSON"], ["yaml", "YAML"], ["toml", "TOML"], ["xml", "XML"]];
    let from = "json", to = "yaml";
    const inp = h("textarea", { class: "mono", placeholder: "Tempel data di sini…", spellcheck: "false", style: "min-height:240px" });
    const out = h("textarea", { class: "out mono", readonly: true, placeholder: "Hasil…", style: "min-height:240px" });
    const msg = h("span", { class: "hint" });
    const mkSel = (val, on) => { const s = h("select"); FORMATS.forEach(([v, t]) => s.append(h("option", { value: v }, t))); s.value = val; s.addEventListener("change", () => on(s.value)); return s; };
    const sFrom = mkSel(from, v => { from = v; run(); });
    const sTo = mkSel(to, v => { to = v; run(); });
    function parseIn(text, fmt) {
      if (fmt === "json") return JSON.parse(text);
      if (fmt === "yaml") return window.jsyaml.load(text);
      if (fmt === "toml") return window.smolToml.parse(text);
      const p = new window.fxp.XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_", parseAttributeValue: true, parseTagValue: true, trimValues: true });
      return p.parse(text);
    }
    function serialize(obj, fmt) {
      if (fmt === "json") return JSON.stringify(obj, null, 2);
      if (fmt === "yaml") return window.jsyaml.dump(obj, { indent: 2, lineWidth: -1, noRefs: true });
      if (fmt === "toml") return window.smolToml.stringify(obj);
      const b = new window.fxp.XMLBuilder({ ignoreAttributes: false, attributeNamePrefix: "@_", format: true, indentBy: "  " });
      return b.build(obj);
    }
    async function run() {
      const text = inp.value.trim();
      if (!text) { out.value = ""; msg.textContent = ""; return; }
      msg.textContent = "Memuat…"; msg.style.color = "";
      try { await needFmt(); } catch (e) { msg.textContent = "⚠ Gagal memuat pustaka."; msg.style.color = "var(--crit)"; return; }
      try {
        out.value = serialize(parseIn(text, from), to);
        msg.textContent = from === to ? "Dirapikan." : (from.toUpperCase() + " → " + to.toUpperCase() + " berhasil."); msg.style.color = "var(--ok)";
      } catch (e) { out.value = ""; msg.textContent = "⚠ " + shortErr(e); msg.style.color = "var(--crit)"; }
    }
    function swap() { const v = sFrom.value; sFrom.value = sTo.value; sTo.value = v; from = sFrom.value; to = sTo.value; run(); }
    function sample() {
      inp.value = '{\n  "nama": "Contoh Proyek",\n  "versi": 2,\n  "aktif": true,\n  "tags": ["web", "alat"],\n  "penulis": { "nama": "Budi", "kota": "Bandung" }\n}';
      sFrom.value = "json"; from = "json"; run();
    }
    inp.addEventListener("input", debounce(run, 220));
    return h("div", { class: "card" },
      h("div", { class: "opts" },
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Dari"), sFrom),
        h("button", { class: "btn sm", onclick: swap, title: "Tukar arah", type: "button" }, h("i", { class: "fa-solid fa-right-left" })),
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Ke"), sTo),
        h("button", { class: "btn sm", onclick: sample, type: "button" }, h("i", { class: "fa-solid fa-flask" }), " Contoh"), msg),
      h("div", { class: "io", style: "margin-top:12px" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Masukan"), inp),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, actions(() => out.value))),
      h("p", { class: "hint", style: "margin-top:10px" }, "TOML & XML butuh satu objek akar. Nilai yang tak bisa diwakili format tujuan akan ditandai sebagai galat."),
      privacyNote());
  }

  // 22. Rapikan Kode (SQL / JSON / XML / YAML)
  function codeFormatter() {
    const LANGS = [["sql", "SQL"], ["json", "JSON"], ["xml", "XML"], ["yaml", "YAML"]];
    const DIALECTS = [["sql", "Standar SQL"], ["mysql", "MySQL"], ["mariadb", "MariaDB"], ["postgresql", "PostgreSQL"], ["sqlite", "SQLite"], ["bigquery", "BigQuery"], ["db2", "Db2"], ["plsql", "Oracle PL/SQL"], ["tsql", "SQL Server (T-SQL)"], ["spark", "Spark"], ["redshift", "Redshift"]];
    let lang = "sql", dialect = "sql", indent = "2", kwUpper = true;
    const inp = h("textarea", { class: "mono", placeholder: "Tempel kode…", spellcheck: "false", style: "min-height:260px" });
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:260px" });
    const msg = h("span", { class: "hint" });
    const mk = (choices, val, on) => { const s = h("select"); choices.forEach(([v, t]) => s.append(h("option", { value: v }, t))); s.value = val; s.addEventListener("change", () => on(s.value)); return s; };
    const sLang = mk(LANGS, lang, v => { lang = v; syncVis(); run(); });
    const sDia = mk(DIALECTS, dialect, v => { dialect = v; run(); });
    const sInd = mk([["2", "2 spasi"], ["4", "4 spasi"], ["tab", "Tab"]], indent, v => { indent = v; run(); });
    const kwChk = h("input", { type: "checkbox" }); kwChk.checked = kwUpper; kwChk.addEventListener("change", () => { kwUpper = kwChk.checked; run(); });
    const diaWrap = h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Dialek SQL"), sDia);
    const kwWrap = h("label", { class: "chk" }, kwChk, "Kata kunci HURUF BESAR");
    function syncVis() { const sql = lang === "sql"; diaWrap.style.display = sql ? "" : "none"; kwWrap.style.display = sql ? "" : "none"; }
    const istr = () => indent === "tab" ? "\t" : " ".repeat(+indent);
    async function fmtXml(text) {
      await need("fast-xml-parser.min.js");
      const common = { ignoreAttributes: false, attributeNamePrefix: "@_", preserveOrder: true, commentPropName: "#comment", cdataPropName: "#cdata", trimValues: true, parseTagValue: false, parseAttributeValue: false };
      const parsed = new window.fxp.XMLParser(common).parse(text);
      return new window.fxp.XMLBuilder(Object.assign({}, common, { format: true, indentBy: istr(), suppressEmptyNode: false })).build(parsed).replace(/\n\s*\n/g, "\n").trimEnd();
    }
    async function run() {
      const text = inp.value; if (!text.trim()) { out.value = ""; msg.textContent = ""; return; }
      msg.textContent = "Memuat…"; msg.style.color = "";
      try {
        let res;
        if (lang === "json") { res = JSON.stringify(JSON.parse(text), null, indent === "tab" ? "\t" : +indent); }
        else if (lang === "sql") { await need("sql-formatter.min.js"); res = window.sqlFormatter.format(text, { language: dialect, tabWidth: indent === "tab" ? 4 : +indent, useTabs: indent === "tab", keywordCase: kwUpper ? "upper" : "preserve" }); }
        else if (lang === "yaml") { await need("js-yaml.min.js"); res = window.jsyaml.dump(window.jsyaml.load(text), { indent: indent === "tab" ? 2 : +indent, lineWidth: -1, noRefs: true }).trimEnd(); }
        else { res = await fmtXml(text); }
        out.value = res; msg.textContent = "Dirapikan."; msg.style.color = "var(--ok)";
      } catch (e) { out.value = ""; msg.textContent = "⚠ " + shortErr(e); msg.style.color = "var(--crit)"; }
    }
    inp.addEventListener("input", debounce(run, 240));
    syncVis();
    return h("div", { class: "card" },
      h("div", { class: "opts" },
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Bahasa"), sLang),
        diaWrap,
        h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Indentasi"), sInd),
        kwWrap, msg),
      h("div", { class: "io", style: "margin-top:12px" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Masukan"), inp),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Hasil"), out, actions(() => out.value))),
      privacyNote("YAML indentasi tab dipaksa 2 spasi (YAML tak boleh pakai tab)."));
  }

  // 23. Pembuat Crontab
  function crontabGenerator() {
    const FIELDS = [["Menit", "0-59"], ["Jam", "0-23"], ["Tanggal", "1-31"], ["Bulan", "1-12"], ["Hari pekan", "0-6 · Min=0"]];
    const PRESETS = [["* * * * *", "Tiap menit"], ["*/5 * * * *", "Tiap 5 menit"], ["0 * * * *", "Tiap awal jam"], ["0 0 * * *", "Tiap tengah malam"], ["30 7 * * 1-5", "07.30 Sen–Jum"], ["0 9 * * 1-5", "09.00 Sen–Jum"], ["0 0 * * 0", "Tiap Minggu, 00.00"], ["0 0 1 * *", "Awal tiap bulan"], ["*/15 9-17 * * 1-5", "Tiap 15 mnt, jam kerja"]];
    const cells = FIELDS.map(() => h("input", { class: "txt mono", value: "*", style: "width:72px;text-align:center" }));
    const expr = h("input", { class: "txt mono", value: "* * * * *", style: "flex:1;min-width:200px;font-size:16px" });
    const expl = h("div", { class: "card", style: "margin:0;background:var(--chip, rgba(127,127,127,.08));font-size:16px;line-height:1.5" }, "…");
    function fromCells() { expr.value = cells.map(c => (c.value.trim() || "*")).join(" "); explain(); }
    function toCells() { const p = expr.value.trim().split(/\s+/); if (p.length === 5) cells.forEach((c, i) => c.value = p[i]); explain(); }
    async function explain() {
      const e = expr.value.trim();
      try { await need("cronstrue-i18n.min.js"); } catch { expl.textContent = "Gagal memuat pustaka."; return; }
      try { expl.innerHTML = '<i class="fa-solid fa-clock" style="margin-right:8px;color:var(--accent)"></i>' + esc(window.cronstrue.toString(e, { locale: "id", use24HourTimeFormat: true, throwExceptionOnParseError: true })); expl.style.color = ""; }
      catch (err) { expl.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="margin-right:8px"></i>Ekspresi tidak valid (butuh 5 kolom dipisah spasi).'; expl.style.color = "var(--crit)"; }
    }
    cells.forEach(c => c.addEventListener("input", fromCells));
    expr.addEventListener("input", toCells);
    const cellRow = h("div", { class: "row", style: "gap:10px;flex-wrap:wrap" }, ...FIELDS.map((f, i) => h("label", { class: "field", style: "gap:4px" }, h("span", { class: "lbl" }, f[0]), cells[i], h("span", { class: "hint", style: "font-size:11px" }, f[1]))));
    const chips = h("div", { class: "row", style: "gap:8px;flex-wrap:wrap;margin-top:4px" }, ...PRESETS.map(([v, t]) => h("button", { class: "chip", type: "button", title: v, onclick: () => { expr.value = v; toCells(); } }, t)));
    setTimeout(explain, 0);
    return h("div", { class: "card" },
      cellRow,
      h("div", { class: "row", style: "gap:10px;margin:14px 0 6px;align-items:center" }, h("span", { class: "lbl" }, "Ekspresi"), expr, actions(() => expr.value)),
      expl,
      h("div", { class: "grp", style: "margin-top:16px" }, "Contoh cepat"), chips,
      h("p", { class: "hint", style: "margin-top:14px" }, "Format standar 5 kolom: menit jam tanggal bulan hari-pekan. Simbol: ", h("code", { class: "mono" }, "*"), " semua · ", h("code", { class: "mono" }, "*/n"), " tiap n · ", h("code", { class: "mono" }, "a-b"), " rentang · ", h("code", { class: "mono" }, "a,b"), " daftar."));
  }

  // 24. Bcrypt — Hash & Cek
  function bcryptTool() {
    const bc = () => (window.dcodeIO && window.dcodeIO.bcrypt) || window.bcrypt;
    // -- hash --
    const pw = h("input", { class: "txt", type: "text", placeholder: "teks / kata sandi", spellcheck: "false", style: "flex:1" });
    let rounds = 10;
    const rSel = h("select"); [4, 6, 8, 10, 12, 14].forEach(r => rSel.append(h("option", { value: r }, "cost " + r + (r >= 13 ? " (lambat)" : "")))); rSel.value = "10"; rSel.addEventListener("change", () => rounds = +rSel.value);
    const hOut = h("textarea", { class: "out mono", readonly: true, style: "min-height:64px" });
    const hMsg = h("span", { class: "hint" });
    const hBtn = h("button", { class: "btn sm pri", type: "button" }, h("i", { class: "fa-solid fa-hashtag" }), " Buat hash");
    async function doHash() {
      if (!pw.value) { hMsg.textContent = "Isi teks dulu."; hMsg.style.color = ""; return; }
      hMsg.textContent = "Memuat…"; hMsg.style.color = ""; hBtn.disabled = true;
      try { await need("bcrypt.min.js"); } catch { hMsg.textContent = "⚠ Gagal memuat pustaka."; hMsg.style.color = "var(--crit)"; hBtn.disabled = false; return; }
      hMsg.textContent = "Membuat…";
      bc().hash(pw.value, rounds, (err, hash) => {
        hBtn.disabled = false;
        if (err) { hMsg.textContent = "⚠ " + err.message; hMsg.style.color = "var(--crit)"; return; }
        hOut.value = hash; hMsg.textContent = "Selesai (cost " + rounds + ")."; hMsg.style.color = "var(--ok)";
      });
    }
    hBtn.addEventListener("click", doHash);
    // -- check --
    const cPw = h("input", { class: "txt", type: "text", placeholder: "teks / kata sandi", spellcheck: "false", style: "flex:1" });
    const cHash = h("input", { class: "txt mono", placeholder: "$2a$10$…", spellcheck: "false", style: "flex:1" });
    const cMsg = h("span", { class: "hint" });
    const cBtn = h("button", { class: "btn sm", type: "button" }, h("i", { class: "fa-solid fa-check-double" }), " Cocokkan");
    async function doCheck() {
      if (!cPw.value || !cHash.value) { cMsg.textContent = "Isi teks & hash."; cMsg.style.color = ""; return; }
      cMsg.textContent = "Memuat…"; cMsg.style.color = ""; cBtn.disabled = true;
      try { await need("bcrypt.min.js"); } catch { cMsg.textContent = "⚠ Gagal memuat pustaka."; cMsg.style.color = "var(--crit)"; cBtn.disabled = false; return; }
      bc().compare(cPw.value, cHash.value.trim(), (err, ok) => {
        cBtn.disabled = false;
        if (err) { cMsg.innerHTML = '<span style="color:var(--crit)">⚠ hash tidak valid</span>'; return; }
        cMsg.innerHTML = ok ? '<span style="color:var(--ok)"><i class="fa-solid fa-circle-check"></i> Cocok</span>' : '<span style="color:var(--crit)"><i class="fa-solid fa-circle-xmark"></i> Tidak cocok</span>';
      });
    }
    cBtn.addEventListener("click", doCheck);
    return h("div", { class: "card" },
      h("div", { class: "grp" }, "Buat hash"),
      h("div", { class: "row", style: "gap:10px;align-items:flex-end;flex-wrap:wrap;margin-top:8px" }, pw, h("label", { class: "field", style: "gap:5px" }, h("span", { class: "lbl" }, "Cost"), rSel), hBtn),
      h("div", { class: "col", style: "margin-top:10px" }, hOut, h("div", { class: "row" }, actions(() => hOut.value), hMsg)),
      h("hr", { style: "border:none;border-top:1px solid var(--line);margin:18px 0" }),
      h("div", { class: "grp" }, "Cek teks vs hash"),
      h("div", { class: "row", style: "gap:10px;align-items:flex-end;flex-wrap:wrap;margin-top:8px" }, cPw, cHash, cBtn, cMsg),
      privacyNote("Hashing dilakukan di browser. Jangan tempel kata sandi atau hash produksi di alat publik."));
  }

  // 25. Cek Kekuatan Kata Sandi (zxcvbn)
  function passwordStrength() {
    const LABELS = ["Sangat lemah", "Lemah", "Sedang", "Kuat", "Sangat kuat"];
    const COLORS = ["#e5484d", "#e86a2b", "#d9a400", "#4c9a2a", "#2f9e44"];
    const WARN = {
      "Straight rows of keys are easy to guess": "Deretan tombol keyboard mudah ditebak.",
      "Short keyboard patterns are easy to guess": "Pola keyboard pendek mudah ditebak.",
      "Use a longer keyboard pattern with more turns": "Pakai pola keyboard lebih panjang & berliku.",
      "Repeats like \"aaa\" are easy to guess": "Pengulangan seperti \"aaa\" mudah ditebak.",
      "Repeats like \"abcabcabc\" are only slightly harder to guess than \"abc\"": "Pengulangan \"abcabc\" nyaris semudah \"abc\".",
      "Sequences like abc or 6543 are easy to guess": "Urutan seperti abc atau 6543 mudah ditebak.",
      "Recent years are easy to guess": "Tahun-tahun terkini mudah ditebak.",
      "Dates are often easy to guess": "Tanggal sering mudah ditebak.",
      "This is a top-10 common password": "Ini salah satu 10 kata sandi paling umum.",
      "This is a top-100 common password": "Ini salah satu 100 kata sandi paling umum.",
      "This is a very common password": "Ini kata sandi yang sangat umum.",
      "This is similar to a commonly used password": "Mirip kata sandi yang umum dipakai.",
      "A word by itself is easy to guess": "Satu kata saja mudah ditebak.",
      "Names and surnames by themselves are easy to guess": "Nama/marga saja mudah ditebak.",
      "Common names and surnames are easy to guess": "Nama umum mudah ditebak."
    };
    const SUG = {
      "Use a few words, avoid common phrases": "Gabungkan beberapa kata, hindari frasa umum.",
      "No need for symbols, digits, or uppercase letters": "Panjang lebih penting daripada simbol/angka/huruf besar.",
      "Add another word or two. Uncommon words are better.": "Tambah satu-dua kata; kata tak lazim lebih baik.",
      "Capitalization doesn't help very much": "Huruf besar tak banyak membantu.",
      "All-uppercase is almost as easy to guess as all-lowercase": "Semua huruf besar nyaris semudah semua kecil.",
      "Reversed words aren't much harder to guess": "Kata dibalik tak jauh lebih aman.",
      "Predictable substitutions like '@' instead of 'a' don't help very much": "Ganti '@' untuk 'a' dll. tak banyak membantu.",
      "Avoid repeated words and characters": "Hindari kata & karakter berulang.",
      "Avoid sequences": "Hindari urutan (abc, 123).",
      "Avoid recent years": "Hindari tahun terkini.",
      "Avoid years that are associated with you": "Hindari tahun yang terkait denganmu.",
      "Avoid dates and years that are associated with you": "Hindari tanggal/tahun yang terkait denganmu.",
      "Add another word or two. Uncommon words are better": "Tambah satu-dua kata; kata tak lazim lebih baik."
    };
    function humanId(sec) {
      const m = 60, hr = m * 60, d = hr * 24, mo = d * 30, y = d * 365;
      if (sec < 1) return "seketika";
      if (sec < m) return Math.round(sec) + " detik";
      if (sec < hr) return Math.round(sec / m) + " menit";
      if (sec < d) return Math.round(sec / hr) + " jam";
      if (sec < mo) return Math.round(sec / d) + " hari";
      if (sec < y) return Math.round(sec / mo) + " bulan";
      if (sec < y * 1000) return Math.round(sec / y).toLocaleString("id-ID") + " tahun";
      return "ribuan tahun+";
    }
    const pw = h("input", { class: "txt", type: "password", placeholder: "ketik kata sandi…", autocomplete: "off", spellcheck: "false", style: "flex:1" });
    const eye = h("button", { class: "btn sm", type: "button", title: "Tampilkan/sembunyikan" }, h("i", { class: "fa-solid fa-eye" }));
    eye.addEventListener("click", () => { pw.type = pw.type === "password" ? "text" : "password"; eye.firstChild.className = pw.type === "password" ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"; });
    const segs = Array.from({ length: 5 }, () => h("div", { style: "flex:1;height:8px;border-radius:4px;background:var(--line);transition:background .2s" }));
    const bar = h("div", { class: "row", style: "gap:5px;margin-top:12px" }, ...segs);
    const lbl = h("div", { style: "margin-top:8px;font-weight:700;font-size:15px" }, "—");
    const crack = h("div", { class: "hint", style: "margin-top:4px" });
    const fb = h("div", { style: "margin-top:10px" });
    function reset() { segs.forEach(s => s.style.background = "var(--line)"); lbl.textContent = "—"; lbl.style.color = ""; crack.textContent = ""; fb.replaceChildren(); }
    function render(r) {
      const sc = r.score;
      segs.forEach((s, i) => s.style.background = i <= sc ? COLORS[sc] : "var(--line)");
      lbl.textContent = LABELS[sc]; lbl.style.color = COLORS[sc];
      crack.innerHTML = 'Perkiraan waktu bobol (offline, lambat): <b>' + esc(humanId(+r.crack_times_seconds.offline_slow_hashing_1e4_per_second)) + '</b>';
      fb.replaceChildren();
      const items = [];
      if (r.feedback.warning) items.push(["warn", WARN[r.feedback.warning] || r.feedback.warning]);
      (r.feedback.suggestions || []).forEach(s => items.push(["tip", SUG[s] || s]));
      if (!items.length && sc >= 3) items.push(["ok", "Bagus. Simpan di pengelola kata sandi."]);
      items.forEach(([k, t]) => fb.append(h("div", { class: "row", style: "gap:8px;align-items:baseline;padding:3px 0;font-size:14px" },
        h("i", { class: k === "warn" ? "fa-solid fa-triangle-exclamation" : k === "ok" ? "fa-solid fa-circle-check" : "fa-regular fa-lightbulb", style: "color:" + (k === "warn" ? "var(--crit)" : k === "ok" ? "var(--ok)" : "var(--accent)") }), h("span", null, t))));
    }
    async function run() {
      if (!pw.value) { reset(); return; }
      lbl.textContent = "Memuat pengecek…"; lbl.style.color = "";
      try { await need("zxcvbn.js"); } catch { lbl.textContent = "⚠ gagal memuat"; return; }
      try { render(window.zxcvbn(pw.value)); } catch (e) { lbl.textContent = "⚠ " + shortErr(e); }
    }
    pw.addEventListener("input", debounce(run, 180));
    return h("div", { class: "card" },
      h("div", { class: "row", style: "gap:8px" }, pw, eye),
      bar, lbl, crack, fb,
      privacyNote("Kata sandi dicek di perangkatmu dengan zxcvbn — tidak dikirim atau disimpan di mana pun."));
  }

  // 26. Bandingkan JSON (jsondiffpatch)
  function jsonDiff() {
    let hideSame = true;
    const a = h("textarea", { class: "mono", placeholder: "JSON kiri (lama)…", spellcheck: "false", style: "min-height:200px" });
    const b = h("textarea", { class: "mono", placeholder: "JSON kanan (baru)…", spellcheck: "false", style: "min-height:200px" });
    const out = h("div", { style: "margin-top:14px;overflow:auto;background:#fff;color:#1a1a1a;border:1px solid var(--line);border-radius:12px;padding:12px;min-height:60px" });
    const msg = h("span", { class: "hint" });
    function applyHide() { const root = out.querySelector(".jsondiffpatch-delta"); if (root) root.classList.toggle("jsondiffpatch-unchanged-hidden", hideSame); }
    async function run() {
      msg.textContent = "Memuat…"; msg.style.color = "";
      try { await need("jsondiffpatch.min.js"); loadCss("jsondiffpatch-html.css"); } catch { msg.textContent = "⚠ gagal memuat pustaka"; msg.style.color = "var(--crit)"; return; }
      if (!a.value.trim() && !b.value.trim()) { out.replaceChildren(); msg.textContent = ""; return; }
      let L, R;
      try { L = JSON.parse(a.value || "null"); } catch (e) { out.replaceChildren(); msg.textContent = "⚠ JSON kiri: " + e.message; msg.style.color = "var(--crit)"; return; }
      try { R = JSON.parse(b.value || "null"); } catch (e) { out.replaceChildren(); msg.textContent = "⚠ JSON kanan: " + e.message; msg.style.color = "var(--crit)"; return; }
      const dp = window.jsondiffpatch.create({ arrays: { detectMove: true }, textDiff: { minLength: 1e12 } });
      const delta = dp.diff(L, R);
      if (!delta) { out.innerHTML = '<p style="margin:0;color:#444">Tidak ada perbedaan — kedua JSON sama.</p>'; msg.textContent = "Identik."; msg.style.color = "var(--ok)"; return; }
      out.innerHTML = window.jsondiffpatch.html.format(delta, L); applyHide();
      msg.textContent = "Ada perbedaan."; msg.style.color = "var(--ok)";
    }
    a.addEventListener("input", debounce(run, 240)); b.addEventListener("input", debounce(run, 240));
    const hideChk = h("input", { type: "checkbox" }); hideChk.checked = hideSame; hideChk.addEventListener("change", () => { hideSame = hideChk.checked; applyHide(); });
    function sample() { a.value = '{\n  "nama": "Budi",\n  "umur": 30,\n  "hobi": ["baca", "lari"]\n}'; b.value = '{\n  "nama": "Budi",\n  "umur": 31,\n  "hobi": ["baca", "lari", "koding"],\n  "kota": "Bandung"\n}'; run(); }
    return h("div", { class: "card" },
      h("div", { class: "opts" }, h("label", { class: "chk" }, hideChk, "Sembunyikan yang sama"), h("button", { class: "btn sm", type: "button", onclick: sample }, h("i", { class: "fa-solid fa-flask" }), " Contoh"), msg),
      h("div", { class: "io", style: "margin-top:12px" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "JSON kiri (lama)"), a),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "JSON kanan (baru)"), b)),
      h("span", { class: "lbl", style: "display:block;margin-top:14px" }, "Perbedaan"), out,
      privacyNote());
  }

  // 27. Bedah User-Agent (ua-parser-js)
  function uaParser() {
    const inp = h("textarea", { class: "mono", placeholder: "Tempel User-Agent…", spellcheck: "false", style: "min-height:84px" });
    const out = h("div", { style: "margin-top:14px" });
    const mine = h("button", { class: "btn sm", type: "button" }, h("i", { class: "fa-solid fa-wand-sparkles" }), " Pakai UA browser ini");
    function line(k, v) { return h("div", { class: "row", style: "gap:12px;align-items:baseline;border-bottom:1px solid var(--line);padding:6px 0" }, h("span", { class: "lbl", style: "min-width:140px" }, k), h("span", { class: "mono", style: "flex:1;word-break:break-word" }, v || "—")); }
    async function run() {
      const v = inp.value.trim(); if (!v) { out.replaceChildren(); return; }
      out.replaceChildren(h("span", { class: "hint" }, "Memuat…"));
      try { await need("ua-parser.min.js"); } catch { out.replaceChildren(h("span", { class: "hint warn" }, "⚠ gagal memuat pustaka")); return; }
      const r = new window.UAParser(v).getResult();
      const dev = [r.device.vendor, r.device.model, r.device.type].filter(Boolean).join(" · ");
      out.replaceChildren(h("div", { class: "col", style: "gap:0" },
        line("Browser", [r.browser.name, r.browser.version].filter(Boolean).join(" ")),
        line("Mesin render", [r.engine.name, r.engine.version].filter(Boolean).join(" ")),
        line("Sistem operasi", [r.os.name, r.os.version].filter(Boolean).join(" ")),
        line("Perangkat", dev || "Desktop (tak terdeteksi)"),
        line("Arsitektur CPU", r.cpu.architecture)));
    }
    mine.addEventListener("click", () => { inp.value = navigator.userAgent; run(); });
    inp.addEventListener("input", debounce(run, 200));
    setTimeout(() => { inp.value = navigator.userAgent; run(); }, 0);
    return h("div", { class: "card" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "User-Agent"), inp, h("div", { class: "row", style: "margin-top:8px" }, mine)), out,
      privacyNote("Semua diurai di perangkatmu."));
  }

  // 28. Docker Run → Compose (composerize)
  function dockerComposeConverter() {
    const inp = h("textarea", { class: "mono", placeholder: "docker run -d -p 8080:80 --name web -e TZ=Asia/Jakarta nginx:alpine", spellcheck: "false", style: "min-height:120px" });
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:240px" });
    const msg = h("span", { class: "hint" });
    async function run() {
      const v = inp.value.trim(); if (!v) { out.value = ""; msg.textContent = ""; return; }
      msg.textContent = "Memuat…"; msg.style.color = "";
      try { await need("composerize.min.js"); } catch { msg.textContent = "⚠ gagal memuat pustaka"; msg.style.color = "var(--crit)"; return; }
      try { const res = window.CZ.composerize(v); if (!res) throw new Error("Perintah docker run tidak dikenali."); out.value = res; msg.textContent = "Dikonversi ke Compose."; msg.style.color = "var(--ok)"; }
      catch (e) { out.value = ""; msg.textContent = "⚠ " + shortErr(e); msg.style.color = "var(--crit)"; }
    }
    inp.addEventListener("input", debounce(run, 240));
    const sample = () => { inp.value = "docker run -d --restart unless-stopped -p 8080:80 -v /data:/usr/share/nginx/html:ro --name web -e TZ=Asia/Jakarta nginx:alpine"; run(); };
    return h("div", { class: "card" },
      h("div", { class: "opts" }, h("button", { class: "btn sm", type: "button", onclick: sample }, h("i", { class: "fa-solid fa-flask" }), " Contoh"), msg),
      h("div", { class: "io", style: "margin-top:12px" },
        h("div", { class: "col" }, h("span", { class: "lbl" }, "Perintah docker run"), inp),
        h("div", { class: "col" }, h("span", { class: "lbl" }, "docker-compose.yml"), out, actions(() => out.value, () => "docker-compose.yml"))),
      h("p", { class: "hint", style: "margin-top:10px" }, "Tempel satu perintah ", h("code", { class: "mono" }, "docker run"), ". Ganti ", h("code", { class: "mono" }, "<your project name>"), " sesuai proyekmu."),
      privacyNote());
  }

  // 29. Uji Kecepatan Kode (benchmark di Web Worker)
  function benchmarkBuilder() {
    const WSRC = `self.onmessage=function(ev){var d=ev.data,res=[];for(var ci=0;ci<d.cases.length;ci++){var c=d.cases[ci];try{
var make=(0,eval)('(function(){'+(d.setup||'')+'\\n; return (function(){'+c.code+'\\n});})');var fn=make();
for(var w=0;w<10;w++)fn();
var it=1,t0=performance.now();while(performance.now()-t0<60){for(var i=0;i<it;i++)fn();it*=2;if(it>5e8)break}
var batch=Math.max(1,(it/4)|0),ops=0,el=0,st=performance.now();while(performance.now()-st<400){var s=performance.now();for(var j=0;j<batch;j++)fn();el+=performance.now()-s;ops+=batch}
res.push({label:c.label,ops:ops/(el/1000)})}catch(e){res.push({label:c.label,error:e.message})}}postMessage({results:res})};`;
    let worker = null, blobUrl = null, killer = null;
    const setup = h("textarea", { class: "mono", placeholder: "// (opsional) kode persiapan, dibagi semua kasus", spellcheck: "false", style: "min-height:70px" });
    setup.value = "const arr = Array.from({ length: 1000 }, (_, i) => i);";
    const caseEls = [
      { label: h("input", { class: "txt", value: "A: push loop" }), code: h("textarea", { class: "mono", spellcheck: "false", style: "min-height:90px" }) },
      { label: h("input", { class: "txt", value: "B: spread" }), code: h("textarea", { class: "mono", spellcheck: "false", style: "min-height:90px" }) },
    ];
    caseEls[0].code.value = "let r = [];\nfor (const x of arr) r.push(x * 2);";
    caseEls[1].code.value = "const r = [...arr].map(x => x * 2);";
    const out = h("div", { style: "margin-top:14px" });
    const btn = h("button", { class: "btn sm pri", type: "button" }, h("i", { class: "fa-solid fa-gauge-high" }), " Jalankan");
    function stop() { if (killer) { clearTimeout(killer); killer = null; } if (worker) { worker.terminate(); worker = null; } if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = null; } }
    function render(results) {
      const okr = results.filter(r => !r.error && isFinite(r.ops));
      const max = Math.max(1, ...okr.map(r => r.ops));
      out.replaceChildren(...results.map(r => {
        if (r.error) return h("div", { style: "padding:8px 0" }, h("b", null, r.label), h("div", { class: "hint", style: "color:var(--crit)" }, "⚠ " + r.error));
        const pct = r.ops / max * 100, fastest = r.ops === max && okr.length > 1;
        return h("div", { style: "padding:8px 0" },
          h("div", { class: "row", style: "justify-content:space-between" }, h("b", null, r.label, fastest ? h("span", { style: "color:var(--ok);margin-left:8px" }, "tercepat") : null), h("span", { class: "mono" }, Math.round(r.ops).toLocaleString("id-ID") + " ops/dtk")),
          h("div", { style: "height:8px;border-radius:4px;background:var(--line);margin-top:5px;overflow:hidden" }, h("div", { style: "height:100%;width:" + pct.toFixed(1) + "%;background:" + (fastest ? "var(--ok)" : "var(--accent)") })));
      }));
    }
    function run() {
      stop(); out.replaceChildren(h("span", { class: "hint" }, "Mengukur…")); btn.disabled = true;
      try {
        blobUrl = URL.createObjectURL(new Blob([WSRC], { type: "text/javascript" }));
        worker = new Worker(blobUrl);
        killer = setTimeout(() => { stop(); out.replaceChildren(h("p", { class: "hint warn" }, "⚠ Terlalu lama (mungkin loop tak berujung) — dihentikan.")); btn.disabled = false; }, 12000);
        worker.onmessage = (ev) => { stop(); btn.disabled = false; if (ev.data.error) { out.replaceChildren(h("p", { class: "hint warn" }, "⚠ " + ev.data.error)); return; } render(ev.data.results); };
        worker.onerror = (e) => { stop(); btn.disabled = false; out.replaceChildren(h("p", { class: "hint warn" }, "⚠ " + (e.message || "galat worker"))); };
        worker.postMessage({ setup: setup.value, cases: caseEls.map(c => ({ label: c.label.value || "—", code: c.code.value })) });
      } catch (e) { stop(); btn.disabled = false; out.replaceChildren(h("p", { class: "hint warn" }, "⚠ " + e.message)); }
    }
    btn.addEventListener("click", run);
    const node = h("div", { class: "card" },
      h("div", { class: "col", style: "margin-bottom:12px" }, h("span", { class: "lbl" }, "Persiapan (sekali, dibagi semua kasus)"), setup),
      ...caseEls.map(c => h("div", { class: "col", style: "margin-bottom:12px" }, h("div", { class: "row" }, c.label), c.code)),
      h("div", { class: "row" }, btn), out,
      h("p", { class: "hint", style: "margin-top:10px" }, "Kode dijalankan di Web Worker terisolasi (tanpa DOM). Hasil = perkiraan operasi/detik; jalankan beberapa kali untuk angka stabil."),
      privacyNote());
    return { node, cleanup: stop };
  }

  // Editor HTML Visual (WYSIWYG) — contenteditable + DOMPurify (tanpa pustaka berat)
  function htmlEditor() {
    const ed = h("div", {
      contenteditable: "true", spellcheck: "false",
      style: "border:1px solid var(--border);border-radius:8px;padding:12px 14px;min-height:200px;max-height:420px;overflow:auto;background:var(--surface);line-height:1.6;outline:none"
    });
    ed.innerHTML = "<h2>Judul contoh</h2><p>Mulai menulis di sini. Coba teks <b>tebal</b>, <i>miring</i>, <u>garis bawah</u>, dan <a href=\"https://example.com\">tautan</a>.</p><ul><li>Poin pertama</li><li>Poin kedua</li></ul>";
    const out = h("textarea", { class: "mono", readonly: true, spellcheck: "false", style: "min-height:150px;width:100%" });
    const src = h("textarea", { class: "mono", spellcheck: "false", placeholder: "Tempel/edit HTML lalu klik \"Terapkan ke editor\"…", style: "min-height:120px;width:100%" });
    let ready = false;
    const san = (html) => (ready && window.DOMPurify) ? window.DOMPurify.sanitize(html) : html;
    const pretty = (html) => html.replace(/(<\/(?:h1|h2|h3|h4|p|ul|ol|li|blockquote|pre|hr)>)/g, "$1\n").replace(/\n{2,}/g, "\n").trim();
    const sync = () => { out.value = pretty(san(ed.innerHTML)); };
    const exec = (cmd, val) => { ed.focus(); try { document.execCommand(cmd, false, val); } catch (e) {} sync(); };
    const tb = (icon, title, cmd, val) => h("button", { class: "btn sm", type: "button", title, onmousedown: (e) => e.preventDefault(), onclick: () => exec(cmd, val) }, typeof icon === "string" && icon[0] === "<" ? null : h("i", { class: icon }));
    const tbTxt = (txt, title, cmd, val) => h("button", { class: "btn sm", type: "button", title, style: "font-weight:700;min-width:30px", onmousedown: (e) => e.preventDefault(), onclick: () => exec(cmd, val) }, txt);
    const linkUrl = h("input", { class: "txt", type: "url", placeholder: "https://…", style: "width:150px" });
    const bar = h("div", { class: "row", style: "flex-wrap:wrap;gap:4px" },
      tb("fa-solid fa-bold", "Tebal", "bold"),
      tb("fa-solid fa-italic", "Miring", "italic"),
      tb("fa-solid fa-underline", "Garis bawah", "underline"),
      tb("fa-solid fa-strikethrough", "Coret", "strikeThrough"),
      tbTxt("H1", "Judul 1", "formatBlock", "<h1>"),
      tbTxt("H2", "Judul 2", "formatBlock", "<h2>"),
      tbTxt("H3", "Judul 3", "formatBlock", "<h3>"),
      tbTxt("¶", "Paragraf", "formatBlock", "<p>"),
      tb("fa-solid fa-list-ul", "Daftar titik", "insertUnorderedList"),
      tb("fa-solid fa-list-ol", "Daftar angka", "insertOrderedList"),
      tb("fa-solid fa-quote-right", "Kutipan", "formatBlock", "<blockquote>"),
      tb("fa-solid fa-code", "Blok kode", "formatBlock", "<pre>"),
      tb("fa-solid fa-ruler-horizontal", "Garis pemisah", "insertHorizontalRule"),
      tb("fa-solid fa-eraser", "Hapus format", "removeFormat"),
      tb("fa-solid fa-rotate-left", "Urungkan", "undo"),
      tb("fa-solid fa-rotate-right", "Ulangi", "redo"));
    const linkBar = h("div", { class: "row", style: "gap:6px;margin-top:6px;align-items:center" },
      h("span", { class: "hint" }, "Tautan:"), linkUrl,
      h("button", { class: "btn sm", type: "button", onmousedown: (e) => e.preventDefault(), onclick: () => { const u = linkUrl.value.trim(); if (u) exec("createLink", u); } }, h("i", { class: "fa-solid fa-link" }), " Tautkan pilihan"),
      h("button", { class: "btn sm", type: "button", onmousedown: (e) => e.preventDefault(), onclick: () => exec("unlink") }, "Lepas tautan"));
    ed.addEventListener("input", debounce(sync, 150));
    const applyBtn = h("button", { class: "btn sm pri", onclick: () => { ed.innerHTML = san(src.value); sync(); toast("HTML diterapkan"); } }, h("i", { class: "fa-solid fa-arrow-up" }), " Terapkan ke editor");
    (async () => { try { await need("purify.min.js"); } catch (e) {} ready = true; sync(); })();
    return h("div", { class: "card" },
      bar, linkBar,
      h("div", { style: "margin-top:10px" }, ed),
      h("div", { class: "row", style: "justify-content:space-between;margin-top:14px" },
        h("span", { class: "lbl" }, "Sumber HTML (dibersihkan DOMPurify)"),
        h("div", { class: "row", style: "gap:6px" },
          h("button", { class: "btn sm", onclick: () => copyText(out.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin"),
          h("button", { class: "btn sm", onclick: () => download("konten.html", out.value, "text/html") }, h("i", { class: "fa-solid fa-download" }), " Unduh"))),
      out,
      h("div", { class: "row", style: "justify-content:space-between;margin-top:14px" },
        h("span", { class: "lbl" }, "Impor HTML"), applyBtn),
      src,
      h("p", { class: "hint", style: "margin-top:8px" }, "Editor teks-kaya memakai contenteditable bawaan browser; keluaran HTML dibersihkan dengan DOMPurify (skrip & atribut berbahaya dibuang). Semua diproses di perangkat."));
  }

  Suite.start({
    app: "Developer & Keamanan",
    title: ["Developer &", "Keamanan"],
    lead: "Alat developer, kripto & keamanan yang jalan sepenuhnya di browser — <b>tidak ada yang dikirim ke server</b>. Pilih alat di bawah.",
    search: "Cari alat… (mis. hmac, otp, chmod, url)",
    docTitle: "Developer & Keamanan — rebornian48",
    groups: [
      { g: "Keamanan & kripto", items: [
        { slug: "encrypt-text", name: "Enkripsi & Dekripsi Teks", icon: "fa-solid fa-lock", desc: "Amankan teks dengan kata sandi (AES-256-GCM).", kw: "encrypt decrypt aes enkripsi sandi crypto", build: encryptText },
        { slug: "rsa-key-generator", name: "Pembuat Kunci RSA", icon: "fa-solid fa-key", desc: "Buat pasangan kunci RSA (PEM) 2048–4096 bit.", kw: "rsa key pem public private kunci", build: rsaKeygen },
        { slug: "hmac-generator", name: "Pembuat HMAC", icon: "fa-solid fa-signature", desc: "HMAC SHA-1/256/384/512 dari pesan + kunci.", kw: "hmac sign signature hash kunci", build: hmacGen },
        { slug: "otp-generator", name: "Pembuat Kode OTP (TOTP)", icon: "fa-solid fa-mobile-screen", desc: "Kode TOTP berjalan + QR otpauth untuk aplikasi authenticator.", kw: "otp totp 2fa authenticator kode", build: otpGen },
        { slug: "basic-auth-generator", name: "Header Basic Auth", icon: "fa-solid fa-user-lock", desc: "Buat header Authorization: Basic dari user & sandi.", kw: "basic auth header authorization base64", build: basicAuth },
        { slug: "string-obfuscator", name: "Samarkan Teks", icon: "fa-solid fa-mask", desc: "Sembunyikan sebagian teks (mis. nomor HP) dengan *.", kw: "obfuscate mask samar sensor redact", build: obfuscator },
        { slug: "bcrypt", name: "Bcrypt Hash & Cek", icon: "fa-solid fa-fingerprint", desc: "Buat hash bcrypt (pilih cost) & cocokkan teks dengan hash.", kw: "bcrypt hash password sandi salt cek verify", build: bcryptTool },
        { slug: "password-strength", name: "Cek Kekuatan Kata Sandi", icon: "fa-solid fa-shield-halved", desc: "Nilai kekuatan sandi + perkiraan waktu bobol (zxcvbn).", kw: "password strength sandi kuat zxcvbn kekuatan cek", build: passwordStrength },
      ] },
      { g: "Web & API", items: [
        { slug: "url-parser", name: "Bedah URL", icon: "fa-solid fa-link-slash", desc: "Pecah URL jadi protokol, host, port, jalur, query.", kw: "url parse query parameter bedah", build: urlParser },
        { slug: "og-meta-generator", name: "Pembuat Meta Open Graph", icon: "fa-brands fa-facebook", desc: "Buat tag OG & Twitter Card untuk pratinjau sosmed.", kw: "open graph og meta twitter card seo", build: ogMeta },
        { slug: "device-information", name: "Info Perangkat", icon: "fa-solid fa-display", desc: "Lihat layar, CPU, bahasa, zona waktu dari browser-mu.", kw: "device info screen browser perangkat", build: deviceInfo },
        { slug: "http-status-codes", name: "Kode Status HTTP", icon: "fa-solid fa-signs-post", desc: "Cari arti 200, 404, 500 & kode HTTP lain (ID).", kw: "http status code 404 500 kode", build: httpStatus },
        { slug: "keycode-info", name: "Info Tombol Keyboard", icon: "fa-solid fa-keyboard", desc: "Tekan tombol → key, code, keyCode, modifier.", kw: "keycode keyboard key event tombol", build: keycodeInfo },
        { slug: "safelink-decoder", name: "Buka SafeLink", icon: "fa-solid fa-unlock", desc: "Ambil tautan asli dari Outlook SafeLink / redirect.", kw: "safelink outlook redirect decode tautan", build: safelink },
        { slug: "email-normalizer", name: "Normalisasi Email", icon: "fa-solid fa-at", desc: "Samakan email (Gmail titik/+label) & buang duplikat.", kw: "email normalize gmail duplikat", build: emailNorm },
        { slug: "mime-types", name: "Tipe MIME", icon: "fa-solid fa-file-circle-question", desc: "Cari tipe MIME dari ekstensi berkas, dua arah.", kw: "mime type ekstensi content-type", build: mimeTypes },
        { slug: "user-agent-parser", name: "Bedah User-Agent", icon: "fa-solid fa-user-secret", desc: "Urai User-Agent → browser, OS, mesin, perangkat.", kw: "user agent ua parser browser os perangkat", build: uaParser },
      ] },
      { g: "Format & kode", items: [
        { slug: "chmod-calculator", name: "Kalkulator Chmod", icon: "fa-solid fa-user-shield", desc: "Centang izin rwx → angka oktal (755) & simbolik.", kw: "chmod permission oktal rwx linux izin", build: chmod },
        { slug: "svg-placeholder", name: "Pembuat Placeholder SVG", icon: "fa-regular fa-image", desc: "Gambar placeholder SVG ringan + data URI.", kw: "svg placeholder dummy gambar mockup", build: svgPlaceholder },
        { slug: "list-converter", name: "Olah Daftar", icon: "fa-solid fa-list-check", desc: "Pisah, rapikan, urut, bungkus & gabung ulang daftar.", kw: "list daftar convert join split olah", build: listConverter },
        { slug: "base64-file", name: "Base64 Berkas", icon: "fa-solid fa-file-code", desc: "Berkas apa pun ⇄ data URI Base64 (dua arah).", kw: "base64 file data uri berkas encode", build: base64File },
        { slug: "data-format-converter", name: "Konverter Format Data", icon: "fa-solid fa-right-left", desc: "Ubah antar JSON, YAML, TOML & XML.", kw: "json yaml toml xml convert konverter format data", build: dataFormatConverter },
        { slug: "code-formatter", name: "Rapikan Kode", icon: "fa-solid fa-wand-magic-sparkles", desc: "Format & indentasi SQL, JSON, XML, YAML.", kw: "format formatter rapikan sql json xml yaml indentasi beautify", build: codeFormatter },
        { slug: "crontab-generator", name: "Pembuat Crontab", icon: "fa-solid fa-calendar-check", desc: "Susun jadwal cron + penjelasan Bahasa Indonesia.", kw: "cron crontab jadwal schedule cronstrue generator", build: crontabGenerator },
        { slug: "json-diff", name: "Bandingkan JSON", icon: "fa-solid fa-code-compare", desc: "Lihat perbedaan dua JSON (tambah/ubah/hapus).", kw: "json diff bandingkan beda compare perbedaan", build: jsonDiff },
        { slug: "docker-compose-converter", name: "Docker Run → Compose", icon: "fa-brands fa-docker", desc: "Ubah perintah docker run jadi docker-compose.yml.", kw: "docker compose run convert yaml kontainer", build: dockerComposeConverter },
        { slug: "benchmark-builder", name: "Uji Kecepatan Kode", icon: "fa-solid fa-gauge-high", desc: "Bandingkan kecepatan cuplikan JS (ops/detik).", kw: "benchmark performa kecepatan ops speed uji js", build: benchmarkBuilder },
        { slug: "html-wysiwyg-editor", name: "Editor HTML Visual", icon: "fa-solid fa-pen-to-square", desc: "Tulis teks-kaya → HTML bersih (DOMPurify).", kw: "html wysiwyg editor rich text visual dompurify sanitize", build: htmlEditor },
      ] },
      { g: "Referensi", items: [
        { slug: "git-cheatsheet", name: "Contekan Git", icon: "fa-brands fa-git-alt", desc: "Perintah git penting dengan penjelasan Bahasa Indonesia.", kw: "git cheatsheet contekan perintah command", build: gitCheat },
        { slug: "regex-cheatsheet", name: "Contekan Regex", icon: "fa-solid fa-asterisk", desc: "Sintaks regex lengkap + tautan ke Uji Regex.", kw: "regex cheatsheet contekan pola pattern", build: regexCheat },
      ] },
      { g: "Sudah ada di tool lain", items: [
        { slug: "jwt", name: "Baca JWT", icon: "fa-solid fa-id-card", desc: "Decode header & payload JWT (ada di DevFormat).", kw: "jwt token decode", out: "/devformat/?tab=jwt", outLabel: "Buka di DevFormat" },
        { slug: "hash-teks", name: "Pembuat Hash", icon: "fa-solid fa-hashtag", desc: "SHA-1/256/384/512 untuk teks & berkas (ada di Teks).", kw: "hash sha checksum", out: "/teks/#hash", outLabel: "Buka di Teks & Data" },
        { slug: "password-generator", name: "Pembuat Kata Sandi", icon: "fa-solid fa-dice", desc: "Buat kata sandi kuat (ada di Randomizer).", kw: "password sandi generator", out: "/randomizer/", outLabel: "Buka di Randomizer" },
      ] },
    ],
  });
})();
