<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kalkulator Zakat — Islamic · rebornian48</title>
<meta name="description" content="Kalkulator zakat lengkap: zakat mal, penghasilan, emas/perak, perdagangan, dan fitrah. Nisab dihitung otomatis dari 85 gram emas.">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="rebornian48">
<meta property="og:title" content="Kalkulator Zakat — Islamic · rebornian48">
<meta property="og:description" content="Kalkulator zakat lengkap: zakat mal, penghasilan, emas/perak, perdagangan, dan fitrah. Nisab dihitung otomatis dari 85 gram emas.">
<meta property="og:url" content="https://rebornian48.my.id/islamic/zakat.php">
<meta property="og:image" content="https://rebornian48.my.id/assets/og-default.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kalkulator Zakat — Islamic · rebornian48">
<meta name="twitter:description" content="Kalkulator zakat lengkap: zakat mal, penghasilan, emas/perak, perdagangan, dan fitrah. Nisab dihitung otomatis dari 85 gram emas.">
<meta name="twitter:image" content="https://rebornian48.my.id/assets/og-default.png">
<link rel="stylesheet" href="/assets/brand.css">
<script src="/assets/brand.js" data-app="islamic" data-theme-lock="dark" defer></script>

<link rel="stylesheet" href="/islamic/tw-index.css">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Amiri:wght@400;700&family=Lora:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">

