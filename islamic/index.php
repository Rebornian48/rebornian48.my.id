<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Al-Quran Digital — EQuran.id</title>
<meta name="description" content="Al-Quran digital: baca 30 juz lengkap dengan terjemahan, doa harian, dan jadwal shalat. Sumber data EQuran.id.">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="rebornian48">
<meta property="og:title" content="Al-Quran Digital — EQuran.id">
<meta property="og:description" content="Al-Quran digital: baca 30 juz lengkap dengan terjemahan, doa harian, dan jadwal shalat. Sumber data EQuran.id.">
<meta property="og:url" content="https://rebornian48.my.id/islamic/">
<meta property="og:image" content="https://rebornian48.my.id/assets/og-default.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Al-Quran Digital — EQuran.id">
<meta name="twitter:description" content="Al-Quran digital: baca 30 juz lengkap dengan terjemahan, doa harian, dan jadwal shalat. Sumber data EQuran.id.">
<meta name="twitter:image" content="https://rebornian48.my.id/assets/og-default.png">
<link rel="stylesheet" href="/assets/brand.css">
<script src="/assets/brand.js" data-app="islamic" data-theme-lock="dark" defer></script>

<!-- Tailwind CSS CDN -->
<link rel="stylesheet" href="/islamic/tw-index.css">
<link rel="stylesheet" href="/islamic/tw-imsakiyah.css">
<link rel="stylesheet" href="/islamic/tw-waktu-shalat.css">

<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Amiri:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=DM+Mono:wght@300;400;500&family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;700&display=swap" rel="stylesheet">

<!-- jQuery CDN -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js" integrity="sha384-1H217gwSVyLSIfaLxHbE7dRb3v4mYCKbpQvzx0cegeju1MVsGrX5xXxAvs/HgeFs" crossorigin="anonymous"></script>


<style>
  body { background-color: #07111e; font-family: 'Lora', Georgia, serif; }

  /* Geometric tile background */
  body::before {
    content: '';
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='rgba(200%2C153%2C62%2C0.045)' stroke-width='0.6'%3E%3Cpolygon points='36%2C4 66%2C20 66%2C52 36%2C68 6%2C52 6%2C20'/%3E%3Cpolygon points='36%2C16 56%2C27 56%2C49 36%2C60 16%2C49 16%2C27'/%3E%3C/g%3E%3C/svg%3E");
  }
  body::after {
    content: '';
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background: radial-gradient(ellipse 90% 40% at 50% 0%, rgba(200,153,62,0.07) 0%, transparent 65%);
  }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #07111e; }
  ::-webkit-scrollbar-thumb { background: rgba(200,153,62,0.2); border-radius: 4px; }

  .arabic { direction: rtl; font-family: 'Amiri', serif; }

  .nav-tab::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px; background: #c8993e;
    transform: scaleX(0); transition: transform .3s;
  }
  .nav-tab.active::after { transform: scaleX(1); }

  @keyframes spin { to { transform: rotate(360deg); } }
  .spin { animation: spin 0.8s linear infinite; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp .28s ease both; }

  .card-hover { transition: border-color .2s, box-shadow .2s, transform .2s; }
  .card-hover:hover {
    border-color: rgba(200,153,62,.4) !important;
    box-shadow: 0 6px 28px rgba(200,153,62,.09);
    transform: translateY(-2px);
  }

  .chevron { transition: transform .25s; }
  .open .chevron { transform: rotate(180deg); }

  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
  .playing { animation: pulse 1.4s ease infinite; color: #237a57 !important; border-color: rgba(35,122,87,.5) !important; }

  select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%238fa1b5' d='M6 8L0 0h12z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; padding-right: 36px !important; }
</style>
<link rel="stylesheet" href="/assets/theme.css">
<link rel="stylesheet" href="/assets/miniapp-restyle.css">
<script>(function(){var s=localStorage.getItem("rebornian.theme");var d=matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",s||(d?"dark":"light"));})();</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Al-Quran Digital — EQuran.id",
  "url": "https://rebornian48.my.id/islamic/",
  "applicationCategory": "LifestyleApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript",
  "inLanguage": "id-ID",
  "isPartOf": {
    "@type": "WebSite",
    "@id": "https://rebornian48.my.id/#website"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "IDR"
  },
  "publisher": {
    "@type": "Organization",
    "name": "rebornian48",
    "url": "https://rebornian48.my.id/"
  },
  "description": "Al-Quran digital: baca 30 juz lengkap dengan terjemahan, doa harian, dan jadwal shalat. Sumber data EQuran.id."
}
</script>
<style>
/* === imsakiyah === */
#isl-imsakiyah{--gold: #C9A84C;
      --gold-light: #E8C97A;
      --gold-pale: #F5E6B8;
      --navy: #0A0E1A;
      --navy-mid: #111827;
      --navy-light: #1a2236;
      --teal: #2DD4BF;
      --cream: #FFF8E7;}
#isl-imsakiyah *{box-sizing: border-box;}
#isl-imsakiyah{background-color: var(--navy);
      color: var(--cream);
      font-family: 'Lora', serif;
      min-height: 100vh;min-height: 100dvh;
      overflow-x: hidden;}
#isl-imsakiyah .geo-bg{position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;}
#isl-imsakiyah .geo-bg svg{position: absolute;}
#isl-imsakiyah .ornament-line{height: 2px;
      background: linear-gradient(90deg, transparent, var(--gold), var(--gold-light), var(--gold), transparent);}
#isl-imsakiyah .ornament-line-thin{height: 1px;
      background: linear-gradient(90deg, transparent, rgba(201,168,76,0.5), rgba(201,168,76,0.8), rgba(201,168,76,0.5), transparent);}
#isl-imsakiyah .glass-card{background: linear-gradient(135deg, rgba(26,34,54,0.92) 0%, rgba(17,24,39,0.95) 100%);
      border: 1px solid rgba(201,168,76,0.25);
      backdrop-filter: blur(12px);
      position: relative;
      overflow: hidden;}
#isl-imsakiyah .glass-card::before{content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at top left, rgba(201,168,76,0.06) 0%, transparent 60%);
      pointer-events: none;}
#isl-imsakiyah #im-clock-display{font-family: 'Cinzel', serif;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-shadow: 0 0 40px rgba(201,168,76,0.6), 0 0 80px rgba(201,168,76,0.2);
      background: linear-gradient(180deg, #F5E6B8 0%, #C9A84C 50%, #A07830 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;}
#isl-imsakiyah .prayer-card{transition: all 0.3s ease;
      border: 1px solid rgba(201,168,76,0.15);
      background: linear-gradient(135deg, rgba(26,34,54,0.8) 0%, rgba(17,24,39,0.9) 100%);
      position: relative;
      overflow: hidden;}
#isl-imsakiyah .prayer-card::after{content: '';
      position: absolute; bottom: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      transform: scaleX(0);
      transition: transform 0.3s ease;}
#isl-imsakiyah .prayer-card:hover::after, #isl-imsakiyah .prayer-card.active-prayer::after{transform: scaleX(1);}
#isl-imsakiyah .prayer-card:hover{border-color: rgba(201,168,76,0.45);
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(201,168,76,0.12);}
#isl-imsakiyah .prayer-card.active-prayer{border-color: rgba(201,168,76,0.6);
      background: linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(26,34,54,0.95) 100%);
      box-shadow: 0 0 30px rgba(201,168,76,0.15), inset 0 1px 0 rgba(201,168,76,0.2);}
#isl-imsakiyah .search-input{background: rgba(26,34,54,0.9);
      border: 1px solid rgba(201,168,76,0.3);
      color: var(--cream);
      font-family: 'Lora', serif;
      transition: all 0.3s ease;}
#isl-imsakiyah .search-input:focus{outline: none;
      border-color: var(--gold);
      box-shadow: 0 0 0 3px rgba(201,168,76,0.12);}
#isl-imsakiyah .search-input::placeholder{color: rgba(245,230,184,0.4);}
#isl-imsakiyah #im-city-dropdown{background: var(--navy-light);
      border: 1px solid rgba(201,168,76,0.3);
      box-shadow: 0 20px 60px rgba(0,0,0,0.7);
      max-height: 240px;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--gold) transparent;}
#isl-imsakiyah .dropdown-item{transition: background 0.15s;
      border-bottom: 1px solid rgba(201,168,76,0.08);
      cursor: pointer;}
@media (hover:hover) and (pointer:fine){#isl-imsakiyah .dropdown-item:hover{background: rgba(201,168,76,0.12);}}
#isl-imsakiyah .dropdown-item .city-name{color: var(--gold-pale); font-weight: 500;}
#isl-imsakiyah .dropdown-item .country-name{color: rgba(245,230,184,0.5); font-size: 0.75rem;}
#isl-imsakiyah #im-countdown-bar{height: 3px;
      background: linear-gradient(90deg, var(--gold), var(--teal));
      transition: width 60s linear;
      border-radius: 9999px;}
#isl-imsakiyah .arabic-text{font-family: 'Amiri', serif;
      direction: rtl;}
#isl-imsakiyah .spinner{width: 40px; height: 40px;
      border: 3px solid rgba(201,168,76,0.2);
      border-top-color: var(--gold);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;}
@keyframes spin{ to { transform: rotate(360deg); } }
#isl-imsakiyah .pulse-dot{width: 8px; height: 8px;
      background: var(--teal);
      border-radius: 50%;
      animation: pulse 2s infinite;}
@keyframes pulse{
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(0.8); }
    }
#isl-imsakiyah .method-select{background: rgba(26,34,54,0.9);
      border: 1px solid rgba(201,168,76,0.3);
      color: var(--cream);
      font-family: 'Lora', serif;}
#isl-imsakiyah .method-select:focus{outline: none; border-color: var(--gold);}
#isl-imsakiyah .method-select option{background: var(--navy-mid);}
#isl-imsakiyah .hijri-badge{background: linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05));
      border: 1px solid rgba(201,168,76,0.3);}
@keyframes fadeInUp{
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
#isl-imsakiyah .fade-in{animation: fadeInUp 0.6s ease forwards;}
#isl-imsakiyah .fade-in-delay-1{animation-delay: 0.1s; opacity: 0;}
#isl-imsakiyah .fade-in-delay-2{animation-delay: 0.2s; opacity: 0;}
#isl-imsakiyah .fade-in-delay-3{animation-delay: 0.3s; opacity: 0;}
#isl-imsakiyah .fade-in-delay-4{animation-delay: 0.4s; opacity: 0;}
#isl-imsakiyah .corner-ornament{width: 24px; height: 24px;
      position: absolute;}
#isl-imsakiyah .corner-tl{top: 8px; left: 8px; border-top: 2px solid var(--gold); border-left: 2px solid var(--gold);}
#isl-imsakiyah .corner-tr{top: 8px; right: 8px; border-top: 2px solid var(--gold); border-right: 2px solid var(--gold);}
#isl-imsakiyah .corner-bl{bottom: 8px; left: 8px; border-bottom: 2px solid var(--gold); border-left: 2px solid var(--gold);}
#isl-imsakiyah .corner-br{bottom: 8px; right: 8px; border-bottom: 2px solid var(--gold); border-right: 2px solid var(--gold);}
#isl-imsakiyah .glow-circle{border-radius: 50%;
      background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
      pointer-events: none;}
#isl-imsakiyah ::-webkit-scrollbar{width: 6px;}
#isl-imsakiyah ::-webkit-scrollbar-track{background: transparent;}
#isl-imsakiyah ::-webkit-scrollbar-thumb{background: rgba(201,168,76,0.3); border-radius: 3px;}
#isl-imsakiyah #im-toast{transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      transform: translateY(100px);
      opacity: 0;}
#isl-imsakiyah #im-toast.show{transform: translateY(0); opacity: 1;}
#isl-imsakiyah .tab-btn{transition: all 0.3s;
      border-bottom: 2px solid transparent;
      color: rgba(245,230,184,0.5);}
#isl-imsakiyah .tab-btn.active{border-bottom-color: var(--gold);
      color: var(--gold-pale);}
@media (max-width: 640px){#isl-imsakiyah #im-clock-display{font-size: 3rem !important;}}
/* === waktushalat === */
#isl-waktushalat{--gold: #C9A84C; --gold-light: #E8C97A; --gold-pale: #F5E6B8;
      --navy: #0A0E1A; --navy-mid: #111827; --navy-light: #1a2236;
      --teal: #2DD4BF; --cream: #FFF8E7; --red: #e05c5c;
      --accent: #00e5a0; --accent2: #00aaff;}
#isl-waktushalat *, #isl-waktushalat *::before, #isl-waktushalat *::after{box-sizing: border-box; margin: 0; padding: 0;}
#isl-waktushalat{background-color: var(--navy); color: var(--cream); font-family: 'Lora', serif; min-height: 100vh;min-height: 100dvh; overflow-x: hidden;}
#isl-waktushalat .geo-bg{position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;}
#isl-waktushalat .glow-circle{border-radius: 50%; background: radial-gradient(circle, rgba(201,168,76,.07) 0%, transparent 70%); pointer-events: none;}
#isl-waktushalat .ornament-line{height: 2px; background: linear-gradient(90deg, transparent, var(--gold), var(--gold-light), var(--gold), transparent);}
#isl-waktushalat .ornament-line-thin{height: 1px; background: linear-gradient(90deg, transparent, rgba(201,168,76,.5), rgba(201,168,76,.8), rgba(201,168,76,.5), transparent);}
#isl-waktushalat .glass-card{background: linear-gradient(135deg, rgba(26,34,54,.92) 0%, rgba(17,24,39,.95) 100%);
      border: 1px solid rgba(201,168,76,.25); backdrop-filter: blur(12px); position: relative; overflow: hidden;}
#isl-waktushalat .glass-card::before{content:''; position:absolute; inset:0; background:radial-gradient(ellipse at top left, rgba(201,168,76,.05) 0%, transparent 60%); pointer-events:none;}
#isl-waktushalat .corner-ornament{width:22px; height:22px; position:absolute;}
#isl-waktushalat .corner-tl{top:8px; left:8px; border-top:2px solid rgba(201,168,76,.55); border-left:2px solid rgba(201,168,76,.55);}
#isl-waktushalat .corner-tr{top:8px; right:8px; border-top:2px solid rgba(201,168,76,.55); border-right:2px solid rgba(201,168,76,.55);}
#isl-waktushalat .corner-bl{bottom:8px; left:8px; border-bottom:2px solid rgba(201,168,76,.55); border-left:2px solid rgba(201,168,76,.55);}
#isl-waktushalat .corner-br{bottom:8px; right:8px; border-bottom:2px solid rgba(201,168,76,.55); border-right:2px solid rgba(201,168,76,.55);}
#isl-waktushalat .analog-wrap{position:relative; width:210px; height:210px; margin:0 auto;}
#isl-waktushalat .clock-face{width:100%; height:100%; border-radius:50%;
      background: radial-gradient(circle at 35% 30%, #1c1c2a, #080810);
      border: 2px solid rgba(201,168,76,.3);
      box-shadow: 0 0 0 5px #0e0e18, 0 0 0 7px rgba(201,168,76,.15), 0 18px 48px rgba(0,0,0,.75), inset 0 0 30px rgba(0,0,0,.65);
      position:relative; overflow:hidden;}
#isl-waktushalat .tick{position:absolute; top:50%; left:50%; width:2px; transform-origin:0 0;}
#isl-waktushalat .tick-major{height:13px; background:rgba(201,168,76,.5); margin-top:-6.5px;}
#isl-waktushalat .tick-minor{height:7px; background:rgba(255,255,255,.1); margin-top:-3.5px; width:1px;}
#isl-waktushalat .num{position:absolute; font-family:'DM Mono',monospace; font-size:.6rem; font-weight:500; color:rgba(201,168,76,.7); transform:translate(-50%,-50%); user-select:none;}
#isl-waktushalat .hand{position:absolute; bottom:50%; left:50%; transform-origin:bottom center; border-radius:4px 4px 2px 2px;}
#isl-waktushalat .hour-hand{width:5px; height:56px; margin-left:-2.5px; background:linear-gradient(to top, var(--gold), #e8d4a8); box-shadow:0 0 10px rgba(200,169,110,.5);}
#isl-waktushalat .minute-hand{width:3px; height:80px; margin-left:-1.5px; background:linear-gradient(to top, var(--cream), #fff); box-shadow:0 0 5px rgba(255,255,255,.25);}
#isl-waktushalat .second-hand{width:1.5px; height:88px; margin-left:-.75px; background:var(--red); border-radius:2px; box-shadow:0 0 7px rgba(224,92,92,.75);}
#isl-waktushalat .second-tail{position:absolute; bottom:calc(50% - 26px); left:50%; width:1.5px; height:24px; margin-left:-.75px; background:var(--red); transform-origin:top center; border-radius:2px;}
#isl-waktushalat .center-dot{position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:10px; height:10px; border-radius:50%; background:var(--gold); box-shadow:0 0 10px var(--gold); z-index:20;}
#isl-waktushalat #ws-clock-display{font-family:'Cinzel',serif; font-weight:900; letter-spacing:.05em;
      text-shadow:0 0 40px rgba(201,168,76,.6), 0 0 80px rgba(201,168,76,.2);
      background:linear-gradient(180deg,#F5E6B8 0%,#C9A84C 50%,#A07830 100%);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; line-height:1;}
#isl-waktushalat .digital-display{position:relative; background:rgba(4,4,10,.75);
      border:1px solid rgba(201,168,76,.2); border-radius:14px;
      padding:1.2rem 1.6rem 1rem; text-align:center; overflow:hidden;}
#isl-waktushalat .digital-display::after{content:''; position:absolute; inset:0; background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,.011) 2px,rgba(255,255,255,.011) 4px); pointer-events:none;}
#isl-waktushalat .tz-badge{display:inline-flex; align-items:center; gap:5px; background:rgba(201,168,76,.1); border:1px solid rgba(201,168,76,.25); border-radius:999px; padding:3px 12px; font-size:.68rem; color:var(--gold-light); font-family:'DM Mono',monospace; letter-spacing:.06em;}
#isl-waktushalat .search-wrap{position:relative;}
#isl-waktushalat .search-input{background:rgba(26,34,54,.95); border:1px solid rgba(201,168,76,.3); color:var(--cream); font-family:'Lora',serif; transition:all .3s ease; width:100%;}
#isl-waktushalat .search-input:focus{outline:none; border-color:var(--gold); box-shadow:0 0 0 3px rgba(201,168,76,.1);}
#isl-waktushalat .search-input::placeholder{color:rgba(245,230,184,.55);}
#isl-waktushalat .search-hint{font-size:.68rem; color:rgba(245,230,184,.55); font-family:'DM Mono',monospace; margin-top:5px; letter-spacing:.03em;}
#isl-waktushalat #ws-city-dropdown{position:absolute; left:0; right:0; top:100%; margin-top:4px; z-index:50;
      background:#111827; border:1px solid rgba(201,168,76,.3);
      box-shadow:0 24px 64px rgba(0,0,0,.85); border-radius:12px;
      max-height:300px; overflow-y:auto;
      scrollbar-width:thin; scrollbar-color:var(--gold) transparent;}
#isl-waktushalat .dropdown-item{padding:10px 16px; cursor:pointer; border-bottom:1px solid rgba(201,168,76,.07); transition:background .12s;}
#isl-waktushalat .dropdown-item:last-child{border-bottom:none;}
#isl-waktushalat .dropdown-item:hover, #isl-waktushalat .dropdown-item.kbd-focus{background:rgba(201,168,76,.1);}
#isl-waktushalat .d-city{color:var(--gold-pale); font-size:.85rem; font-weight:500;}
#isl-waktushalat .d-meta{color:rgba(245,230,184,.55); font-size:.7rem; font-family:'DM Mono',monospace; margin-top:2px;}
#isl-waktushalat .d-tz{color:var(--teal);}
#isl-waktushalat .d-count{color:rgba(245,230,184,.55); font-size:.62rem; font-family:'DM Mono',monospace; text-align:right; padding:6px 16px 8px; border-top:1px solid rgba(201,168,76,.08);}
#isl-waktushalat .prayer-card{transition:all .3s ease; border:1px solid rgba(201,168,76,.15); background:linear-gradient(135deg,rgba(26,34,54,.8) 0%,rgba(17,24,39,.9) 100%); position:relative; overflow:hidden;}
#isl-waktushalat .prayer-card::after{content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,var(--gold),transparent); transform:scaleX(0); transition:transform .3s ease;}
#isl-waktushalat .prayer-card:hover::after, #isl-waktushalat .prayer-card.active-prayer::after{transform:scaleX(1);}
@media (hover:hover) and (pointer:fine){#isl-waktushalat .prayer-card:hover{border-color:rgba(201,168,76,.45); transform:translateY(-2px); box-shadow:0 8px 32px rgba(201,168,76,.12);}}
#isl-waktushalat .prayer-card:active{border-color:rgba(201,168,76,.45); transform:translateY(-2px); box-shadow:0 8px 32px rgba(201,168,76,.12);}
#isl-waktushalat .prayer-card.active-prayer{border-color:rgba(201,168,76,.6); background:linear-gradient(135deg,rgba(201,168,76,.12) 0%,rgba(26,34,54,.95) 100%); box-shadow:0 0 28px rgba(201,168,76,.14), inset 0 1px 0 rgba(201,168,76,.2);}
#isl-waktushalat .method-select{background:rgba(26,34,54,.9); border:1px solid rgba(201,168,76,.3); color:var(--cream); font-family:'Lora',serif;}
#isl-waktushalat .method-select:focus{outline:none; border-color:var(--gold);}
#isl-waktushalat .method-select option{background:var(--navy-mid);}
#isl-waktushalat .arabic-text{font-family:'Amiri',serif; direction:rtl;}
#isl-waktushalat .hijri-badge{background:linear-gradient(135deg,rgba(201,168,76,.14),rgba(201,168,76,.04)); border:1px solid rgba(201,168,76,.28);}
#isl-waktushalat .pulse-dot{width:8px; height:8px; background:var(--teal); border-radius:50%; animation:pulse-dot 2s infinite;}
#isl-waktushalat .spinner{width:36px; height:36px; border:3px solid rgba(201,168,76,.18); border-top-color:var(--gold); border-radius:50%; animation:spin .8s linear infinite;}
#isl-waktushalat #ws-countdown-bar{height:3px; background:linear-gradient(90deg,var(--gold),var(--teal)); border-radius:9999px;}
#isl-waktushalat .nav-tab{font-family:'Cinzel',serif; font-size:.72rem; font-weight:700; letter-spacing:.1em;
      padding:.65rem 1.5rem; border-radius:10px; cursor:pointer; transition:all .25s ease;
      border:1px solid rgba(201,168,76,.2); color:rgba(245,230,184,.55); background:transparent;
      text-transform:uppercase;}
