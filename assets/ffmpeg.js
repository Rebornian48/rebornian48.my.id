/* assets/ffmpeg.js — pemuat ffmpeg.wasm bersama (single-thread, tanpa COEP).
   Loader + worker (@ffmpeg/ffmpeg UMD) di-self-host di /assets/vendor/ffmpeg/;
   core ~31 MB diambil dari CDN jsDelivr via toBlobURL (bypass CORS, tetap same-origin).
   Dipakai suite Konverter (media) dan nanti Video & Audio.
   Expose: window.RFFmpeg = { convert, fetchFile, isLoaded }. */
(function () {
  "use strict";
  var DIR = "/assets/vendor/ffmpeg/";
  var CORE = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd";
  var inst = null, loadingP = null, queue = Promise.resolve();

  function script(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = function () { rej(new Error("Gagal memuat " + src)); };
      document.head.appendChild(s);
    });
  }

  async function instance(onStatus) {
    if (inst) return inst;
    if (loadingP) return loadingP;
    loadingP = (async function () {
      if (!window.FFmpegUtil) await script(DIR + "util.js");
      if (!window.FFmpegWASM) await script(DIR + "ffmpeg.js");
      var FFmpeg = window.FFmpegWASM.FFmpeg, toBlobURL = window.FFmpegUtil.toBlobURL;
      if (onStatus) onStatus("Memuat mesin ffmpeg (~31 MB, sekali saja)…");
      var ff = new FFmpeg();
      await ff.load({
        coreURL: await toBlobURL(CORE + "/ffmpeg-core.js", "text/javascript"),
        wasmURL: await toBlobURL(CORE + "/ffmpeg-core.wasm", "application/wasm"),
      });
      inst = ff; return ff;
    })();
    try { return await loadingP; } catch (e) { loadingP = null; throw e; }
  }

  // serialize: ffmpeg satu instance tak bisa jalan paralel
  function serialize(task) { var r = queue.then(task); queue = r.catch(function () {}); return r; }

  async function fetchFile(f) { if (!window.FFmpegUtil) await script(DIR + "util.js"); return window.FFmpegUtil.fetchFile(f); }

  /* convert({ writes:[[name,data],…], args:[…], outName, onProgress(frac,time), onLog(msg), onStatus(msg) })
     → Promise<Uint8Array> isi berkas keluaran. */
  async function convert(opt) {
    var ff = await instance(opt.onStatus);
    return serialize(async function () {
      var onL = opt.onLog ? function (e) { opt.onLog(e.message); } : null;
      var onP = opt.onProgress ? function (e) { opt.onProgress(e.progress, e.time); } : null;
      if (onL) ff.on("log", onL);
      if (onP) ff.on("progress", onP);
      try {
        for (var i = 0; i < opt.writes.length; i++) await ff.writeFile(opt.writes[i][0], opt.writes[i][1]);
        var rc = await ff.exec(opt.args);
        var data = await ff.readFile(opt.outName);
        for (var j = 0; j < opt.writes.length; j++) { try { await ff.deleteFile(opt.writes[j][0]); } catch (e) {} }
        try { await ff.deleteFile(opt.outName); } catch (e) {}
        if (!data || !data.length) throw new Error("Keluaran kosong (rc=" + rc + "). Format/codec mungkin tak didukung.");
        return data;
      } finally { if (onL) ff.off("log", onL); if (onP) ff.off("progress", onP); }
    });
  }

  window.RFFmpeg = { convert: convert, fetchFile: fetchFile, isLoaded: function () { return !!inst; } };
})();
