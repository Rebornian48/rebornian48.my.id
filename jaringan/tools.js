/* Jaringan — definisi alat. Memakai kerangka /assets/suite.js (window.Suite).
   Semua alat jalan 100% di browser, tanpa unggah. */
(function () {
  "use strict";
  const { h, debounce, toast, copyText, download, esc, actions, ioTool, chkInline, numInline, selInline, load } = Suite;

  const VENDOR = "/assets/vendor/";
  const _vp = {};
  const need = (f) => _vp[f] || (_vp[f] = load(VENDOR + f));

  const kvRow = (k, v, mono) => h("div", { class: "row", style: "gap:8px;align-items:baseline;padding:4px 0;border-bottom:1px solid var(--line)" }, h("span", { class: "lbl", style: "min-width:150px" }, k), h("span", { class: mono === false ? "" : "mono", style: "font-size:13px;word-break:break-all;flex:1" }, String(v)), h("button", { class: "btn sm", onclick: () => copyText(String(v)) }, h("i", { class: "fa-regular fa-copy" })));

  // ---- IPv4 helpers ----
  const ipToInt = (ip) => { const p = ip.trim().split("."); if (p.length !== 4) throw new Error("Alamat IPv4 harus 4 oktet"); return p.reduce((a, o) => { const n = +o; if (!/^\d+$/.test(o) || n < 0 || n > 255) throw new Error("Oktet 0–255: " + o); return a * 256 + n; }, 0) >>> 0; };
  const intToIp = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");

  // 1. Kalkulator Subnet IPv4
  function subnetCalc() {
    const tabs = h("div", { class: "row", style: "margin-bottom:12px" });
    const body = h("div");
    function calcTab() {
      const ipIn = h("input", { class: "txt mono", placeholder: "192.168.1.10", value: "192.168.1.10", style: "flex:1" });
      const cidr = h("input", { class: "txt mono", type: "number", min: 0, max: 32, value: 24, style: "width:90px" });
      const out = h("div", { class: "col", style: "gap:0;margin-top:14px" });
      function run() {
        out.replaceChildren(); let ip, bits;
        try { ip = ipToInt(ipIn.value); bits = Math.max(0, Math.min(32, +cidr.value | 0)); } catch (e) { out.append(h("p", { class: "hint warn" }, "⚠ " + e.message)); return; }
        const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
        const net = (ip & mask) >>> 0, bcast = (net | (~mask >>> 0)) >>> 0;
        const total = Math.pow(2, 32 - bits); const usable = bits >= 31 ? (bits === 32 ? 1 : 2) : total - 2;
        const first = bits >= 31 ? net : (net + 1) >>> 0, last = bits >= 31 ? bcast : (bcast - 1) >>> 0;
        const cls = ((ip >>> 24) < 128 ? "A" : (ip >>> 24) < 192 ? "B" : (ip >>> 24) < 224 ? "C" : (ip >>> 24) < 240 ? "D (multicast)" : "E");
        const priv = (/^10\./.test(intToIp(ip)) || /^192\.168\./.test(intToIp(ip)) || /^172\.(1[6-9]|2\d|3[01])\./.test(intToIp(ip))) ? "ya (privat)" : "tidak (publik)";
        out.append(kvRow("Alamat", intToIp(ip) + " /" + bits), kvRow("Network", intToIp(net)), kvRow("Broadcast", intToIp(bcast)), kvRow("Netmask", intToIp(mask)), kvRow("Wildcard", intToIp(~mask >>> 0)), kvRow("Host pertama", intToIp(first)), kvRow("Host terakhir", intToIp(last)), kvRow("Jumlah host usable", usable.toLocaleString("id-ID")), kvRow("Total alamat", total.toLocaleString("id-ID")), kvRow("Kelas", cls, false), kvRow("Privat (RFC1918)", priv, false), kvRow("Biner mask", (mask >>> 0).toString(2).padStart(32, "0").replace(/(.{8})(?=.)/g, "$1.")));
      }
      [ipIn, cidr].forEach(e => e.addEventListener("input", debounce(run, 150))); setTimeout(run, 0);
      return h("div", null, h("div", { class: "row", style: "align-items:flex-end;gap:10px" }, h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "Alamat IPv4"), ipIn), h("div", { class: "col" }, h("span", { class: "lbl" }, "Prefix /"), cidr)), out);
    }
    function rangeTab() {
      const a = h("input", { class: "txt mono", placeholder: "192.168.1.0", value: "192.168.1.0" }), b = h("input", { class: "txt mono", placeholder: "192.168.1.255", value: "192.168.1.255" });
      const out = h("textarea", { class: "out mono", readonly: true });
      function run() {
        let lo, hi; try { lo = ipToInt(a.value); hi = ipToInt(b.value); } catch (e) { out.value = "⚠ " + e.message; return; }
        if (lo > hi) { out.value = "⚠ Alamat awal lebih besar dari akhir"; return; }
        const res = []; let cur = lo;
        while (cur <= hi) {
          let maxSize = 32; while (maxSize > 0) { const m = (0xffffffff << (32 - (maxSize - 1))) >>> 0; if ((cur & m) !== cur || (cur + Math.pow(2, 32 - (maxSize - 1)) - 1) > hi) break; maxSize--; }
          res.push(intToIp(cur) + "/" + maxSize); cur = (cur + Math.pow(2, 32 - maxSize)) >>> 0; if (cur === 0) break;
        }
        out.value = res.join("\n") + "\n\n" + res.length + " blok CIDR";
      }
      [a, b].forEach(e => e.addEventListener("input", debounce(run, 180))); setTimeout(run, 0);
      return h("div", null, h("div", { class: "row", style: "gap:10px" }, h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "IP awal"), a), h("div", { class: "col", style: "flex:1" }, h("span", { class: "lbl" }, "IP akhir"), b)), h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Blok CIDR minimal"), out, actions(() => out.value)));
    }
    const views = { calc: calcTab, range: rangeTab }; let active = "calc";
    function show(k) { active = k; [...tabs.children].forEach(c => c.classList.toggle("pri", c.dataset.k === k)); body.replaceChildren(views[k]()); }
    [["calc", "Info subnet"], ["range", "Rentang → CIDR"]].forEach(([k, t]) => { const btn = h("button", { class: "btn sm", onclick: () => show(k) }, t); btn.dataset.k = k; tabs.append(btn); });
    show("calc");
    return h("div", { class: "card" }, tabs, body);
  }

  // 2. Konverter Alamat IPv4
  function ipConverter() {
    const inp = h("input", { class: "txt mono", placeholder: "192.168.1.1  ·  3232235777  ·  0xC0A80101", value: "192.168.1.1", style: "flex:1" });
    const out = h("div", { class: "col", style: "gap:0;margin-top:14px" });
    function parse(v) {
      v = v.trim();
      if (/^\d+\.\d+\.\d+\.\d+$/.test(v)) return ipToInt(v);
      if (/^0x[0-9a-f]+$/i.test(v)) return parseInt(v, 16) >>> 0;
      if (/^[01]{32}$/.test(v.replace(/\./g, ""))) return parseInt(v.replace(/\./g, ""), 2) >>> 0;
      if (/^\d+$/.test(v)) { const n = +v; if (n > 4294967295) throw new Error("Integer di luar rentang IPv4"); return n >>> 0; }
      throw new Error("Format tidak dikenal");
    }
    function run() {
      out.replaceChildren(); if (!inp.value.trim()) return; let n;
      try { n = parse(inp.value); } catch (e) { out.append(h("p", { class: "hint warn" }, "⚠ " + e.message)); return; }
      const bin = (n >>> 0).toString(2).padStart(32, "0");
      out.append(kvRow("Desimal bertitik", intToIp(n)), kvRow("Integer (32-bit)", (n >>> 0).toString()), kvRow("Heksadesimal", "0x" + (n >>> 0).toString(16).toUpperCase().padStart(8, "0")), kvRow("Oktet biner", bin.replace(/(.{8})(?=.)/g, "$1.")), kvRow("IPv6 mapped", "::ffff:" + intToIp(n)), kvRow("IPv6 mapped (hex)", "::ffff:" + ((n >>> 16) & 0xffff).toString(16) + ":" + (n & 0xffff).toString(16)));
    }
    inp.addEventListener("input", debounce(run, 150)); setTimeout(run, 0);
    return h("div", { class: "card" }, h("div", { class: "col" }, h("span", { class: "lbl" }, "Alamat (titik / integer / hex / biner)"), inp), out);
  }

  // 3. Pembuat Alamat MAC
  function macGen() {
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:160px" });
    let count = 5, sep = ":", upper = true, laa = false, multicast = false;
    function one() {
      const b = crypto.getRandomValues(new Uint8Array(6));
      b[0] = laa ? (b[0] | 0x02) : (b[0] & ~0x02); b[0] = multicast ? (b[0] | 0x01) : (b[0] & ~0x01);
      let hexd = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
      if (upper) hexd = hexd.toUpperCase();
      if (sep === ".") return (hexd.match(/.{4}/g) || []).join(".");       // Cisco: aabb.ccdd.eeff
      if (sep === "") return hexd;
      return (hexd.match(/.{2}/g) || []).join(sep);                        // aa:bb:cc or aa-bb-cc
    }
    function run() { const a = []; for (let i = 0; i < count; i++) a.push(one()); out.value = a.join("\n"); }
    const opt = h("div", { class: "opts" }, numInline("Jumlah", 5, 1, 500, v => { count = Math.min(500, Math.max(1, v)); run(); }),
      selInline("Pemisah", [[":", "titik dua :"], ["-", "strip -"], [".", "titik (Cisco) ."], ["", "tanpa"]], ":", v => { sep = v; run(); }),
      chkInline("HURUF BESAR", v => { upper = v; run(); }, true), chkInline("locally administered", v => { laa = v; run(); }), chkInline("multicast", v => { multicast = v; run(); }));
    setTimeout(run, 0);
    return h("div", { class: "card" }, opt, h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Alamat MAC"), out, h("div", { class: "row" }, h("button", { class: "btn sm pri", onclick: run }, h("i", { class: "fa-solid fa-rotate" }), " Buat lagi"), h("button", { class: "btn sm", onclick: () => copyText(out.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin"))));
  }

  // 4. Pembuat IPv6 ULA (RFC 4193)
  function ulaGen() {
    const out = h("div", { class: "col", style: "gap:0;margin-top:4px" });
    function hextet(b, i) { return (b[i].toString(16).padStart(2, "0") + b[i + 1].toString(16).padStart(2, "0")); }
    function gen() {
      const g = crypto.getRandomValues(new Uint8Array(5)); // 40-bit global ID
      const gid = [...g].map(x => x.toString(16).padStart(2, "0")).join("");
      const prefix = "fd" + gid.slice(0, 2) + ":" + gid.slice(2, 6) + ":" + gid.slice(6, 10);
      const sub = crypto.getRandomValues(new Uint8Array(2));
      const subnet = sub[0].toString(16).padStart(2, "0") + sub[1].toString(16).padStart(2, "0");
      out.replaceChildren(
        kvRow("Prefix /48", prefix + "::/48"),
        kvRow("Global ID (40-bit)", gid),
        kvRow("Contoh subnet /64", prefix + ":" + subnet + "::/64"),
        kvRow("Alamat contoh", prefix + ":" + subnet + "::1")
      );
    }
    gen();
    return h("div", { class: "card" }, h("div", { class: "row", style: "margin-bottom:10px" }, h("button", { class: "btn sm pri", onclick: gen }, h("i", { class: "fa-solid fa-rotate" }), " Buat lagi")), out, h("p", { class: "hint", style: "margin-top:10px" }, "ULA (Unique Local Address) di blok fd00::/8 sesuai RFC 4193 — untuk jaringan privat, bukan untuk internet publik."));
  }

  // 5. Pembuat Port Acak
  function portGen() {
    const out = h("textarea", { class: "out mono", readonly: true, style: "min-height:120px" });
    let count = 5, lo = 1024, hi = 65535, noReg = false;
    const WELL = new Set([20, 21, 22, 23, 25, 53, 80, 110, 123, 143, 161, 389, 443, 465, 587, 993, 995, 3306, 3389, 5432, 6379, 8080, 8443, 27017]);
    function run() {
      let a = lo, b = hi; if (a > b) [a, b] = [b, a]; a = Math.max(0, a); b = Math.min(65535, b);
      const res = new Set(); let guard = 0;
      while (res.size < Math.min(count, b - a + 1) && guard++ < count * 50) { const p = a + Math.floor(Math.random() * (b - a + 1)); if (noReg && (p < 1024 || WELL.has(p))) continue; res.add(p); }
      out.value = [...res].join("\n");
    }
    const opt = h("div", { class: "opts" }, numInline("Jumlah", 5, 1, 200, v => { count = Math.min(200, Math.max(1, v)); run(); }), numInline("Min", 1024, 0, 65535, v => { lo = v; run(); }), numInline("Maks", 65535, 0, 65535, v => { hi = v; run(); }), chkInline("hindari port umum/well-known", v => { noReg = v; run(); }));
    setTimeout(run, 0);
    return h("div", { class: "card" }, opt, h("div", { class: "col", style: "margin-top:12px" }, h("span", { class: "lbl" }, "Port"), out, h("div", { class: "row" }, h("button", { class: "btn sm pri", onclick: run }, h("i", { class: "fa-solid fa-rotate" }), " Buat lagi"), h("button", { class: "btn sm", onclick: () => copyText(out.value) }, h("i", { class: "fa-regular fa-copy" }), " Salin"))));
  }

  // Cari Vendor MAC (OUI IEEE)
  function macLookup() {
    const inp = h("input", { class: "txt mono", placeholder: "mis. FC:FB:FB:12:34:56 atau fcfbfb", style: "flex:1;min-width:220px" });
    const out = h("div", { style: "margin-top:14px" });
    const norm = (v) => (v || "").replace(/[^0-9a-fA-F]/g, "").toUpperCase();
    async function run() {
      const raw = inp.value.trim(); if (!raw) { out.replaceChildren(); return; }
      out.replaceChildren(h("span", { class: "hint" }, "Memuat basis data OUI (~1 MB, sekali)…"));
      try { await need("oui-data.js"); } catch { out.replaceChildren(h("span", { class: "hint warn" }, "⚠ gagal memuat basis data")); return; }
      const hex = norm(raw);
      if (hex.length < 6) { out.replaceChildren(h("p", { class: "hint warn" }, "Masukkan minimal 6 digit hex (3 oktet pertama).")); return; }
      const oui = hex.slice(0, 6), vendor = window.OUI[oui];
      const lowNib = parseInt(hex[1], 16);
      const laa = !!(lowNib & 0x2), mcast = !!(lowNib & 0x1);
      out.replaceChildren(h("div", { class: "col", style: "gap:0" },
        kvRow("OUI (3 oktet)", oui.replace(/(..)(..)(..)/, "$1:$2:$3")),
        kvRow("Vendor", vendor || "Tidak ditemukan di basis data"),
        kvRow("Administrasi", laa ? "Lokal (LAA — bukan OUI terdaftar)" : "Global (OUI terdaftar pabrikan)", false),
        kvRow("Pengalamatan", mcast ? "Multicast" : "Unicast", false)));
    }
    inp.addEventListener("input", debounce(run, 200));
    return h("div", { class: "card" }, h("div", { class: "row" }, inp), out,
      h("p", { class: "hint", style: "margin-top:8px" }, "Cari produsen dari 3 oktet pertama alamat MAC (basis data OUI IEEE, ~39 rb vendor). Dimuat sekali saat alat dibuka, lalu diproses di perangkat."));
  }

  Suite.start({
    app: "Jaringan",
    title: ["Alat", "Jaringan"],
    lead: "Alat jaringan — subnet, alamat IP, MAC, dan port — semua jalan di browser, <b>tanpa unggah</b>.",
    search: "Cari alat… (mis. subnet, mac, port)",
    docTitle: "Jaringan — rebornian48",
    groups: [
      { g: "IP & subnet", items: [
        { slug: "ipv4-subnet-calculator", name: "Kalkulator Subnet IPv4", icon: "fa-solid fa-network-wired", desc: "Network, broadcast, mask, jumlah host + rentang → CIDR.", kw: "subnet cidr netmask ipv4 network broadcast", build: subnetCalc },
        { slug: "ipv4-address-converter", name: "Konverter Alamat IPv4", icon: "fa-solid fa-right-left", desc: "IP titik ⇄ integer ⇄ hex ⇄ biner ⇄ IPv6 mapped.", kw: "ipv4 convert integer hex binary ipv6", build: ipConverter },
        { slug: "ipv6-ula-generator", name: "Pembuat IPv6 ULA", icon: "fa-solid fa-diagram-project", desc: "Prefix unik lokal fd00::/8 (RFC 4193) untuk jaringan privat.", kw: "ipv6 ula unique local rfc4193 prefix", build: ulaGen },
      ] },
      { g: "MAC & port", items: [
        { slug: "mac-address-generator", name: "Pembuat Alamat MAC", icon: "fa-solid fa-ethernet", desc: "MAC acak — pilih pemisah, huruf, bit LAA/multicast.", kw: "mac address generator acak ethernet", build: macGen },
        { slug: "mac-address-lookup", name: "Cari Vendor MAC", icon: "fa-solid fa-magnifying-glass", desc: "Cari produsen perangkat dari OUI alamat MAC.", kw: "mac oui vendor lookup produsen pabrikan ethernet", build: macLookup },
        { slug: "random-port-generator", name: "Pembuat Port Acak", icon: "fa-solid fa-plug", desc: "Port acak dalam rentang, bisa hindari port umum.", kw: "port random acak tcp udp", build: portGen },
      ] },
    ],
  });
})();