#isl-waktushalat .nav-tab.active{background:linear-gradient(135deg,rgba(201,168,76,.18),rgba(201,168,76,.06));
      border-color:rgba(201,168,76,.55); color:var(--gold-light);
      box-shadow:0 0 20px rgba(201,168,76,.1);}
@media (hover:hover) and (pointer:fine){#isl-waktushalat .nav-tab:not(.active):hover{border-color:rgba(201,168,76,.35); color:rgba(245,230,184,.7);}}
#isl-waktushalat .yp-big{font-family:'Space Mono',monospace; font-weight:700; line-height:1; text-align:center;
      background:linear-gradient(135deg, var(--gold) 30%, var(--teal));
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
      transition:all .4s ease;}
#isl-waktushalat .bar-track{width:100%; height:10px; background:rgba(26,34,54,.9); border-radius:99px; border:1px solid rgba(201,168,76,.15); overflow:hidden;}
#isl-waktushalat .bar-fill{height:100%; width:0%; border-radius:99px; background:linear-gradient(90deg,var(--gold),var(--teal)); box-shadow:0 0 16px rgba(201,168,76,.35); transition:width .9s cubic-bezier(.25,1,.5,1); position:relative;}
#isl-waktushalat .bar-fill::after{content:''; position:absolute; inset:0; background:linear-gradient(90deg,transparent 60%,rgba(255,255,255,.2)); border-radius:99px;}
#isl-waktushalat .stat-card{background:linear-gradient(135deg,rgba(26,34,54,.8),rgba(17,24,39,.9)); border:1px solid rgba(201,168,76,.15); border-radius:16px; padding:1.4rem 1.2rem; text-align:center; transition:all .2s ease;}
@media (hover:hover) and (pointer:fine){#isl-waktushalat .stat-card:hover{border-color:rgba(201,168,76,.4); transform:translateY(-3px); box-shadow:0 8px 32px rgba(201,168,76,.1);}}
#isl-waktushalat .stat-card:active{border-color:rgba(201,168,76,.4); transform:translateY(-3px); box-shadow:0 8px 32px rgba(201,168,76,.1);}
#isl-waktushalat .stat-card dt{font-size:.7rem; text-transform:uppercase; letter-spacing:.1em; color:rgba(245,230,184,.55); margin-bottom:.6rem; font-family:'DM Mono',monospace;}
#isl-waktushalat .stat-card dd{font-family:'Space Mono',monospace; font-size:1.9rem; font-weight:700; line-height:1;}
#isl-waktushalat .stat-card dd .unit{font-size:.78rem; opacity:.6; margin-left:2px; font-family:'Lora',serif;}
#isl-waktushalat .stat-gold dd{color:var(--gold-light);}
#isl-waktushalat .stat-teal dd{color:var(--teal);}
#isl-waktushalat .stat-orange dd{color:#f97316;}
#isl-waktushalat .stat-rose  dd{color:#fb7185;}
#isl-waktushalat .section-panel{display:none;}
#isl-waktushalat .section-panel.active{display:block;}
@keyframes spin{ to{transform:rotate(360deg)} }
@keyframes pulse-dot{ 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
@keyframes pulse{ 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
@keyframes fadeInUp{ from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
#isl-waktushalat .fi{animation:fadeInUp .55s ease forwards;}
#isl-waktushalat .fi-1{animation-delay:.08s; opacity:0;}
#isl-waktushalat .fi-2{animation-delay:.16s; opacity:0;}
#isl-waktushalat .fi-3{animation-delay:.24s; opacity:0;}
@keyframes slideIn{ from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
#isl-waktushalat .slide-in{animation:slideIn .4s ease forwards;}
#isl-waktushalat #ws-toast{transition:all .4s cubic-bezier(.175,.885,.32,1.275); transform:translateY(80px); opacity:0;}
#isl-waktushalat #ws-toast.show{transform:translateY(0); opacity:1;}
#isl-waktushalat ::-webkit-scrollbar{width:5px;}
#isl-waktushalat ::-webkit-scrollbar-track{background:transparent;}
#isl-waktushalat ::-webkit-scrollbar-thumb{background:rgba(201,168,76,.3); border-radius:3px;}
@media(max-width:640px){#isl-waktushalat #ws-clock-display{font-size:2.8rem!important}
#isl-waktushalat .analog-wrap{width:170px;height:170px}
#isl-waktushalat .yp-big{font-size:4rem!important}
#isl-waktushalat .stat-card dd{font-size:1.4rem}}
#isl-waktushalat .eyebrow-line{display:flex; align-items:center; justify-content:center; gap:.75rem;
      font-family:'Space Mono',monospace; font-size:.65rem; letter-spacing:.2em; text-transform:uppercase; color:var(--teal); margin-bottom:.5rem;}
#isl-waktushalat .eyebrow-line::before, #isl-waktushalat .eyebrow-line::after{content:''; display:block; width:36px; height:1px; background:var(--teal); opacity:.5;}
/* === zakat === */
#isl-zakat{background-color: #07111e; font-family: 'Lora', Georgia, serif;}
#isl-zakat::before{content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='rgba(200%2C153%2C62%2C0.045)' stroke-width='0.6'%3E%3Cpolygon points='36%2C4 66%2C20 66%2C52 36%2C68 6%2C52 6%2C20'/%3E%3Cpolygon points='36%2C16 56%2C27 56%2C49 36%2C60 16%2C49 16%2C27'/%3E%3C/g%3E%3C/svg%3E");}
#isl-zakat::after{content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background: radial-gradient(ellipse 90% 40% at 50% 0%, rgba(200,153,62,0.07) 0%, transparent 65%);}
#isl-zakat ::-webkit-scrollbar{width: 5px;}
#isl-zakat ::-webkit-scrollbar-track{background: #07111e;}
#isl-zakat ::-webkit-scrollbar-thumb{background: rgba(200,153,62,0.2); border-radius: 4px;}
#isl-zakat .nav-tab::after{content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px; background: #c8993e; transform: scaleX(0); transition: transform .3s;}
#isl-zakat .nav-tab.active::after{transform: scaleX(1);}
#isl-zakat .z-setup{display:grid;gap:12px;margin-bottom:18px}
@media(min-width:520px){#isl-zakat .z-setup{grid-template-columns:1fr 1fr}}
#isl-zakat .z-label{display:block;font-size:12px;font-weight:600;letter-spacing:.04em;margin-bottom:6px;color:rgb(143 161 181)}
#isl-zakat .z-input{width:100%;font-family:'Lora',serif;font-size:14px;padding:11px 13px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:#0b1829;color:#e5e7eb;outline:none;transition:border-color .2s}
#isl-zakat .z-input:focus{border-color:rgba(200,153,62,.55)}
#isl-zakat .tabs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:18px}
#isl-zakat .tab{cursor:pointer;font-family:'Cinzel',serif;font-weight:600;font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:9px 16px;border:1px solid rgba(200,153,62,.3);border-radius:999px;background:transparent;color:rgb(143 161 181);transition:all .2s}
@media (hover:hover) and (pointer:fine){#isl-zakat .tab:hover{color:#e2b96a;border-color:rgba(200,153,62,.55)}}
#isl-zakat .tab[aria-selected="true"]{background:linear-gradient(135deg,#e2b96a,#c8993e);color:#07111e;border-color:transparent}
#isl-zakat .z-card{background:rgb(15 30 48);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:24px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
#isl-zakat .panel{display:none}
#isl-zakat .panel.on{display:block}
#isl-zakat .z-subtitle{font-family:'Cinzel',serif;font-weight:700;font-size:18px;color:#e2b96a;margin-bottom:4px}
#isl-zakat .z-desc{font-size:13px;color:rgb(143 161 181);margin-bottom:16px;font-style:italic}
#isl-zakat .fieldrow{margin-bottom:13px}
#isl-zakat .z-result{margin-top:20px;padding:20px;border-radius:14px;border:1px solid rgba(200,153,62,.3);background:rgba(200,153,62,.07)}
#isl-zakat .z-result .amt{font-family:'Cinzel',serif;font-size:clamp(22px,5vw,32px);font-weight:700;color:#e2b96a}
#isl-zakat .z-result .note{font-size:13px;color:rgb(143 161 181);margin-top:6px}
#isl-zakat .wajib{color:#6ee7a8;font-weight:700}
#isl-zakat .belum{color:#f3c969;font-weight:700}
#isl-zakat .z-hint{font-size:12px;color:rgb(125 144 170);margin-top:16px;line-height:1.6;font-style:italic}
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
    Al-Quran Digital
  </h1>
  <p class="text-muted font-lora italic text-sm">
    بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ &nbsp;·&nbsp; EQuran.id
  </p>
</header>

<!-- NAVIGATION -->
<nav class="sticky top-0 z-50 flex justify-center border-b border-white/5" style="background:rgba(7,17,30,.95);backdrop-filter:blur(16px)">
  <button id="tab-btn-quran"  class="nav-tab active relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-gold2 transition-colors" onclick="switchTab('quran')">
    <span>📖</span><span class="hidden sm:inline">Al-Quran</span>
  </button>
  <button id="tab-btn-doa"    class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted transition-colors hover:text-gray-300" onclick="switchTab('doa')">
    <span>🤲</span><span class="hidden sm:inline">Doa &amp; Dzikir</span>
  </button>
  <button id="tab-btn-shalat" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted transition-colors hover:text-gray-300" onclick="switchTab('shalat')">
    <span>🕌</span><span class="hidden sm:inline">Jadwal Shalat</span>
  </button>
  <button id="tab-btn-imsakiyah" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300" onclick="switchTab('imsakiyah')">
    <span>🌙</span><span class="hidden sm:inline">Imsakiyah</span>
  </button>
  <button id="tab-btn-waktushalat" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300" onclick="switchTab('waktushalat')">
    <span>🌍</span><span class="hidden sm:inline">Cari Kota</span>
  </button>
  <button id="tab-btn-zakat" class="nav-tab relative flex items-center gap-2 px-6 py-4 font-cinzel text-xs font-semibold tracking-widest uppercase text-muted no-underline transition-colors hover:text-gray-300" onclick="switchTab('zakat')">
    <span>💰</span><span class="hidden sm:inline">Zakat</span>
  </button>
</nav>

<!-- MAIN -->
<main class="relative z-10 max-w-5xl mx-auto px-4 py-10">

  <!-- ═══ AL-QURAN ═══ -->
  <section id="tab-quran" class="tab-section">
    <div id="quran-list">
      <p class="font-cinzel text-xl font-semibold text-gold2 mb-1">114 Surat Al-Quran</p>
      <p class="text-muted italic text-sm mb-6">Pilih surat untuk membaca ayat beserta audio tilawah</p>
      <div class="relative mb-6">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-dim text-sm select-none">🔍</span>
        <input id="surat-search" type="text" placeholder="Cari surat (nama, nomor, atau arti)..."
          class="w-full bg-card border border-white/8 rounded-xl pl-10 pr-4 py-3 text-gray-100 font-lora text-sm outline-none transition-colors placeholder-dim"
          style="border-color:rgba(255,255,255,.08)">
      </div>
      <div id="surat-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"></div>
    </div>
    <div id="quran-detail" class="hidden"></div>
  </section>

  <!-- ═══ DOA & DZIKIR ═══ -->
  <section id="tab-doa" class="tab-section hidden">
    <p class="font-cinzel text-xl font-semibold text-gold2 mb-1">Doa &amp; Dzikir Harian</p>
    <p class="text-muted italic text-sm mb-5">228 doa pilihan — teks Arab, transliterasi &amp; terjemahan Indonesia</p>

    <!-- Search + Dropdown Filter -->
    <div class="flex flex-col sm:flex-row gap-3 mb-6">
      <!-- Search -->
      <div class="relative flex-1">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-dim text-sm select-none pointer-events-none">🔍</span>
        <input id="doa-search" type="text" placeholder="Cari judul, teks Arab, atau terjemahan..."
          class="w-full bg-card border rounded-xl pl-10 pr-4 py-3 text-gray-100 font-lora text-sm outline-none transition-colors placeholder-dim"
          style="border-color:rgba(255,255,255,.08)">
      </div>
      <!-- Kategori Dropdown -->
      <div class="relative sm:w-56">
        <select id="doa-grup-select"
          class="w-full bg-card border rounded-xl px-4 py-3 text-gray-100 font-lora text-sm outline-none cursor-pointer appearance-none transition-colors"
          style="border-color:rgba(255,255,255,.08)">
          <option value="">🗂 Semua Kategori</option>
        </select>
      </div>
    </div>

    <!-- Result count -->
    <p id="doa-count" class="text-dim text-xs italic mb-4"></p>

    <div id="doa-list" class="flex flex-col gap-3"></div>
  </section>

  <!-- ═══ JADWAL SHALAT ═══ -->
  <section id="tab-shalat" class="tab-section hidden">
    <p class="font-cinzel text-xl font-semibold text-gold2 mb-1">Jadwal Shalat Bulanan</p>
    <p class="text-muted italic text-sm mb-6">517 kabupaten/kota di 34 provinsi — tahun 2026</p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <div class="flex flex-col gap-1.5">
        <label class="font-cinzel text-xs text-muted tracking-widest uppercase">Provinsi</label>
        <select id="sel-provinsi" class="bg-card border rounded-xl px-4 py-3 text-gray-100 font-lora text-sm outline-none cursor-pointer appearance-none" style="border-color:rgba(255,255,255,.08)">
          <option value="">— Pilih Provinsi —</option>
        </select>
      </div>
      <div class="flex flex-col gap-1.5">
        <label class="font-cinzel text-xs text-muted tracking-widest uppercase">Kabupaten / Kota</label>
        <select id="sel-kabkota" disabled class="bg-card border rounded-xl px-4 py-3 text-gray-100 font-lora text-sm outline-none cursor-pointer appearance-none opacity-50" style="border-color:rgba(255,255,255,.08)">
          <option value="">— Pilih Kab/Kota —</option>
        </select>
      </div>
      <div class="flex flex-col gap-1.5">
        <label class="font-cinzel text-xs text-muted tracking-widest uppercase">Bulan</label>
        <select id="sel-bulan" class="bg-card border rounded-xl px-4 py-3 text-gray-100 font-lora text-sm outline-none cursor-pointer appearance-none" style="border-color:rgba(255,255,255,.08)">
          <option value="1">Januari</option><option value="2">Februari</option>
          <option value="3">Maret</option><option value="4">April</option>
          <option value="5">Mei</option><option value="6">Juni</option>
          <option value="7">Juli</option><option value="8">Agustus</option>
          <option value="9">September</option><option value="10">Oktober</option>
          <option value="11">November</option><option value="12">Desember</option>
        </select>
      </div>
      <div class="flex flex-col gap-1.5">
        <label class="font-cinzel text-xs text-muted tracking-widest uppercase">Tahun</label>
        <select id="sel-tahun" class="bg-card border rounded-xl px-4 py-3 text-gray-100 font-lora text-sm outline-none cursor-pointer appearance-none" style="border-color:rgba(255,255,255,.08)">
          <option value="2026">2026</option>
        </select>
      </div>
      <button id="btn-fetch-shalat" class="sm:col-span-2 text-white font-cinzel text-sm font-semibold tracking-widest rounded-xl py-3.5 transition-all" style="background:linear-gradient(135deg,#1b5e42,#237a57)">
        🕌 &nbsp; Tampilkan Jadwal Shalat
      </button>
    </div>
    <div id="shalat-result"></div>
  </section>


  <section id="tab-imsakiyah" class="tab-section hidden" role="tabpanel">
    <div id="isl-imsakiyah" class="">
<!-- GEOMETRIC BACKGROUND -->
<div class="geo-bg">
  <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" opacity="0.04">
    <defs>
      <pattern id="im-star8" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
        <polygon points="60,5 69,42 105,42 76,64 87,100 60,80 33,100 44,64 15,42 51,42" fill="none" stroke="#C9A84C" stroke-width="1"/>
        <polygon points="60,20 65,42 87,42 70,55 76,77 60,65 44,77 50,55 33,42 55,42" fill="none" stroke="#C9A84C" stroke-width="0.5" opacity="0.5"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#star8)"/>
  </svg>
  <div class="glow-circle" style="width:600px;height:600px;position:absolute;top:-200px;right:-100px;"></div>
  <div class="glow-circle" style="width:400px;height:400px;position:absolute;bottom:-100px;left:-100px;"></div>
</div>

<!-- TOAST NOTIFICATION -->
<div id="im-toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg text-sm font-medium" style="background:rgba(201,168,76,0.9);color:#0A0E1A;min-width:200px;text-align:center;"></div>

<!-- MAIN WRAPPER -->
<div class="relative z-10 min-h-screen py-6 px-4">
  <div class="max-w-4xl mx-auto">

    <!-- ===== HEADER ===== -->
    <header class="text-center mb-8 fade-in">
      <div class="ornament-line mb-4"></div>
      <div class="flex items-center justify-center gap-3 mb-2">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z" fill="none" stroke="#C9A84C" stroke-width="1.5"/>
          <path d="M16 6c3.5 0 6.5 1.5 8.5 4-1.5-0.5-3-0.8-4.5-0.5-2 0.4-3.5 2-5 3.5-2 2-4.5 3-7 2.5C9 16 8 17.5 8 19c0 4 3.5 7 8 7s8-3.5 8-8c0-1 0-2-0.5-3 1-1 2.5-1.5 4-1 0.3 0.8 0.5 1.6 0.5 2.5C28 22 22.6 27 16 27S4 21.5 4 15C4 9 9.4 4 16 4" fill="#C9A84C"/>
        </svg>
        <h1 style="font-family:'Cinzel',serif;font-size:1.6rem;font-weight:700;" class="tracking-widest uppercase" style="color:var(--gold-pale)">
          <span style="background:linear-gradient(180deg,#F5E6B8,#C9A84C);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Jadwal Imsakiyah</span>
        </h1>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z" fill="none" stroke="#C9A84C" stroke-width="1.5"/>
          <path d="M16 6c3.5 0 6.5 1.5 8.5 4-1.5-0.5-3-0.8-4.5-0.5-2 0.4-3.5 2-5 3.5-2 2-4.5 3-7 2.5C9 16 8 17.5 8 19c0 4 3.5 7 8 7s8-3.5 8-8c0-1 0-2-0.5-3 1-1 2.5-1.5 4-1 0.3 0.8 0.5 1.6 0.5 2.5C28 22 22.6 27 16 27S4 21.5 4 15C4 9 9.4 4 16 4" fill="#C9A84C"/>
        </svg>
      </div>
      <p style="font-family:'Amiri',serif;font-size:1.3rem;letter-spacing:0.1em;" class="mb-1" style="color:rgba(245,230,184,0.7)">
        <span style="color:rgba(245,230,184,0.7)">مَوَاقِيتُ الصَّلَاةِ</span>
      </p>
      <p style="color:rgba(245,230,184,.55);font-size:0.8rem;letter-spacing:0.15em;" class="uppercase tracking-widest">Waktu Shalat & Jadwal Puasa Seluruh Dunia</p>
      <div class="ornament-line mt-4"></div>
    </header>

    <!-- ===== DIGITAL CLOCK CARD ===== -->
    <div class="glass-card rounded-2xl p-6 mb-6 fade-in fade-in-delay-1 relative">
      <div class="corner-ornament corner-tl"></div>
      <div class="corner-ornament corner-tr"></div>
      <div class="corner-ornament corner-bl"></div>
      <div class="corner-ornament corner-br"></div>

      <div class="text-center">
        <!-- Clock -->
        <div id="im-clock-display" style="font-size:4.5rem;line-height:1;">00:00:00</div>
        <div class="ornament-line-thin my-3"></div>

        <!-- Date Row -->
        <div class="flex flex-wrap items-center justify-center gap-4 mt-2">
          <div id="im-gregorian-date" style="color:rgba(245,230,184,0.7);font-size:0.9rem;" class="font-medium"></div>
          <div class="hijri-badge rounded-full px-4 py-1">
            <span id="im-hijri-date" class="arabic-text" style="color:var(--gold-light);font-size:0.95rem;"></span>
          </div>
        </div>

        <!-- Location Tag -->
        <div class="flex items-center justify-center gap-2 mt-3">
          <div class="pulse-dot"></div>
          <span id="im-current-location-label" style="color:rgba(245,230,184,0.6);font-size:0.8rem;letter-spacing:0.05em;" class="uppercase">Mendeteksi lokasi...</span>
        </div>
      </div>
    </div>

    <!-- ===== SEARCH & METHOD ===== -->
    <div class="glass-card rounded-2xl p-5 mb-6 fade-in fade-in-delay-2">
      <div class="flex flex-col sm:flex-row gap-3">
        <!-- City Search -->
        <div class="flex-1 relative">
          <div class="absolute left-3 top-1/2 -translate-y-1/2" style="color:var(--gold);">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </div>
          <input id="im-city-search" type="text" placeholder="Cari kota... (contoh: Jakarta, London, Cairo)"
            class="search-input w-full pl-10 pr-4 py-3 rounded-xl text-sm" autocomplete="off">
          <div id="im-city-dropdown" class="absolute left-0 right-0 top-full mt-1 rounded-xl z-30 hidden"></div>
        </div>
        <!-- Method -->
        <div class="sm:w-56">
          <select id="im-method-select" class="method-select w-full px-3 py-3 rounded-xl text-sm">
            <option value="2">ISNA (Amerika Utara)</option>
            <option value="1">University of Islamic Sciences</option>
            <option value="3">Muslim World League</option>
            <option value="4">Umm Al-Qura (Makkah)</option>
            <option value="5">Egyptian General</option>
            <option value="8" selected>Gulf Region</option>
            <option value="11">MUI Indonesia</option>
            <option value="12">UOIF (Perancis)</option>
            <option value="15">Turkey</option>
          </select>
        </div>
        <!-- Search Button -->
        <button id="im-search-btn" class="px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
          style="background:linear-gradient(135deg,#C9A84C,#A07830);color:#0A0E1A;font-family:'Cinzel',serif;letter-spacing:0.05em;"
          onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">
          CARI
        </button>
      </div>
    </div>

    <!-- ===== PRAYER TIMES GRID ===== -->
    <div id="im-prayer-section" class="fade-in fade-in-delay-3">
      <!-- Loading State -->
      <div id="im-loading-state" class="flex items-center justify-center py-16">
        <div class="text-center">
          <div class="spinner mx-auto mb-4"></div>
          <p style="color:rgba(245,230,184,.55);font-size:0.85rem;">Memuat waktu shalat...</p>
        </div>
      </div>

      <!-- Prayer Content (hidden initially) -->
      <div id="im-prayer-content" class="hidden">
        <!-- Next Prayer Countdown -->
        <div class="glass-card rounded-2xl p-4 mb-5 relative overflow-hidden">
          <div class="flex items-center justify-between mb-3">
            <div>
              <p style="color:rgba(245,230,184,.55);font-size:0.7rem;" class="uppercase tracking-widest mb-1">Shalat Berikutnya</p>
              <p id="im-next-prayer-name" style="font-family:'Cinzel',serif;color:var(--gold-light);font-size:1.1rem;font-weight:600;"></p>
            </div>
            <div class="text-right">
              <p style="color:rgba(245,230,184,.55);font-size:0.7rem;" class="uppercase tracking-widest mb-1">Tersisa</p>
              <p id="im-next-prayer-countdown" style="font-family:'Cinzel',serif;color:var(--teal);font-size:1.3rem;font-weight:700;"></p>
            </div>
          </div>
          <div style="height:4px;background:rgba(255,255,255,0.05);border-radius:9999px;overflow:hidden;">
            <div id="im-countdown-bar" style="width:100%;"></div>
          </div>
        </div>

        <!-- Prayer Cards Grid -->
        <div id="im-prayers-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-5"></div>

        <!-- Tabs: Jadwal Minggu -->
        <div class="glass-card rounded-2xl p-5">
          <div class="flex gap-6 border-b mb-4" style="border-color:rgba(201,168,76,0.15);">
            <button class="tab-btn active pb-3 text-sm font-medium" data-tab="today" style="font-family:'Cinzel',serif;letter-spacing:0.04em;">HARI INI</button>
            <button class="tab-btn pb-3 text-sm font-medium" data-tab="week" style="font-family:'Cinzel',serif;letter-spacing:0.04em;">MINGGUAN</button>
          </div>
          <div id="im-tab-today" class="tab-panel">
            <div id="im-today-detail-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
          </div>
          <div id="im-tab-week" class="tab-panel hidden">
            <div id="im-week-schedule" class="overflow-x-auto"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== FOOTER ===== -->
    

  </div>
</div>

<!-- SCRIPT -->
    </div>
  </section>
  <section id="tab-waktushalat" class="tab-section hidden" role="tabpanel">
    <div id="isl-waktushalat" class="">
<!-- GEO BG -->
<div class="geo-bg">
  <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" opacity="0.03">
    <defs><pattern id="ws-p" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
      <polygon points="60,5 69,42 105,42 76,64 87,100 60,80 33,100 44,64 15,42 51,42" fill="none" stroke="#C9A84C" stroke-width="1"/>
    </pattern></defs>
    <rect width="100%" height="100%" fill="url(#p)"/>
  </svg>
  <div class="glow-circle" style="width:600px;height:600px;position:absolute;top:-200px;right:-80px;"></div>
  <div class="glow-circle" style="width:380px;height:380px;position:absolute;bottom:-80px;left:-80px;"></div>
  <div style="position:absolute;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(0,229,160,.04) 0%,transparent 70%);top:-180px;left:50%;transform:translateX(-50%);"></div>
</div>

<!-- TOAST -->
<div id="ws-toast" class="fixed bottom-6 left-1/2 z-50 px-6 py-2.5 rounded-xl text-sm font-semibold" style="transform:translateX(-50%);min-width:170px;text-align:center;"></div>

<div class="relative z-10 min-h-screen py-6 px-4">
<div class="max-w-5xl mx-auto">

  <!-- ════════════════ HEADER ════════════════ -->
  <header class="text-center mb-6 fi">
    <div class="eyebrow-line mb-3">Rebornian48</div>
    <h1 style="font-family:'Cinzel',serif;font-size:clamp(1.6rem,5vw,2.6rem);font-weight:900;letter-spacing:.04em;line-height:1.1;background:linear-gradient(180deg,#F5E6B8 0%,#C9A84C 50%,#A07830 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
      Waktu Shalat & Progres Tahun
    </h1>
    <p style="font-size:.75rem;color:rgba(245,230,184,.55);font-family:'DM Mono',monospace;letter-spacing:.08em;margin-top:.4rem;">
      JADWAL IMSAKIYAH · JAM DUNIA · PROGRES TAHUN
    </p>
  </header>

  <!-- ════════════════ NAV TABS ════════════════ -->
  <div class="flex items-center justify-center gap-3 mb-6 fi fi-1">
    <button class="nav-tab active" data-tab="shalat">🕌 Waktu Shalat</button>
    <button class="nav-tab" data-tab="progress">📅 Progres Tahun</button>
  </div>

  <!-- ════════════════════════════════════════
       TAB 1 — WAKTU SHALAT
  ════════════════════════════════════════ -->
  <div id="ws-tab-shalat" class="section-panel active">

    <!-- CLOCK CARD -->
    <div class="glass-card rounded-2xl p-5 mb-5 fi fi-1">
      <div class="corner-ornament corner-tl"></div><div class="corner-ornament corner-tr"></div>
      <div class="corner-ornament corner-bl"></div><div class="corner-ornament corner-br"></div>
      <div class="flex flex-col lg:flex-row items-center gap-6">
        <!-- Analog -->
        <div class="flex flex-col items-center gap-3 flex-shrink-0">
          <p style="font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(245,230,184,.55);">JAM ANALOG</p>
          <div class="analog-wrap">
            <div class="clock-face" id="ws-clock-face">
              <div class="hand hour-hand"   id="ws-hour-hand"></div>
              <div class="hand minute-hand" id="ws-minute-hand"></div>
              <div class="hand second-hand" id="ws-second-hand"></div>
              <div class="second-tail"      id="ws-second-tail"></div>
              <div class="center-dot"></div>
            </div>
          </div>
        </div>
        <div class="hidden lg:block" style="width:1px;height:200px;background:linear-gradient(180deg,transparent,rgba(201,168,76,.28),transparent);"></div>
        <div class="block lg:hidden ornament-line-thin w-full"></div>
        <!-- Digital -->
        <div class="flex-1 w-full">
          <div class="digital-display mb-3">
            <div id="ws-clock-display" style="font-size:3.8rem;">00:00:00</div>
            <div id="ws-digital-ampm" style="font-family:'DM Mono',monospace;font-size:.76rem;color:rgba(245,230,184,.55);letter-spacing:.15em;margin-top:3px;">AM</div>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 mb-3">
            <div id="ws-gregorian-date" style="color:rgba(245,230,184,.65);font-size:.82rem;font-family:'DM Mono',monospace;text-align:center;"></div>
            <div class="hijri-badge rounded-full px-3 py-0.5">
              <span id="ws-hijri-date" class="arabic-text" style="color:var(--gold-light);font-size:.88rem;"></span>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2">
            <div class="pulse-dot"></div>
            <span id="ws-current-location-label" style="color:rgba(245,230,184,.55);font-size:.76rem;font-family:'DM Mono',monospace;letter-spacing:.04em;">Mendeteksi lokasi...</span>
            <div class="tz-badge">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span id="ws-tz-label">UTC+00:00</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SEARCH + METHOD -->
    <div class="glass-card rounded-2xl p-5 mb-5 fi fi-2">
      <p style="font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(245,230,184,.55);margin-bottom:10px;">🔍 CARI KOTA DI SELURUH DUNIA — 500+ Kota Tersedia</p>
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="flex-1 search-wrap">
          <div class="absolute left-3 top-3.5 z-10" style="color:var(--gold);pointer-events:none;">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </div>
          <input id="ws-city-search" type="text" placeholder="Ketik nama kota... Jakarta, Dubai, London, Tokyo, Cairo"
            class="search-input pl-10 pr-10 py-3 rounded-xl text-sm" autocomplete="off" spellcheck="false">
          <button id="ws-clear-btn" class="absolute right-3 top-3.5 z-10 hidden" style="color:rgba(245,230,184,.55);background:none;border:none;cursor:pointer;font-size:.9rem;">✕</button>
          <div id="ws-city-dropdown" class="hidden"></div>
        </div>
        <div class="sm:w-52">
          <select id="ws-method-select" class="method-select w-full px-3 py-3 rounded-xl text-sm">
            <option value="2">ISNA – Amerika Utara</option>
            <option value="1">Univ. Islamic Sciences</option>
            <option value="3">Muslim World League</option>
            <option value="4">Umm Al-Qura (Makkah)</option>
            <option value="5">Egyptian General Authority</option>
            <option value="8">Gulf Region</option>
            <option value="11" selected>MUI – Indonesia</option>
            <option value="12">UOIF – Perancis</option>
            <option value="15">Diyanet – Turkey</option>
          </select>
        </div>
        <button id="ws-search-btn" class="px-6 py-3 rounded-xl font-semibold text-sm"
          style="background:linear-gradient(135deg,#C9A84C,#9A7228);color:#0A0E1A;font-family:'Cinzel',serif;letter-spacing:.05em;flex-shrink:0;transition:filter .2s;"
          onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='brightness(1)'">CARI</button>
      </div>
      <p class="search-hint">⌨ Gunakan ↑↓ untuk navigasi, Enter untuk pilih, Esc untuk tutup</p>
    </div>

    <!-- PRAYER SECTION -->
    <div id="ws-prayer-section" class="fi fi-3">
      <div id="ws-loading-state" class="flex items-center justify-center py-14">
        <div class="text-center">
          <div class="spinner mx-auto mb-3"></div>
          <p style="color:rgba(245,230,184,.55);font-size:.82rem;">Memuat waktu shalat...</p>
        </div>
      </div>
      <div id="ws-prayer-content" class="hidden">
        <div class="glass-card rounded-2xl p-4 mb-4">
          <div class="flex items-center justify-between mb-3">
            <div>
              <p style="color:rgba(245,230,184,.55);font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;" class="mb-1">Shalat Berikutnya</p>
              <p id="ws-next-prayer-name" style="font-family:'Cinzel',serif;color:var(--gold-light);font-size:1.05rem;font-weight:600;"></p>
            </div>
            <div class="text-right">
              <p style="color:rgba(245,230,184,.55);font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;" class="mb-1">Tersisa</p>
              <p id="ws-next-prayer-countdown" style="font-family:'Cinzel',serif;color:var(--teal);font-size:1.25rem;font-weight:700;letter-spacing:.05em;"></p>
            </div>
          </div>
          <div style="height:4px;background:rgba(255,255,255,.05);border-radius:9999px;overflow:hidden;"><div id="ws-countdown-bar" style="width:0%;"></div></div>
        </div>
        <div id="ws-prayers-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"></div>
      </div>
    </div>

  </div><!-- /tab-shalat -->

  <!-- ════════════════════════════════════════
       TAB 2 — PROGRES TAHUN
  ════════════════════════════════════════ -->
  <div id="ws-tab-progress" class="section-panel">
    <div class="glass-card rounded-2xl p-6 mb-5 fi fi-1">
      <div class="corner-ornament corner-tl"></div><div class="corner-ornament corner-tr"></div>
      <div class="corner-ornament corner-bl"></div><div class="corner-ornament corner-br"></div>

      <div class="text-center mb-5">
        <div class="eyebrow-line mb-2">Progress Tracker</div>
        <h2 style="font-family:'Space Mono',monospace;font-size:clamp(1.4rem,4vw,2.2rem);font-weight:700;color:#fff;letter-spacing:-.02em;">
          Tahun <span style="background:linear-gradient(90deg,var(--gold),var(--teal));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;" id="ws-yp-current-year">—</span>
        </h2>
      </div>

      <!-- Big percentage -->
      <div class="yp-big mb-5" id="ws-yp-big-percent" style="font-size:clamp(4rem,16vw,8.5rem);">—%</div>

      <!-- Progress bar -->
      <div class="bar-track mb-2">
        <div class="bar-fill" id="ws-yp-bar"></div>
      </div>
      <div class="flex justify-between mb-5" style="font-size:.72rem;font-family:'Space Mono',monospace;color:rgba(245,230,184,.55);">
        <span>1 Jan</span>
        <span id="ws-yp-bar-right">31 Des</span>
      </div>

      <!-- Next year note -->
      <p class="text-center mb-5" style="font-size:.92rem;color:rgba(245,230,184,.55);">
        Menuju Tahun Baru &nbsp;<strong id="ws-yp-next-year" style="font-family:'Space Mono',monospace;color:var(--teal);font-size:1.05rem;">—</strong>
      </p>

      <!-- Stat cards -->
      <dl class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div class="stat-card stat-gold">
          <dt>Tahun Baru jatuh pada</dt>
          <dd id="ws-yp-newyear-date" style="font-size:1rem;line-height:1.3;">—</dd>
        </div>
        <div class="stat-card stat-teal">
          <dt>Progress Tahun Ini</dt>
          <dd id="ws-yp-progress-pct">—</dd>
        </div>
        <div class="stat-card stat-orange">
          <dt>Hari Telah Berlalu</dt>
          <dd id="ws-yp-passed">— <span class="unit">hari</span></dd>
        </div>
        <div class="stat-card stat-rose">
          <dt>Sisa Hari Tahun Ini</dt>
          <dd id="ws-yp-remaining">— <span class="unit">hari</span></dd>
        </div>
      </dl>
    </div>

    <!-- Detailed breakdown -->
    <div class="glass-card rounded-2xl p-5 fi fi-2">
      <p style="font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(245,230,184,.55);margin-bottom:12px;">⏱ Rincian Waktu Berlalu</p>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3" id="ws-yp-detail-grid">
        <!-- filled by JS -->
      </div>
    </div>
  </div><!-- /tab-progress -->

</div><!-- /max-w -->
</div><!-- /z-10 -->

<!-- ────────────────────────────────────────────────
     WORLD CITIES DATA
──────────────────────────────────────────────── -->
    </div>
  </section>
  <section id="tab-zakat" class="tab-section hidden" role="tabpanel">
    <div id="isl-zakat" class="min-h-screen text-gray-100 relative">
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


<!-- MAIN -->
<main class="relative z-10 max-w-2xl mx-auto px-4 py-10">

  <div class="z-setup">
    <div><label class="z-label">Harga emas / gram (Rp)</label><input type="number" class="z-input" id="zk-gold" value="1350000" step="any"></div>
    <div><label class="z-label">Harga beras / kg (Rp)</label><input type="number" class="z-input" id="zk-rice" value="15000" step="any"></div>
  </div>

  <div class="tabs" id="zk-tabs"></div>

  <div class="z-card">
    <!-- MAL -->
    <div class="panel on" id="zk-mal">
      <div class="z-subtitle">Zakat Mal (Harta Simpanan)</div>
      <div class="z-desc">Tabungan, uang tunai, emas, dan investasi yang mengendap ≥ 1 tahun (haul). Nisab = 85 gram emas, kadar 2,5%.</div>
      <div class="fieldrow"><label class="z-label">Total uang &amp; tabungan (Rp)</label><input type="number" class="z-input z" data-g="mal" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Nilai emas, perak, logam mulia (Rp)</label><input type="number" class="z-input z" data-g="mal" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Nilai investasi / surat berharga (Rp)</label><input type="number" class="z-input z" data-g="mal" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Hutang jatuh tempo (Rp)</label><input type="number" class="z-input z neg" data-g="mal" value="0" step="any"></div>
    </div>
    <!-- PENGHASILAN -->
    <div class="panel" id="zk-income">
      <div class="z-subtitle">Zakat Penghasilan (Profesi)</div>
      <div class="z-desc">Gaji &amp; pendapatan rutin. Nisab setahun = 85 gram emas. Kadar 2,5% dari penghasilan (boleh dibayar bulanan).</div>
      <div class="fieldrow"><label class="z-label">Penghasilan per bulan (Rp)</label><input type="number" class="z-input" id="zk-inc-month" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Penghasilan lain / bonus per bulan (Rp)</label><input type="number" class="z-input" id="zk-inc-extra" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Kebutuhan pokok per bulan (opsional, Rp)</label><input type="number" class="z-input" id="zk-inc-need" value="0" step="any"></div>
    </div>
    <!-- EMAS -->
    <div class="panel" id="zk-goldz">
      <div class="z-subtitle">Zakat Emas &amp; Perak</div>
      <div class="z-desc">Simpanan emas ≥ 85 gram atau perak ≥ 595 gram, dimiliki ≥ 1 tahun. Kadar 2,5%.</div>
      <div class="fieldrow"><label class="z-label">Berat emas (gram)</label><input type="number" class="z-input" id="zk-g-gold" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Berat perak (gram)</label><input type="number" class="z-input" id="zk-g-silver" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Harga perak / gram (Rp)</label><input type="number" class="z-input" id="zk-g-sprice" value="15000" step="any"></div>
    </div>
    <!-- DAGANG -->
    <div class="panel" id="zk-trade">
      <div class="z-subtitle">Zakat Perdagangan</div>
      <div class="z-desc">Aset usaha: modal + stok + laba + piutang lancar, dikurangi hutang. Nisab 85 gram emas, kadar 2,5%.</div>
      <div class="fieldrow"><label class="z-label">Modal &amp; nilai stok barang (Rp)</label><input type="number" class="z-input z" data-g="trade" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Laba bersih (Rp)</label><input type="number" class="z-input z" data-g="trade" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Piutang lancar (Rp)</label><input type="number" class="z-input z" data-g="trade" value="0" step="any"></div>
      <div class="fieldrow"><label class="z-label">Hutang usaha (Rp)</label><input type="number" class="z-input z neg" data-g="trade" value="0" step="any"></div>
    </div>
    <!-- FITRAH -->
    <div class="panel" id="zk-fitrah">
      <div class="z-subtitle">Zakat Fitrah</div>
      <div class="z-desc">Wajib tiap jiwa menjelang Idul Fitri: 2,5 kg (3,5 liter) beras, boleh diuangkan sesuai harga beras yang dikonsumsi.</div>
      <div class="fieldrow"><label class="z-label">Jumlah jiwa</label><input type="number" class="z-input" id="zk-f-souls" value="1" min="1" step="1"></div>
    </div>

    <div class="z-result" id="zk-res"></div>
    <p class="z-hint" id="zk-hint"></p>
  </div>
</main>
    </div>
  </section>

</main>

<!-- Toast -->
<div id="toast" class="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 font-lora text-sm rounded-xl px-5 py-3 shadow-xl border" style="background:rgba(60,20,20,.95);color:#fca5a5;border-color:rgba(239,68,68,.3)"></div>

<!-- Footer -->
<footer class="relative z-10 text-center text-dim text-xs italic py-6 border-t border-white/5">
  Data dari <a href="https://equran.id" target="_blank" rel="noopener noreferrer" class="text-gold hover:text-gold2 transition-colors">EQuran.id</a>
  &nbsp;·&nbsp; Al-Quran v2 · Doa &amp; Dzikir · Jadwal Shalat 2026
</footer>

<script>
$(function() {

// ─────────────────────────────────────────
//  CONFIG & HELPERS
// ─────────────────────────────────────────
const API   = 'https://equran.id/api';
const TIMEOUT = 14000;

/**
 * jQuery $.ajax wrapper — returns Promise<data>
 * Handles: timeout, network error, HTTP errors, malformed JSON,
 *          EQuran's {code, data} envelope, and bare array responses.
 */
function apiFetch(path, opts) {
  opts = opts || {};
  return new Promise(function(resolve, reject) {
    $.ajax({
      url:         API + path,
      method:      opts.method || 'GET',
      contentType: opts.body ? 'application/json' : undefined,
      data:        opts.body ? JSON.stringify(opts.body) : undefined,
      // ✅ FIX 1: pakai 'text' bukan 'json'
      // jQuery dengan dataType:'json' akan GAGAL (error callback) jika server
      // mengirim Content-Type selain application/json (misal text/html),
      // meskipun body-nya tetap JSON valid. Dengan 'text' kita parse manual.
      dataType:    'text',
      timeout:     TIMEOUT,

      success: function(raw) {
        var res;
        // ✅ FIX 2: parse manual sehingga kita bisa beri pesan jelas jika gagal
        try {
          res = JSON.parse(raw);
        } catch(e) {
          console.error('[apiFetch] JSON parse error untuk', path, ':', e.message);
          console.error('[apiFetch] Raw response:', raw ? raw.substring(0, 300) : '(kosong)');
          reject('Response bukan JSON valid. Cek console untuk detail.');
          return;
        }

        // ✅ FIX 3: handle semua kemungkinan format response EQuran
        // Format A — plain array (beberapa endpoint Doa)
        if (Array.isArray(res)) {
          resolve(res);
          return;
        }
        // Format B — envelope { code, message, data } (v2 & shalat API)
        if (res && typeof res === 'object' && 'data' in res) {
          if (res.code && res.code !== 200) {
            reject('Server error ' + res.code + ': ' + (res.message || 'Unknown'));
          } else {
            resolve(res.data);
          }
          return;
        }
        // Format C — objek tanpa wrapper (fallback)
        if (res && typeof res === 'object') {
          resolve(res);
          return;
        }
        reject('Format response tidak dikenal dari endpoint: ' + path);
      },

      error: function(xhr, status, err) {
        // ✅ FIX 4: tangani semua status error jQuery termasuk 'parseerror'
        if (status === 'timeout') {
          reject('Request timeout (' + (TIMEOUT/1000) + 'dtk). Server tidak merespons.');
        } else if (status === 'parseerror') {
          // Dengan dataType:'text' ini seharusnya tidak terjadi, tapi sebagai safety net
          reject('Gagal mem-parse response dari server.');
        } else if (xhr.status === 0) {
          reject('Tidak dapat terhubung. Periksa koneksi internet atau CORS.');
        } else if (xhr.status === 404) {
          reject('Endpoint tidak ditemukan (404): ' + path);
        } else if (xhr.status >= 500) {
          reject('Server error ' + xhr.status + '. Coba beberapa saat lagi.');
        } else if (xhr.status > 0) {
          reject('Gagal memuat data (HTTP ' + xhr.status + ').');
        } else {
          reject('Gagal memuat data: ' + (err || status || 'unknown error'));
        }
      }
    });
  });
}

function esc(str) {
  return str == null ? '' : String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function loaderHtml(msg) {
  return `<div class="flex flex-col items-center gap-3 py-16 text-muted">
    <div class="w-9 h-9 rounded-full border-2 spin" style="border-color:rgba(200,153,62,.2);border-top-color:#c8993e"></div>
    <span class="text-sm italic">${esc(msg || 'Memuat data...')}</span>
  </div>`;
}

function errHtml(msg, retryFn) {
  return `<div class="flex flex-col items-center gap-4 py-14 text-center">
    <div class="text-3xl">⚠️</div>
    <p class="text-red-400 text-sm italic max-w-xs leading-relaxed">${esc(msg)}</p>
    ${retryFn ? `<button onclick="${retryFn}()" class="font-cinzel text-xs tracking-widest uppercase text-gold border border-gold/30 rounded-full px-5 py-2 hover:bg-gold/10 transition-colors">↺ Coba Lagi</button>` : ''}
  </div>`;
}

let toastTimer;
function toast(msg) {
  clearTimeout(toastTimer);
  $('#toast').text(msg).removeClass('hidden');
  toastTimer = setTimeout(function(){ $('#toast').addClass('hidden'); }, 3500);
}

// ─────────────────────────────────────────
//  TAB NAVIGATION
// ─────────────────────────────────────────
window.switchTab = function(tab) {
  $('.tab-section').addClass('hidden');
  $('#tab-' + tab).removeClass('hidden');
  $('.nav-tab').removeClass('active text-gold2').addClass('text-muted');
  $('#tab-btn-' + tab).addClass('active text-gold2').removeClass('text-muted');
};

// ─────────────────────────────────────────
//  ① AL-QURAN
// ─────────────────────────────────────────
var allSurat    = [];
var currentAudio = null;

function loadSurat() {
  $('#surat-grid').html(loaderHtml('Memuat daftar surat...'));

  apiFetch('/v2/surat')
    .then(function(data) {
      if (!Array.isArray(data) || !data.length) throw new Error('Data surat tidak tersedia.');
      allSurat = data;
      renderSuratGrid(allSurat);
    })
    .catch(function(err) {
      $('#surat-grid').html(errHtml(err, 'loadSurat'));
    });
}

function renderSuratGrid(list) {
  if (!list.length) {
    $('#surat-grid').html('<p class="col-span-full text-center text-muted italic py-12">Tidak ada hasil yang cocok.</p>');
    return;
  }
  var html = list.map(function(s, i) {
    return `<div class="card-hover bg-card border rounded-xl p-4 flex items-center gap-3 cursor-pointer fade-up"
                 style="border-color:rgba(255,255,255,.07);animation-delay:${Math.min(i*.025,.45)}s"
                 onclick="loadSuratDetail(${s.nomor})">
      <div class="flex-shrink-0 w-10 h-10 rounded-full border flex items-center justify-center" style="border-color:rgba(200,153,62,.2);background:rgba(200,153,62,.07)">
        <span class="font-cinzel text-xs font-bold text-gold">${s.nomor}</span>
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-cinzel text-sm font-semibold text-gray-100 truncate">${esc(s.namaLatin)}</p>
        <p class="text-xs text-muted truncate mt-0.5">${esc(s.arti)} &middot; ${s.jumlahAyat} Ayat &middot; ${esc(s.tempatTurun)}</p>
      </div>
      <div class="arabic text-xl text-gold2 opacity-70 flex-shrink-0">${esc(s.nama)}</div>
    </div>`;
  }).join('');
  $('#surat-grid').html(html);
}

$('#surat-search').on('input', function() {
  var q = $(this).val().toLowerCase();
  if (!q) { renderSuratGrid(allSurat); return; }
  renderSuratGrid(allSurat.filter(function(s) {
    return s.namaLatin.toLowerCase().includes(q)
        || s.arti.toLowerCase().includes(q)
        || String(s.nomor).includes(q)
        || (s.nama || '').includes(q);
  }));
});

window.loadSuratDetail = function(nomor) {
  stopAudio();
  $('#quran-list').hide();
  var $detail = $('#quran-detail').removeClass('hidden').html(loaderHtml('Memuat surat...'));

  apiFetch('/v2/surat/' + nomor)
    .then(function(s) {
      if (!s || !s.ayat) throw new Error('Data ayat tidak ditemukan.');
      renderDetail(s, $detail);
    })
    .catch(function(err) {
      $detail.html('<button onclick="backToList()" class="mb-4 text-sm text-muted border border-white/10 rounded-full px-4 py-1.5 hover:border-gold/40 hover:text-gold transition-colors">← Kembali</button>' + errHtml(err, null));
    });
};

function renderDetail(s, $el) {
  var showBism = s.nomor !== 1 && s.nomor !== 9;

  var header = `
    <div class="text-center py-8 mb-6 border-b border-white/6">
      <button onclick="backToList()" class="inline-flex items-center gap-2 text-sm text-muted border border-white/10 rounded-full px-4 py-1.5 mb-6 hover:border-gold/40 hover:text-gold transition-colors">← Kembali ke Daftar</button>
      <div class="arabic text-5xl text-gold mb-2">${esc(s.nama)}</div>
      <h2 class="font-cinzel text-2xl font-bold text-gold2 mb-3">${esc(s.namaLatin)}</h2>
      <div class="flex flex-wrap justify-center gap-2">
        <span class="font-cinzel text-xs text-muted border border-white/10 rounded-full px-3 py-1">${esc(s.arti)}</span>
        <span class="font-cinzel text-xs text-muted border border-white/10 rounded-full px-3 py-1">${s.jumlahAyat} Ayat</span>
        <span class="font-cinzel text-xs text-muted border border-white/10 rounded-full px-3 py-1">${esc(s.tempatTurun)}</span>
      </div>
      ${s.deskripsi ? `<p class="text-muted text-sm italic max-w-2xl mx-auto leading-relaxed mt-4">${esc(s.deskripsi).substring(0,280)}${s.deskripsi.length>280?'...':''}</p>` : ''}
    </div>
    ${showBism ? '<div class="text-center arabic text-3xl text-gold2 py-5 mb-4 border-b border-white/6">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>' : ''}`;

  var ayatHtml = s.ayat.map(function(a, i) {
    var audioKeys = a.audio ? Object.keys(a.audio) : [];
    // Prefer key '05' (Misyari), fallback to first available
    var audioUrl  = a.audio ? (a.audio['05'] || a.audio[audioKeys[0]] || '') : '';

    return `<div class="bg-card border rounded-xl p-6 mb-4 fade-up" style="border-color:rgba(255,255,255,.07);animation-delay:${Math.min(i*.03,.5)}s">
      <div class="flex items-center mb-4">
        <span class="w-8 h-8 rounded-full border flex items-center justify-center font-cinzel text-xs text-gold font-bold" style="border-color:rgba(200,153,62,.2);background:rgba(200,153,62,.07)">${a.nomorAyat}</span>
        ${audioUrl ? `<button class="audio-btn ml-auto font-lora text-xs text-muted border border-white/15 rounded-full px-3 py-1.5 hover:border-gold/40 hover:text-gold transition-colors"
          data-url="${esc(audioUrl)}" data-id="${a.nomorAyat}" onclick="handleAudio(this)">▶ Tilawah</button>` : ''}
      </div>
      <p class="arabic text-2xl leading-loose text-gray-100 mb-4">${esc(a.teksArab)}</p>
      ${a.teksLatin ? `<p class="text-muted italic text-sm leading-relaxed mb-3">${esc(a.teksLatin)}</p>` : ''}
      ${a.teksIndonesia ? `<p class="text-gray-200 text-sm leading-relaxed border-t border-white/6 pt-3">${esc(a.teksIndonesia)}</p>` : ''}
    </div>`;
  }).join('');

  $el.html(header + '<div>' + ayatHtml + '</div>');
}

window.backToList = function() {
  stopAudio();
  $('#quran-detail').addClass('hidden');
  $('#quran-list').show();
};

window.handleAudio = function(btn) {
  var url = $(btn).data('url');
  var id  = String($(btn).data('id'));

  if (currentAudio && !currentAudio.paused && currentAudio._id === id) {
    stopAudio(); return;
  }
  stopAudio();

  currentAudio = new Audio(url);
  currentAudio._id  = id;
  currentAudio._btn = btn;

  $(btn).text('⏸ Berhenti').addClass('playing');

  currentAudio.play().catch(function(e) {
    resetBtn(btn); currentAudio = null;
    toast('Gagal memutar audio: ' + e.message);
  });
  currentAudio.onended = function() { resetBtn(btn); currentAudio = null; };
  currentAudio.onerror = function() { resetBtn(btn); currentAudio = null; toast('Audio tidak tersedia.'); };
};

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    if (currentAudio._btn) resetBtn(currentAudio._btn);
    currentAudio = null;
  }
}
function resetBtn(btn) {
  $(btn).text('▶ Tilawah').removeClass('playing');
}

// ─────────────────────────────────────────
//  ② DOA & DZIKIR
// ─────────────────────────────────────────
var allDoa    = [];
var activeGrup = '';

function loadDoa() {
  $('#doa-list').html(loaderHtml('Memuat doa & dzikir...'));

  apiFetch('/doa')
    .then(function(data) {
      console.log('[loadDoa] type:', typeof data, Array.isArray(data) ? 'array len='+data.length : JSON.stringify(data).substring(0,120));

      // apiFetch sudah unwrap envelope — 'data' bisa: array, object {data:[...]}, atau object lain
      var list;
      if (Array.isArray(data)) {
        list = data;
      } else if (data && Array.isArray(data.data)) {
        list = data.data;
      } else if (data && typeof data === 'object') {
        // Cari value pertama yang berupa array
        var keys = Object.keys(data);
        list = [];
        for (var i = 0; i < keys.length; i++) {
          if (Array.isArray(data[keys[i]])) { list = data[keys[i]]; break; }
        }
      } else {
        list = [];
      }

      console.log('[loadDoa] list.length:', list.length, list.length ? 'keys:'+Object.keys(list[0]) : '');
      if (!list.length) throw new Error('Data doa kosong atau format tidak dikenali.');
      allDoa = list;
      buildFilters();
      filterDoa(); // juga update count
    })
    .catch(function(err) {
      console.error('[loadDoa] catch:', err);
      $('#doa-list').html(errHtml(String(err), 'loadDoa'));
    });
}

function buildFilters() {
  var groups = [];
  allDoa.forEach(function(d) {
    var g = d.grup || d.group || '';
    if (g && !groups.includes(g)) groups.push(g);
  });
  groups.sort();

  var $sel = $('#doa-grup-select');
  $sel.html('<option value="">🗂 Semua Kategori</option>');
  groups.forEach(function(g) {
    $sel.append($('<option>').val(g).text(g));
  });

  // bind change event (bisa dipanggil ulang setelah rebuild)
  $sel.off('change').on('change', function() {
    activeGrup = $(this).val();
    filterDoa();
  });
}

window.setGrup = function(grup) {
  activeGrup = grup;
  $('#doa-grup-select').val(grup);
  filterDoa();
};

$('#doa-search').on('input', filterDoa);

function filterDoa() {
  var q    = ($('#doa-search').val() || '').toLowerCase();
  var list = allDoa;
  if (activeGrup) list = list.filter(function(d){
    return (d.grup || '') === activeGrup;
  });
  if (q) list = list.filter(function(d){
    var judul  = (d.nama   || d.judul  || '').toLowerCase();
    var arab   = (d.ar     || d.arab   || '');
    var indo   = (d.idn    || d.indo   || '').toLowerCase();
    var latin  = (d.tr     || d.latin  || '').toLowerCase();
    var tentang = (d.tentang || '').toLowerCase();
    return judul.includes(q) || arab.includes(q) || indo.includes(q) || latin.includes(q) || tentang.includes(q);
  });
  // Update result count
  var total = allDoa.length;
  var shown = list.length;
  $('#doa-count').text(shown < total ? ('Menampilkan ' + shown + ' dari ' + total + ' doa') : (total + ' doa tersedia'));
  renderDoa(list);
}

function renderDoa(list) {
  if (!list.length) {
    $('#doa-list').html('<p class="text-center text-muted italic py-16">Tidak ada doa yang cocok.</p>');
    return;
  }
  var html = list.map(function(d, idx) {
    // Field names sesuai API EQuran: id, nama, ar, tr, idn, tentang, grup, tag
    var uid    = d.id || d.nomor || (idx + 1);
    var cardId = 'doa-' + uid;
    var judul  = d.nama  || d.judul  || d.title || ('Doa #' + uid);
    var arab   = d.ar    || d.arab   || '';
    var latin  = d.tr    || d.latin  || '';
    var indo   = d.idn   || d.indo   || '';
    var tentang = d.tentang || d.info || d.keterangan || '';
    var grup   = d.grup  || d.group  || d.kategori || '';
    var tags   = Array.isArray(d.tag) ? d.tag : (d.tag ? String(d.tag).split(',').map(function(t){return t.trim();}) : []);

    // Badge grup
    var grupBadge = grup
      ? `<span class="font-cinzel text-xs px-2 py-0.5 rounded-full" style="background:rgba(200,153,62,.12);color:#e2b96a;border:1px solid rgba(200,153,62,.25)">${esc(grup)}</span>`
      : '';

    // Tags badges
    var tagBadges = tags.length
      ? tags.map(function(t){ return `<span class="font-cinzel text-xs px-2 py-0.5 rounded-full" style="background:rgba(255,255,255,.05);color:#8fa1b5;border:1px solid rgba(255,255,255,.08)">${esc(t)}</span>`; }).join('')
      : '';

    return `<div class="doa-card border rounded-xl overflow-hidden fade-up" style="background:#0f1e30;border-color:rgba(255,255,255,.08);transition:border-color .2s" id="${cardId}"
            onmouseenter="this.style.borderColor='rgba(200,153,62,.3)'" onmouseleave="this.style.borderColor='rgba(255,255,255,.08)'">

      <!-- HEADER ROW -->
      <div class="doa-head flex items-center justify-between px-5 py-4 cursor-pointer select-none" onclick="toggleDoa('${cardId}')">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <!-- number badge -->
          <span class="flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-cinzel text-xs font-bold text-gold"
                style="border-color:rgba(200,153,62,.25);background:rgba(200,153,62,.08)">${String(uid).padStart(3,'0')}</span>
          <div class="min-w-0 flex-1">
            <p class="font-cinzel text-sm font-semibold text-gray-100 truncate">${esc(judul)}</p>
            ${(grupBadge || tagBadges) ? `<div class="flex flex-wrap gap-1.5 mt-1.5">${grupBadge}${tagBadges}</div>` : ''}
          </div>
        </div>
        <svg class="chevron flex-shrink-0 ml-3 text-dim" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 5l5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>

      <!-- BODY (collapsed) -->
      <div class="doa-body hidden border-t" style="border-color:rgba(255,255,255,.07)">

        <!-- Arab -->
        ${arab ? `
        <div class="px-6 pt-6 pb-4">
          <p class="arabic text-right leading-loose text-gray-100" style="font-size:1.65rem;line-height:2.4">${esc(arab)}</p>
        </div>
        <div style="height:1px;background:rgba(255,255,255,.06);margin:0 24px"></div>` : ''}

        <!-- Transliterasi -->
        ${latin ? `
        <div class="px-6 py-4">
          <p class="font-cinzel text-xs tracking-widest uppercase mb-2" style="color:rgba(200,153,62,.7)">Transliterasi</p>
          <p class="font-lora italic leading-relaxed" style="color:#c4d0de;font-size:.9rem">${esc(latin)}</p>
        </div>
        <div style="height:1px;background:rgba(255,255,255,.06);margin:0 24px"></div>` : ''}

        <!-- Terjemahan -->
        ${indo ? `
        <div class="px-6 py-4">
          <p class="font-cinzel text-xs tracking-widest uppercase mb-2" style="color:rgba(200,153,62,.7)">Terjemahan</p>
          <p class="font-lora leading-relaxed text-gray-200" style="font-size:.92rem">${esc(indo)}</p>
        </div>` : ''}

        <!-- Tentang / Keterangan Doa -->
        ${tentang ? `
        <div class="px-6 py-4" style="border-top:1px solid rgba(255,255,255,.06)">
          <p class="font-cinzel text-xs tracking-widest uppercase mb-2" style="color:rgba(200,153,62,.7)">Tentang Doa Ini</p>
          <p class="font-lora leading-relaxed whitespace-pre-line" style="color:#8fa1b5;font-size:.85rem">${esc(tentang)}</p>
        </div>` : ''}

        <!-- Info footer: grup + tags -->
        ${(grup || tags.length) ? `
        <div class="px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-2" style="border-top:1px solid rgba(255,255,255,.06);background:rgba(0,0,0,.12)">
          ${grup ? `<span class="flex items-center gap-1.5 font-cinzel text-xs" style="color:#8fa1b5">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M2 4h3l2 2h7v8H2V4z" stroke="currentColor" stroke-width="1.2"/></svg>
            ${esc(grup)}</span>` : ''}
          ${tags.length ? `<div class="flex flex-wrap gap-1">${tags.map(function(t){return `<span class="font-cinzel text-xs px-2 py-0.5 rounded-full" style="background:rgba(255,255,255,.04);color:#6b7f99;border:1px solid rgba(255,255,255,.07)">#${esc(t)}</span>`;}).join('')}</div>` : ''}
        </div>` : ''}
      </div>
    </div>`;
  }).join('');
  $('#doa-list').html(html);
}

window.toggleDoa = function(id) {
  var $card = $('#' + id);
  var wasOpen = $card.hasClass('open');
  $('.doa-card.open').removeClass('open').find('.doa-body').addClass('hidden');
  if (!wasOpen) { $card.addClass('open').find('.doa-body').removeClass('hidden'); }
};

// ─────────────────────────────────────────
//  ③ JADWAL SHALAT
// ─────────────────────────────────────────
function loadProvinsi() {
  apiFetch('/v2/shalat/provinsi')
    .then(function(data) {
      var list = Array.isArray(data) ? data : [];
      if (!list.length) throw new Error('Data provinsi kosong.');
      var $sel = $('#sel-provinsi');
      list.forEach(function(p) { $sel.append($('<option>').val(p).text(p)); });
      // Auto-set current month
      $('#sel-bulan').val(new Date().getMonth() + 1);
    })
    .catch(function(err) {
      $('#sel-provinsi').closest('.flex').append(`<p class="text-red-400 text-xs italic mt-1">⚠ ${esc(err)}</p>`);
    });
}

$('#sel-provinsi').on('change', function() {
  var prov = $(this).val();
  var $kab = $('#sel-kabkota');
  $kab.prop('disabled', true).css('opacity','0.5').html('<option value="">Memuat...</option>');
  if (!prov) { $kab.html('<option value="">— Pilih Kab/Kota —</option>'); return; }

  apiFetch('/v2/shalat/kabkota', { method:'POST', body:{ provinsi: prov } })
    .then(function(data) {
      var list = Array.isArray(data) ? data : [];
      $kab.html('<option value="">— Pilih Kab/Kota —</option>');
      list.forEach(function(k) { $kab.append($('<option>').val(k).text(k)); });
      $kab.prop('disabled', false).css('opacity','1');
    })
    .catch(function(err) {
      $kab.html('<option value="">⚠ Gagal memuat</option>').prop('disabled', false).css('opacity','1');
      toast(err);
    });
});

$('#btn-fetch-shalat').on('click', function() {
  var prov  = $('#sel-provinsi').val();
  var kab   = $('#sel-kabkota').val();
  var bulan = parseInt($('#sel-bulan').val());
  var tahun = parseInt($('#sel-tahun').val());

  if (!prov) { toast('Pilih provinsi terlebih dahulu.'); return; }
  if (!kab)  { toast('Pilih kabupaten/kota terlebih dahulu.'); return; }

  var $btn = $(this);
  $btn.prop('disabled', true).text('⏳ Memuat jadwal...');
  $('#shalat-result').html(loaderHtml('Mengambil jadwal shalat...'));

  apiFetch('/v2/shalat', { method:'POST', body:{ provinsi:prov, kabkota:kab, bulan:bulan, tahun:tahun } })
    .then(function(data) {
      if (!data || !data.jadwal || !data.jadwal.length) throw new Error('Jadwal shalat kosong untuk lokasi ini.');
      renderJadwal(data, bulan, tahun);
    })
    .catch(function(err) {
      $('#shalat-result').html(errHtml(err, null));
    })
    .always(function() {
      $btn.prop('disabled', false).html('🕌 &nbsp; Tampilkan Jadwal Shalat');
    });
});

function renderJadwal(data, bulan, tahun) {
  var jadwal     = data.jadwal;
  var bulan_nama = data.bulan_nama;
  var kabkota    = data.kabkota;
  var provinsi   = data.provinsi;
  var WAKTU = ['imsak','subuh','terbit','dhuha','dzuhur','ashar','maghrib','isya'];
  var LABEL = { imsak:'Imsak',subuh:'Subuh',terbit:'Terbit',dhuha:'Dhuha',dzuhur:'Dzuhur',ashar:'Ashar',maghrib:'Maghrib',isya:'Isya' };

  var today     = new Date();
  var todayDate = today.getDate();
  var isCur     = (bulan === today.getMonth() + 1 && tahun === today.getFullYear());
  var todayRow  = isCur ? jadwal.find(function(j){ return j.tanggal === todayDate; }) : null;

  // Today card
  var todayCard = '';
  if (todayRow) {
    var nowMins = today.getHours() * 60 + today.getMinutes();
    var mins    = WAKTU.map(function(w) {
      var t = (todayRow[w] || '00:00').split(':').map(Number);
      return t[0] * 60 + (t[1] || 0);
    });
    var nextIdx = mins.findIndex(function(m){ return m > nowMins; });
    if (nextIdx < 0) nextIdx = 0;

    todayCard = `<div class="border rounded-xl p-5 mb-6" style="background:linear-gradient(135deg,#132135,#0f1e30);border-color:rgba(200,153,62,.4)">
      <p class="font-cinzel text-xs text-gold tracking-widest uppercase mb-4">⏰ Jadwal Hari Ini — ${esc(todayRow.hari)}, ${todayRow.tanggal} ${esc(bulan_nama)} ${tahun}</p>
      <div class="grid grid-cols-4 md:grid-cols-8 gap-3">
        ${WAKTU.map(function(w, i) {
          var isNext = i === nextIdx;
          return `<div class="text-center">
            <p class="font-cinzel text-xs text-muted tracking-wider mb-1">${LABEL[w]}</p>
            <p class="text-lg font-semibold ${isNext ? 'text-gold2' : 'text-gray-100'}">${todayRow[w] || '-'}</p>
            ${isNext ? '<p class="font-cinzel text-xs" style="color:rgba(200,153,62,.6)">Selanjutnya</p>' : ''}
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }

  // Table rows
  var rows = jadwal.map(function(j) {
    var isToday = isCur && j.tanggal === todayDate;
    var rowBg   = isToday ? 'rgba(200,153,62,.05)' : '';
    var tdCls   = isToday ? 'color:#e2b96a;font-weight:600' : 'color:#8fa1b5';
    return `<tr style="${rowBg ? 'background:'+rowBg : ''}">
      <td class="px-4 py-2.5 whitespace-nowrap text-sm" style="color:#e2e8f0;font-weight:500">${esc(j.hari)}, ${j.tanggal}</td>
      ${WAKTU.map(function(w){ return `<td class="px-3 py-2.5 text-center text-sm whitespace-nowrap" style="${isToday?'color:#e2b96a;font-weight:600':'color:#8fa1b5'}">${j[w]||'-'}</td>`; }).join('')}
    </tr>`;
  }).join('');

  $('#shalat-result').html(`
    <div class="text-center mb-5">
      <h3 class="font-cinzel text-lg font-semibold text-gold2">${esc(kabkota)}, ${esc(provinsi)}</h3>
      <p class="text-muted italic text-sm">${esc(bulan_nama)} ${tahun} &mdash; ${jadwal.length} hari</p>
    </div>
    ${todayCard}
    <div class="overflow-x-auto rounded-xl border border-white/7">
      <table class="w-full text-sm">
        <thead style="background:#132135">
          <tr>
            <th class="px-4 py-3 text-left font-cinzel text-xs text-gold tracking-widest uppercase">Tanggal</th>
            ${WAKTU.map(function(w){ return `<th class="px-3 py-3 font-cinzel text-xs text-gold tracking-widest uppercase text-center">${LABEL[w]}</th>`; }).join('')}
          </tr>
        </thead>
        <tbody class="divide-y" style="border-color:rgba(255,255,255,.05)">${rows}</tbody>
      </table>
    </div>`);
}

// ─────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────
window.loadSurat = loadSurat;
window.loadDoa   = loadDoa;

loadSurat();
loadDoa();
loadProvinsi();

}); // end $(function)
</script>
<script>
window.__islInit=window.__islInit||{};
window.__islInit['imsakiyah']=function(){
// ========= WORLD CITIES DATA =========
const CITIES = [
  // Indonesia
  {city:"Jakarta",country:"Indonesia",cc:"ID"},{city:"Surabaya",country:"Indonesia",cc:"ID"},{city:"Bandung",country:"Indonesia",cc:"ID"},
  {city:"Medan",country:"Indonesia",cc:"ID"},{city:"Semarang",country:"Indonesia",cc:"ID"},{city:"Yogyakarta",country:"Indonesia",cc:"ID"},
  {city:"Makassar",country:"Indonesia",cc:"ID"},{city:"Palembang",country:"Indonesia",cc:"ID"},{city:"Depok",country:"Indonesia",cc:"ID"},
  {city:"Tangerang",country:"Indonesia",cc:"ID"},{city:"Batam",country:"Indonesia",cc:"ID"},{city:"Bekasi",country:"Indonesia",cc:"ID"},
  {city:"Aceh",country:"Indonesia",cc:"ID"},{city:"Balikpapan",country:"Indonesia",cc:"ID"},{city:"Pontianak",country:"Indonesia",cc:"ID"},
  {city:"Pekanbaru",country:"Indonesia",cc:"ID"},{city:"Denpasar",country:"Indonesia",cc:"ID"},{city:"Manado",country:"Indonesia",cc:"ID"},
  // Malaysia
  {city:"Kuala Lumpur",country:"Malaysia",cc:"MY"},{city:"Johor Bahru",country:"Malaysia",cc:"MY"},{city:"Penang",country:"Malaysia",cc:"MY"},
  {city:"Ipoh",country:"Malaysia",cc:"MY"},{city:"Kota Kinabalu",country:"Malaysia",cc:"MY"},{city:"Kuching",country:"Malaysia",cc:"MY"},
  // Arab Countries
  {city:"Mecca",country:"Saudi Arabia",cc:"SA"},{city:"Medina",country:"Saudi Arabia",cc:"SA"},{city:"Riyadh",country:"Saudi Arabia",cc:"SA"},
  {city:"Jeddah",country:"Saudi Arabia",cc:"SA"},{city:"Dubai",country:"United Arab Emirates",cc:"AE"},
  {city:"Abu Dhabi",country:"United Arab Emirates",cc:"AE"},{city:"Cairo",country:"Egypt",cc:"EG"},
  {city:"Alexandria",country:"Egypt",cc:"EG"},{city:"Baghdad",country:"Iraq",cc:"IQ"},
  {city:"Amman",country:"Jordan",cc:"JO"},{city:"Beirut",country:"Lebanon",cc:"LB"},
  {city:"Damascus",country:"Syria",cc:"SY"},{city:"Doha",country:"Qatar",cc:"QA"},
  {city:"Kuwait City",country:"Kuwait",cc:"KW"},{city:"Muscat",country:"Oman",cc:"OM"},
  {city:"Manama",country:"Bahrain",cc:"BH"},{city:"Sanaa",country:"Yemen",cc:"YE"},
  // Turkey & Iran
  {city:"Istanbul",country:"Turkey",cc:"TR"},{city:"Ankara",country:"Turkey",cc:"TR"},
  {city:"Tehran",country:"Iran",cc:"IR"},{city:"Isfahan",country:"Iran",cc:"IR"},
  // South Asia
  {city:"Karachi",country:"Pakistan",cc:"PK"},{city:"Lahore",country:"Pakistan",cc:"PK"},
  {city:"Islamabad",country:"Pakistan",cc:"PK"},{city:"Dhaka",country:"Bangladesh",cc:"BD"},
  {city:"Chittagong",country:"Bangladesh",cc:"BD"},{city:"Mumbai",country:"India",cc:"IN"},
  {city:"Delhi",country:"India",cc:"IN"},{city:"Hyderabad",country:"India",cc:"IN"},
  {city:"Colombo",country:"Sri Lanka",cc:"LK"},{city:"Kathmandu",country:"Nepal",cc:"NP"},
  // Southeast Asia
  {city:"Manila",country:"Philippines",cc:"PH"},{city:"Singapore",country:"Singapore",cc:"SG"},
  {city:"Bangkok",country:"Thailand",cc:"TH"},{city:"Ho Chi Minh City",country:"Vietnam",cc:"VN"},
  {city:"Phnom Penh",country:"Cambodia",cc:"KH"},{city:"Yangon",country:"Myanmar",cc:"MM"},
  // East Asia
  {city:"Beijing",country:"China",cc:"CN"},{city:"Shanghai",country:"China",cc:"CN"},
  {city:"Urumqi",country:"China",cc:"CN"},{city:"Tokyo",country:"Japan",cc:"JP"},
  {city:"Seoul",country:"South Korea",cc:"KR"},
  // Central Asia
  {city:"Tashkent",country:"Uzbekistan",cc:"UZ"},{city:"Almaty",country:"Kazakhstan",cc:"KZ"},
  {city:"Bishkek",country:"Kyrgyzstan",cc:"KG"},{city:"Dushanbe",country:"Tajikistan",cc:"TJ"},
  {city:"Ashgabat",country:"Turkmenistan",cc:"TM"},{city:"Kabul",country:"Afghanistan",cc:"AF"},
  // Africa
  {city:"Lagos",country:"Nigeria",cc:"NG"},{city:"Kano",country:"Nigeria",cc:"NG"},
  {city:"Nairobi",country:"Kenya",cc:"KE"},{city:"Addis Ababa",country:"Ethiopia",cc:"ET"},
  {city:"Dakar",country:"Senegal",cc:"SN"},{city:"Accra",country:"Ghana",cc:"GH"},
  {city:"Casablanca",country:"Morocco",cc:"MA"},{city:"Rabat",country:"Morocco",cc:"MA"},
  {city:"Tunis",country:"Tunisia",cc:"TN"},{city:"Tripoli",country:"Libya",cc:"LY"},
  {city:"Algiers",country:"Algeria",cc:"DZ"},{city:"Khartoum",country:"Sudan",cc:"SD"},
  {city:"Mogadishu",country:"Somalia",cc:"SO"},{city:"Dar es Salaam",country:"Tanzania",cc:"TZ"},
  // Europe
  {city:"London",country:"United Kingdom",cc:"GB"},{city:"Paris",country:"France",cc:"FR"},
  {city:"Berlin",country:"Germany",cc:"DE"},{city:"Amsterdam",country:"Netherlands",cc:"NL"},
  {city:"Brussels",country:"Belgium",cc:"BE"},{city:"Rome",country:"Italy",cc:"IT"},
  {city:"Madrid",country:"Spain",cc:"ES"},{city:"Barcelona",country:"Spain",cc:"ES"},
  {city:"Stockholm",country:"Sweden",cc:"SE"},{city:"Oslo",country:"Norway",cc:"NO"},
  {city:"Copenhagen",country:"Denmark",cc:"DK"},{city:"Vienna",country:"Austria",cc:"AT"},
  {city:"Warsaw",country:"Poland",cc:"PL"},{city:"Moscow",country:"Russia",cc:"RU"},
  {city:"Istanbul",country:"Turkey",cc:"TR"},{city:"Athens",country:"Greece",cc:"GR"},
  {city:"Sarajevo",country:"Bosnia and Herzegovina",cc:"BA"},{city:"Skopje",country:"North Macedonia",cc:"MK"},
  // Americas
  {city:"New York",country:"United States",cc:"US"},{city:"Los Angeles",country:"United States",cc:"US"},
  {city:"Chicago",country:"United States",cc:"US"},{city:"Houston",country:"United States",cc:"US"},
  {city:"Detroit",country:"United States",cc:"US"},{city:"Toronto",country:"Canada",cc:"CA"},
  {city:"Montreal",country:"Canada",cc:"CA"},{city:"Vancouver",country:"Canada",cc:"CA"},
  {city:"Buenos Aires",country:"Argentina",cc:"AR"},{city:"São Paulo",country:"Brazil",cc:"BR"},
  {city:"Mexico City",country:"Mexico",cc:"MX"},
  // Oceania
  {city:"Sydney",country:"Australia",cc:"AU"},{city:"Melbourne",country:"Australia",cc:"AU"},
  {city:"Perth",country:"Australia",cc:"AU"},{city:"Auckland",country:"New Zealand",cc:"NZ"},
];

// ========= PRAYER ICONS & NAMES =========
const PRAYER_META = {
  Imsak:   { label: "Imsak",   arabic: "إِمْسَاك", icon: "🌙", color: "#7C3AED" },
  Fajr:    { label: "Subuh",   arabic: "الفَجْر",  icon: "🌅", color: "#C9A84C" },
  Sunrise: { label: "Terbit",  arabic: "الشُّرُوق", icon: "☀️", color: "#F59E0B" },
  Dhuhr:   { label: "Dzuhur",  arabic: "الظُّهْر",  icon: "🌤", color: "#10B981" },
  Asr:     { label: "Ashar",   arabic: "العَصْر",   icon: "🌇", color: "#3B82F6" },
  Maghrib: { label: "Maghrib", arabic: "المَغْرِب",  icon: "🌆", color: "#EF4444" },
  Isha:    { label: "Isya",    arabic: "العِشَاء",   icon: "🌃", color: "#8B5CF6" },
  Midnight:{ label: "Tengah Malam", arabic: "مُنْتَصَف اللَّيل", icon: "🌑", color: "#6B7280" },
};

// ========= STATE =========
let currentPrayerData = null;
let currentCity = "Jakarta";
let currentCountry = "Indonesia";
let currentMethod = 11;
let countdownInterval = null;
let clockInterval = null;
let weekData = [];

// ========= CLOCK =========
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  $('#im-clock-display').text(`${h}:${m}:${s}`);

  const days = ['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const dayName = days[now.getDay()];
  const date = now.getDate();
  const month = months[now.getMonth()];
  const year = now.getFullYear();
  $('#im-gregorian-date').text(`${dayName}, ${date} ${month} ${year}`);
}

// ========= HIJRI DATE =========
function toHijri(date) {
  // Simple Hijri converter
  const jd = Math.floor((14+date.getMonth()+1)/12);
  const y = date.getFullYear() + 4800 - jd;
  const m2 = date.getMonth() + 1 + 12*jd - 3;
  let jdn = date.getDate() + Math.floor((153*m2+2)/5) + 365*y + Math.floor(y/4) - Math.floor(y/100) + Math.floor(y/400) - 32045;
  let l = jdn - 1948440 + 10632;
  let n = Math.floor((l-1)/10631);
  l = l - 10631*n + 354;
  let j = Math.floor((10985-l)/5316)*Math.floor((50*l)/17719) + Math.floor(l/5670)*Math.floor((43*l)/15238);
  l = l - Math.floor((30-j)/15)*Math.floor((17719*j)/50) - Math.floor(j/16)*Math.floor((15238*j)/43) + 29;
  let month = Math.floor((24*(l-1))/709);
  let day = l - Math.floor((709*month)/24);
  let year = 30*n + j - 30;
  const hijriMonths = ['Muharram','Safar','Rabi\'ul Awal','Rabi\'ul Akhir','Jumadil Awal','Jumadil Akhir','Rajab','Sya\'ban','Ramadhan','Syawal','Dzulqaidah','Dzulhijjah'];
  return `${day} ${hijriMonths[month-1]} ${year} H`;
}

// ========= FETCH PRAYER TIMES =========
function fetchPrayerTimes(city, country, method) {
  const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;
  $('#im-loading-state').show();
  $('#im-prayer-content').addClass('hidden');

  $.ajax({
    url: url,
    method: 'GET',
    success: function(response) {
      if (response.code === 200 && response.data) {
        currentPrayerData = response.data;
        renderPrayerTimes(response.data);
        fetchHijriDate(response.data.date);
        fetchWeekData(city, country, method);
        showToast(`✓ ${city}, ${country}`);
      } else {
        showToast('Kota tidak ditemukan', 'error');
        $('#im-loading-state').hide();
      }
    },
    error: function() {
      showToast('Gagal memuat data. Coba lagi.', 'error');
      $('#im-loading-state').hide();
    }
  });
}

function fetchHijriDate(dateObj) {
  if (dateObj && dateObj.hijri) {
    const h = dateObj.hijri;
    $('#im-hijri-date').text(`${h.day} ${h.month.en} ${h.year} H`);
  } else {
    $('#im-hijri-date').text(toHijri(new Date()));
  }
}

// ========= RENDER PRAYER TIMES =========
function renderPrayerTimes(data) {
  const timings = data.timings;
  const PRAYER_ORDER = ['Imsak','Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];

  // Determine current & next prayer
  const now = new Date();
  const nowMins = now.getHours()*60 + now.getMinutes();
  let activePrayer = null;
  let nextPrayer = null;
  let nextPrayerTime = null;

  // Build times in minutes
  const prayerMins = {};
  PRAYER_ORDER.forEach(p => {
    if (timings[p]) {
      const [h,m] = timings[p].split(':').map(Number);
      prayerMins[p] = h*60 + m;
    }
  });

  // Find active and next
  const shalat = ['Imsak','Fajr','Dhuhr','Asr','Maghrib','Isha'];
  for (let i = 0; i < shalat.length; i++) {
    const pMins = prayerMins[shalat[i]];
    const nMins = prayerMins[shalat[i+1]] || (prayerMins[shalat[0]] + 1440);
    if (nowMins >= pMins && nowMins < nMins) {
      activePrayer = shalat[i];
      nextPrayer = shalat[(i+1) % shalat.length];
      nextPrayerTime = prayerMins[nextPrayer] || (prayerMins[shalat[0]] + 1440);
      break;
    }
  }
  if (!nextPrayer) {
    nextPrayer = shalat[0];
    nextPrayerTime = prayerMins[shalat[0]];
  }

  // Render prayer cards
  let cardsHtml = '';
  PRAYER_ORDER.forEach(p => {
    if (!timings[p]) return;
    const meta = PRAYER_META[p];
    const isActive = p === activePrayer;
    const time = timings[p];
    cardsHtml += `
      <div class="prayer-card rounded-xl p-4 ${isActive ? 'active-prayer' : ''}" data-prayer="${p}">
        <div class="text-2xl mb-2">${meta.icon}</div>
        <div class="arabic-text text-xs mb-1" style="color:rgba(245,230,184,.55);direction:rtl;">${meta.arabic}</div>
        <div style="font-family:'Lora',serif;font-weight:600;color:var(--gold-pale);font-size:0.8rem;" class="uppercase tracking-wide mb-2">${meta.label}</div>
        <div style="font-family:'Cinzel',serif;font-weight:700;font-size:1.3rem;color:${isActive ? 'var(--gold-light)' : 'rgba(245,230,184,0.9)'};">${formatTime(time)}</div>
        ${isActive ? '<div class="mt-2"><span class="text-xs px-2 py-0.5 rounded-full" style="background:rgba(201,168,76,0.2);color:var(--gold-light);">▸ Sekarang</span></div>' : ''}
      </div>
    `;
  });
  $('#im-prayers-grid').html(cardsHtml);

  // Today detail
  let detailHtml = '';
  PRAYER_ORDER.forEach(p => {
    if (!timings[p]) return;
    const meta = PRAYER_META[p];
    const isActive = p === activePrayer;
    detailHtml += `
      <div class="flex items-center justify-between p-3 rounded-lg ${isActive ? '' : ''}" style="background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,${isActive?'0.2':'0.08'});">
        <div class="flex items-center gap-3">
          <span class="text-lg">${meta.icon}</span>
          <div>
            <div style="font-family:'Lora',serif;font-weight:500;color:var(--gold-pale);font-size:0.85rem;">${meta.label}</div>
            <div class="arabic-text text-xs" style="color:rgba(245,230,184,.55);">${meta.arabic}</div>
          </div>
        </div>
        <div style="font-family:'Cinzel',serif;font-weight:700;font-size:1rem;color:${isActive?'var(--gold-light)':'rgba(245,230,184,0.85)'};">${formatTime(timings[p])}</div>
      </div>
    `;
  });
  $('#im-today-detail-grid').html(detailHtml);

  // Next prayer countdown
  const meta = PRAYER_META[nextPrayer];
  $('#im-next-prayer-name').html(`${meta.icon} ${meta.label} <span class="arabic-text text-sm" style="font-weight:400;">(${meta.arabic})</span>`);
  startCountdown(nextPrayerTime, nowMins);

  $('#im-loading-state').hide();
  $('#im-prayer-content').removeClass('hidden');
}

function formatTime(timeStr) {
  if (!timeStr) return '--:--';
  const [h,m] = timeStr.split(':');
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

// ========= COUNTDOWN =========
function startCountdown(targetMins, currentMins) {
  if (countdownInterval) clearInterval(countdownInterval);

  function update() {
    const now = new Date();
    const nowM = now.getHours()*60 + now.getMinutes() + now.getSeconds()/60;
    let diff = targetMins - nowM;
    if (diff < 0) diff += 1440;

    const hours = Math.floor(diff);
    const minutes = Math.floor((diff - hours) * 60);
    const seconds = Math.floor(((diff - hours) * 60 - minutes) * 60);

    $('#im-next-prayer-countdown').text(
      `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`
    );

    // Bar
    const totalMins = 1440;
    const elapsed = (nowM - (targetMins - totalMins/6 + 1440) % 1440 + 1440) % 1440;
    const pct = Math.min(100, Math.max(0, ((totalMins/6 - diff) / (totalMins/6)) * 100));
    $('#im-countdown-bar').css('width', pct + '%');
  }

  update();
  countdownInterval = setInterval(update, 1000);
}

// ========= WEEK DATA =========
function fetchWeekData(city, country, method) {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const url = `https://api.aladhan.com/v1/calendarByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}&month=${month}&year=${year}`;

  $.ajax({
    url: url,
    method: 'GET',
    success: function(res) {
      if (res.code === 200) {
        weekData = res.data.slice(0, 7);
        renderWeekTable();
      }
    }
  });
}

function renderWeekTable() {
  const dayNames = ['Ahad','Sen','Sel','Rab','Kam','Jum','Sab'];
  let html = `<table class="w-full text-xs" style="border-collapse:separate;border-spacing:0 4px;">
    <thead>
      <tr>
        <th class="py-2 px-3 text-left" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;letter-spacing:0.08em;">TANGGAL</th>
        <th class="py-2 px-2 text-center" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;">IMSAK</th>
        <th class="py-2 px-2 text-center" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;">SUBUH</th>
        <th class="py-2 px-2 text-center" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;">DZUHUR</th>
        <th class="py-2 px-2 text-center" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;">ASHAR</th>
        <th class="py-2 px-2 text-center" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;">MAGHRIB</th>
        <th class="py-2 px-2 text-center" style="color:var(--gold);font-family:'Cinzel',serif;font-size:0.7rem;">ISYA</th>
      </tr>
    </thead>
    <tbody>`;

  const today = new Date().getDate();
  weekData.forEach(d => {
    const dateNum = parseInt(d.date.gregorian.day);
    const dayIdx = new Date(d.date.gregorian.date).getDay();
    const isToday = dateNum === today;
    const bg = isToday ? 'rgba(201,168,76,0.08)' : 'rgba(255,255,255,0.01)';
    const border = isToday ? 'rgba(201,168,76,0.3)' : 'rgba(201,168,76,0.06)';
    html += `<tr style="background:${bg};border:1px solid ${border};border-radius:8px;">
      <td class="py-2 px-3 rounded-l-lg" style="color:${isToday?'var(--gold-light)':'rgba(245,230,184,0.6)'};font-weight:${isToday?'600':'400'};">
        ${dayNames[dayIdx]} ${dateNum}
      </td>
      <td class="py-2 px-2 text-center" style="font-family:'Cinzel',serif;color:${isToday?'var(--gold-pale)':'rgba(245,230,184,0.55)'};">${formatTime(d.timings.Imsak)}</td>
      <td class="py-2 px-2 text-center" style="font-family:'Cinzel',serif;color:${isToday?'var(--gold-pale)':'rgba(245,230,184,0.55)'};">${formatTime(d.timings.Fajr)}</td>
      <td class="py-2 px-2 text-center" style="font-family:'Cinzel',serif;color:${isToday?'var(--gold-pale)':'rgba(245,230,184,0.55)'};">${formatTime(d.timings.Dhuhr)}</td>
      <td class="py-2 px-2 text-center" style="font-family:'Cinzel',serif;color:${isToday?'var(--gold-pale)':'rgba(245,230,184,0.55)'};">${formatTime(d.timings.Asr)}</td>
      <td class="py-2 px-2 text-center" style="font-family:'Cinzel',serif;color:${isToday?'var(--gold-pale)':'rgba(245,230,184,0.55)'};">${formatTime(d.timings.Maghrib)}</td>
      <td class="py-2 px-2 text-center rounded-r-lg" style="font-family:'Cinzel',serif;color:${isToday?'var(--gold-pale)':'rgba(245,230,184,0.55)'};">${formatTime(d.timings.Isha)}</td>
    </tr>`;
  });

  html += '</tbody></table>';
  $('#im-week-schedule').html(html);
}

// ========= CITY SEARCH =========
let searchTimeout = null;

$('#im-city-search').on('input', function() {
  clearTimeout(searchTimeout);
  const q = $(this).val().trim().toLowerCase();
  if (q.length < 2) { $('#im-city-dropdown').addClass('hidden').empty(); return; }

  searchTimeout = setTimeout(() => {
    const results = CITIES.filter(c =>
      c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    ).slice(0, 8);

    if (results.length === 0) { $('#im-city-dropdown').addClass('hidden').empty(); return; }

    let html = '';
    results.forEach(c => {
      html += `<div class="dropdown-item px-4 py-3" data-city="${c.city}" data-country="${c.country}">
        <div class="city-name">${c.city}</div>
        <div class="country-name">${c.country}</div>
      </div>`;
    });
    $('#im-city-dropdown').html(html).removeClass('hidden');
  }, 150);
});

$(document).on('click', '.dropdown-item', function() {
  const city = $(this).data('city');
  const country = $(this).data('country');
  currentCity = city;
  currentCountry = country;
  $('#im-city-search').val(`${city}, ${country}`);
  $('#im-city-dropdown').addClass('hidden');
  $('#im-current-location-label').text(`${city}, ${country}`);
  fetchPrayerTimes(city, country, parseInt($('#im-method-select').val()));
});

$(document).on('click', function(e) {
  if (!$(e.target).closest('#im-city-search, #im-city-dropdown').length) {
    $('#im-city-dropdown').addClass('hidden');
  }
});

$('#im-city-search').on('keydown', function(e) {
  if (e.key === 'Enter') {
    const first = $('#im-city-dropdown .dropdown-item').first();
    if (first.length) first.trigger('click');
    else {
      const val = $(this).val().trim();
      if (val) {
        const parts = val.split(',').map(s=>s.trim());
        currentCity = parts[0];
        currentCountry = parts[1] || 'Indonesia';
        fetchPrayerTimes(currentCity, currentCountry, parseInt($('#im-method-select').val()));
        $('#im-city-dropdown').addClass('hidden');
      }
    }
  }
});

// ========= SEARCH BUTTON =========
$('#im-search-btn').on('click', function() {
  const val = $('#im-city-search').val().trim();
  if (val) {
    const parts = val.split(',').map(s=>s.trim());
    currentCity = parts[0];
    currentCountry = parts[1] || currentCountry;
    $('#im-current-location-label').text(`${currentCity}, ${currentCountry}`);
    fetchPrayerTimes(currentCity, currentCountry, parseInt($('#im-method-select').val()));
  } else {
    fetchPrayerTimes(currentCity, currentCountry, parseInt($('#im-method-select').val()));
  }
});

$('#im-method-select').on('change', function() {
  fetchPrayerTimes(currentCity, currentCountry, parseInt($(this).val()));
});

// ========= TABS =========
$(document).on('click', '.tab-btn', function() {
  $('.tab-btn').removeClass('active');
  $(this).addClass('active');
  const tab = $(this).data('tab');
  $('.tab-panel').addClass('hidden');
  $(`#tab-${tab}`).removeClass('hidden');
  if (tab === 'week' && weekData.length === 0) {
    fetchWeekData(currentCity, currentCountry, parseInt($('#im-method-select').val()));
  }
});

// ========= TOAST =========
function showToast(msg, type='success') {
  const colors = type === 'error'
    ? 'background:rgba(190,45,45,0.97);color:white'
    : 'background:rgba(201,168,76,0.95);color:#0A0E1A';
  $('#im-toast').attr('style', colors+';min-width:200px;text-align:center;position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:10px 24px;border-radius:12px;font-family:Lora,serif;font-weight:600;z-index:9999;');
  $('#im-toast').text(msg).addClass('show');
  setTimeout(() => $('#im-toast').removeClass('show'), 3000);
}

// ========= GEOLOCATION =========
function tryGeolocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function(pos) {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=11`;
        $.ajax({
          url: url,
          success: function(res) {
            if (res.code === 200) {
              currentPrayerData = res.data;
              renderPrayerTimes(res.data);
              fetchHijriDate(res.data.date);
              // Try reverse geocode from Nominatim
              $.ajax({
                url: `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
                headers: {'Accept-Language':'id'},
                success: function(geo) {
                  const city = geo.address.city || geo.address.town || geo.address.state || 'Kota Anda';
                  const country = geo.address.country || '';
                  currentCity = city;
                  currentCountry = country;
                  $('#im-current-location-label').text(`📍 ${city}, ${country}`);
                  $('#im-city-search').val(`${city}, ${country}`);
                  showToast(`📍 ${city}`);
                  fetchWeekData(city, country, 11);
                },
                error: function() {
                  $('#im-current-location-label').text('📍 Lokasi Terdeteksi');
                  showToast('📍 Lokasi GPS terdeteksi');
                }
              });
            }
          },
          error: function() {
            loadDefault();
          }
        });
      },
      function() { loadDefault(); }
    );
  } else {
    loadDefault();
  }
}

function loadDefault() {
  $('#im-current-location-label').text('Jakarta, Indonesia');
  fetchPrayerTimes('Jakarta', 'Indonesia', 11);
}

// ========= INIT =========
$(document).ready(function() {
  // Start clock
  updateClock();
  clockInterval = setInterval(updateClock, 1000);

  // Initial hijri
  $('#im-hijri-date').text(toHijri(new Date()));

  // Try geolocation first, fallback to Jakarta
  tryGeolocation();
});
};
window.__islInit['waktushalat']=function(){
const RAW = [
["Banda Aceh","Indonesia","Asia/Jakarta","🇮🇩",11],["Lhokseumawe","Indonesia","Asia/Jakarta","🇮🇩",11],
["Padang","Indonesia","Asia/Jakarta","🇮🇩",11],["Pekanbaru","Indonesia","Asia/Jakarta","🇮🇩",11],
["Batam","Indonesia","Asia/Jakarta","🇮🇩",11],["Medan","Indonesia","Asia/Jakarta","🇮🇩",11],
["Palembang","Indonesia","Asia/Jakarta","🇮🇩",11],["Bengkulu","Indonesia","Asia/Jakarta","🇮🇩",11],
["Bandar Lampung","Indonesia","Asia/Jakarta","🇮🇩",11],["Jakarta","Indonesia","Asia/Jakarta","🇮🇩",11],
["Bogor","Indonesia","Asia/Jakarta","🇮🇩",11],["Depok","Indonesia","Asia/Jakarta","🇮🇩",11],
["Bekasi","Indonesia","Asia/Jakarta","🇮🇩",11],["Tangerang","Indonesia","Asia/Jakarta","🇮🇩",11],
["Serang","Indonesia","Asia/Jakarta","🇮🇩",11],["Cilegon","Indonesia","Asia/Jakarta","🇮🇩",11],
["Bandung","Indonesia","Asia/Jakarta","🇮🇩",11],["Cirebon","Indonesia","Asia/Jakarta","🇮🇩",11],
["Semarang","Indonesia","Asia/Jakarta","🇮🇩",11],["Yogyakarta","Indonesia","Asia/Jakarta","🇮🇩",11],
["Solo","Indonesia","Asia/Jakarta","🇮🇩",11],["Surabaya","Indonesia","Asia/Jakarta","🇮🇩",11],
["Malang","Indonesia","Asia/Jakarta","🇮🇩",11],["Kediri","Indonesia","Asia/Jakarta","🇮🇩",11],
["Madiun","Indonesia","Asia/Jakarta","🇮🇩",11],["Jambi","Indonesia","Asia/Jakarta","🇮🇩",11],
["Denpasar","Indonesia","Asia/Makassar","🇮🇩",11],["Mataram","Indonesia","Asia/Makassar","🇮🇩",11],
["Banjarmasin","Indonesia","Asia/Makassar","🇮🇩",11],["Palangka Raya","Indonesia","Asia/Makassar","🇮🇩",11],
["Balikpapan","Indonesia","Asia/Makassar","🇮🇩",11],["Samarinda","Indonesia","Asia/Makassar","🇮🇩",11],
["Makassar","Indonesia","Asia/Makassar","🇮🇩",11],["Palu","Indonesia","Asia/Makassar","🇮🇩",11],
["Kendari","Indonesia","Asia/Makassar","🇮🇩",11],["Manado","Indonesia","Asia/Makassar","🇮🇩",11],
["Lombok","Indonesia","Asia/Makassar","🇮🇩",11],["Kupang","Indonesia","Asia/Makassar","🇮🇩",11],
["Ambon","Indonesia","Asia/Jayapura","🇮🇩",11],["Ternate","Indonesia","Asia/Jayapura","🇮🇩",11],
["Sorong","Indonesia","Asia/Jayapura","🇮🇩",11],["Manokwari","Indonesia","Asia/Jayapura","🇮🇩",11],
["Jayapura","Indonesia","Asia/Jayapura","🇮🇩",11],
["Kuala Lumpur","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],["Putrajaya","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],
["Petaling Jaya","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],["Shah Alam","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],
["Johor Bahru","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],["Penang","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],
["George Town","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],["Ipoh","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],
["Kota Bharu","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],["Kuala Terengganu","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],
["Alor Setar","Malaysia","Asia/Kuala_Lumpur","🇲🇾",3],["Kota Kinabalu","Malaysia","Asia/Kuching","🇲🇾",3],
["Kuching","Malaysia","Asia/Kuching","🇲🇾",3],["Miri","Malaysia","Asia/Kuching","🇲🇾",3],
["Sandakan","Malaysia","Asia/Kuching","🇲🇾",3],
["Bandar Seri Begawan","Brunei","Asia/Brunei","🇧🇳",3],
["Singapore","Singapore","Asia/Singapore","🇸🇬",3],
["Manila","Philippines","Asia/Manila","🇵🇭",3],["Cebu","Philippines","Asia/Manila","🇵🇭",3],
["Davao","Philippines","Asia/Manila","🇵🇭",3],["Zamboanga","Philippines","Asia/Manila","🇵🇭",3],
["Cotabato","Philippines","Asia/Manila","🇵🇭",3],
["Bangkok","Thailand","Asia/Bangkok","🇹🇭",3],["Chiang Mai","Thailand","Asia/Bangkok","🇹🇭",3],
["Hat Yai","Thailand","Asia/Bangkok","🇹🇭",3],["Pattani","Thailand","Asia/Bangkok","🇹🇭",3],
["Hanoi","Vietnam","Asia/Ho_Chi_Minh","🇻🇳",3],["Ho Chi Minh City","Vietnam","Asia/Ho_Chi_Minh","🇻🇳",3],
["Da Nang","Vietnam","Asia/Ho_Chi_Minh","🇻🇳",3],
["Phnom Penh","Cambodia","Asia/Phnom_Penh","🇰🇭",3],
["Yangon","Myanmar","Asia/Rangoon","🇲🇲",1],["Mandalay","Myanmar","Asia/Rangoon","🇲🇲",1],
["Dili","Timor-Leste","Asia/Dili","🇹🇱",3],["Vientiane","Laos","Asia/Vientiane","🇱🇦",3],
["Beijing","China","Asia/Shanghai","🇨🇳",3],["Shanghai","China","Asia/Shanghai","🇨🇳",3],
["Guangzhou","China","Asia/Shanghai","🇨🇳",3],["Shenzhen","China","Asia/Shanghai","🇨🇳",3],
["Chengdu","China","Asia/Shanghai","🇨🇳",3],["Wuhan","China","Asia/Shanghai","🇨🇳",3],
["Nanjing","China","Asia/Shanghai","🇨🇳",3],["Xi'an","China","Asia/Shanghai","🇨🇳",3],
["Urumqi","China","Asia/Urumqi","🇨🇳",3],["Kunming","China","Asia/Shanghai","🇨🇳",3],
["Hong Kong","Hong Kong","Asia/Hong_Kong","🇭🇰",3],["Taipei","Taiwan","Asia/Taipei","🇹🇼",3],
["Tokyo","Japan","Asia/Tokyo","🇯🇵",3],["Osaka","Japan","Asia/Tokyo","🇯🇵",3],
["Fukuoka","Japan","Asia/Tokyo","🇯🇵",3],["Sapporo","Japan","Asia/Tokyo","🇯🇵",3],
["Seoul","South Korea","Asia/Seoul","🇰🇷",3],["Busan","South Korea","Asia/Seoul","🇰🇷",3],
["Incheon","South Korea","Asia/Seoul","🇰🇷",3],["Ulaanbaatar","Mongolia","Asia/Ulaanbaatar","🇲🇳",3],
["Mumbai","India","Asia/Kolkata","🇮🇳",1],["Delhi","India","Asia/Kolkata","🇮🇳",1],
["Bangalore","India","Asia/Kolkata","🇮🇳",1],["Hyderabad","India","Asia/Kolkata","🇮🇳",1],
["Chennai","India","Asia/Kolkata","🇮🇳",1],["Kolkata","India","Asia/Kolkata","🇮🇳",1],
["Ahmedabad","India","Asia/Kolkata","🇮🇳",1],["Lucknow","India","Asia/Kolkata","🇮🇳",1],
["Pune","India","Asia/Kolkata","🇮🇳",1],["Srinagar","India","Asia/Kolkata","🇮🇳",1],
["Karachi","Pakistan","Asia/Karachi","🇵🇰",1],["Lahore","Pakistan","Asia/Karachi","🇵🇰",1],
["Islamabad","Pakistan","Asia/Karachi","🇵🇰",1],["Rawalpindi","Pakistan","Asia/Karachi","🇵🇰",1],
["Faisalabad","Pakistan","Asia/Karachi","🇵🇰",1],["Multan","Pakistan","Asia/Karachi","🇵🇰",1],
["Peshawar","Pakistan","Asia/Karachi","🇵🇰",1],["Quetta","Pakistan","Asia/Karachi","🇵🇰",1],
["Dhaka","Bangladesh","Asia/Dhaka","🇧🇩",1],["Chittagong","Bangladesh","Asia/Dhaka","🇧🇩",1],
["Khulna","Bangladesh","Asia/Dhaka","🇧🇩",1],["Sylhet","Bangladesh","Asia/Dhaka","🇧🇩",1],
["Colombo","Sri Lanka","Asia/Colombo","🇱🇰",1],["Kathmandu","Nepal","Asia/Kathmandu","🇳🇵",1],
["Male","Maldives","Indian/Maldives","🇲🇻",1],
["Kabul","Afghanistan","Asia/Kabul","🇦🇫",1],["Herat","Afghanistan","Asia/Kabul","🇦🇫",1],
["Kandahar","Afghanistan","Asia/Kabul","🇦🇫",1],["Mazar-i-Sharif","Afghanistan","Asia/Kabul","🇦🇫",1],
["Tehran","Iran","Asia/Tehran","🇮🇷",7],["Mashhad","Iran","Asia/Tehran","🇮🇷",7],
["Isfahan","Iran","Asia/Tehran","🇮🇷",7],["Tabriz","Iran","Asia/Tehran","🇮🇷",7],
["Shiraz","Iran","Asia/Tehran","🇮🇷",7],
["Mecca","Saudi Arabia","Asia/Riyadh","🇸🇦",4],["Medina","Saudi Arabia","Asia/Riyadh","🇸🇦",4],
["Riyadh","Saudi Arabia","Asia/Riyadh","🇸🇦",4],["Jeddah","Saudi Arabia","Asia/Riyadh","🇸🇦",4],
["Dammam","Saudi Arabia","Asia/Riyadh","🇸🇦",4],["Khobar","Saudi Arabia","Asia/Riyadh","🇸🇦",4],
["Taif","Saudi Arabia","Asia/Riyadh","🇸🇦",4],["Tabuk","Saudi Arabia","Asia/Riyadh","🇸🇦",4],
["Abha","Saudi Arabia","Asia/Riyadh","🇸🇦",4],
["Dubai","United Arab Emirates","Asia/Dubai","🇦🇪",8],["Abu Dhabi","United Arab Emirates","Asia/Dubai","🇦🇪",8],
["Sharjah","United Arab Emirates","Asia/Dubai","🇦🇪",8],["Ajman","United Arab Emirates","Asia/Dubai","🇦🇪",8],
["Doha","Qatar","Asia/Qatar","🇶🇦",8],["Kuwait City","Kuwait","Asia/Kuwait","🇰🇼",8],
["Manama","Bahrain","Asia/Bahrain","🇧🇭",8],
["Muscat","Oman","Asia/Muscat","🇴🇲",8],["Salalah","Oman","Asia/Muscat","🇴🇲",8],
["Sanaa","Yemen","Asia/Aden","🇾🇪",3],["Aden","Yemen","Asia/Aden","🇾🇪",3],
["Baghdad","Iraq","Asia/Baghdad","🇮🇶",3],["Basra","Iraq","Asia/Baghdad","🇮🇶",3],
["Mosul","Iraq","Asia/Baghdad","🇮🇶",3],["Erbil","Iraq","Asia/Baghdad","🇮🇶",3],
["Najaf","Iraq","Asia/Baghdad","🇮🇶",3],["Karbala","Iraq","Asia/Baghdad","🇮🇶",3],
["Amman","Jordan","Asia/Amman","🇯🇴",3],["Zarqa","Jordan","Asia/Amman","🇯🇴",3],
["Beirut","Lebanon","Asia/Beirut","🇱🇧",3],
["Damascus","Syria","Asia/Damascus","🇸🇾",3],["Aleppo","Syria","Asia/Damascus","🇸🇾",3],
["Homs","Syria","Asia/Damascus","🇸🇾",3],
["Gaza","Palestine","Asia/Gaza","🇵🇸",3],["Jerusalem","Palestine","Asia/Jerusalem","🇵🇸",3],
["Ramallah","Palestine","Asia/Hebron","🇵🇸",3],
["Istanbul","Turkey","Europe/Istanbul","🇹🇷",15],["Ankara","Turkey","Europe/Istanbul","🇹🇷",15],
["Izmir","Turkey","Europe/Istanbul","🇹🇷",15],["Bursa","Turkey","Europe/Istanbul","🇹🇷",15],
["Konya","Turkey","Europe/Istanbul","🇹🇷",15],["Adana","Turkey","Europe/Istanbul","🇹🇷",15],
["Gaziantep","Turkey","Europe/Istanbul","🇹🇷",15],["Antalya","Turkey","Europe/Istanbul","🇹🇷",15],
["Tashkent","Uzbekistan","Asia/Tashkent","🇺🇿",1],["Samarkand","Uzbekistan","Asia/Samarkand","🇺🇿",1],
["Bukhara","Uzbekistan","Asia/Samarkand","🇺🇿",1],
["Almaty","Kazakhstan","Asia/Almaty","🇰🇿",1],["Astana","Kazakhstan","Asia/Almaty","🇰🇿",1],
["Shymkent","Kazakhstan","Asia/Almaty","🇰🇿",1],
["Bishkek","Kyrgyzstan","Asia/Bishkek","🇰🇬",1],["Dushanbe","Tajikistan","Asia/Dushanbe","🇹🇯",1],
["Ashgabat","Turkmenistan","Asia/Ashgabat","🇹🇲",1],["Baku","Azerbaijan","Asia/Baku","🇦🇿",3],
["Tbilisi","Georgia","Asia/Tbilisi","🇬🇪",3],
["Cairo","Egypt","Africa/Cairo","🇪🇬",5],["Alexandria","Egypt","Africa/Cairo","🇪🇬",5],
["Giza","Egypt","Africa/Cairo","🇪🇬",5],["Port Said","Egypt","Africa/Cairo","🇪🇬",5],
["Aswan","Egypt","Africa/Cairo","🇪🇬",5],["Luxor","Egypt","Africa/Cairo","🇪🇬",5],
["Tripoli","Libya","Africa/Tripoli","🇱🇾",3],["Benghazi","Libya","Africa/Tripoli","🇱🇾",3],
["Tunis","Tunisia","Africa/Tunis","🇹🇳",3],["Sfax","Tunisia","Africa/Tunis","🇹🇳",3],
["Algiers","Algeria","Africa/Algiers","🇩🇿",3],["Oran","Algeria","Africa/Algiers","🇩🇿",3],
["Constantine","Algeria","Africa/Algiers","🇩🇿",3],
["Casablanca","Morocco","Africa/Casablanca","🇲🇦",3],["Rabat","Morocco","Africa/Casablanca","🇲🇦",3],
["Marrakech","Morocco","Africa/Casablanca","🇲🇦",3],["Fez","Morocco","Africa/Casablanca","🇲🇦",3],
["Tangier","Morocco","Africa/Casablanca","🇲🇦",3],
["Khartoum","Sudan","Africa/Khartoum","🇸🇩",3],["Omdurman","Sudan","Africa/Khartoum","🇸🇩",3],
["Mogadishu","Somalia","Africa/Mogadishu","🇸🇴",3],["Hargeisa","Somalia","Africa/Mogadishu","🇸🇴",3],
["Addis Ababa","Ethiopia","Africa/Addis_Ababa","🇪🇹",3],["Dire Dawa","Ethiopia","Africa/Addis_Ababa","🇪🇹",3],
["Harar","Ethiopia","Africa/Addis_Ababa","🇪🇹",3],["Djibouti","Djibouti","Africa/Djibouti","🇩🇯",3],
["Nairobi","Kenya","Africa/Nairobi","🇰🇪",3],["Mombasa","Kenya","Africa/Nairobi","🇰🇪",3],
["Dar es Salaam","Tanzania","Africa/Dar_es_Salaam","🇹🇿",3],["Zanzibar","Tanzania","Africa/Dar_es_Salaam","🇹🇿",3],
["Kampala","Uganda","Africa/Kampala","🇺🇬",3],
["Lagos","Nigeria","Africa/Lagos","🇳🇬",3],["Abuja","Nigeria","Africa/Lagos","🇳🇬",3],
["Kano","Nigeria","Africa/Lagos","🇳🇬",3],["Kaduna","Nigeria","Africa/Lagos","🇳🇬",3],
["Maiduguri","Nigeria","Africa/Lagos","🇳🇬",3],
["Dakar","Senegal","Africa/Dakar","🇸🇳",3],["Touba","Senegal","Africa/Dakar","🇸🇳",3],
["Bamako","Mali","Africa/Bamako","🇲🇱",3],["Niamey","Niger","Africa/Niamey","🇳🇪",3],
["Conakry","Guinea","Africa/Conakry","🇬🇳",3],["Accra","Ghana","Africa/Accra","🇬🇭",3],
["Yaounde","Cameroon","Africa/Douala","🇨🇲",3],["Douala","Cameroon","Africa/Douala","🇨🇲",3],
["N'Djamena","Chad","Africa/Ndjamena","🇹🇩",3],
["Johannesburg","South Africa","Africa/Johannesburg","🇿🇦",3],["Cape Town","South Africa","Africa/Johannesburg","🇿🇦",3],
["Durban","South Africa","Africa/Johannesburg","🇿🇦",3],
["London","United Kingdom","Europe/London","🇬🇧",1],["Birmingham","United Kingdom","Europe/London","🇬🇧",1],
["Manchester","United Kingdom","Europe/London","🇬🇧",1],["Bradford","United Kingdom","Europe/London","🇬🇧",1],
["Leeds","United Kingdom","Europe/London","🇬🇧",1],["Leicester","United Kingdom","Europe/London","🇬🇧",1],
["Paris","France","Europe/Paris","🇫🇷",12],["Lyon","France","Europe/Paris","🇫🇷",12],
["Marseille","France","Europe/Paris","🇫🇷",12],["Toulouse","France","Europe/Paris","🇫🇷",12],
["Nice","France","Europe/Paris","🇫🇷",12],["Strasbourg","France","Europe/Paris","🇫🇷",12],
["Berlin","Germany","Europe/Berlin","🇩🇪",3],["Hamburg","Germany","Europe/Berlin","🇩🇪",3],
["Munich","Germany","Europe/Berlin","🇩🇪",3],["Frankfurt","Germany","Europe/Berlin","🇩🇪",3],
["Cologne","Germany","Europe/Berlin","🇩🇪",3],["Stuttgart","Germany","Europe/Berlin","🇩🇪",3],
["Amsterdam","Netherlands","Europe/Amsterdam","🇳🇱",3],["Rotterdam","Netherlands","Europe/Amsterdam","🇳🇱",3],
["Brussels","Belgium","Europe/Brussels","🇧🇪",12],
["Rome","Italy","Europe/Rome","🇮🇹",3],["Milan","Italy","Europe/Rome","🇮🇹",3],
["Naples","Italy","Europe/Rome","🇮🇹",3],
["Madrid","Spain","Europe/Madrid","🇪🇸",3],["Barcelona","Spain","Europe/Madrid","🇪🇸",3],
["Valencia","Spain","Europe/Madrid","🇪🇸",3],["Seville","Spain","Europe/Madrid","🇪🇸",3],
["Lisbon","Portugal","Europe/Lisbon","🇵🇹",3],
["Stockholm","Sweden","Europe/Stockholm","🇸🇪",3],["Gothenburg","Sweden","Europe/Stockholm","🇸🇪",3],
["Oslo","Norway","Europe/Oslo","🇳🇴",3],["Copenhagen","Denmark","Europe/Copenhagen","🇩🇰",3],
["Helsinki","Finland","Europe/Helsinki","🇫🇮",3],["Vienna","Austria","Europe/Vienna","🇦🇹",3],
["Zurich","Switzerland","Europe/Zurich","🇨🇭",3],["Geneva","Switzerland","Europe/Zurich","🇨🇭",3],
["Warsaw","Poland","Europe/Warsaw","🇵🇱",3],["Krakow","Poland","Europe/Warsaw","🇵🇱",3],
["Prague","Czech Republic","Europe/Prague","🇨🇿",3],["Budapest","Hungary","Europe/Budapest","🇭🇺",3],
["Bucharest","Romania","Europe/Bucharest","🇷🇴",3],["Sofia","Bulgaria","Europe/Sofia","🇧🇬",3],
["Athens","Greece","Europe/Athens","🇬🇷",3],["Belgrade","Serbia","Europe/Belgrade","🇷🇸",3],
["Zagreb","Croatia","Europe/Zagreb","🇭🇷",3],
["Sarajevo","Bosnia and Herzegovina","Europe/Sarajevo","🇧🇦",3],
["Skopje","North Macedonia","Europe/Skopje","🇲🇰",3],["Tirana","Albania","Europe/Tirane","🇦🇱",3],
["Kyiv","Ukraine","Europe/Kiev","🇺🇦",3],["Kharkiv","Ukraine","Europe/Kiev","🇺🇦",3],
["Minsk","Belarus","Europe/Minsk","🇧🇾",3],
["Moscow","Russia","Europe/Moscow","🇷🇺",3],["Saint Petersburg","Russia","Europe/Moscow","🇷🇺",3],
["Kazan","Russia","Europe/Moscow","🇷🇺",3],["Yekaterinburg","Russia","Asia/Yekaterinburg","🇷🇺",3],
["Novosibirsk","Russia","Asia/Novosibirsk","🇷🇺",3],["Luxembourg","Luxembourg","Europe/Luxembourg","🇱🇺",12],
["New York","United States","America/New_York","🇺🇸",2],["Boston","United States","America/New_York","🇺🇸",2],
["Philadelphia","United States","America/New_York","🇺🇸",2],["Washington DC","United States","America/New_York","🇺🇸",2],
["Miami","United States","America/New_York","🇺🇸",2],["Atlanta","United States","America/New_York","🇺🇸",2],
["Charlotte","United States","America/New_York","🇺🇸",2],
["Chicago","United States","America/Chicago","🇺🇸",2],["Dallas","United States","America/Chicago","🇺🇸",2],
["Houston","United States","America/Chicago","🇺🇸",2],["Minneapolis","United States","America/Chicago","🇺🇸",2],
["St. Louis","United States","America/Chicago","🇺🇸",2],
["Denver","United States","America/Denver","🇺🇸",2],["Phoenix","United States","America/Phoenix","🇺🇸",2],
["Los Angeles","United States","America/Los_Angeles","🇺🇸",2],["San Francisco","United States","America/Los_Angeles","🇺🇸",2],
["Seattle","United States","America/Los_Angeles","🇺🇸",2],["Las Vegas","United States","America/Los_Angeles","🇺🇸",2],
["Detroit","United States","America/Detroit","🇺🇸",2],
["Toronto","Canada","America/Toronto","🇨🇦",2],["Ottawa","Canada","America/Toronto","🇨🇦",2],
["Montreal","Canada","America/Toronto","🇨🇦",2],["Halifax","Canada","America/Halifax","🇨🇦",2],
["Calgary","Canada","America/Edmonton","🇨🇦",2],["Edmonton","Canada","America/Edmonton","🇨🇦",2],
["Vancouver","Canada","America/Vancouver","🇨🇦",2],
["Mexico City","Mexico","America/Mexico_City","🇲🇽",2],["Monterrey","Mexico","America/Monterrey","🇲🇽",2],
["Guadalajara","Mexico","America/Mexico_City","🇲🇽",2],
["Panama City","Panama","America/Panama","🇵🇦",2],["Bogota","Colombia","America/Bogota","🇨🇴",2],
["Lima","Peru","America/Lima","🇵🇪",2],["Quito","Ecuador","America/Guayaquil","🇪🇨",2],
["Caracas","Venezuela","America/Caracas","🇻🇪",2],
["Sao Paulo","Brazil","America/Sao_Paulo","🇧🇷",2],["Rio de Janeiro","Brazil","America/Sao_Paulo","🇧🇷",2],
["Brasilia","Brazil","America/Sao_Paulo","🇧🇷",2],["Recife","Brazil","America/Recife","🇧🇷",2],
["Buenos Aires","Argentina","America/Argentina/Buenos_Aires","🇦🇷",2],
["Cordoba","Argentina","America/Argentina/Cordoba","🇦🇷",2],
["Santiago","Chile","America/Santiago","🇨🇱",2],["Montevideo","Uruguay","America/Montevideo","🇺🇾",2],
["Havana","Cuba","America/Havana","🇨🇺",2],
["Port of Spain","Trinidad and Tobago","America/Port_of_Spain","🇹🇹",2],
["Sydney","Australia","Australia/Sydney","🇦🇺",3],["Melbourne","Australia","Australia/Melbourne","🇦🇺",3],
["Brisbane","Australia","Australia/Brisbane","🇦🇺",3],["Perth","Australia","Australia/Perth","🇦🇺",3],
["Adelaide","Australia","Australia/Adelaide","🇦🇺",3],["Canberra","Australia","Australia/Sydney","🇦🇺",3],
["Auckland","New Zealand","Pacific/Auckland","🇳🇿",3],["Wellington","New Zealand","Pacific/Auckland","🇳🇿",3],
];
const CITIES = RAW.map(r=>({c:r[0],n:r[1],tz:r[2],f:r[3],m:r[4]}));

// ────────────────────────────────────────────────────────────────
//  PRAYER META
// ────────────────────────────────────────────────────────────────
const PRAYER_META = {
  Imsak:   {label:"Imsak",   arabic:"إِمْسَاك",  icon:"🌙"},
  Fajr:    {label:"Subuh",   arabic:"الفَجْر",   icon:"🌅"},
  Sunrise: {label:"Terbit",  arabic:"الشُّرُوق",  icon:"☀️"},
  Dhuhr:   {label:"Dzuhur",  arabic:"الظُّهْر",   icon:"🌤"},
  Asr:     {label:"Ashar",   arabic:"العَصْر",    icon:"🌇"},
  Maghrib: {label:"Maghrib", arabic:"المَغْرِب",   icon:"🌆"},
  Isha:    {label:"Isya",    arabic:"العِشَاء",    icon:"🌃"},
};
const SHALAT_KEYS = ['Imsak','Fajr','Dhuhr','Asr','Maghrib','Isha'];

let currentCity="Jakarta", currentCountry="Indonesia", currentTZ="Asia/Jakarta";
let countdownInterval=null, kbdIdx=-1;

// ────────────────────────────────────────────────────────────────
//  BUILD ANALOG FACE
// ────────────────────────────────────────────────────────────────
(function(){
  const face=document.getElementById('ws-clock-face');
  const CX=105,CY=105;
  for(let i=0;i<60;i++){
    const maj=i%5===0, el=document.createElement('div');
    el.className='tick '+(maj?'tick-major':'tick-minor');
    const ang=i*6, rad=(ang-90)*Math.PI/180, r=maj?92:93;
    el.style.left=CX+r*Math.cos(rad)+'px'; el.style.top=CY+r*Math.sin(rad)+'px';
    el.style.transform=`rotate(${ang}deg)`; face.insertBefore(el,face.firstChild);
  }
  for(let i=1;i<=12;i++){
    const el=document.createElement('div'); el.className='num'; el.textContent=i;
    const ang=(i*30-90)*Math.PI/180;
    el.style.left=CX+80*Math.cos(ang)+'px'; el.style.top=CY+80*Math.sin(ang)+'px';
    face.insertBefore(el,face.firstChild);
  }
})();

// ────────────────────────────────────────────────────────────────
//  TIMEZONE HELPERS
// ────────────────────────────────────────────────────────────────
function getTimeInTZ(tz){
  const now=new Date();
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(now);
  let h=0,m=0,s=0;
  parts.forEach(p=>{if(p.type==='hour')h=parseInt(p.value);if(p.type==='minute')m=parseInt(p.value);if(p.type==='second')s=parseInt(p.value);});
  if(h===24)h=0; return{h,m,s};
}
function getDateInTZ(tz){ return new Intl.DateTimeFormat('id-ID',{timeZone:tz,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date()); }
function getTZOffset(tz){
  try{
    const now=new Date();
    const u=new Date(now.toLocaleString('en-US',{timeZone:'UTC'}));
    const l=new Date(now.toLocaleString('en-US',{timeZone:tz}));
    const d=(l-u)/60000, sg=d>=0?'+':'-', a=Math.abs(d);
    return `UTC${sg}${String(Math.floor(a/60)).padStart(2,'0')}:${String(a%60).padStart(2,'0')}`;
  }catch{return 'UTC';}
}

// ────────────────────────────────────────────────────────────────
//  CLOCK TICK
// ────────────────────────────────────────────────────────────────
function updateClock(){
  const {h,m,s}=getTimeInTZ(currentTZ);
  const sD=s/60*360, mD=(m+s/60)/60*360, hD=((h%12)+m/60)/12*360;
  document.getElementById('ws-hour-hand').style.transform=`rotate(${hD}deg)`;
  document.getElementById('ws-minute-hand').style.transform=`rotate(${mD}deg)`;
  document.getElementById('ws-second-hand').style.transform=`rotate(${sD}deg)`;
  document.getElementById('ws-second-tail').style.transform=`rotate(${sD}deg)`;
  document.getElementById('ws-clock-display').textContent=`${pad(h%12||12)}:${pad(m)}:${pad(s)}`;
  document.getElementById('ws-digital-ampm').textContent=h>=12?'PM':'AM';
  document.getElementById('ws-gregorian-date').textContent=getDateInTZ(currentTZ);
  document.getElementById('ws-tz-label').textContent=getTZOffset(currentTZ);
}
function pad(n){return String(n).padStart(2,'0');}

// ────────────────────────────────────────────────────────────────
//  HIJRI
// ────────────────────────────────────────────────────────────────
function toHijri(d){
  const jd2=Math.floor((14+d.getMonth()+1)/12),y=d.getFullYear()+4800-jd2,m2=d.getMonth()+1+12*jd2-3;
  let jdn=d.getDate()+Math.floor((153*m2+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045;
  let l=jdn-1948440+10632,n=Math.floor((l-1)/10631);
  l=l-10631*n+354;
  let j=Math.floor((10985-l)/5316)*Math.floor((50*l)/17719)+Math.floor(l/5670)*Math.floor((43*l)/15238);
  l=l-Math.floor((30-j)/15)*Math.floor((17719*j)/50)-Math.floor(j/16)*Math.floor((15238*j)/43)+29;
  let mo=Math.floor((24*(l-1))/709),day=l-Math.floor((709*mo)/24),yr=30*n+j-30;
  const nm=["Muharram","Safar","Rabi'ul Awal","Rabi'ul Akhir","Jumadil Awal","Jumadil Akhir","Rajab","Sya'ban","Ramadhan","Syawal","Dzulqaidah","Dzulhijjah"];
  return`${day} ${nm[mo-1]} ${yr} H`;
}

// ────────────────────────────────────────────────────────────────
//  YEAR PROGRESS  (replaces progress.php)
// ────────────────────────────────────────────────────────────────
const ID_MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const ID_DAYS   = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

function calcYearProgress(){
  const now      = new Date();
  const yr       = now.getFullYear();
  const nextYr   = yr + 1;
  const startOfYear = new Date(yr,0,1,0,0,0,0);
  const startOfNext = new Date(nextYr,0,1,0,0,0,0);
  const totalMs  = startOfNext - startOfYear;
  const passedMs = now - startOfYear;
  const remMs    = startOfNext - now;
  const pct      = (passedMs / totalMs) * 100;
  const passedDays    = Math.floor(passedMs  / 86400000);
  const remainingDays = Math.floor(remMs     / 86400000);
  // New year label
  const nyDate    = startOfNext;
  const nyLabel   = `${ID_DAYS[nyDate.getDay()]}, ${nyDate.getDate()} ${ID_MONTHS[nyDate.getMonth()]} ${nextYr}`;
  // Detail breakdowns (from now)
  const passedSec = Math.floor(passedMs / 1000);
  const detail = {
    jam:    Math.floor(passedSec / 3600),
    menit:  Math.floor(passedSec / 60),
    detik:  passedSec,
    minggu: Math.floor(passedDays / 7),
    bulan:  now.getMonth() + (now.getDate() > 1 ? 1 : 0),
  };
  return { yr, nextYr, pct, passedDays, remainingDays, nyLabel, detail, pctDisplay: pct.toFixed(8) };
}

function renderYearProgress(){
  const d = calcYearProgress();
  $('#ws-yp-current-year').text(d.yr);
  $('#ws-yp-next-year').text(d.nextYr);
  $('#ws-yp-newyear-date').text(d.nyLabel);
  const pctBar = parseFloat(d.pct.toFixed(2));
  $('#ws-yp-big-percent').text(pctBar.toFixed(2) + '%');
  $('#ws-yp-bar').css('width', Math.min(100, d.pct) + '%');
  $('#ws-yp-bar-right').text(`31 Des ${d.yr}`);
  $('#ws-yp-progress-pct').text(d.pct.toFixed(2) + '%');
  $('#ws-yp-passed').html(`${d.passedDays} <span class="unit">hari</span>`);
  $('#ws-yp-remaining').html(`${d.remainingDays} <span class="unit">hari</span>`);

  // Detail grid
  const items = [
    {label:'Minggu berlalu',  val:d.detail.minggu, unit:'mgg',  color:'var(--gold-light)'},
    {label:'Jam berlalu',     val:d.detail.jam,    unit:'jam',  color:'var(--teal)'},
    {label:'Menit berlalu',   val:d.detail.menit,  unit:'mnt',  color:'#f97316'},
    {label:'Detik berlalu',   val:d.detail.detik,  unit:'dtk',  color:'#fb7185'},
    {label:'Bulan berlalu',   val:d.detail.bulan,  unit:'bln',  color:'#a78bfa'},
    {label:'Hari dalam tahun',val:d.passedDays+d.remainingDays, unit:'hari',color:'rgba(245,230,184,.6)'},
  ];
  let html='';
  items.forEach(it=>{
    html+=`<div class="stat-card" style="border-color:rgba(201,168,76,.12);">
      <dt style="font-size:.65rem;">${it.label}</dt>
      <dd style="font-family:'Space Mono',monospace;font-size:1.35rem;font-weight:700;color:${it.color};">
        ${it.val.toLocaleString('id-ID')} <span class="unit">${it.unit}</span>
      </dd>
    </div>`;
  });
  $('#ws-yp-detail-grid').html(html);
}

// ────────────────────────────────────────────────────────────────
//  PRAYER — set city / fetch
// ────────────────────────────────────────────────────────────────
function setCity(city,country,tz,method){
  currentCity=city; currentCountry=country; currentTZ=tz||'Asia/Jakarta';
  document.getElementById('ws-current-location-label').textContent=`${city}, ${country}`;
  updateClock();
  $('#ws-method-select').val(method||11);
  fetchPrayerTimes(city,country,method||11);
}

function fetchPrayerTimes(city,country,method){
  $('#ws-loading-state').show(); $('#ws-prayer-content').addClass('hidden');
  $.ajax({
    url:`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`,
    success(res){
      if(res.code===200&&res.data){
        renderPrayerTimes(res.data);
        if(res.data.date?.hijri){const h=res.data.date.hijri;$('#ws-hijri-date').text(`${h.day} ${h.month.en} ${h.year} H`);}
        else $('#ws-hijri-date').text(toHijri(new Date()));
        showToast(`✓ ${city}, ${country}`);
      } else { showToast('Kota tidak ditemukan di API shalat','error'); $('#ws-loading-state').hide(); }
    },
    error(){ showToast('Gagal memuat. Cek koneksi.','error'); $('#ws-loading-state').hide(); }
  });
}

function renderPrayerTimes(data){
  const T=data.timings;
  const ALL=['Imsak','Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
  const {h,m}=getTimeInTZ(currentTZ);
  const nowM=h*60+m;
  const pM={};
  ALL.forEach(p=>{
    if(T[p]){
      const clean=T[p].replace(/\s*\(.*\)/,'').trim();
      const[a,b]=clean.split(':').map(Number);
      pM[p]=a*60+b;
    }
  });
  let active=null, next=null, nextT=null, prevT=null;
  if(nowM < pM[SHALAT_KEYS[0]]){
    next=SHALAT_KEYS[0]; nextT=pM[SHALAT_KEYS[0]];
    prevT=(pM['Isha']||pM[SHALAT_KEYS[SHALAT_KEYS.length-1]])-1440;
  } else {
    for(let i=0;i<SHALAT_KEYS.length;i++){
      const thisPM=pM[SHALAT_KEYS[i]];
      const nextPM=(i+1<SHALAT_KEYS.length)?pM[SHALAT_KEYS[i+1]]:pM[SHALAT_KEYS[0]]+1440;
      if(nowM>=thisPM&&nowM<nextPM){
        active=SHALAT_KEYS[i]; prevT=thisPM;
        if(i+1<SHALAT_KEYS.length){next=SHALAT_KEYS[i+1];nextT=pM[SHALAT_KEYS[i+1]];}
        else{next=SHALAT_KEYS[0];nextT=pM[SHALAT_KEYS[0]]+1440;}
        break;
      }
    }
  }
  if(!next){next=SHALAT_KEYS[0];nextT=pM[SHALAT_KEYS[0]];prevT=0;}
  let cards='';
  ALL.forEach(p=>{
    if(!T[p])return; const mt=PRAYER_META[p]; const isA=p===active;
    cards+=`<div class="prayer-card rounded-xl p-4 ${isA?'active-prayer':''}">
      <div class="text-2xl mb-1">${mt.icon}</div>
      <div class="arabic-text" style="font-size:.66rem;color:rgba(245,230,184,.55);direction:rtl;margin-bottom:4px;">${mt.arabic}</div>
      <div style="font-family:'Lora',serif;font-weight:600;color:var(--gold-pale);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;">${mt.label}</div>
      <div style="font-family:'Cinzel',serif;font-weight:700;font-size:1.2rem;color:${isA?'var(--gold-light)':'rgba(245,230,184,.9)'};">${fmt(T[p])}</div>
      ${isA?'<div style="margin-top:6px;"><span style="font-size:.62rem;padding:2px 8px;border-radius:999px;background:rgba(201,168,76,.18);color:var(--gold-light);">▸ Sekarang</span></div>':''}
    </div>`;
  });
  $('#ws-prayers-grid').html(cards);
  const mt=PRAYER_META[next];
  $('#ws-next-prayer-name').html(`${mt.icon} ${mt.label} <span class="arabic-text" style="font-size:.88rem;font-weight:400;">(${mt.arabic})</span>`);
  startCountdown(nextT,prevT);
  $('#ws-loading-state').hide(); $('#ws-prayer-content').removeClass('hidden');
}
function fmt(t){if(!t)return'--:--';const clean=t.replace(/\s*\(.*\)/,'').trim();const[a,b]=clean.split(':');return`${pad(a)}:${pad(b)}`;}

function startCountdown(tgt,prevT){
  if(countdownInterval)clearInterval(countdownInterval);
  const totalSpan=tgt-prevT;
  function upd(){
    const{h,m,s}=getTimeInTZ(currentTZ);
    const nowSec=h*3600+m*60+s, tgtSec=tgt*60;
    let diffSec=tgtSec-nowSec;
    if(diffSec<0)diffSec+=86400;
    const hh=Math.floor(diffSec/3600),mm=Math.floor((diffSec%3600)/60),ss=diffSec%60;
    $('#ws-next-prayer-countdown').text(`${pad(hh)}:${pad(mm)}:${pad(ss)}`);
    const elapsed=(totalSpan*60)-diffSec;
    const pct=totalSpan>0?Math.min(100,Math.max(0,(elapsed/(totalSpan*60))*100)):0;
    $('#ws-countdown-bar').css('width',pct+'%');
  }
  upd(); countdownInterval=setInterval(upd,1000);
}

// ────────────────────────────────────────────────────────────────
//  SEARCH
// ────────────────────────────────────────────────────────────────
let searchTimer=null;
function scoreSearch(q){
  const ql=q.toLowerCase(), out=[];
  CITIES.forEach(city=>{
    const cl=city.c.toLowerCase(),nl=city.n.toLowerCase();
    let sc=0;
    if(cl===ql)sc=100; else if(cl.startsWith(ql))sc=85;
    else if(cl.includes(ql))sc=65; else if(nl.startsWith(ql))sc=45;
    else if(nl.includes(ql))sc=25;
    if(sc>0)out.push({...city,sc});
  });
  return out.sort((a,b)=>b.sc-a.sc||a.c.localeCompare(b.c)).slice(0,14);
}
function renderDropdown(results){
  if(!results.length){$('#ws-city-dropdown').addClass('hidden').empty();return;}
  let html='';
  results.forEach((c,i)=>{
    html+=`<div class="dropdown-item" data-idx="${i}" data-city="${c.c}" data-country="${c.n}" data-tz="${c.tz}" data-method="${c.m}">
      <div class="d-city">${c.f} ${c.c}</div>
      <div class="d-meta">${c.n} &nbsp;·&nbsp; <span class="d-tz">${getTZOffset(c.tz)}</span></div>
    </div>`;
  });
  html+=`<div class="d-count">${results.length} dari ${CITIES.length}+ kota</div>`;
  $('#ws-city-dropdown').html(html).removeClass('hidden');
  kbdIdx=-1;
}

$('#ws-city-search').on('input',function(){
  clearTimeout(searchTimer);
  const q=$(this).val().trim();
  $('#ws-clear-btn').toggleClass('hidden',q.length===0);
  if(q.length<2){$('#ws-city-dropdown').addClass('hidden').empty();return;}
  searchTimer=setTimeout(()=>renderDropdown(scoreSearch(q)),100);
});
$('#ws-clear-btn').on('click',function(){$('#ws-city-search').val('').trigger('input').focus();$(this).addClass('hidden');});
$('#ws-city-search').on('keydown',function(e){
  const items=$('#ws-city-dropdown .dropdown-item');
  if(e.key==='ArrowDown'){e.preventDefault();kbdIdx=Math.min(kbdIdx+1,items.length-1);items.removeClass('kbd-focus').eq(kbdIdx).addClass('kbd-focus');}
  else if(e.key==='ArrowUp'){e.preventDefault();kbdIdx=Math.max(kbdIdx-1,0);items.removeClass('kbd-focus').eq(kbdIdx).addClass('kbd-focus');}
  else if(e.key==='Enter'){e.preventDefault();const t=kbdIdx>=0?items.eq(kbdIdx):items.eq(0);if(t.length)t.trigger('click');}
  else if(e.key==='Escape'){$('#ws-city-dropdown').addClass('hidden');kbdIdx=-1;}
});
$(document).on('click','.dropdown-item',function(){
  const city=$(this).data('city'),country=$(this).data('country'),tz=$(this).data('tz')||'Asia/Jakarta',method=parseInt($(this).data('method'))||11;
  $('#ws-city-search').val(`${city}, ${country}`);$('#ws-clear-btn').removeClass('hidden');
  $('#ws-city-dropdown').addClass('hidden');kbdIdx=-1;
  setCity(city,country,tz,method);
});
$(document).on('click',function(e){
  if(!$(e.target).closest('#ws-city-search,#ws-city-dropdown,#ws-clear-btn').length){$('#ws-city-dropdown').addClass('hidden');kbdIdx=-1;}
});
$('#ws-search-btn').on('click',function(){
  const q=$('#ws-city-search').val().trim();
  if(!q)return;
  const r=scoreSearch(q);
  if(r.length){const c=r[0];$('#ws-city-search').val(`${c.c}, ${c.n}`);$('#ws-clear-btn').removeClass('hidden');setCity(c.c,c.n,c.tz,c.m);}
  else{const p=q.split(',').map(s=>s.trim());setCity(p[0],p[1]||currentCountry,currentTZ,parseInt($('#ws-method-select').val()));}
  $('#ws-city-dropdown').addClass('hidden');
});
$('#ws-method-select').on('change',function(){fetchPrayerTimes(currentCity,currentCountry,parseInt($(this).val()));});

// ────────────────────────────────────────────────────────────────
//  NAV TABS
// ────────────────────────────────────────────────────────────────
$('.nav-tab').on('click',function(){
  const tab=$(this).data('tab');
  $('.nav-tab').removeClass('active');
  $(this).addClass('active');
  $('.section-panel').removeClass('active');
  $(`#tab-${tab}`).addClass('active');
  if(tab==='progress') renderYearProgress();
});

// ────────────────────────────────────────────────────────────────
//  TOAST
// ────────────────────────────────────────────────────────────────
function showToast(msg,type='success'){
  const s=type==='error'?'background:rgba(190,45,45,.97);color:#fff':'background:rgba(201,168,76,.95);color:#0A0E1A';
  $('#ws-toast').attr('style',s+';min-width:160px;text-align:center;position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:9px 20px;border-radius:12px;font-family:Lora,serif;font-weight:600;font-size:.82rem;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.5);').text(msg).addClass('show');
  setTimeout(()=>$('#ws-toast').removeClass('show'),3000);
}

// ────────────────────────────────────────────────────────────────
//  GEOLOCATION
// ────────────────────────────────────────────────────────────────
function tryGeolocation(){
  if(!navigator.geolocation){loadDefault();return;}
  navigator.geolocation.getCurrentPosition(pos=>{
    const{latitude:lat,longitude:lon}=pos.coords;
    $.ajax({
      url:`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=11`,
      success(res){
        if(res.code===200){
          $.ajax({
            url:`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
            headers:{'Accept-Language':'id'},
            success(geo){
              const raw=geo.address.city||geo.address.town||geo.address.village||geo.address.county||'Kota Anda';
              const country=geo.address.country||'';
              const match=CITIES.find(c=>c.c.toLowerCase()===raw.toLowerCase())
                ||CITIES.find(c=>raw.toLowerCase().includes(c.c.toLowerCase()))
                ||CITIES.find(c=>c.c.toLowerCase().includes(raw.toLowerCase().split(' ')[0]));
              currentTZ=match?match.tz:(Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC');
              currentCity=raw; currentCountry=country;
              $('#ws-city-search').val(`${raw}, ${country}`);$('#ws-clear-btn').removeClass('hidden');
              $('#ws-current-location-label').text(`📍 ${raw}, ${country}`);
              if(match)$('#ws-method-select').val(match.m);
              renderPrayerTimes(res.data);
              if(res.data.date?.hijri){const h=res.data.date.hijri;$('#ws-hijri-date').text(`${h.day} ${h.month.en} ${h.year} H`);}
              else $('#ws-hijri-date').text(toHijri(new Date()));
              showToast(`📍 ${raw}`);
            },
            error(){currentTZ=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';renderPrayerTimes(res.data);}
          });
        }else loadDefault();
      },error(){loadDefault();}
    });
  },()=>loadDefault());
}

function loadDefault(){
  $('#ws-hijri-date').text(toHijri(new Date()));
  $('#ws-current-location-label').text('Jakarta, Indonesia');
  setCity('Jakarta','Indonesia','Asia/Jakarta',11);
}

// ────────────────────────────────────────────────────────────────
//  INIT
// ────────────────────────────────────────────────────────────────
$(document).ready(function(){
  $('#ws-hijri-date').text(toHijri(new Date()));
  updateClock();
  setInterval(updateClock,1000);
  // Year progress updates every second
  setInterval(()=>{
    if($('#ws-tab-progress').hasClass('active')) renderYearProgress();
  },1000);
  tryGeolocation();
});
};
window.__islInit['zakat']=function(){
(function(){
  'use strict';
  var $=function(s){return document.querySelector(s)};
  var tabsDef=[['mal','Mal'],['income','Penghasilan'],['goldz','Emas/Perak'],['trade','Dagang'],['fitrah','Fitrah']];
  var cur='mal';
  var tb=$('#zk-tabs');
  tabsDef.forEach(function(t){
    var b=document.createElement('button');b.className='tab';b.textContent=t[1];b.setAttribute('aria-selected',t[0]===cur?'true':'false');
    b.addEventListener('click',function(){cur=t[0];document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected','false')});b.setAttribute('aria-selected','true');document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('on')});$('#'+t[0]).classList.add('on');calc()});
    tb.appendChild(b);
  });
  function rp(n){return 'Rp '+Math.round(n).toLocaleString('id-ID')}
  function goldVal(){return parseFloat($('#zk-gold').value)||0}
  function nisab(){return 85*goldVal()}
  function sumGroup(g){var t=0;document.querySelectorAll('.z[data-g="'+g+'"]').forEach(function(i){var v=parseFloat(i.value)||0;t+=i.classList.contains('neg')?-v:v});return t}
  function out(amount,base,wajib,extra){
    var html='';
    if(wajib){html+='<div class="amt">'+rp(amount)+'</div><div class="note"><span class="wajib">Wajib zakat ✓</span> — '+extra+'</div>';}
    else{html+='<div class="amt" style="color:#8fa1b5">'+rp(amount)+'</div><div class="note"><span class="belum">Belum wajib</span> — '+extra+'</div>';}
    $('#zk-res').innerHTML=html;
  }
  function calc(){
    var nis=nisab();
    if(cur==='mal'){
      var base=sumGroup('mal');var z=base>=nis?base*0.025:0;
      out(z,base,base>=nis,'Harta bersih '+rp(base)+' · nisab '+rp(nis));
    }else if(cur==='income'){
      var m=(parseFloat($('#zk-inc-month').value)||0)+(parseFloat($('#zk-inc-extra').value)||0)-(parseFloat($('#zk-inc-need').value)||0);
      var yr=m*12;var wajib=yr>=nis;var z=wajib&&m>0?m*0.025:0;
      out(z,m,wajib,'Zakat per bulan. Setahun '+rp(yr>0?yr:0)+' · nisab '+rp(nis));
    }else if(cur==='goldz'){
      var gg=parseFloat($('#zk-g-gold').value)||0,gs=parseFloat($('#zk-g-silver').value)||0,sp=parseFloat($('#zk-g-sprice').value)||0;
      var wajib=gg>=85||gs>=595;var val=gg*goldVal()+gs*sp;var z=wajib?val*0.025:0;
      out(z,val,wajib,'Nilai '+rp(val)+' · nisab emas 85g / perak 595g');
    }else if(cur==='trade'){
      var base=sumGroup('trade');var z=base>=nis?base*0.025:0;
      out(z,base,base>=nis,'Aset usaha bersih '+rp(base)+' · nisab '+rp(nis));
    }else if(cur==='fitrah'){
      var souls=Math.max(0,parseInt($('#zk-f-souls').value)||0);var perKg=parseFloat($('#zk-rice').value)||0;
      var total=souls*2.5*perKg;
      $('#zk-res').innerHTML='<div class="amt">'+rp(total)+'</div><div class="note">'+souls+' jiwa × 2,5 kg beras × '+rp(perKg)+'/kg ≈ <b>'+(souls*2.5)+' kg</b> beras</div>';
    }
    $('#zk-hint').textContent='Perhitungan mengikuti kadar 2,5% dan nisab 85 gram emas (BAZNAS). Angka bersifat estimasi — untuk kepastian, rujuk lembaga amil zakat resmi.';
  }
  document.querySelectorAll('input').forEach(function(i){i.addEventListener('input',calc)});
  calc();
})();
};
</script>
<script>
$(function(){var _o=window.switchTab,done={};window.switchTab=function(t){_o(t);if(!done[t]&&window.__islInit[t]){done[t]=true;try{window.__islInit[t]();}catch(e){console.error('init '+t,e);}}};});
</script>
</body>
</html>