<style>
  body { background-color: #07111e; font-family: 'Lora', Georgia, serif; }
  body::before {
    content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='rgba(200%2C153%2C62%2C0.045)' stroke-width='0.6'%3E%3Cpolygon points='36%2C4 66%2C20 66%2C52 36%2C68 6%2C52 6%2C20'/%3E%3Cpolygon points='36%2C16 56%2C27 56%2C49 36%2C60 16%2C49 16%2C27'/%3E%3C/g%3E%3C/svg%3E");
  }
  body::after {
    content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background: radial-gradient(ellipse 90% 40% at 50% 0%, rgba(200,153,62,0.07) 0%, transparent 65%);
  }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #07111e; }
  ::-webkit-scrollbar-thumb { background: rgba(200,153,62,0.2); border-radius: 4px; }
  .nav-tab::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px; background: #c8993e; transform: scaleX(0); transition: transform .3s;
  }
  .nav-tab.active::after { transform: scaleX(1); }

  /* ── Zakat (themed to Islamic palette) ── */
  .z-setup{display:grid;gap:12px;margin-bottom:18px}
  @media(min-width:520px){.z-setup{grid-template-columns:1fr 1fr}}
  .z-label{display:block;font-size:12px;font-weight:600;letter-spacing:.04em;margin-bottom:6px;color:rgb(143 161 181)}
  .z-input{width:100%;font-family:'Lora',serif;font-size:14px;padding:11px 13px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:#0b1829;color:#e5e7eb;outline:none;transition:border-color .2s}
  .z-input:focus{border-color:rgba(200,153,62,.55)}
  .tabs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:18px}
  .tab{cursor:pointer;font-family:'Cinzel',serif;font-weight:600;font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:9px 16px;border:1px solid rgba(200,153,62,.3);border-radius:999px;background:transparent;color:rgb(143 161 181);transition:all .2s}
  @media (hover:hover) and (pointer:fine){.tab:hover{color:#e2b96a;border-color:rgba(200,153,62,.55)}}
  .tab[aria-selected="true"]{background:linear-gradient(135deg,#e2b96a,#c8993e);color:#07111e;border-color:transparent}
  .z-card{background:rgb(15 30 48);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:24px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
  .panel{display:none}.panel.on{display:block}
  .z-subtitle{font-family:'Cinzel',serif;font-weight:700;font-size:18px;color:#e2b96a;margin-bottom:4px}
  .z-desc{font-size:13px;color:rgb(143 161 181);margin-bottom:16px;font-style:italic}
  .fieldrow{margin-bottom:13px}
  .z-result{margin-top:20px;padding:20px;border-radius:14px;border:1px solid rgba(200,153,62,.3);background:rgba(200,153,62,.07)}
  .z-result .amt{font-family:'Cinzel',serif;font-size:clamp(22px,5vw,32px);font-weight:700;color:#e2b96a}
  .z-result .note{font-size:13px;color:rgb(143 161 181);margin-top:6px}
  .wajib{color:#6ee7a8;font-weight:700}.belum{color:#f3c969;font-weight:700}
  .z-hint{font-size:12px;color:rgb(125 144 170);margin-top:16px;line-height:1.6;font-style:italic}
</style>
</head>
<body class="min-h-screen text-gray-100 relative">

<!-- HEADER -->
<header class="relative z-10 text-center py-12 px-5 border-b border-white/5">
  <div class="flex items-center justify-center gap-4 mb-3">
    <div class="h-px w-20" style="background:linear-gradient(90deg,transparent,rgba(200,153,62,.6))"></div>
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" class="opacity-60">
      <polygon points="10,1 12,7.5 19,7.5 13.5,11.5 15.5,18 10,14 4.5,18 6.5,11.5 1,7.5 8,7.5" stroke="#c8993e" stroke-width="0.8"/>
    </svg>
    <div class="h-px w-20" style="background:linear-gradient(90deg,rgba(200,153,62,.6),transparent)"></div>
  </div>
  <h1 class="font-cinzel font-bold tracking-widest mb-2" style="font-size:clamp(1.8rem,5vw,3rem);background:linear-gradient(135deg,#f5d9a0,#c8993e,#8a6020);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
    Kalkulator Zakat
  </h1>
  <p class="text-muted font-lora italic text-sm">
    Zakat mal · penghasilan · emas/perak · perdagangan · fitrah
  </p>
</header>

<!-- NAVIGATION -->
<nav class="sticky top-0 z-50 flex justify-center border-b border-white/5 overflow-x-auto" style="background:rgba(7,17,30,.95);backdrop-filter:blur(16px)">
  <a href="/islamic/" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300">
    <span>📖</span><span class="hidden sm:inline">Al-Quran</span>
  </a>
  <a href="/islamic/#doa" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300">
    <span>🤲</span><span class="hidden sm:inline">Doa &amp; Dzikir</span>
  </a>
  <a href="/islamic/#shalat" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300">
    <span>🕌</span><span class="hidden sm:inline">Jadwal Shalat</span>
  </a>
  <a href="imsakiyah.php" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300">
    <span>🌙</span><span class="hidden sm:inline">Imsakiyah</span>
  </a>
  <a href="waktu-shalat.php" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300">
    <span>🌍</span><span class="hidden sm:inline">Cari Kota</span>
  </a>
  <button class="nav-tab active relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-gold2 transition-colors">
    <span>💰</span><span class="hidden sm:inline">Zakat</span>
  </button>
</nav>

<!-- MAIN -->
<main class="relative z-10 max-w-2xl mx-auto px-4 py-10">

  <div class="z-setup">
    <div><label class="z-label">Harga emas / gram (Rp)</label><input type="number" class="z-input" id="gold" value="1350000" step="any"></div>
    <div><label class="z-label">Harga beras / kg (Rp)</label><input type="number" class="z-input" id="rice" value="15000" step="any"></div>
  </div>

  <div class="tabs" id="tabs"></div>

  <div class="z-card">
    <!-- MAL -->
    <div class="panel on" id="mal">
      <div class="z-subtitle">Zakat Mal (Harta Simpanan)</div>
      <div class="z-desc">Tabungan, uang tunai, emas, dan investasi yang mengendap ≥ 1 tahun (haul). Nisab = 85 gram emas, kadar 2,5%.</div>
      <div class="fieldrow"><label class="z-label">Total uang &amp; tabungan (Rp)</label><input type="number" class="z-input z" data-g="mal" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Nilai emas, perak, logam mulia (Rp)</label><input type="number" class="z-input z" data-g="mal" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Nilai investasi / surat berharga (Rp)</label><input type="number" class="z-input z" data-g="mal" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Hutang jatuh tempo (Rp)</label><input type="number" class="z-input z neg" data-g="mal" value="0" step="any"></div>
    </div>
    <!-- PENGHASILAN -->
    <div class="panel" id="income">
      <div class="z-subtitle">Zakat Penghasilan (Profesi)</div>
      <div class="z-desc">Gaji &amp; pendapatan rutin. Nisab setahun = 85 gram emas. Kadar 2,5% dari penghasilan (boleh dibayar bulanan).</div>
      <div class="fieldrow"><label class="z-label">Penghasilan per bulan (Rp)</label><input type="number" class="z-input" id="inc-month" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Penghasilan lain / bonus per bulan (Rp)</label><input type="number" class="z-input" id="inc-extra" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Kebutuhan pokok per bulan (opsional, Rp)</label><input type="number" class="z-input" id="inc-need" value="0" step="any"></div>
    </div>
    <!-- EMAS -->
    <div class="panel" id="goldz">
      <div class="z-subtitle">Zakat Emas &amp; Perak</div>
      <div class="z-desc">Simpanan emas ≥ 85 gram atau perak ≥ 595 gram, dimiliki ≥ 1 tahun. Kadar 2,5%.</div>
      <div class="fieldrow"><label class="z-label">Berat emas (gram)</label><input type="number" class="z-input" id="g-gold" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Berat perak (gram)</label><input type="number" class="z-input" id="g-silver" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Harga perak / gram (Rp)</label><input type="number" class="z-input" id="g-sprice" value="15000" step="any"></div>
    </div>
    <!-- DAGANG -->
    <div class="panel" id="trade">
      <div class="z-subtitle">Zakat Perdagangan</div>
      <div class="z-desc">Aset usaha: modal + stok + laba + piutang lancar, dikurangi hutang. Nisab 85 gram emas, kadar 2,5%.</div>
      <div class="fieldrow"><label class="z-label">Modal &amp; nilai stok barang (Rp)</label><input type="number" class="z-input z" data-g="trade" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Laba bersih (Rp)</label><input type="number" class="z-input z" data-g="trade" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Piutang lancar (Rp)</label><input type="number" class="z-input z" data-g="trade" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Hutang usaha (Rp)</label><input type="number" class="z-input z neg" data-g="trade" value="0" step="any"></div>
    </div>
    <!-- FITRAH -->
    <div class="panel" id="fitrah">
      <div class="z-subtitle">Zakat Fitrah</div>
      <div class="z-desc">Wajib tiap jiwa menjelang Idul Fitri: 2,5 kg (3,5 liter) beras, boleh diuangkan sesuai harga beras yang dikonsumsi.</div>
      <div class="fieldrow"><label class="z-label">Jumlah jiwa</label><input type="number" class="z-input" id="f-souls" value="1" min="1" step="1"></div>
    </div>

    <div class="z-result" id="res"></div>
    <p class="z-hint" id="hint"></p>
  </div>
</main>

<footer class="relative z-10 text-center text-dim text-xs italic py-6 border-t border-white/5">
  Perhitungan kadar 2,5% &amp; nisab 85 gram emas (BAZNAS) &nbsp;·&nbsp; estimasi, rujuk lembaga amil zakat resmi
</footer>

<script>
(function(){
  'use strict';
  var $=function(s){return document.querySelector(s)};
  var tabsDef=[['mal','Mal'],['income','Penghasilan'],['goldz','Emas/Perak'],['trade','Dagang'],['fitrah','Fitrah']];
  var cur='mal';
  var tb=$('#tabs');
  tabsDef.forEach(function(t){
    var b=document.createElement('button');b.className='tab';b.textContent=t[1];b.setAttribute('aria-selected',t[0]===cur?'true':'false');
    b.addEventListener('click',function(){cur=t[0];document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected','false')});b.setAttribute('aria-selected','true');document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('on')});$('#'+t[0]).classList.add('on');calc()});
    tb.appendChild(b);
  });
  function rp(n){return 'Rp '+Math.round(n).toLocaleString('id-ID')}
  function goldVal(){return parseFloat($('#gold').value)||0}
  function nisab(){return 85*goldVal()}
  function sumGroup(g){var t=0;document.querySelectorAll('.z[data-g="'+g+'"]').forEach(function(i){var v=parseFloat(i.value)||0;t+=i.classList.contains('neg')?-v:v});return t}
  function out(amount,base,wajib,extra){
    var html='';
    if(wajib){html+='<div class="amt">'+rp(amount)+'</div><div class="note"><span class="wajib">Wajib zakat ✓</span> — '+extra+'</div>';}
    else{html+='<div class="amt" style="color:#8fa1b5">'+rp(amount)+'</div><div class="note"><span class="belum">Belum wajib</span> — '+extra+'</div>';}
    $('#res').innerHTML=html;
  }
  function calc(){
    var nis=nisab();
    if(cur==='mal'){
      var base=sumGroup('mal');var z=base>=nis?base*0.025:0;
      out(z,base,base>=nis,'Harta bersih '+rp(base)+' · nisab '+rp(nis));
    }else if(cur==='income'){
      var m=(parseFloat($('#inc-month').value)||0)+(parseFloat($('#inc-extra').value)||0)-(parseFloat($('#inc-need').value)||0);
      var yr=m*12;var wajib=yr>=nis;var z=wajib&&m>0?m*0.025:0;
      out(z,m,wajib,'Zakat per bulan. Setahun '+rp(yr>0?yr:0)+' · nisab '+rp(nis));
    }else if(cur==='goldz'){
      var gg=parseFloat($('#g-gold').value)||0,gs=parseFloat($('#g-silver').value)||0,sp=parseFloat($('#g-sprice').value)||0;
      var wajib=gg>=85||gs>=595;var val=gg*goldVal()+gs*sp;var z=wajib?val*0.025:0;
      out(z,val,wajib,'Nilai '+rp(val)+' · nisab emas 85g / perak 595g');
    }else if(cur==='trade'){
      var base=sumGroup('trade');var z=base>=nis?base*0.025:0;
      out(z,base,base>=nis,'Aset usaha bersih '+rp(base)+' · nisab '+rp(nis));
    }else if(cur==='fitrah'){
      var souls=Math.max(0,parseInt($('#f-souls').value)||0);var perKg=parseFloat($('#rice').value)||0;
      var total=souls*2.5*perKg;
      $('#res').innerHTML='<div class="amt">'+rp(total)+'</div><div class="note">'+souls+' jiwa × 2,5 kg beras × '+rp(perKg)+'/kg ≈ <b>'+(souls*2.5)+' kg</b> beras</div>';
    }
    $('#hint').textContent='Perhitungan mengikuti kadar 2,5% dan nisab 85 gram emas (BAZNAS). Angka bersifat estimasi — untuk kepastian, rujuk lembaga amil zakat resmi.';
  }
  document.querySelectorAll('input').forEach(function(i){i.addEventListener('input',calc)});
  calc();
})();
</script>
</body>
</html>
