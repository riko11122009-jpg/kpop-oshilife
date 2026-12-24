// K-POP OSHI LIFE フロントエンド（単一ページ、推し活特化）
export const PAGE_HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>K-POP OSHI LIFE | 推し活ぜんぶ入り</title>
<link rel="preconnect" href="https://cdn-images.dzcdn.net" crossorigin>
<link rel="preconnect" href="https://i.ytimg.com">
<link rel="preconnect" href="https://i.pinimg.com">
<link rel="dns-prefetch" href="https://th.bing.com">
<meta name="description" content="推しページ、相性診断、トレカ交換、カウントダウンなど、K-POP推し活がぜんぶ入ったファンメイドサイトです。">
<style>
:root{
  --ink:#2a2036; --muted:#8a7f99; --line:#ece4f5;
  --violet:#8b5cf6; --pink:#f472b6; --peach:#ffb59e;
  --grad:linear-gradient(100deg,#8b5cf6,#ec4899 60%,#fb923c);
  --warn:#b45309; --danger:#e11d63;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;overflow-x:hidden}
body{
  font-family:-apple-system,BlinkMacSystemFont,"Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;
  background:
    radial-gradient(rgba(255,255,255,.55) 1.6px, transparent 1.7px),
    linear-gradient(180deg,#bfe3f7 0%,#fde7f1 55%,#fff7fb 100%);
  background-size:14px 14px,100% 100%;
  color:var(--ink); min-height:100dvh; -webkit-font-smoothing:antialiased;
}
.wrap{max-width:560px;margin:0 auto;padding:0 14px 48px;position:relative}
.deco{position:absolute;pointer-events:none;z-index:5;line-height:1}
.tape{position:absolute;z-index:6;width:92px;height:24px;background:rgba(255,240,170,.82);border-left:2px dashed rgba(180,150,60,.35);border-right:2px dashed rgba(180,150,60,.35);box-shadow:0 3px 8px rgba(120,90,40,.15);pointer-events:none}
header{text-align:center;padding:10px 0 4px}
.logo{font-size:27px;font-weight:800;letter-spacing:.14em;line-height:1.2}
.logo .pink{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:var(--muted);font-size:12.5px;letter-spacing:.08em;margin-top:8px}
.stats{display:flex;gap:8px;justify-content:center;margin:16px 0 2px;flex-wrap:wrap}
.pill{background:rgba(255,255,255,.72);border:1px solid var(--line);border-radius:999px;
  padding:6px 14px;font-size:12.5px;color:var(--muted);backdrop-filter:blur(8px)}
.pill b{color:var(--ink);font-weight:800}
.card{background:rgba(255,255,255,.86);border:1px solid rgba(255,255,255,.9);border-radius:26px;
  padding:24px 22px;margin-top:16px;box-shadow:0 24px 50px rgba(120,80,180,.14);backdrop-filter:blur(14px)}
label{display:block;font-size:12px;color:var(--muted);margin:18px 0 8px;font-weight:700;letter-spacing:.06em}
label:first-child{margin-top:0}
input[type=text],select,textarea{
  width:100%;padding:14px 16px;border-radius:16px;border:1.5px solid var(--line);
  background:#fff;color:var(--ink);font-size:16px;outline:none;transition:border-color .15s, box-shadow .15s;
}
input[type=text]::placeholder,textarea::placeholder{color:#c4b8d4}
input[type=text]:focus,select:focus,textarea:focus{border-color:#d8b4fe;box-shadow:0 0 0 4px rgba(216,180,254,.25)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1.5px solid var(--line);background:#fff;color:var(--ink);
  padding:9px 16px;border-radius:999px;font-size:14px;cursor:pointer;transition:all .15s}
.chip[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff;font-weight:700}
.rules{background:#faf6ff;border:1px solid var(--line);border-radius:18px;padding:14px 16px;
  font-size:12.5px;line-height:1.8;color:var(--muted);margin-top:20px}
.rules b{color:var(--ink)}
.agree{display:flex;gap:10px;align-items:flex-start;margin-top:16px;font-size:14px;line-height:1.6;cursor:pointer;color:var(--ink)}
.agree input{width:20px;height:20px;margin-top:2px;accent-color:#ec4899;flex:none}
.btn{display:block;width:100%;border:0;border-radius:999px;padding:17px;font-size:16px;font-weight:800;
  letter-spacing:.06em;cursor:pointer;color:#fff;background:var(--grad);margin-top:20px;
  box-shadow:0 14px 28px rgba(236,72,153,.32);transition:transform .12s, opacity .12s}
.btn:active{transform:scale(.985)}
.btn:disabled{opacity:.4;cursor:not-allowed;box-shadow:none}
.btn-sub{background:#fff;border:1.5px solid var(--line);color:var(--ink);font-size:14px;padding:14px;box-shadow:none}
.note{font-size:12px;color:var(--muted);text-align:center;margin-top:14px;line-height:1.7}
.hidden{display:none !important}
.track-art{width:56px;height:56px;border-radius:14px;flex:none;object-fit:cover;background:#f4eefc}
.track-meta{min-width:0;flex:1}
.track-title{font-weight:800;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.track-artist{color:var(--muted);font-size:12.5px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.track-btns{display:flex;gap:8px;margin-top:12px}
.track-btns button{flex:1;border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;padding:10px 4px;font-size:13px;font-weight:800;cursor:pointer}
.track-btns button.playing{background:var(--ink);color:#fff;border-color:var(--ink)}
.track-btns button.selected{border-color:#ec4899;color:#ec4899}
.track-row{display:flex;gap:12px;align-items:center}
.track-art{width:56px;height:56px;border-radius:14px;flex:none;object-fit:cover;background:#f4eefc}
.track-meta{min-width:0;flex:1}
.track-title{font-weight:800;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.track-artist{color:var(--muted);font-size:12.5px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.track-btns{display:flex;gap:8px;margin-top:12px}
.track-btns button{flex:1;border:1.5px solid var(--line);background:#fff;color:var(--ink);
  border-radius:999px;padding:10px 4px;font-size:13px;font-weight:800;cursor:pointer}
.track-btns button.playing{background:var(--ink);color:#fff;border-color:var(--ink)}
.track-btns button.selected{border-color:#ec4899;color:#ec4899}
.music-search-row{display:flex;gap:9px;margin-top:6px}
.music-search-row input{flex:1}
.music-search-row button{flex:none;width:76px;border:0;border-radius:999px;color:#fff;
  font-weight:800;font-size:14px;cursor:pointer;background:var(--grad)}
.music-results{max-height:46dvh;overflow-y:auto;margin-top:14px;display:flex;flex-direction:column;gap:10px}
.music-item{display:flex;gap:12px;align-items:center;border:1px solid var(--line);
  border-radius:18px;padding:10px;background:#fff}
.music-item .track-btns{margin-top:8px}
.music-note{color:var(--muted);font-size:11px;line-height:1.7;margin-top:14px;text-align:center}
.music-empty{color:var(--muted);font-size:13px;text-align:center;padding:18px 0}
.track-yt{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin-top:12px;background:#000}
.yt-row{display:flex;gap:8px;margin-top:10px}
.yt-row input{flex:1;min-width:0;border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;font-size:14px;background:#fff}
.yt-row button{border:0;border-radius:14px;padding:0 16px;background:var(--ink);color:#fff;font-weight:700;font-size:13px;cursor:pointer;white-space:nowrap}
.modal-back{position:fixed;inset:0;background:rgba(42,32,54,.5);display:grid;place-items:center;padding:18px;z-index:20;backdrop-filter:blur(6px)}
.modal{background:#fff;border-radius:26px;padding:24px;max-width:440px;width:100%;box-shadow:0 30px 60px rgba(42,32,54,.25)}
.modal h2{margin:0 0 6px;font-size:18px}
.modal p{color:var(--muted);font-size:13.5px;line-height:1.7}
footer{text-align:center;color:var(--muted);font-size:11px;line-height:1.8;margin-top:24px;letter-spacing:.04em}
a{color:#ec4899}

  .home-tabs{display:flex;gap:6px;margin:14px 0}
  .home-tab{flex:1;text-align:center;padding:10px;border-radius:999px;background:#fff;font-size:13px;font-weight:700;color:#8b7bb8;border:1px solid #eadcf5;cursor:pointer}
  .home-tab.on{background:#2b2430;color:#fff;border-color:#2b2430}
  .oshi-switch{display:flex;gap:12px;overflow-x:auto;padding:4px 2px 12px}
  .oshi-sw{text-align:center;font-size:10px;font-weight:700;color:#8b7bb8;flex:none;width:62px;background:none;border:none;cursor:pointer;padding:0}
  .oshi-sw img{width:52px;height:52px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 4px;background:#f3e8ff}
  .oshi-sw.main img{box-shadow:0 0 0 3px #fff,0 0 0 5px #f472b6}
  .oshi-sw.main{color:#db2777}
  .oshi-sw small{display:block;font-size:9px;color:#f472b6}
  .oshi-add{display:flex;width:52px;height:52px;border-radius:50%;margin:0 auto 4px;align-items:center;justify-content:center;background:#fff;border:1.5px dashed #d8b4fe;color:#9333ea;font-size:20px}
  .oshi-hero{text-align:center}
  .oshi-hero img{width:88px;height:88px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #fff,0 0 0 5px #f9a8d4;background:#f3e8ff}
  .oshi-name{font-size:22px;font-weight:800;margin-top:8px}
  .oshi-sub{font-size:12px;color:#8b7bb8;margin-top:2px}
  .oshi-actions{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}
  .album-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .album-item{text-align:center;font-size:11px;font-weight:700;color:#6d5b96}
  .album-item img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block;margin-bottom:5px;background:#f3e8ff}
  .album-item small{display:block;color:#a08fc0;font-weight:500}
  .oshi-sec-title{font-size:13px;font-weight:800;color:#6d5b96;margin:18px 0 10px}
  .mv-row{display:flex;align-items:center;gap:11px;padding:9px 0;border-bottom:1px solid #f5eefb;font-size:13px;font-weight:600;cursor:pointer;background:none;border-left:none;border-right:none;border-top:none;width:100%;text-align:left;color:inherit}
  .mv-row img{width:72px;height:44px;border-radius:10px;object-fit:cover;flex:none;background:#f3e8ff}
  .mv-row small{display:block;color:#a08fc0;font-size:11px;margin-top:2px;font-weight:500}
  .artist-result{display:flex;align-items:center;gap:11px;width:100%;padding:10px;border:1px solid #f0e2f7;border-radius:14px;background:#fff;margin-bottom:8px;cursor:pointer;font-size:14px;font-weight:700;color:inherit;text-align:left}
  .artist-result img{width:44px;height:44px;border-radius:50%;object-fit:cover;background:#f3e8ff}
  .life-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:16px}
  .life-btn{border:1.5px solid var(--line);background:#fff;border-radius:18px;padding:14px 4px;font-size:12.5px;font-weight:800;color:var(--ink);cursor:pointer;line-height:1.5}
  .life-btn .ic{display:block;font-size:17px;color:#db2777;margin-bottom:2px}
  .life-btn.on{background:var(--ink);color:#fff;border-color:var(--ink)}
  .life-btn.on .ic{color:#f9a8d4}
  .life-item{background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:8px;font-size:13.5px;line-height:1.7}
  .life-item b{font-size:14px}
  .life-meta{color:var(--muted);font-size:12px}
  .life-row{display:flex;gap:8px;margin-top:10px}
  .life-row input{flex:1;min-width:0}
  .life-bar{height:10px;border-radius:999px;background:#f5eefb;overflow:hidden;margin-top:6px}
  .life-bar i{display:block;height:100%;background:var(--grad);border-radius:999px}
  .life-big{font-size:40px;font-weight:800;text-align:center;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
  .life-del{border:0;background:none;color:var(--danger);font-size:12px;font-weight:700;cursor:pointer;padding:0}

  .hero{text-align:center;padding:30px 22px 26px;border-radius:30px;margin-top:14px;color:#fff;
    background:linear-gradient(130deg,#a78bfa,#f472b6 60%,#fda4af);box-shadow:0 24px 48px rgba(236,72,153,.30)}
  .hero .h-sub{font-size:12px;letter-spacing:.22em;opacity:.92}
  .hero .h-title{font-size:27px;font-weight:800;line-height:1.45;margin-top:8px}
  .hero .h-desc{font-size:13px;line-height:1.8;opacity:.95;margin-top:8px}
  .hero .h-btn{display:inline-block;margin-top:16px;background:#fff;color:#db2777;border:0;border-radius:999px;
    padding:13px 30px;font-size:14.5px;font-weight:800;cursor:pointer;box-shadow:0 12px 24px rgba(120,40,90,.25)}
  .feat-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:14px}
  .feat{background:rgba(255,255,255,.9);border:1px solid #f3e8ff;border-radius:22px;padding:18px 16px;text-align:left;
    cursor:pointer;box-shadow:0 14px 30px rgba(120,80,180,.10);color:var(--ink)}
  .feat .ic{font-size:19px;color:#db2777}
  .feat b{display:block;font-size:15px;margin-top:6px}
  .feat small{display:block;color:var(--muted);font-size:11.5px;line-height:1.6;margin-top:3px}
  .sec-head{font-size:15px;font-weight:800;margin:24px 4px 4px}
  .sec-head span{color:#db2777}

  /* ===== OSHI LIFE archive layout ===== */
  .serif{font-family:Georgia,"Times New Roman",serif}
  .topbar{display:flex;justify-content:space-between;align-items:center;padding:14px 6px 10px;font-size:11px;letter-spacing:.28em;color:#5b4a7a;font-weight:700}
  .topbar .tb-icons{letter-spacing:.1em;font-size:14px;color:#e77aa2}
  .gradbar{background:linear-gradient(90deg,#e9b8f5,#a5b4fc 55%,#67e8f9);border-radius:6px 26px 26px 6px;
    padding:14px 16px;display:flex;align-items:center;gap:10px;box-shadow:0 14px 30px rgba(120,140,220,.25);
    transform:rotate(-1.2deg);margin:2px -10px 0;position:relative;z-index:4;border:2px solid #fff}
  .gradbar:after{content:"★";position:absolute;right:8px;top:-16px;font-size:30px;color:#ff8fb8;text-shadow:2px 2px 0 #fff;transform:rotate(18deg)}
  .gradbar .datepill{background:#fff;border-radius:999px;padding:5px 12px;font-size:10px;letter-spacing:.18em;color:#7c6aa8;flex:none}
  .gradbar .gb-title{color:#fff;font-family:Georgia,serif;letter-spacing:.22em;font-size:13px;font-weight:700;text-shadow:0 1px 6px rgba(90,70,160,.35)}
  .cover{position:relative;margin-top:22px;border-radius:28px;overflow:visible;background:#fff;box-shadow:0 22px 44px rgba(90,110,190,.20);transform:rotate(-.6deg)}
  .cover:before{content:"";position:absolute;z-index:7;left:50%;top:-14px;width:110px;height:26px;transform:translateX(-50%) rotate(-4deg);
    background:rgba(255,214,232,.85);border-left:2px dashed rgba(220,120,170,.4);border-right:2px dashed rgba(220,120,170,.4)}
  .cover-img{height:210px;border-radius:28px 28px 0 0;overflow:hidden;transform:scale(1.03) rotate(.4deg);background:linear-gradient(130deg,#fde7f1,#e8e4f5 55%,#d8f3fb);background-size:cover;background-position:50% 20%;position:relative}
  .cover-img:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(255,255,255,.75))}
  .cover-sticker{position:absolute;z-index:2;background:#fff;border-radius:999px;padding:6px 16px;color:#e77aa2;
    font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:13px;box-shadow:0 6px 16px rgba(220,120,170,.30)}
  .cover-sticker.cs1{left:50%;top:16px;transform:translateX(-50%) rotate(-3deg);font-size:15px;border:2px solid #f9d5e5}
  .cover-sticker.cs2{right:-8px;bottom:64px;transform:rotate(7deg);background:#2b2430;color:#fff;font-family:inherit;font-style:normal;font-size:11px}
  .cover-sticker.cs3{left:-8px;top:74px;transform:rotate(-9deg);background:#ffe08a;color:#2b2430;font-family:inherit;font-style:normal;font-size:11px;border:1.5px solid #2b2430}
  .cover-star{position:absolute;z-index:2;color:#ff8fb8;text-shadow:2px 2px 0 #fff}
  .cover-body{padding:0 18px 18px;position:relative}
  .prof-row{display:flex;gap:14px;align-items:flex-end;margin-top:-68px;position:relative;z-index:8}
  .avatar{width:112px;height:112px;border-radius:50%;flex:none;object-fit:cover;background:linear-gradient(135deg,#fbcfe8,#ddd6fe);
    border:6px dotted #fff;box-shadow:0 0 0 3px #f9a8d4,0 16px 30px rgba(220,120,170,.35);transform:rotate(-4deg);margin-left:-8px}
  .prof-name{display:inline-block;background:#fff;padding:2px 10px;border-radius:999px;transform:rotate(-1deg);box-shadow:0 6px 14px rgba(220,120,170,.18);font-size:21px;font-weight:800;color:#3d2f52;line-height:1.25}
  .prof-name small{font-size:12px;color:#a08fc0;font-weight:600}
  .prof-sub{font-size:11.5px;color:#a08fc0;margin-top:3px}
  .prof-flowers{color:#f9a8d4;letter-spacing:.5em;font-size:12px;margin-top:5px}
  .prof-actions{display:flex;gap:8px;margin-top:16px;position:relative;z-index:8}
  .prof-actions .pa-main{transform:rotate(-1deg)}
  .prof-actions .pa-sub{transform:rotate(2deg)}
  .prof-actions .pa-main{flex:1;background:linear-gradient(90deg,#f472b6,#ec4899);color:#fff;border:0;border-radius:12px;
    padding:12px;font-size:13.5px;font-weight:800;cursor:pointer;box-shadow:0 10px 20px rgba(236,72,153,.30)}
  .prof-actions .pa-sub{background:#f3f4f6;color:#5b4a7a;border:0;border-radius:12px;padding:12px 16px;font-size:13px;font-weight:700;cursor:pointer}
  .poster-title{margin:-6px -6px 0;text-align:center;font-weight:900;font-size:clamp(38px,11vw,54px);letter-spacing:.01em;color:#ff7eb0;position:relative;z-index:9;
    -webkit-text-stroke:2px #2b2430;text-shadow:4px 4px 0 #bfe3f7,8px 8px 0 rgba(43,36,48,.85);transform:rotate(-3deg);line-height:1.05}
  .poster-title .pt-star{color:#ffe08a;-webkit-text-stroke:1.5px #2b2430;font-size:.55em;vertical-align:top}
  .poster-sub{position:relative;z-index:9;background:#fff;display:table;margin-left:auto;margin-right:auto;padding:3px 14px;border-radius:999px;transform:rotate(1deg);text-align:center;font-family:Georgia,serif;font-style:italic;color:#7c6aa8;font-size:12.5px;margin-top:8px}
  .home-tabs{background:rgba(255,255,255,.92);border-radius:18px;padding:6px;box-shadow:0 12px 26px rgba(90,110,190,.16);margin:18px 0 0}
  .home-tab{background:transparent;border:0;color:#8b7bb8;border-radius:13px}
  .home-tab.on{background:linear-gradient(90deg,#f9a8d4,#a5b4fc);color:#fff;border:0}
  .sheet{background:#fff;border-radius:28px;padding:22px 18px;margin-top:22px;box-shadow:0 20px 40px rgba(90,110,190,.15);position:relative;overflow:visible}
  .sheet:before{content:"";position:absolute;z-index:6;left:26px;top:-12px;width:84px;height:22px;transform:rotate(-5deg);
    background:rgba(184,241,255,.85);border-left:2px dashed rgba(90,160,190,.4);border-right:2px dashed rgba(90,160,190,.4)}
  .sheet:nth-of-type(2){transform:rotate(.4deg)}
  .sheet-head{display:flex;align-items:center;gap:8px;font-family:Georgia,serif;letter-spacing:.24em;font-size:11.5px;color:#8b7bb8;font-weight:700}
  .sheet-head .dots{color:#a78bfa;letter-spacing:.15em}
  .sheet-head .sp{flex:1}
  .sheet-head .hearts{color:#f9a8d4;letter-spacing:.2em}
  .intro-grid{display:grid;grid-template-columns:1fr 1.35fr;gap:14px;margin-top:14px}
  .intro-card{background:#fffafd;border:1.5px solid #f9d5e5;border-radius:20px;padding:16px;position:relative;transform:rotate(-1.4deg);z-index:2;box-shadow:6px 8px 0 rgba(249,213,229,.7)}
  .intro-card h3{margin:0;font-size:16px;color:#3d2f52}
  .intro-card .star{position:absolute;right:12px;top:10px;color:#f9a8d4;font-size:18px}
  .intro-line{font-size:12px;color:#8a7f99;line-height:1.9;margin-top:8px}
  .intro-line b{color:#db2777}
  .archive-pill{display:block;text-align:center;background:#fbcfe8;color:#fff;border-radius:999px;padding:9px;
    font-family:Georgia,serif;font-style:italic;font-size:12.5px;margin-top:12px;border:0;width:100%;cursor:pointer}
  .feed-card{background:#fff;border:1.5px solid #e8e4f5;border-radius:20px;padding:16px;transform:rotate(1deg);margin-left:-8px;box-shadow:-6px 8px 0 rgba(216,243,251,.8)}
  .feed-card h3{margin:0;font-size:16px;color:#3d2f52}
  .feed-note{font-family:Georgia,serif;font-style:italic;color:#e77aa2;font-size:12.5px;margin-top:8px;line-height:1.7}
  .idcard{margin-top:12px;background:linear-gradient(140deg,#fff,#fdf2f8);border:1.5px solid #f9d5e5;border-radius:14px;
    padding:10px 12px;display:flex;gap:10px;align-items:center;transform:rotate(-4deg) translateX(6px);position:relative;z-index:5;box-shadow:0 10px 20px rgba(220,120,170,.18)}
  .idcard img{width:44px;height:54px;border-radius:8px;object-fit:cover;background:#f3e8ff}
  .idcard .id-t{font-size:9px;letter-spacing:.22em;color:#a08fc0;font-weight:800}
  .idcard .id-n{font-size:13.5px;font-weight:800;color:#3d2f52}
  .idcard .id-s{font-size:10.5px;color:#a08fc0}
  .notebook{margin-top:20px;transform:rotate(1.2deg);box-shadow:0 14px 26px rgba(90,110,190,.16);background:repeating-linear-gradient(180deg,#fff 0 26px,#f3e8ff 26px 27px);border:1px solid #eadcf5;
    border-radius:6px 18px 18px 6px;padding:14px 16px 14px 26px;position:relative;font-size:13px;line-height:27px;color:#5b4a7a}
  .notebook:before{content:"";position:absolute;left:10px;top:8px;bottom:8px;width:6px;
    background:radial-gradient(circle,#c4b5fd 2.4px,transparent 2.6px);background-size:6px 22px}
  .notebook b{color:#db2777}
  .arch-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:104px;grid-auto-flow:dense;gap:12px;margin-top:18px}
  .arch{display:flex;flex-direction:column}
  .arch .ph{flex:1;min-height:0}
  .arch:nth-child(3n+2){transform:rotate(1.6deg)}
  .arch:nth-child(3n){transform:rotate(-1.8deg) translateY(6px)}
  .arch:nth-child(4){grid-row:span 2}
  .arch:nth-child(7){grid-column:span 2}
  .arch:nth-child(10){grid-row:span 2}
  .arch{border:0;padding:0;background:none;cursor:pointer;text-align:left;color:inherit}
  .arch .ph{position:relative;border-radius:18px;overflow:hidden;border:3px solid #fff;box-shadow:0 12px 24px rgba(90,110,190,.22);background:linear-gradient(160deg,#fde7f1,#e8e4f5)}
  .arch .ph img{width:100%;height:100%;object-fit:cover;display:block}
  .arch .ph .heart{position:absolute;right:-4px;bottom:-4px;transform:rotate(10deg);border:2px solid #f9d5e5;background:#fff;border-radius:50%;width:28px;height:28px;
    display:flex;align-items:center;justify-content:center;color:#a78bfa;font-size:13px;box-shadow:0 6px 14px rgba(90,70,160,.25)}
  .arch .ph .tag{position:absolute;left:-4px;top:10px;transform:rotate(-6deg);border:1.5px solid #2b2430;background:rgba(255,255,255,.92);border-radius:999px;padding:3px 9px;
    font-size:9.5px;font-weight:800;letter-spacing:.12em;color:#db2777}
  .arch b{display:block;font-size:12.5px;margin-top:7px;color:#3d2f52}
  .arch small{display:block;font-size:10.5px;color:#a08fc0;margin-top:2px;line-height:1.5}
  .arch.wide{grid-column:span 2;grid-row:span 2;transform:rotate(-1deg)}
  .sticker-row{display:flex;gap:7px;flex-wrap:wrap;margin-top:18px;position:relative;z-index:6}
  .sticker{box-shadow:2px 3px 0 rgba(43,36,48,.85)}
  .sticker{border:1.5px solid #2b2430;border-radius:999px;padding:6px 12px;font-size:11px;font-weight:800;cursor:pointer;color:#2b2430}
  .bubble{display:inline-block;background:#2b2430;color:#fff;border-radius:999px;padding:5px 13px;font-size:11px;font-weight:700;transform:rotate(-2deg)}
  .card{border-radius:28px;box-shadow:0 20px 40px rgba(90,110,190,.15)}
  @media (max-width:400px){ .intro-grid{grid-template-columns:1fr} .poster-title{font-size:29px} }

  /* ===== artist themes ===== */
  body{transition:background .5s}
  body[data-theme]{
    background:
      radial-gradient(rgba(255,255,255,.55) 1.6px, transparent 1.7px),
      linear-gradient(180deg,var(--t-bg1) 0%,var(--t-bg2) 55%,var(--t-bg3) 100%);
    background-size:14px 14px,100% 100%;
  }
  body[data-theme] .gradbar{background:var(--t-gradbar)}
  body[data-theme] .poster-title{color:var(--t-poster);text-shadow:4px 4px 0 var(--t-poster-shadow),8px 8px 0 rgba(43,36,48,.85)}
  body[data-theme] .prof-actions .pa-main{background:linear-gradient(90deg,var(--t-accent),var(--t-accent2));box-shadow:0 10px 20px var(--t-glow)}
  body[data-theme] .home-tab.on{background:linear-gradient(90deg,var(--t-accent-soft),var(--t-accent2-soft))}
  body[data-theme] .avatar{box-shadow:0 0 0 3px var(--t-accent-soft),0 16px 30px var(--t-glow)}
  body[data-theme] .prof-flowers{color:var(--t-accent)}
  body[data-theme] .cover-sticker.cs1{color:var(--t-accent);border-color:var(--t-accent-soft)}
  body[data-theme] .archive-pill{background:var(--t-accent-soft)}
  body[data-theme] .intro-card{border-color:var(--t-accent-soft);box-shadow:6px 8px 0 var(--t-soft-bg)}
  body[data-theme] .intro-line b{color:var(--t-accent)}
  body[data-theme] .feed-note{color:var(--t-accent)}
  body[data-theme] .notebook b{color:var(--t-accent)}
  body[data-theme] .arch .ph .tag{color:var(--t-accent)}
  body[data-theme] .arch .ph .heart{color:var(--t-accent2);border-color:var(--t-accent-soft)}
  body[data-theme] .oshi-sw.main img{box-shadow:0 0 0 3px #fff,0 0 0 5px var(--t-accent)}
  body[data-theme] .oshi-sw.main{color:var(--t-accent)}
  body[data-theme] .oshi-sw small{color:var(--t-accent)}
  body[data-theme] .oshi-hero img{box-shadow:0 0 0 3px #fff,0 0 0 5px var(--t-accent-soft)}
  body[data-theme] .life-btn .ic{color:var(--t-accent)}
  body[data-theme] .btn{background:linear-gradient(100deg,var(--t-accent2),var(--t-accent));box-shadow:0 14px 28px var(--t-glow)}
  body[data-theme] a{color:var(--t-accent)}
  body[data-theme] .sheet-head .hearts{color:var(--t-accent-soft)}
  body[data-theme] .cover-star{color:var(--t-accent-soft)}

  /* BTS: BORAHAE purple night */
  body[data-theme="bts"]{
    background:
      radial-gradient(rgba(255,255,255,.9) 1.2px, transparent 1.4px),
      radial-gradient(rgba(216,180,254,.8) 1px, transparent 1.2px),
      linear-gradient(180deg,#2e1065 0%,#5b21b6 42%,#a855f7 72%,#f3e8ff 100%);
    background-size:46px 46px,30px 30px,100% 100%;
  }
  body[data-theme="bts"] .topbar{color:#ede9fe}
  body[data-theme="bts"] .topbar .tb-icons{color:#f0abfc}
  body[data-theme="bts"] .gradbar{background:linear-gradient(90deg,#7e22ce,#a855f7 55%,#e879f9);border-color:#e9d5ff;box-shadow:0 14px 34px rgba(168,85,247,.55)}
  body[data-theme="bts"] .gradbar:after{content:"☾";color:#fde68a}
  body[data-theme="bts"] .poster-title{color:#d8b4fe;text-shadow:4px 4px 0 #7e22ce,8px 8px 0 rgba(46,16,101,.9)}
  body[data-theme="bts"] .poster-title .pt-star{color:#fde68a}
  body[data-theme="bts"] .cover{box-shadow:0 24px 50px rgba(88,28,135,.55)}
  body[data-theme="bts"] .cover:before{background:rgba(216,180,254,.9)}
  body[data-theme="bts"] .avatar{border-color:#f3e8ff;box-shadow:0 0 0 3px #c084fc,0 0 34px rgba(192,132,252,.8)}
  body[data-theme="bts"] .prof-flowers{color:#c084fc}
  body[data-theme="bts"] .sheet,body[data-theme="bts"] .card{box-shadow:0 20px 44px rgba(88,28,135,.35)}
  body[data-theme="bts"] .home-tabs{box-shadow:0 12px 30px rgba(88,28,135,.4)}
  body[data-theme="bts"] .home-tab.on{background:linear-gradient(90deg,#a855f7,#e879f9)}
  body[data-theme="bts"] .bubble{background:#581c87}
  body[data-theme="bts"] footer{color:#ede9fe}
  body[data-theme="bts"] .note{color:#e9d5ff}
  body[data-theme="bts"] #homeScreen .note{color:#f3e8ff}

  /* aespa: metallic future */
  body[data-theme="aespa"] .gradbar{background:linear-gradient(90deg,#0f172a,#6366f1 55%,#22d3ee)}
  body[data-theme="aespa"] .poster-title{color:#a5b4fc;text-shadow:4px 4px 0 #164e63,8px 8px 0 rgba(15,23,42,.9)}
  /* BLACKPINK / Stray Kids: dark */
  body[data-theme="blackpink"] .topbar,body[data-theme="straykids"] .topbar{color:#f5f5f5}
  body[data-theme="blackpink"] footer,body[data-theme="straykids"] footer{color:#e5e5e5}
  body[data-theme="blackpink"] .poster-title{color:#ff8fc7;text-shadow:4px 4px 0 #111,8px 8px 0 rgba(0,0,0,.9)}

  /* ===== collage / per-oshi layout ===== */
  .blob{position:absolute;pointer-events:none;z-index:0}
  #homeScreen{position:relative}
  .collage{position:relative;margin-top:26px;padding:6px 2px 2px;z-index:1}
  .collage .big-photo{position:relative;width:78%;margin-left:-4%;transform:rotate(-2deg);z-index:3}
  .collage .big-photo img{width:100%;height:300px;object-fit:cover;object-position:50% 20%;display:block;
    border-radius:46% 54% 52% 48%/38% 42% 58% 62%;border:6px solid #fff;box-shadow:0 24px 44px rgba(90,70,160,.28)}
  .collage .about-card{position:relative;z-index:4;margin:-64px 0 0 auto;width:72%;background:linear-gradient(135deg,#f3c6dd,#e6d7f7);
    border-radius:26px;padding:18px 18px 16px;transform:rotate(1.2deg);box-shadow:0 18px 36px rgba(150,100,190,.25)}
  .collage .about-card h3{margin:0;font-family:Georgia,serif;font-style:italic;font-size:26px;color:#8b4a7a}
  .collage .about-card p{margin:8px 0 0;font-size:12.5px;line-height:1.85;color:#5b4a7a}
  .collage .badges{display:flex;gap:10px;margin-top:18px;position:relative;z-index:4;flex-wrap:wrap}
  .collage .badge{width:86px;height:86px;border-radius:50%;background:#f7ead2;color:#8a6a3a;display:flex;flex-direction:column;
    align-items:center;justify-content:center;text-align:center;box-shadow:0 12px 24px rgba(150,120,70,.22);transform:rotate(-3deg)}
  .collage .badge:nth-child(2){background:#e6d7f7;color:#6d4a9e;transform:rotate(3deg) translateY(8px)}
  .collage .badge:nth-child(3){background:#cfe9f7;color:#3a6a8a;transform:rotate(-2deg)}
  .collage .badge b{font-size:19px;line-height:1.1}
  .collage .badge small{font-size:9.5px;font-weight:700;letter-spacing:.06em}
  .collage .members{margin-top:22px;background:rgba(255,255,255,.92);border-radius:26px;padding:16px;position:relative;z-index:3;
    transform:rotate(-.8deg);box-shadow:0 18px 36px rgba(90,110,190,.16)}
  .collage .members h3{margin:0 0 12px;font-family:Georgia,serif;font-size:22px;letter-spacing:.06em}
  .collage .members h3 span{color:#f2a7c3;font-style:italic;font-size:15px}
  .member-row{display:flex;gap:12px;overflow-x:auto;padding:2px 2px 6px}
  .member{text-align:center;flex:none;width:66px;font-size:10.5px;font-weight:800;color:#5b4a7a}
  .member img{width:60px;height:60px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 5px;border:3px solid #fff;
    box-shadow:0 8px 18px rgba(90,70,160,.25);background:#f3e8ff}
  .photo-strip{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:18px;position:relative;z-index:3}
  .photo-strip img{width:100%;height:150px;object-fit:cover;border-radius:20px;border:4px solid #fff;
    box-shadow:0 14px 28px rgba(90,70,160,.22);background:#f3e8ff}
  .photo-strip img:nth-child(1){transform:rotate(-2deg)}
  .photo-strip img:nth-child(2){transform:rotate(1.6deg) translateY(8px)}
  .photo-strip img:nth-child(3){transform:rotate(-1.2deg)}
  .cover-img{height:268px;background-position:50% 20%}
  .avatar,.member img,.arch .ph img,.photo-strip img,.idcard img,.oshi-hero img,.oshi-sw img{object-fit:cover;object-position:50% 20%}
  .collage .big-photo img{object-position:50% 20%}
  .avatar{width:132px;height:132px}
  .arch-grid{grid-auto-rows:132px}
  .album-grid{grid-template-columns:1fr 1fr;gap:16px}
  .album-item{font-size:12.5px}
  .oshi-hero img{width:150px;height:150px}
  .oshi-sw img{width:64px;height:64px}
  .artist-result img{width:58px;height:58px}
  body.no-oshi #archSheet,body.no-oshi #collageSec,body.no-oshi .notebook,
  body.no-oshi .sticker-row,body.no-oshi .feed-card{display:none}
  body.no-oshi .intro-grid{grid-template-columns:1fr}
  /* shape language per theme */
  body[data-theme] .sheet,body[data-theme] .card{border-radius:var(--t-radius,28px)}
  body[data-theme] .arch .ph{border-radius:var(--t-ph-radius,18px)}
  body[data-theme] .poster-title{font-family:var(--t-font,inherit);letter-spacing:var(--t-ls,.01em)}
  body[data-theme] .chip,body[data-theme] .life-btn{border-radius:var(--t-chip-radius,999px)}
  /* BTS: soft pastel blob collage (reference image) */
  body[data-theme="bts"]{
    background:
      radial-gradient(420px 320px at 8% 4%,rgba(196,181,253,.85),transparent 70%),
      radial-gradient(380px 300px at 96% 18%,rgba(186,230,253,.9),transparent 70%),
      radial-gradient(460px 360px at 12% 46%,rgba(251,207,232,.85),transparent 70%),
      radial-gradient(420px 340px at 94% 72%,rgba(221,214,254,.9),transparent 70%),
      linear-gradient(180deg,#f3eafd 0%,#fdeef6 48%,#e8f6fd 100%);
  }
  body[data-theme="bts"] .topbar{color:#6d4a9e}
  body[data-theme="bts"] .topbar .tb-icons{color:#e77aa2}
  body[data-theme="bts"] .gradbar{background:linear-gradient(90deg,#d8b4fe,#f9a8d4 55%,#a5d8f5);border-color:#fff;box-shadow:0 14px 30px rgba(168,85,247,.28)}
  body[data-theme="bts"] .gradbar .gb-title{color:#5b21b6;text-shadow:none}
  body[data-theme="bts"] .cover{border-radius:44px;box-shadow:0 24px 50px rgba(147,51,234,.22)}
  body[data-theme="bts"] .cover-img{border-radius:44px 44px 60px 20px}
  body[data-theme="bts"] .poster-title{color:#a855f7;text-shadow:4px 4px 0 #fbcfe8,8px 8px 0 rgba(91,33,182,.55)}
  body[data-theme="bts"] .sheet,body[data-theme="bts"] .card{box-shadow:0 20px 44px rgba(147,51,234,.16)}
  body[data-theme="bts"] footer,body[data-theme="bts"] .note{color:#7c6aa8}
  body[data-theme="bts"] .bubble{background:#7e22ce}
  /* aespa: sharp futuristic */
  body[data-theme="aespa"]{
    background:
      repeating-linear-gradient(90deg,rgba(103,232,249,.07) 0 1px,transparent 1px 44px),
      repeating-linear-gradient(0deg,rgba(99,102,241,.08) 0 1px,transparent 1px 44px),
      linear-gradient(180deg,#050510 0%,#141433 46%,#1e1b4b 78%,#e0e7ff 130%);
  }
  body[data-theme="aespa"] .topbar{color:#c7d2fe}
  body[data-theme="aespa"] .cover{border-radius:8px;transform:rotate(.6deg);box-shadow:0 24px 50px rgba(34,211,238,.30)}
  body[data-theme="aespa"] .cover-img{border-radius:8px;clip-path:polygon(0 0,100% 3%,98% 100%,2% 96%)}
  body[data-theme="aespa"] .gradbar{border-radius:4px;clip-path:polygon(0 0,100% 0,97% 100%,0 100%)}
  body[data-theme="aespa"] .avatar{border-radius:18px;transform:rotate(3deg)}
  body[data-theme="aespa"] .collage .big-photo{width:104%;margin-left:-2%;transform:rotate(1.2deg)}
  body[data-theme="aespa"] .collage .big-photo img{border-radius:6px;clip-path:polygon(0 0,100% 4%,97% 100%,3% 95%);border-color:#67e8f9}
  body[data-theme="aespa"] .collage .about-card{border-radius:6px;background:linear-gradient(135deg,#1e1b4b,#0e7490);transform:rotate(-1deg)}
  body[data-theme="aespa"] .collage .about-card h3{color:#67e8f9;font-family:ui-monospace,Menlo,monospace;font-style:normal;letter-spacing:.14em}
  body[data-theme="aespa"] .collage .about-card p{color:#e0e7ff}
  body[data-theme="aespa"] .collage .badge{border-radius:10px;transform:rotate(45deg) scale(.86)}
  body[data-theme="aespa"] .collage .badge b,body[data-theme="aespa"] .collage .badge small{transform:rotate(-45deg)}
  body[data-theme="aespa"] .member img{border-radius:12px}
  body[data-theme="aespa"] .photo-strip img{border-radius:6px}
  body[data-theme="aespa"] .sheet{transform:rotate(-.3deg)}
  body[data-theme="aespa"] footer,body[data-theme="aespa"] .note{color:#c7d2fe}
  /* dark sharp groups */
  body[data-theme="blackpink"] .cover,body[data-theme="straykids"] .cover,
  body[data-theme="enhypen"] .cover{border-radius:10px}
  body[data-theme="blackpink"] .avatar,body[data-theme="straykids"] .avatar{border-radius:22px}
  body[data-theme="blackpink"] .collage .big-photo img,body[data-theme="straykids"] .collage .big-photo img{border-radius:14px}


  /* ===== 型破り再構成: テーマごとに構造そのものを変える ===== */
  .wrap{display:flex;flex-direction:column}
  .wrap>.topbar{order:1}.wrap>.gradbar{order:2}.wrap>.cover{order:3}
  .wrap>.poster-title{order:4}.wrap>.poster-sub{order:5}.wrap>.home-tabs{order:6}
  .wrap>section{order:7}.wrap>footer{order:8}
  .oshi-sw.sel img{box-shadow:0 0 0 3px #fff,0 0 0 6px var(--t-accent,#f472b6);transform:scale(1.08)}
  .oshi-sw.sel{color:var(--t-accent,#db2777);font-weight:900}

  /* ---- BTS: 参考画像コラージュ（ブロブ/切り抜き大写真/about me/丸バッジ） ---- */
  body[data-theme="bts"] .wrap{padding:0 10px 56px}
  body[data-theme="bts"] .poster-title{order:2;text-align:left;margin:10px 0 -18px -4px;font-size:clamp(56px,17vw,92px);
    transform:rotate(-4deg);color:#8b5cf6;-webkit-text-stroke:2.5px #fff;
    text-shadow:5px 5px 0 #f9a8d4,10px 10px 0 rgba(91,33,182,.35);z-index:10}
  body[data-theme="bts"] .gradbar{order:3;margin:22px -16px 0;transform:rotate(1.4deg);border-radius:999px 18px 999px 18px}
  body[data-theme="bts"] .cover{order:4;margin-top:26px;border-radius:52px 30px 58px 34px;transform:rotate(-1deg)}
  body[data-theme="bts"] .cover-img{height:340px;border-radius:52px 30px 70px 24px;transform:scale(1.05) rotate(.8deg)}
  body[data-theme="bts"] .avatar{width:148px;height:148px;border-radius:46% 54% 52% 48%/42% 46% 54% 58%;transform:rotate(-6deg);margin-left:-16px}
  body[data-theme="bts"] .prof-row{margin-top:-84px}
  body[data-theme="bts"] .prof-name{font-family:Georgia,serif;font-style:italic;font-size:27px;transform:rotate(-2deg);padding:4px 16px}
  body[data-theme="bts"] .poster-sub{order:5;align-self:flex-end;transform:rotate(2deg);margin-top:14px}
  body[data-theme="bts"] .home-tabs{transform:rotate(-1deg);border-radius:999px;margin:16px 6px 0}
  body[data-theme="bts"] .home-tab{border-radius:999px}
  body[data-theme="bts"] .collage{display:grid;grid-template-columns:1.08fr .92fr;gap:8px;
    grid-template-areas:"photo badges" "photo badges" "members members" "strip strip";margin-top:34px}
  body[data-theme="bts"] .collage .big-photo{grid-area:photo;width:112%;margin-left:-10%;transform:rotate(-3deg);align-self:start}
  body[data-theme="bts"] .collage .big-photo img{height:380px;border-radius:48% 52% 55% 45%/36% 40% 60% 64%;border-width:8px}
  body[data-theme="bts"] .collage .about-card{grid-area:about;width:112%;margin:34px 0 0 -14%;transform:rotate(2.4deg);border-radius:34px 20px 38px 22px;align-self:start}
  body[data-theme="bts"] .collage .about-card h3{font-size:32px}
  body[data-theme="bts"] .collage .badges{grid-area:badges;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 0 6px}
  body[data-theme="bts"] .collage .badge{width:78px;height:78px}
  body[data-theme="bts"] .collage .badge:nth-child(3){grid-column:span 2;justify-self:center;margin-top:-6px}
  body[data-theme="bts"] .collage .members{grid-area:members;margin:-8px -4px 0 18px;transform:rotate(1deg);border-radius:36px 22px 40px 24px}
  body[data-theme="bts"] .member img{width:68px;height:68px}
  body[data-theme="bts"] .photo-strip{grid-area:strip;grid-template-columns:1.25fr .85fr 1fr;margin-top:22px}
  body[data-theme="bts"] .photo-strip img{height:190px;border-radius:30px 18px 34px 20px}
  body[data-theme="bts"] #introSheet{width:104%;margin-left:-3%;transform:rotate(-1.1deg);border-radius:42px 26px 46px 28px}
  body[data-theme="bts"] #archSheet{width:102%;margin-left:1%;transform:rotate(.8deg);border-radius:28px 44px 30px 48px}
  body[data-theme="bts"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:158px;gap:14px}
  body[data-theme="bts"] .arch.wide{grid-column:span 2}
  body[data-theme="bts"] .arch .ph{border-radius:30px 18px 34px 20px}
  body[data-theme="bts"] .sticker{border-radius:999px 14px 999px 14px}

  /* ---- aespa: 斜め/メタリック/グリッド、配置も逆転 ---- */
  body[data-theme="aespa"] .wrap{padding:0 8px 56px}
  body[data-theme="aespa"] .gradbar{order:1;margin:0 -14px;transform:skewX(-8deg) rotate(-.6deg);border-radius:0;border:0;
    background:linear-gradient(100deg,#0f172a,#6366f1 52%,#22d3ee);padding:18px 22px}
  body[data-theme="aespa"] .gradbar .gb-title{font-family:ui-monospace,Menlo,monospace;letter-spacing:.3em}
  body[data-theme="aespa"] .topbar{order:2;font-family:ui-monospace,Menlo,monospace}
  body[data-theme="aespa"] .cover{order:3;margin:8px -14px 0;transform:none;border-radius:0;background:#0b0b1e}
  body[data-theme="aespa"] .cover:before{display:none}
  body[data-theme="aespa"] .cover-img{height:390px;border-radius:0;transform:none;clip-path:polygon(0 0,100% 5%,96% 100%,0 94%)}
  body[data-theme="aespa"] .cover-body{background:#0b0b1e;color:#e0e7ff;padding:0 20px 20px}
  body[data-theme="aespa"] .avatar{width:118px;height:118px;border-radius:14px;transform:rotate(4deg);border:3px solid #67e8f9;margin-left:0}
  body[data-theme="aespa"] .prof-name{background:transparent;box-shadow:none;color:#fff;font-family:ui-monospace,Menlo,monospace;
    text-transform:uppercase;letter-spacing:.14em;font-size:26px;transform:none;padding:0}
  body[data-theme="aespa"] .prof-sub{color:#a5b4fc;font-family:ui-monospace,Menlo,monospace}
  body[data-theme="aespa"] .poster-title{order:5;text-align:right;margin:6px -4px 0 0;font-size:clamp(52px,16vw,86px);
    transform:rotate(2deg);-webkit-text-stroke:2px #67e8f9;color:#e0e7ff;
    text-shadow:5px 5px 0 #6366f1,10px 10px 0 rgba(6,182,212,.55);font-family:ui-monospace,Menlo,monospace}
  body[data-theme="aespa"] .poster-sub{order:6;align-self:flex-start;background:#111;color:#67e8f9;border-radius:4px;
    font-family:ui-monospace,Menlo,monospace;font-style:normal;transform:rotate(-1.5deg)}
  body[data-theme="aespa"] .home-tabs{order:4;position:sticky;top:8px;z-index:30;border-radius:6px;transform:none;
    background:rgba(11,11,30,.92);border:1px solid #6366f1;margin-top:14px}
  body[data-theme="aespa"] .home-tab{border-radius:4px;color:#a5b4fc;font-family:ui-monospace,Menlo,monospace}
  body[data-theme="aespa"] .home-tab.on{background:linear-gradient(90deg,#6366f1,#06b6d4);color:#fff}
  body[data-theme="aespa"] .blob{display:none}
  body[data-theme="aespa"] .collage{display:grid;grid-template-columns:.92fr 1.08fr;gap:10px;
    grid-template-areas:"badges photo" "badges photo" "strip strip" "members members";margin-top:30px}
  body[data-theme="aespa"] .collage .big-photo{grid-area:photo;width:108%;margin-left:0;transform:rotate(1.6deg);align-self:start}
  body[data-theme="aespa"] .collage .big-photo img{height:360px;border-radius:4px;clip-path:polygon(6% 0,100% 4%,94% 100%,0 96%);border:3px solid #67e8f9}
  body[data-theme="aespa"] .collage .about-card{grid-area:about;width:116%;margin:8px 0 0 -4%;transform:rotate(-2deg);border-radius:4px;
    clip-path:polygon(0 0,100% 3%,97% 100%,2% 97%);align-self:start}
  body[data-theme="aespa"] .collage .badges{grid-area:badges;margin:20px 0 0 12px;gap:16px}
  body[data-theme="aespa"] .collage .members{grid-area:members;margin:6px -6px 0 -6px;transform:none;border-radius:6px;
    background:rgba(11,11,30,.94);color:#e0e7ff;border:1px solid #6366f1}
  body[data-theme="aespa"] .collage .members h3{font-family:ui-monospace,Menlo,monospace;letter-spacing:.2em}
  body[data-theme="aespa"] .member{color:#c7d2fe}
  body[data-theme="aespa"] .member img{border-radius:10px;transform:rotate(-3deg)}
  body[data-theme="aespa"] .photo-strip{grid-area:strip;grid-template-columns:.8fr 1.3fr .8fr;margin-top:20px}
  body[data-theme="aespa"] .photo-strip img{height:170px;border-radius:4px;clip-path:polygon(0 4%,100% 0,96% 100%,4% 96%)}
  body[data-theme="aespa"] .sheet{background:rgba(11,11,30,.94);color:#e0e7ff;border:1px solid #4338ca;border-radius:6px;transform:none}
  body[data-theme="aespa"] .sheet:before{display:none}
  body[data-theme="aespa"] #introSheet{width:106%;margin-left:-4%;transform:rotate(.5deg)}
  body[data-theme="aespa"] #archSheet{width:104%;margin-left:0;transform:rotate(-.5deg)}
  body[data-theme="aespa"] .intro-grid{grid-template-columns:1fr}
  body[data-theme="aespa"] .intro-card,body[data-theme="aespa"] .feed-card{background:#141433;border-color:#6366f1;border-radius:6px;transform:none;box-shadow:none;margin-left:0}
  body[data-theme="aespa"] .intro-card h3,body[data-theme="aespa"] .feed-card h3{color:#fff;font-family:ui-monospace,Menlo,monospace}
  body[data-theme="aespa"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:118px;gap:8px}
  body[data-theme="aespa"] .arch{transform:none !important}
  body[data-theme="aespa"] .arch .ph{border-radius:4px;border-color:#312e81;clip-path:polygon(0 0,100% 4%,97% 100%,3% 96%)}
  body[data-theme="aespa"] .arch b{color:#e0e7ff}
  body[data-theme="aespa"] .arch small{color:#a5b4fc}
  body[data-theme="aespa"] .sticker{border-radius:4px;transform:skewX(-8deg)}
  body[data-theme="aespa"] .notebook{background:repeating-linear-gradient(180deg,#141433 0 26px,#312e81 26px 27px);color:#c7d2fe;border-color:#4338ca}
  @media (max-width:400px){
    body[data-theme="bts"] .collage .big-photo img{height:320px}
    body[data-theme="aespa"] .collage .big-photo img{height:300px}
    body[data-theme="bts"] .poster-title,body[data-theme="aespa"] .poster-title{font-size:52px}
  }

  /* ===== 全テーマ構造個性化 (layout archetypes) ===== */
  .member{width:88px;font-size:11px}
  .member img{width:84px;height:84px}
  .photo-strip img{height:190px}
  body[data-home-layout] .collage{display:grid;gap:10px}
  body[data-home-layout] .collage .big-photo{grid-area:photo}
  body[data-home-layout] .collage .about-card{grid-area:about}
  /* grid-template-areasの各名前は必ず矩形にすること（L字だと宣言全体が無効になり
     バッジとメンバー写真が重なって崩れる。NewJeans/y2kで発生） */
  body[data-home-layout] .collage .badges{grid-area:badges;align-self:start;align-content:flex-start}
  body[data-home-layout] .collage .badge{flex:none}
  body[data-home-layout] .collage .members{grid-area:members;align-self:start}
  body[data-home-layout] .photo-strip{grid-area:strip}

body[data-home-layout="diamond"]{background:radial-gradient(circle at 15% 8%,rgba(249,168,212,.7),transparent 42%),radial-gradient(circle at 88% 30%,rgba(125,211,252,.75),transparent 45%),linear-gradient(180deg,#fff7fb,#e0f2fe)}
body[data-home-layout="diamond"] .poster-title{order:2;text-align:center;transform:rotate(-2deg);font-size:clamp(52px,16vw,88px);}
body[data-home-layout="diamond"] .gradbar{order:3;border-radius:999px;transform:rotate(.8deg)}
body[data-home-layout="diamond"] .cover{order:3;border-radius:38px;}
body[data-home-layout="diamond"] .cover-img{height:330px;border-radius:38px;}
body[data-home-layout="diamond"] .avatar{border-radius:50%;transform:rotate(3.2deg)}
body[data-home-layout="diamond"] .collage{grid-template-columns:.92fr 1.08fr;grid-template-areas:"badges photo" "badges photo" "members members" "strip strip"}
body[data-home-layout="diamond"] .collage .big-photo{width:106%;margin-left:0;transform:rotate(2.5deg)}
body[data-home-layout="diamond"] .collage .big-photo img{height:360px;border-radius:38px 38px 38px 8px;}
body[data-home-layout="diamond"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:30px;transform:rotate(-2deg);}
body[data-home-layout="diamond"] .collage .badge{border-radius:16px;transform:rotate(45deg) scale(.82)}
body[data-home-layout="diamond"] .collage .badge b,body[data-home-layout="diamond"] .collage .badge small{transform:rotate(-45deg)}
body[data-home-layout="diamond"] .member img{border-radius:22px;transform:rotate(2.5deg);}
body[data-home-layout="diamond"] .photo-strip{grid-template-columns:1fr 1.25fr 1fr}
body[data-home-layout="diamond"] .photo-strip img{height:190px;border-radius:26px;}
body[data-home-layout="diamond"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:126px}
body[data-home-layout="diamond"] .arch .ph{border-radius:26px}
body[data-home-layout="noir"]{background:repeating-linear-gradient(115deg,#0a0a0a 0 26px,#141414 26px 52px)}
body[data-home-layout="noir"] .poster-title{order:5;text-align:left;transform:rotate(-3deg);font-size:clamp(52px,16vw,88px);text-transform:uppercase;letter-spacing:.14em}
body[data-home-layout="noir"] .gradbar{order:1;margin:0 -14px;border-radius:0;transform:skewX(-10deg)}
body[data-home-layout="noir"] .topbar{order:2}
body[data-home-layout="noir"] .cover{order:3;border-radius:0;margin:8px -12px 0;background:#111;}
body[data-home-layout="noir"] .cover-img{height:400px;border-radius:0;clip-path:polygon(0 0,100% 6%,94% 100%,0 96%);}
body[data-home-layout="noir"] .cover-body{background:#111;color:#f5f5f5}
body[data-home-layout="noir"] .prof-name{background:transparent;box-shadow:none;color:#fff}
body[data-home-layout="noir"] .topbar{color:#f5f5f5}body[data-home-layout="noir"] footer,body[data-home-layout="noir"] .note{color:#e5e5e5}
body[data-home-layout="noir"] .home-tabs{order:4;background:rgba(17,17,17,.94);border:1px solid var(--t-accent)}
body[data-home-layout="noir"] .sheet{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="noir"] .collage .members{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="noir"] .member{color:#e5e5e5}
body[data-home-layout="noir"] .avatar{border-radius:8px;transform:rotate(4.800000000000001deg)}
body[data-home-layout="noir"] .collage{grid-template-columns:1.15fr .85fr;grid-template-areas:"photo badges" "photo badges" "strip strip" "members members"}
body[data-home-layout="noir"] .collage .big-photo{width:110%;margin-left:-8%;transform:rotate(-2deg)}
body[data-home-layout="noir"] .collage .big-photo img{height:380px;border-radius:6px;clip-path:polygon(4% 0,100% 3%,96% 100%,0 97%);}
body[data-home-layout="noir"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:6px;transform:rotate(2deg);background:#171717;}
body[data-home-layout="noir"] .collage .about-card p{color:#fbcfe8}
body[data-home-layout="noir"] .collage .badge{border-radius:8px;background:#262626;color:#f9a8d4}
body[data-home-layout="noir"] .member img{border-radius:8px;transform:rotate(-2deg);}
body[data-home-layout="noir"] .photo-strip{grid-template-columns:1.3fr .8fr .8fr}
body[data-home-layout="noir"] .photo-strip img{height:200px;border-radius:6px;clip-path:polygon(0 5%,100% 0,96% 100%,3% 96%);}
body[data-home-layout="noir"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:160px}
body[data-home-layout="noir"] .arch .ph{border-radius:6px}
body[data-home-layout="pop"]{background:radial-gradient(circle,#fbcfe8 2px,transparent 2.4px) 0 0/26px 26px,radial-gradient(circle,#bae6fd 2px,transparent 2.4px) 13px 13px/26px 26px,linear-gradient(180deg,#fff7fb,#fdf2f8)}
body[data-home-layout="pop"] .poster-title{order:2;text-align:center;transform:rotate(2deg);font-size:clamp(52px,16vw,88px);}
body[data-home-layout="pop"] .gradbar{order:3;border-radius:999px;transform:rotate(-1.2deg)}
body[data-home-layout="pop"] .cover{order:3;border-radius:48px;}
body[data-home-layout="pop"] .cover-img{height:320px;border-radius:48px;}
body[data-home-layout="pop"] .avatar{border-radius:50%;transform:rotate(-3.2deg)}
body[data-home-layout="pop"] .collage{grid-template-columns:1fr 1fr;grid-template-areas:"photo photo" "badges badges" "members members" "strip strip"}
body[data-home-layout="pop"] .collage .big-photo{width:88%;margin-left:auto;transform:rotate(-2deg)}
body[data-home-layout="pop"] .collage .big-photo img{height:330px;border-radius:50% 50% 44px 44px;}
body[data-home-layout="pop"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:34px;transform:rotate(-2deg);}
body[data-home-layout="pop"] .collage .badge{border-radius:50%;}
body[data-home-layout="pop"] .member img{border-radius:50%;transform:rotate(-2deg);}
body[data-home-layout="pop"] .photo-strip{grid-template-columns:1fr 1fr 1fr}
body[data-home-layout="pop"] .photo-strip img{height:180px;border-radius:36px;}
body[data-home-layout="pop"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:150px}
body[data-home-layout="pop"] .arch .ph{border-radius:36px}
body[data-home-layout="candy"]{background:radial-gradient(circle,#f9a8d4 2px,transparent 2.4px) 0 0/24px 24px,linear-gradient(180deg,#fdf2f8,#f5f3ff)}
body[data-home-layout="candy"] .poster-title{order:2;text-align:center;transform:rotate(-2deg);font-size:clamp(52px,16vw,88px);font-style:italic}
body[data-home-layout="candy"] .gradbar{order:3;border-radius:999px;transform:rotate(1.2deg)}
body[data-home-layout="candy"] .cover{order:3;border-radius:52px;}
body[data-home-layout="candy"] .cover-img{height:320px;border-radius:52px;}
body[data-home-layout="candy"] .avatar{border-radius:50%;transform:rotate(3.2deg)}
body[data-home-layout="candy"] .collage{grid-template-columns:.85fr 1.15fr;grid-template-areas:"badges photo" "badges photo" "strip strip" "members members"}
body[data-home-layout="candy"] .collage .big-photo{width:108%;margin-left:0;transform:rotate(3deg)}
body[data-home-layout="candy"] .collage .big-photo img{height:370px;border-radius:44% 56% 52% 48%/40% 44% 56% 60%;}
body[data-home-layout="candy"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:40px;transform:rotate(2.5deg);}
body[data-home-layout="candy"] .collage .badge{border-radius:50%;}
body[data-home-layout="candy"] .member img{border-radius:50%;transform:rotate(3deg);}
body[data-home-layout="candy"] .photo-strip{grid-template-columns:1fr 1fr 1fr}
body[data-home-layout="candy"] .photo-strip img{height:185px;border-radius:38px;}
body[data-home-layout="candy"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:152px}
body[data-home-layout="candy"] .arch .ph{border-radius:38px}
body[data-home-layout="slash"]{background:repeating-linear-gradient(-55deg,rgba(220,38,38,.16) 0 14px,transparent 14px 34px),linear-gradient(180deg,#18181b,#450a0a 60%,#fef2f2 135%)}
body[data-home-layout="slash"] .poster-title{order:5;text-align:right;transform:rotate(2.5deg);font-size:clamp(52px,16vw,88px);transform:rotate(2.5deg) skewX(-6deg);text-transform:uppercase}
body[data-home-layout="slash"] .gradbar{order:1;margin:0 -16px;border-radius:0;transform:rotate(-2deg) skewX(-12deg)}
body[data-home-layout="slash"] .topbar{order:2}
body[data-home-layout="slash"] .cover{order:3;border-radius:4px;margin:8px -12px 0;background:#111;}
body[data-home-layout="slash"] .cover-img{height:380px;border-radius:4px;clip-path:polygon(0 4%,100% 0,97% 96%,3% 100%);}
body[data-home-layout="slash"] .cover-body{background:#111;color:#f5f5f5}
body[data-home-layout="slash"] .prof-name{background:transparent;box-shadow:none;color:#fff}
body[data-home-layout="slash"] .topbar{color:#f5f5f5}body[data-home-layout="slash"] footer,body[data-home-layout="slash"] .note{color:#e5e5e5}
body[data-home-layout="slash"] .home-tabs{order:4;background:rgba(17,17,17,.94);border:1px solid var(--t-accent)}
body[data-home-layout="slash"] .sheet{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="slash"] .collage .members{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="slash"] .member{color:#e5e5e5}
body[data-home-layout="slash"] .avatar{border-radius:10px;transform:rotate(-4.0deg)}
body[data-home-layout="slash"] .collage{grid-template-columns:.9fr 1.1fr;grid-template-areas:"badges photo" "badges photo" "members members" "strip strip"}
body[data-home-layout="slash"] .collage .big-photo{width:108%;margin-left:0;transform:rotate(2deg)}
body[data-home-layout="slash"] .collage .big-photo img{height:370px;border-radius:4px;clip-path:polygon(6% 0,100% 5%,93% 100%,0 94%);}
body[data-home-layout="slash"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:4px;transform:rotate(-2.5deg);background:#1c1917;}
body[data-home-layout="slash"] .collage .about-card p{color:#fecaca}
body[data-home-layout="slash"] .collage .badge{border-radius:6px;transform:skewX(-10deg)}
body[data-home-layout="slash"] .member img{border-radius:10px;transform:rotate(2deg);}
body[data-home-layout="slash"] .photo-strip{grid-template-columns:.8fr 1.3fr .8fr}
body[data-home-layout="slash"] .photo-strip img{height:190px;border-radius:4px;clip-path:polygon(0 6%,100% 0,95% 100%,4% 95%);}
body[data-home-layout="slash"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:122px}
body[data-home-layout="slash"] .arch .ph{border-radius:4px}
body[data-home-layout="pirate"]{background:repeating-linear-gradient(55deg,rgba(245,158,11,.18) 0 12px,transparent 12px 32px),linear-gradient(180deg,#1c1917,#451a03 58%,#fffbeb 135%)}
body[data-home-layout="pirate"] .poster-title{order:5;text-align:left;transform:rotate(-2.5deg);font-size:clamp(52px,16vw,88px);transform:rotate(-2.5deg) skewX(-6deg);text-transform:uppercase}
body[data-home-layout="pirate"] .gradbar{order:1;margin:0 -16px;border-radius:0;transform:rotate(1.6deg) skewX(-12deg)}
body[data-home-layout="pirate"] .topbar{order:2}
body[data-home-layout="pirate"] .cover{order:3;border-radius:4px;margin:8px -12px 0;background:#111;}
body[data-home-layout="pirate"] .cover-img{height:380px;border-radius:4px;clip-path:polygon(0 0,100% 4%,96% 100%,3% 95%);}
body[data-home-layout="pirate"] .cover-body{background:#111;color:#f5f5f5}
body[data-home-layout="pirate"] .prof-name{background:transparent;box-shadow:none;color:#fff}
body[data-home-layout="pirate"] .topbar{color:#f5f5f5}body[data-home-layout="pirate"] footer,body[data-home-layout="pirate"] .note{color:#e5e5e5}
body[data-home-layout="pirate"] .home-tabs{order:4;background:rgba(17,17,17,.94);border:1px solid var(--t-accent)}
body[data-home-layout="pirate"] .sheet{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="pirate"] .collage .members{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="pirate"] .member{color:#e5e5e5}
body[data-home-layout="pirate"] .avatar{border-radius:10px;transform:rotate(4.0deg)}
body[data-home-layout="pirate"] .collage{grid-template-columns:1.1fr .9fr;grid-template-areas:"photo badges" "photo badges" "strip strip" "members members"}
body[data-home-layout="pirate"] .collage .big-photo{width:108%;margin-left:-6%;transform:rotate(-2deg)}
body[data-home-layout="pirate"] .collage .big-photo img{height:370px;border-radius:4px;clip-path:polygon(0 5%,94% 0,100% 95%,6% 100%);}
body[data-home-layout="pirate"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:4px;transform:rotate(2.5deg);background:#1c1917;}
body[data-home-layout="pirate"] .collage .about-card p{color:#fde68a}
body[data-home-layout="pirate"] .collage .badge{border-radius:6px;transform:skewX(-10deg)}
body[data-home-layout="pirate"] .member img{border-radius:10px;transform:rotate(-2deg);}
body[data-home-layout="pirate"] .photo-strip{grid-template-columns:1.3fr .8fr .8fr}
body[data-home-layout="pirate"] .photo-strip img{height:190px;border-radius:4px;clip-path:polygon(0 0,100% 6%,95% 95%,4% 100%);}
body[data-home-layout="pirate"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:122px}
body[data-home-layout="pirate"] .arch .ph{border-radius:4px}
body[data-home-layout="elegant"]{background:radial-gradient(420px 300px at 90% 4%,rgba(249,168,212,.8),transparent 70%),radial-gradient(380px 280px at 4% 42%,rgba(221,214,254,.85),transparent 70%),linear-gradient(180deg,#fff7fb,#fdf2f8)}
body[data-home-layout="elegant"] .poster-title{order:4;text-align:center;transform:rotate(0deg);font-size:clamp(52px,16vw,88px);font-style:italic;letter-spacing:.06em}
body[data-home-layout="elegant"] .gradbar{order:2;border-radius:999px}
body[data-home-layout="elegant"] .cover{order:3;border-radius:120px 120px 34px 34px;}
body[data-home-layout="elegant"] .cover-img{height:360px;border-radius:120px 120px 34px 34px;}
body[data-home-layout="elegant"] .avatar{border-radius:50%;transform:rotate(0.0deg)}
body[data-home-layout="elegant"] .collage{grid-template-columns:1fr 1fr;grid-template-areas:"badges badges" "photo photo" "members members" "strip strip"}
body[data-home-layout="elegant"] .collage .big-photo{width:104%;margin-left:0;transform:rotate(-1.5deg)}
body[data-home-layout="elegant"] .collage .big-photo img{height:370px;border-radius:999px 999px 36px 36px;}
body[data-home-layout="elegant"] .collage .about-card{width:100%;margin:0;border-radius:36px;transform:rotate(0deg);}
body[data-home-layout="elegant"] .collage .badge{border-radius:50%;}
body[data-home-layout="elegant"] .member img{border-radius:50%;transform:rotate(-1.5deg);}
body[data-home-layout="elegant"] .photo-strip{grid-template-columns:1.2fr .9fr 1.2fr}
body[data-home-layout="elegant"] .photo-strip img{height:200px;border-radius:999px 999px 28px 28px;}
body[data-home-layout="elegant"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:164px}
body[data-home-layout="elegant"] .arch .ph{border-radius:999px 999px 28px 28px}
body[data-home-layout="velvet"]{background:radial-gradient(420px 300px at 8% 6%,rgba(253,164,175,.85),transparent 70%),linear-gradient(180deg,#fff1f2,#fdf2f8)}
body[data-home-layout="velvet"] .poster-title{order:4;text-align:center;transform:rotate(0deg);font-size:clamp(52px,16vw,88px);font-style:italic}
body[data-home-layout="velvet"] .gradbar{order:2;border-radius:999px;transform:rotate(-.7deg)}
body[data-home-layout="velvet"] .cover{order:3;border-radius:999px 999px 34px 34px;}
body[data-home-layout="velvet"] .cover-img{height:360px;border-radius:999px 999px 34px 34px;}
body[data-home-layout="velvet"] .avatar{border-radius:50%;transform:rotate(0.0deg)}
body[data-home-layout="velvet"] .collage{grid-template-columns:.95fr 1.05fr;grid-template-areas:"photo photo" "badges badges" "strip strip" "members members"}
body[data-home-layout="velvet"] .collage .big-photo{width:104%;margin-left:-4%;transform:rotate(1.5deg)}
body[data-home-layout="velvet"] .collage .big-photo img{height:370px;border-radius:999px 999px 36px 36px;}
body[data-home-layout="velvet"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:36px;transform:rotate(0deg);}
body[data-home-layout="velvet"] .collage .badge{border-radius:50%;}
body[data-home-layout="velvet"] .member img{border-radius:50%;transform:rotate(1.5deg);}
body[data-home-layout="velvet"] .photo-strip{grid-template-columns:.9fr 1.2fr .9fr}
body[data-home-layout="velvet"] .photo-strip img{height:200px;border-radius:999px 999px 28px 28px;}
body[data-home-layout="velvet"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:164px}
body[data-home-layout="velvet"] .arch .ph{border-radius:999px 999px 28px 28px}
body[data-home-layout="darkmoon"]{background:radial-gradient(circle at 82% 6%,rgba(165,180,252,.5),transparent 34%),linear-gradient(180deg,#0b1026,#1e1b4b 55%,#eef2ff 135%)}
body[data-home-layout="darkmoon"] .poster-title{order:2;text-align:right;transform:rotate(2deg);font-size:clamp(52px,16vw,88px);font-style:italic}
body[data-home-layout="darkmoon"] .gradbar{order:3;border-radius:999px 12px 999px 12px;transform:rotate(-1deg)}
body[data-home-layout="darkmoon"] .cover{order:3;border-radius:18px;margin:8px -12px 0;background:#111;}
body[data-home-layout="darkmoon"] .cover-img{height:390px;border-radius:18px;clip-path:polygon(0 0,100% 4%,98% 100%,2% 95%);}
body[data-home-layout="darkmoon"] .cover-body{background:#111;color:#f5f5f5}
body[data-home-layout="darkmoon"] .prof-name{background:transparent;box-shadow:none;color:#fff}
body[data-home-layout="darkmoon"] .topbar{color:#f5f5f5}body[data-home-layout="darkmoon"] footer,body[data-home-layout="darkmoon"] .note{color:#e5e5e5}
body[data-home-layout="darkmoon"] .home-tabs{order:4;background:rgba(17,17,17,.94);border:1px solid var(--t-accent)}
body[data-home-layout="darkmoon"] .sheet{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="darkmoon"] .collage .members{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="darkmoon"] .member{color:#e5e5e5}
body[data-home-layout="darkmoon"] .avatar{border-radius:50%;transform:rotate(-3.2deg)}
body[data-home-layout="darkmoon"] .collage{grid-template-columns:.92fr 1.08fr;grid-template-areas:"badges photo" "badges photo" "strip strip" "members members"}
body[data-home-layout="darkmoon"] .collage .big-photo{width:108%;margin-left:0;transform:rotate(2deg)}
body[data-home-layout="darkmoon"] .collage .big-photo img{height:380px;border-radius:999px 999px 20px 20px;}
body[data-home-layout="darkmoon"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:24px;transform:rotate(-2deg);background:linear-gradient(140deg,#1e1b4b,#312e81);}
body[data-home-layout="darkmoon"] .collage .about-card p{color:#c7d2fe}
body[data-home-layout="darkmoon"] .collage .badge{border-radius:50%;}
body[data-home-layout="darkmoon"] .member img{border-radius:50%;transform:rotate(2deg);}
body[data-home-layout="darkmoon"] .photo-strip{grid-template-columns:.85fr 1.25fr .85fr}
body[data-home-layout="darkmoon"] .photo-strip img{height:195px;border-radius:999px 999px 18px 18px;}
body[data-home-layout="darkmoon"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:124px}
body[data-home-layout="darkmoon"] .arch .ph{border-radius:999px 999px 18px 18px}
body[data-home-layout="dream"]{background:radial-gradient(380px 280px at 10% 8%,rgba(125,211,252,.85),transparent 70%),radial-gradient(420px 320px at 92% 36%,rgba(216,180,254,.85),transparent 70%),linear-gradient(180deg,#f0f9ff,#fdf4ff)}
body[data-home-layout="dream"] .poster-title{order:2;text-align:left;transform:rotate(-3deg);font-size:clamp(52px,16vw,88px);font-style:italic}
body[data-home-layout="dream"] .gradbar{order:3;border-radius:999px 16px 999px 16px;transform:rotate(1.2deg)}
body[data-home-layout="dream"] .cover{order:3;border-radius:56px 28px 60px 30px;}
body[data-home-layout="dream"] .cover-img{height:340px;border-radius:56px 28px 60px 30px;}
body[data-home-layout="dream"] .avatar{border-radius:46% 54% 52% 48%/42% 46% 54% 58%;transform:rotate(4.800000000000001deg)}
body[data-home-layout="dream"] .collage{grid-template-columns:1.08fr .92fr;grid-template-areas:"photo badges" "photo badges" "members members" "strip strip"}
body[data-home-layout="dream"] .collage .big-photo{width:112%;margin-left:-10%;transform:rotate(-3deg)}
body[data-home-layout="dream"] .collage .big-photo img{height:380px;border-radius:48% 52% 55% 45%/36% 40% 60% 64%;}
body[data-home-layout="dream"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:36px 20px 40px 22px;transform:rotate(2.5deg);}
body[data-home-layout="dream"] .collage .badge{border-radius:50%;}
body[data-home-layout="dream"] .member img{border-radius:46% 54% 52% 48%/42% 46% 54% 58%;transform:rotate(-3deg);}
body[data-home-layout="dream"] .photo-strip{grid-template-columns:1.25fr .85fr 1fr}
body[data-home-layout="dream"] .photo-strip img{height:195px;border-radius:34px 18px 38px 20px;}
body[data-home-layout="dream"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:156px}
body[data-home-layout="dream"] .arch .ph{border-radius:34px 18px 38px 20px}
body[data-home-layout="y2k"]{background:repeating-linear-gradient(0deg,rgba(59,130,246,.10) 0 2px,transparent 2px 30px),linear-gradient(180deg,#dbeafe,#fce7f3)}
body[data-home-layout="y2k"] .poster-title{order:5;text-align:left;transform:rotate(-2deg);font-size:clamp(52px,16vw,88px);text-transform:lowercase}
body[data-home-layout="y2k"] .gradbar{order:2;border-radius:14px;transform:rotate(.7deg)}
body[data-home-layout="y2k"] .cover{order:3;border-radius:22px;}
body[data-home-layout="y2k"] .cover-img{height:350px;border-radius:22px;}
body[data-home-layout="y2k"] .avatar{border-radius:26px;transform:rotate(3.2deg)}
body[data-home-layout="y2k"] .collage{grid-template-columns:1fr 1fr;grid-template-areas:"photo badges" "photo badges" "members members" "strip strip"}
body[data-home-layout="y2k"] .collage .big-photo{width:108%;margin-left:-6%;transform:rotate(-2.5deg)}
body[data-home-layout="y2k"] .collage .big-photo img{height:340px;border-radius:26px;}
body[data-home-layout="y2k"] .collage .about-card{width:100%;margin:0;border-radius:22px;transform:rotate(1deg);background:#ffffff;}
body[data-home-layout="y2k"] .collage .about-card p{color:#1e3a8a}
body[data-home-layout="y2k"] .collage .badge{border-radius:22px;background:#dbeafe;color:#1d4ed8}
body[data-home-layout="y2k"] .member img{border-radius:26px;transform:rotate(-2.5deg);}
body[data-home-layout="y2k"] .photo-strip{grid-template-columns:1fr 1fr 1fr}
body[data-home-layout="y2k"] .photo-strip img{height:175px;border-radius:24px;}
body[data-home-layout="y2k"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:120px}
body[data-home-layout="y2k"] .arch .ph{border-radius:24px}
body[data-home-layout="mono"]{background:repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 1px,transparent 1px 36px),linear-gradient(180deg,#fafafa,#e5e5e5)}
body[data-home-layout="mono"] .poster-title{order:2;text-align:left;transform:rotate(0deg);font-size:clamp(52px,16vw,88px);letter-spacing:.22em;color:#111;text-shadow:4px 4px 0 #a3a3a3;text-transform:uppercase}
body[data-home-layout="mono"] .gradbar{order:3;border-radius:0;background:#111}
body[data-home-layout="mono"] .cover{order:3;border-radius:0;margin:8px -12px 0;}
body[data-home-layout="mono"] .cover-img{height:390px;border-radius:0;filter:saturate(.4);}
body[data-home-layout="mono"] .avatar{border-radius:0;transform:rotate(0.0deg)}
body[data-home-layout="mono"] .collage{grid-template-columns:.9fr 1.1fr;grid-template-areas:"badges photo" "badges photo" "members members" "strip strip"}
body[data-home-layout="mono"] .collage .big-photo{width:106%;margin-left:0;transform:rotate(0deg)}
body[data-home-layout="mono"] .collage .big-photo img{height:380px;border-radius:0;filter:saturate(.4);}
body[data-home-layout="mono"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:0;transform:rotate(0deg);background:#111111;}
body[data-home-layout="mono"] .collage .about-card p{color:#e5e5e5}
body[data-home-layout="mono"] .collage .badge{border-radius:0;background:#fff;border:2px solid #111;color:#111;transform:none}
body[data-home-layout="mono"] .member img{border-radius:0;transform:rotate(0deg);filter:grayscale(.35);}
body[data-home-layout="mono"] .photo-strip{grid-template-columns:1.3fr .85fr .85fr}
body[data-home-layout="mono"] .photo-strip img{height:190px;border-radius:0;filter:saturate(.4);}
body[data-home-layout="mono"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:158px}
body[data-home-layout="mono"] .arch .ph{border-radius:0}
body[data-home-layout="fresh"]{background:radial-gradient(circle at 12% 10%,rgba(252,211,77,.75),transparent 40%),linear-gradient(180deg,#fffbeb,#ffedd5)}
body[data-home-layout="fresh"] .poster-title{order:4;text-align:center;transform:rotate(-1.5deg);font-size:clamp(52px,16vw,88px);}
body[data-home-layout="fresh"] .gradbar{order:2;border-radius:999px;transform:rotate(-.8deg)}
body[data-home-layout="fresh"] .cover{order:3;border-radius:34px;}
body[data-home-layout="fresh"] .cover-img{height:340px;border-radius:34px;}
body[data-home-layout="fresh"] .avatar{border-radius:30px;transform:rotate(2.4000000000000004deg)}
body[data-home-layout="fresh"] .collage{grid-template-columns:1.1fr .9fr;grid-template-areas:"photo badges" "photo badges" "strip strip" "members members"}
body[data-home-layout="fresh"] .collage .big-photo{width:108%;margin-left:-6%;transform:rotate(-2deg)}
body[data-home-layout="fresh"] .collage .big-photo img{height:370px;border-radius:34px;}
body[data-home-layout="fresh"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:30px;transform:rotate(2deg);}
body[data-home-layout="fresh"] .collage .badge{border-radius:26px;}
body[data-home-layout="fresh"] .member img{border-radius:28px;transform:rotate(-2deg);}
body[data-home-layout="fresh"] .photo-strip{grid-template-columns:1fr 1.2fr 1fr}
body[data-home-layout="fresh"] .photo-strip img{height:190px;border-radius:30px;}
body[data-home-layout="fresh"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:128px}
body[data-home-layout="fresh"] .arch .ph{border-radius:30px}
body[data-home-layout="bloom"]{background:radial-gradient(circle at 88% 8%,rgba(125,211,252,.8),transparent 42%),linear-gradient(180deg,#f0f9ff,#e0f2fe)}
body[data-home-layout="bloom"] .poster-title{order:4;text-align:center;transform:rotate(1.5deg);font-size:clamp(52px,16vw,88px);}
body[data-home-layout="bloom"] .gradbar{order:2;border-radius:999px;transform:rotate(.8deg)}
body[data-home-layout="bloom"] .cover{order:3;border-radius:34px;}
body[data-home-layout="bloom"] .cover-img{height:340px;border-radius:34px;}
body[data-home-layout="bloom"] .avatar{border-radius:30px;transform:rotate(-2.4000000000000004deg)}
body[data-home-layout="bloom"] .collage{grid-template-columns:.9fr 1.1fr;grid-template-areas:"badges photo" "badges photo" "members members" "strip strip"}
body[data-home-layout="bloom"] .collage .big-photo{width:108%;margin-left:0;transform:rotate(2deg)}
body[data-home-layout="bloom"] .collage .big-photo img{height:370px;border-radius:34px;}
body[data-home-layout="bloom"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:30px;transform:rotate(-2deg);}
body[data-home-layout="bloom"] .collage .badge{border-radius:26px;}
body[data-home-layout="bloom"] .member img{border-radius:28px;transform:rotate(2deg);}
body[data-home-layout="bloom"] .photo-strip{grid-template-columns:1.2fr 1fr 1fr}
body[data-home-layout="bloom"] .photo-strip img{height:190px;border-radius:30px;}
body[data-home-layout="bloom"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:128px}
body[data-home-layout="bloom"] .arch .ph{border-radius:30px}
body[data-home-layout="neon"]{background:repeating-linear-gradient(45deg,rgba(74,222,128,.14) 0 10px,transparent 10px 28px),linear-gradient(180deg,#052e16,#14532d 55%,#f0fdf4 135%)}
body[data-home-layout="neon"] .poster-title{order:5;text-align:right;transform:rotate(2deg);font-size:clamp(52px,16vw,88px);transform:rotate(2deg) skewX(-6deg);text-transform:uppercase}
body[data-home-layout="neon"] .gradbar{order:1;margin:0 -14px;border-radius:0;transform:skewX(-8deg);background:linear-gradient(90deg,#052e16,#22c55e,#a3e635)}
body[data-home-layout="neon"] .topbar{order:2}
body[data-home-layout="neon"] .cover{order:3;border-radius:10px;margin:8px -12px 0;background:#111;}
body[data-home-layout="neon"] .cover-img{height:380px;border-radius:10px;clip-path:polygon(0 3%,100% 0,97% 100%,2% 96%);}
body[data-home-layout="neon"] .cover-body{background:#111;color:#f5f5f5}
body[data-home-layout="neon"] .prof-name{background:transparent;box-shadow:none;color:#fff}
body[data-home-layout="neon"] .topbar{color:#f5f5f5}body[data-home-layout="neon"] footer,body[data-home-layout="neon"] .note{color:#e5e5e5}
body[data-home-layout="neon"] .home-tabs{order:4;background:rgba(17,17,17,.94);border:1px solid var(--t-accent)}
body[data-home-layout="neon"] .sheet{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="neon"] .collage .members{background:rgba(17,17,17,.94);color:#f5f5f5;border:1px solid var(--t-accent)}
body[data-home-layout="neon"] .member{color:#e5e5e5}
body[data-home-layout="neon"] .avatar{border-radius:16px;transform:rotate(-3.2deg)}
body[data-home-layout="neon"] .collage{grid-template-columns:.92fr 1.08fr;grid-template-areas:"badges photo" "badges photo" "members members" "strip strip"}
body[data-home-layout="neon"] .collage .big-photo{width:108%;margin-left:0;transform:rotate(1.8deg)}
body[data-home-layout="neon"] .collage .big-photo img{height:370px;border-radius:10px;clip-path:polygon(5% 0,100% 4%,95% 100%,0 95%);}
body[data-home-layout="neon"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:12px;transform:rotate(-2deg);background:#052e16;}
body[data-home-layout="neon"] .collage .about-card p{color:#bbf7d0}
body[data-home-layout="neon"] .collage .badge{border-radius:12px;}
body[data-home-layout="neon"] .member img{border-radius:14px;transform:rotate(1.8deg);}
body[data-home-layout="neon"] .photo-strip{grid-template-columns:.8fr 1.3fr .8fr}
body[data-home-layout="neon"] .photo-strip img{height:190px;border-radius:10px;clip-path:polygon(0 5%,100% 0,96% 100%,3% 96%);}
body[data-home-layout="neon"] .arch-grid{grid-template-columns:1fr 1fr 1fr;grid-auto-rows:122px}
body[data-home-layout="neon"] .arch .ph{border-radius:10px}
body[data-home-layout="silver"]{background:repeating-linear-gradient(90deg,rgba(100,116,139,.10) 0 1px,transparent 1px 40px),linear-gradient(180deg,#f8fafc,#e2e8f0)}
body[data-home-layout="silver"] .poster-title{order:4;text-align:center;transform:rotate(0deg);font-size:clamp(52px,16vw,88px);letter-spacing:.34em;text-transform:uppercase}
body[data-home-layout="silver"] .gradbar{order:2;border-radius:999px;background:linear-gradient(90deg,#64748b,#cbd5e1,#64748b)}
body[data-home-layout="silver"] .cover{order:3;border-radius:20px;}
body[data-home-layout="silver"] .cover-img{height:360px;border-radius:20px;filter:saturate(.4);}
body[data-home-layout="silver"] .avatar{border-radius:50%;transform:rotate(0.0deg)}
body[data-home-layout="silver"] .collage{grid-template-columns:1fr 1fr;grid-template-areas:"badges photo" "badges photo" "members members" "strip strip"}
body[data-home-layout="silver"] .collage .big-photo{width:104%;margin-left:0;transform:rotate(1.5deg)}
body[data-home-layout="silver"] .collage .big-photo img{height:360px;border-radius:50% 50% 22px 22px;filter:saturate(.4);}
body[data-home-layout="silver"] .collage .about-card{width:100%;margin:0;border-radius:24px;transform:rotate(0deg);background:linear-gradient(135deg,#e2e8f0,#f8fafc);}
body[data-home-layout="silver"] .collage .about-card p{color:#475569}
body[data-home-layout="silver"] .collage .badge{border-radius:50%;background:#e2e8f0;color:#475569}
body[data-home-layout="silver"] .member img{border-radius:50%;transform:rotate(1.5deg);filter:grayscale(.35);}
body[data-home-layout="silver"] .photo-strip{grid-template-columns:1fr 1.2fr 1fr}
body[data-home-layout="silver"] .photo-strip img{height:195px;border-radius:999px 999px 20px 20px;filter:saturate(.4);}
body[data-home-layout="silver"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:160px}
body[data-home-layout="silver"] .arch .ph{border-radius:999px 999px 20px 20px}
body[data-home-layout="crown"]{background:radial-gradient(400px 300px at 90% 8%,rgba(196,181,253,.85),transparent 70%),linear-gradient(180deg,#f5f3ff,#fdf2f8)}
body[data-home-layout="crown"] .poster-title{order:2;text-align:center;transform:rotate(-2deg);font-size:clamp(52px,16vw,88px);}
body[data-home-layout="crown"] .gradbar{order:3;border-radius:999px;transform:rotate(1deg)}
body[data-home-layout="crown"] .cover{order:3;border-radius:30px 30px 90px 90px;}
body[data-home-layout="crown"] .cover-img{height:350px;border-radius:30px 30px 90px 90px;}
body[data-home-layout="crown"] .avatar{border-radius:24px;transform:rotate(3.2deg)}
body[data-home-layout="crown"] .collage{grid-template-columns:1.08fr .92fr;grid-template-areas:"photo badges" "photo badges" "members members" "strip strip"}
body[data-home-layout="crown"] .collage .big-photo{width:110%;margin-left:-8%;transform:rotate(-2.5deg)}
body[data-home-layout="crown"] .collage .big-photo img{height:380px;border-radius:28px 28px 110px 110px;}
body[data-home-layout="crown"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:28px;transform:rotate(2deg);}
body[data-home-layout="crown"] .collage .badge{border-radius:24px;}
body[data-home-layout="crown"] .member img{border-radius:24px;transform:rotate(-2.5deg);}
body[data-home-layout="crown"] .photo-strip{grid-template-columns:1.25fr .85fr 1fr}
body[data-home-layout="crown"] .photo-strip img{height:195px;border-radius:24px 24px 80px 80px;}
body[data-home-layout="crown"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:154px}
body[data-home-layout="crown"] .arch .ph{border-radius:24px 24px 80px 80px}
body[data-home-layout="midzy"]{background:repeating-linear-gradient(-45deg,rgba(236,72,153,.12) 0 12px,transparent 12px 30px),linear-gradient(180deg,#fdf2f8,#ffffff)}
body[data-home-layout="midzy"] .poster-title{order:2;text-align:center;transform:rotate(2deg);font-size:clamp(52px,16vw,88px);text-transform:uppercase}
body[data-home-layout="midzy"] .gradbar{order:3;border-radius:999px;transform:rotate(-1deg)}
body[data-home-layout="midzy"] .cover{order:3;border-radius:30px 30px 90px 90px;}
body[data-home-layout="midzy"] .cover-img{height:350px;border-radius:30px 30px 90px 90px;}
body[data-home-layout="midzy"] .avatar{border-radius:24px;transform:rotate(-3.2deg)}
body[data-home-layout="midzy"] .collage{grid-template-columns:.9fr 1.1fr;grid-template-areas:"badges photo" "badges photo" "strip strip" "members members"}
body[data-home-layout="midzy"] .collage .big-photo{width:108%;margin-left:0;transform:rotate(2.5deg)}
body[data-home-layout="midzy"] .collage .big-photo img{height:380px;border-radius:28px 28px 110px 110px;}
body[data-home-layout="midzy"] .collage .about-card{width:112%;margin:24px 0 0 -10%;border-radius:28px;transform:rotate(-2deg);}
body[data-home-layout="midzy"] .collage .badge{border-radius:24px;}
body[data-home-layout="midzy"] .member img{border-radius:24px;transform:rotate(2.5deg);}
body[data-home-layout="midzy"] .photo-strip{grid-template-columns:.85fr 1.25fr 1fr}
body[data-home-layout="midzy"] .photo-strip img{height:195px;border-radius:24px 24px 80px 80px;}
body[data-home-layout="midzy"] .arch-grid{grid-template-columns:1fr 1fr;grid-auto-rows:154px}
body[data-home-layout="midzy"] .arch .ph{border-radius:24px 24px 80px 80px}

  @media (max-width:400px){
    body[data-home-layout] .collage .big-photo img{height:300px}
    body[data-home-layout] .cover-img{height:310px}
    body[data-home-layout] .poster-title{font-size:50px}
    .member{width:76px}.member img{width:72px;height:72px}
  }

  /* メンバー全員表示: 横スクロールで切れず、人数に応じたグリッドで折り返す */
  .collage .member-row{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;overflow:visible;padding:2px 0 4px}
  .collage .member{width:auto;min-width:0;font-size:10.5px;line-height:1.25;overflow-wrap:anywhere}
  .collage .member img{width:100%;max-width:84px;height:auto;aspect-ratio:1/1;margin:0 auto 5px}
  @media (max-width:400px){
    .collage .member-row{gap:12px 6px}
    .collage .member{font-size:10px}
  }

  /* トレカ図鑑: 画面内に収まる3列グリッド（横はみ出し防止） */
  #lifeScreen,#lifeBody{min-width:0;max-width:100%;overflow-x:clip}

  /* アーカイブ絞り込み・ピン留め／連携／引き継ぎ／空画像 */
  .arch-tools{margin:14px 0 2px}
  .arch-cats{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
  .arch-cat{border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;
    padding:7px 13px;font-size:12.5px;font-weight:800;cursor:pointer}
  .arch-cat.on{background:var(--ink);border-color:var(--ink);color:#fff}
  .arch-subcats{margin-top:7px}
  .arch-cat.sub{padding:6px 11px;font-size:11.5px;color:var(--muted);border-style:dashed}
  .arch-cat.sub.on{background:var(--grad);border-color:transparent;border-style:solid;color:#fff}
  .life-cattabs{margin:2px 0 14px}
  .arch-pinbar{display:none;gap:7px;flex-wrap:wrap;align-items:center;margin-top:10px}
  .arch-pinbar.show{display:flex}
  .arch-pinbar .pin-label{font-size:11px;font-weight:900;color:#db2777;letter-spacing:.06em}
  .arch-pin{border:1.5px solid #f9a8d4;background:#fdf2f8;color:#9d174d;border-radius:999px;
    padding:7px 12px;font-size:12.5px;font-weight:800;cursor:pointer}
  .arch .heart.pinned{background:#ec4899;color:#fff;border-color:#ec4899}
  .arch.hide-cat{display:none !important}
  .track-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .track-actions button{border:1.5px solid #f9a8d4;background:#fdf2f8;color:#9d174d;border-radius:999px;
    padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer}
  .trade-note{background:#fff7ed;border:1px solid #fed7aa;border-radius:16px;padding:12px 14px;
    font-size:12.5px;line-height:1.8;color:#9a3412;margin:12px 0}
  .backup-box{margin-top:22px;border-top:1.5px dashed var(--line);padding-top:16px}
  .backup-box .row{display:flex;gap:8px;flex-wrap:wrap}
  .backup-box .row .btn{flex:1;min-width:140px;margin-top:10px}
  img:not([src]),img[src=""]{background:linear-gradient(150deg,#fde7f1,#e0e7ff 60%,#fef9c3)}
  .arch .ph img:not([src]),.arch .ph img[src=""]{opacity:0}
  img.img-placeholder{object-fit:cover}
  .goods-grid,.pc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px;
    width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow-x:clip}
  .goods-hit,.pc-hit{min-width:0;max-width:100%;box-sizing:border-box;overflow:hidden}
  .goods-hit{background:#fff;border:1px solid var(--line);border-radius:16px;padding:6px;text-align:left;cursor:pointer}
  .goods-hit img{width:100%;max-width:100%;height:104px;object-fit:cover;border-radius:12px;display:block;background:#f3e8ff}
  .goods-hit b{display:block;font-size:10.5px;line-height:1.45;margin-top:6px;color:var(--ink);overflow-wrap:anywhere;
    display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .goods-hit small{display:block;font-size:9.5px;color:var(--muted);margin-top:3px;word-break:break-all}
  .goods-hit .add{display:block;text-align:center;font-size:11px;font-weight:800;color:#db2777;margin-top:6px}
  .goods-thumb{width:56px;height:56px;object-fit:cover;border-radius:12px;flex:none;background:#f3e8ff}
  .pc-hit{background:#fff;border:1px solid var(--line);border-radius:14px;padding:6px;text-align:left;box-shadow:0 6px 16px rgba(60,30,90,.14)}
  .pc-hit img{width:100%;max-width:100%;height:auto;aspect-ratio:55/85;object-fit:cover;object-position:50% 20%;border-radius:10px;display:block;background:#faf5ff}
  .pc-series{display:block;width:fit-content;max-width:100%;box-sizing:border-box;background:linear-gradient(90deg,var(--t-accent,#ec4899),var(--t-accent2,#a855f7));color:#fff;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:900;margin-top:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .pc-hit b{font-size:10px;line-height:1.4;margin-top:4px;color:var(--muted);overflow-wrap:anywhere;word-break:break-word;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .pc-btns{display:flex;gap:4px;margin-top:6px;min-width:0;max-width:100%}
  .pc-btns button{flex:1 1 0;min-width:0;border:none;border-radius:999px;padding:6px 0;font-size:10.5px;font-weight:900;color:#fff;cursor:pointer;white-space:nowrap}
  @media (max-width:400px){
    .goods-grid,.pc-grid{gap:8px}
    .pc-hit{padding:5px;border-radius:12px}
    .pc-btns{gap:3px}
    .pc-btns button{font-size:10px;padding:6px 0}
  }

  /* 自分のトレカ登録（撮影/写真選択） */
  .mypc-form{display:grid;gap:8px;margin-top:10px;min-width:0;max-width:100%}
  .mypc-filebtns{display:flex;gap:8px;min-width:0}
  .mypc-filebtn{flex:1 1 0;min-width:0;margin:0;text-align:center;background:#fff;border:1.5px dashed var(--t-accent-soft,#f9a8d4);
    color:var(--t-accent,#db2777);border-radius:999px;padding:13px 4px;font-size:13.5px;font-weight:900;cursor:pointer;letter-spacing:0}
  .mypc-filebtn:active{transform:scale(.985)}
  .mypc-preview{display:none;width:132px;max-width:60%;aspect-ratio:55/85;object-fit:cover;object-position:50% 20%;
    border-radius:12px;margin:2px auto;box-shadow:0 10px 24px rgba(60,30,90,.22);transform:rotate(-2deg);background:#faf5ff}
  .mypc-preview.on{display:block}
  .mypc-status{display:flex;gap:6px;margin:2px 0}
  .mypc-status .fx-chip{flex:1 1 0;min-width:0;text-align:center;transform:none}
  .mypc-del{width:100%;border:none;background:#fdf2f8;color:#db2777;border-radius:999px;padding:6px 0;
    font-size:10.5px;font-weight:900;cursor:pointer;margin-top:6px}
  .mypc-state{display:block;text-align:center;font-size:10.5px;font-weight:900;margin-top:6px}


  /* ===== 新機能（カムバ/締切/所持/参戦/推し歴/掛け声/シェア/下書き） ===== */
  .intro-grid{grid-template-columns:1fr}
  .fx-form{display:grid;gap:8px;margin:10px 0}
  .fx-row{display:flex;gap:8px;flex-wrap:wrap}
  .fx-row>*{flex:1;min-width:120px}
  .fx-chips{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
  .fx-chip{border:2px solid var(--t-accent-soft,#f9a8d4);background:#fff;border-radius:999px;padding:6px 13px;font-size:12px;font-weight:800;cursor:pointer;transform:rotate(-1deg)}
  .fx-chip.on{background:linear-gradient(90deg,var(--t-accent,#ec4899),var(--t-accent2,#a855f7));color:#fff;border-color:transparent}
  .fx-tag{display:inline-block;background:var(--t-soft-bg,#fdf2f8);color:var(--t-accent,#db2777);border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:800;margin-right:5px}
  .fx-left{float:right;font-weight:900;color:var(--t-accent,#db2777)}
  .fx-check{display:flex;gap:8px;align-items:center;font-size:13px;margin:6px 0}
  .fx-check input{width:19px;height:19px;accent-color:#ec4899}
  .fx-status{border:none;border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:900;cursor:pointer;color:#fff}
  .fx-big{font-size:44px;font-weight:900;text-align:center;color:var(--t-accent,#db2777);transform:rotate(-2deg)}
  .fx-tl{border-left:3px dashed var(--t-accent-soft,#f9a8d4);margin:12px 0 12px 8px;padding-left:16px}
  .fx-tl .life-item{transform:rotate(-.6deg)}
  .fx-chant{line-height:1.9}
  .fx-chant .ln{border-bottom:1px dashed #f3e8ff;padding:10px 2px}
  .fx-chant .kr{font-weight:800}
  .fx-chant .kana{color:var(--muted);font-size:12.5px}
  .fx-chant .jp{font-size:12.5px}
  .fx-chant .call{color:var(--t-accent,#db2777);font-weight:900}
  /* ===== 掛け声練習（ダーク・カード型） ===== */
  .fc-wrap{background:#0a0a12;color:#f4f4f8;border-radius:26px;padding:16px 14px 12px;margin:10px 0;
    box-shadow:0 18px 40px rgba(10,10,30,.35);overflow:hidden}
  .fc-head{display:flex;align-items:center;gap:8px;font-weight:900;font-size:15px;margin:2px 2px 12px}
  .fc-head .fc-back{opacity:.75;font-size:18px}
  .fc-songs{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:none}
  .fc-songs::-webkit-scrollbar{display:none}
  .fc-song{flex:0 0 auto;border:1.5px solid #33334a;background:#171724;color:#d8d8e8;border-radius:999px;
    padding:6px 13px;font-size:12px;font-weight:800;cursor:pointer}
  .fc-song.on{background:linear-gradient(90deg,#a855f7,#ec4899);color:#fff;border-color:transparent}
  .fc-player{display:flex;gap:12px;align-items:center;background:#14141f;border:1.5px solid #26263a;
    border-radius:18px;padding:12px;margin-bottom:12px}
  .fc-player img{width:64px;height:64px;border-radius:12px;object-fit:cover;flex:0 0 auto;background:#26263a}
  .fc-player .fc-pmeta{flex:1;min-width:0}
  .fc-player .fc-ptitle{font-weight:900;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fc-player .fc-ptime{font-size:11.5px;color:#9a9ab2;margin-top:2px}
  .fc-bar{height:5px;background:#2a2a40;border-radius:99px;margin-top:8px;overflow:hidden}
  .fc-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#a855f7,#ec4899);border-radius:99px}
  .fc-play{flex:0 0 auto;width:46px;height:46px;border-radius:50%;border:none;cursor:pointer;
    background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;font-size:17px;font-weight:900}
  .fc-play:disabled{opacity:.4}
  .fc-toggles{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px}
  .fc-tgl{border:1.5px solid #33334a;background:#171724;color:#b9b9cf;border-radius:999px;
    padding:7px 14px;font-size:12.5px;font-weight:900;cursor:pointer}
  .fc-tgl.on{background:#a855f7;color:#fff;border-color:transparent}
  .fc-tgl .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#55556e;margin-right:6px}
  .fc-tgl.on .dot{background:#fff}
  .fc-card{position:relative;background:#14141f;border:1.5px solid #232336;border-radius:18px;
    padding:14px 14px 13px 18px;margin-bottom:12px;overflow:hidden;transition:border-color .25s,background .25s}
  .fc-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--fc-c,#a855f7)}
  .fc-card.now{border-color:var(--fc-c,#a855f7);background:#1c1830}
  .fc-card .fc-top{display:flex;align-items:center;gap:8px;margin-bottom:6px}
  .fc-member{font-weight:900;font-size:14px}
  .fc-star{margin-left:auto;border:none;background:none;color:#8a8aa5;font-size:20px;cursor:pointer;padding:0 2px;line-height:1}
  .fc-star.on{color:#facc15}
  .fc-time{font-size:11px;font-weight:800;color:#c9c9de;border:1.5px solid #33334a;border-radius:8px;padding:2px 8px;white-space:nowrap}
  .fc-frag{font-size:13px;color:#b9b9cf;line-height:1.55}
  .fc-kana{font-size:16.5px;font-weight:800;line-height:1.65;margin-top:2px;word-break:break-word}
  .fc-callrow{display:flex;gap:8px;align-items:flex-start;margin-top:8px}
  .fc-badge{flex:0 0 auto;font-size:11px;font-weight:900;color:#fff;border-radius:8px;padding:3px 9px;margin-top:2px}
  .fc-badge.shout{background:#7c3aed}.fc-badge.sing{background:#0f766e}.fc-badge.clap{background:#b45309}
  .fc-call{font-size:16px;font-weight:900;line-height:1.6;word-break:break-word}
  .fc-callkana{font-size:12.5px;color:#c4b5fd;font-weight:800;line-height:1.6}
  .fc-jp{font-size:12.5px;color:#9a9ab2;margin-top:7px;line-height:1.6}
  .fc-bottom{position:sticky;bottom:8px;display:flex;gap:8px;background:rgba(16,16,26,.94);
    border:1.5px solid #2a2a40;border-radius:20px;padding:8px;backdrop-filter:blur(6px);z-index:3}
  .fc-bbtn{flex:1;border:none;background:#1d1d2e;color:#d8d8e8;border-radius:14px;padding:10px 2px;
    font-size:12px;font-weight:900;cursor:pointer;line-height:1.5}
  .fc-bbtn.on{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff}
  .fc-note{font-size:11px;color:#8a8aa5;line-height:1.7;margin:4px 2px 10px}
  .fc-empty{color:#9a9ab2;font-size:13px;text-align:center;padding:26px 10px;line-height:1.8}
  textarea.fx-ta{width:100%;box-sizing:border-box;border:1.5px solid #f3e8ff;border-radius:14px;padding:11px;font:inherit;font-size:13px;min-height:88px;background:#fff}
  select.fx-sel{border:1.5px solid #f3e8ff;border-radius:12px;padding:10px;font:inherit;font-size:13px;background:#fff;width:100%}
  #shareCanvas{width:100%;border-radius:18px;border:4px solid #fff;box-shadow:0 14px 30px rgba(0,0,0,.18);transform:rotate(-1deg)}

  /* 写真は枠いっぱい（cover・余白なし）で顔見切れなし:
     全写真cover固定。顔は上寄りにある前提で表示位置を上寄せにし、
     縦長すぎる枠を緩めて写真比率に近づけ、横方向の顔切れ
     （特にグループ写真の端のメンバー）を減らす */
  img{object-fit:cover !important}
  /* 人物（アーティスト/メンバー）枠は全て cover + 50% 20% で顔切れ防止 */
  .avatar,.member img,.collage .member img,.oshi-hero img,.oshi-sw img,.artist-result img,
  .arch .ph img,.photo-strip img,.idcard img,.collage .big-photo img{
    object-fit:cover !important;object-position:50% 20% !important}
  .collage .big-photo img{height:270px !important;max-height:270px !important}
  .cover-img{background-size:cover !important;background-position:50% 20% !important;height:300px !important}
  img.person-placeholder{object-fit:cover !important;object-position:50% 20% !important}
  .photo-strip img{height:142px !important}
  .arch-grid{grid-auto-rows:142px !important}
  /* 推し活カレンダーのカードは横2列ぶんの全幅なのに高さ1行で
     パノラマ枠になり、顔の上下が切れていた。2行ぶんの高さにして
     写真比率に近づけ、枠いっぱいcoverのまま顔が収まるようにする */
  .arch[data-go="life:cal"]{grid-row:span 2 !important}
  .arch[data-go="life:cal"] .ph img{object-fit:cover !important;object-position:50% 20% !important}
  .pc-hit img{object-fit:cover !important;object-position:50% 20% !important;background:none !important}
  .goods-hit img,.goods-thumb{object-position:50% 20% !important}
  @media (max-width:400px){
    .collage .big-photo img{height:250px !important;max-height:250px !important}
    .cover-img{height:280px !important}
    .photo-strip img{height:132px !important}
    .arch-grid{grid-auto-rows:132px !important}
  }

  /* ===== artist detail theme system (4 layouts) ===== */
  #oshiDetail{background-image:var(--bg-pattern,none);background-color:var(--bg-surface,#fff7fb);color:var(--ink-primary,#2b2430);border-radius:var(--radius-card,24px);padding:18px 14px 22px;margin:0 -4px}
  #oshiDetail .oshi-name{font-family:var(--font-display,inherit);color:var(--ink-primary,#2b2430)}
  #oshiDetail .oshi-sec-title{font-family:var(--font-display,inherit);color:var(--accent,#9333ea)}
  #oshiDetail .chip{border-radius:var(--radius-card,24px)}
  #oshiDetail>div[id^="oshiSec"]{background:var(--bg-card,#fff);border:var(--card-border,1px solid rgba(0,0,0,.08));border-radius:var(--radius-card,24px);box-shadow:var(--card-shadow,none);backdrop-filter:var(--card-backdrop,none);-webkit-backdrop-filter:var(--card-backdrop,none);padding:4px 14px 14px;margin-top:14px}
  #oshiDetail .mv-row{border-bottom:1px solid var(--card-line,rgba(0,0,0,.08))}
  #oshiDetail .album-item img{border-radius:var(--radius-card,24px)}
  /* editorial: left tall visual, right big serif title, radius 0, hairlines */
  body[data-layout="editorial"] #oshiDetail{padding:22px 18px}
  body[data-layout="editorial"] #oshiDetail .oshi-hero{display:grid;grid-template-columns:42% 58%;column-gap:16px;text-align:left;align-items:start}
  body[data-layout="editorial"] #oshiDetail .oshi-hero img{grid-row:1/4;width:100%;height:230px;border-radius:0;box-shadow:none}
  body[data-layout="editorial"] #oshiDetail .oshi-name{font-size:34px;line-height:1.15;font-weight:600;margin-top:6px}
  body[data-layout="editorial"] #oshiDetail .oshi-sub{border-top:1px solid var(--accent);padding-top:8px;margin-top:10px;letter-spacing:.14em}
  body[data-layout="editorial"] #oshiDetail .oshi-actions{justify-content:flex-start}
  body[data-layout="editorial"] #oshiDetail .grid{grid-template-columns:1fr 1fr !important}
  body[data-layout="editorial"] #oshiDetail .oshi-sec-title{font-size:17px;border-bottom:1px solid var(--accent);padding-bottom:6px;letter-spacing:.08em}
  /* y2k_cyber: full-width banner + mono status bar, sharp borders, skewed tags */
  body[data-layout="y2k_cyber"] #oshiDetail{border:2px solid var(--accent)}
  body[data-layout="y2k_cyber"] #oshiDetail .oshi-hero{text-align:left}
  body[data-layout="y2k_cyber"] #oshiDetail .oshi-hero img{width:100%;height:190px;border-radius:8px;box-shadow:6px 6px 0 var(--accent)}
  body[data-layout="y2k_cyber"] #oshiDetail .oshi-name{font-size:30px;text-transform:uppercase;letter-spacing:.1em;margin-top:14px}
  body[data-layout="y2k_cyber"] #oshiDetail .oshi-sub{background:var(--accent);color:#fff;font-family:ui-monospace,Menlo,monospace;padding:5px 10px;display:inline-block;transform:skewX(-8deg);margin-top:8px}
  body[data-layout="y2k_cyber"] #oshiDetail .oshi-actions{justify-content:flex-start}
  body[data-layout="y2k_cyber"] #oshiDetail .grid{grid-template-columns:1fr 1fr !important}
  body[data-layout="y2k_cyber"] #oshiDetail .grid .chip{transform:skewX(-6deg);border:1.5px solid var(--accent);font-family:ui-monospace,Menlo,monospace}
  body[data-layout="y2k_cyber"] #oshiDetail .oshi-sec-title{text-transform:uppercase;letter-spacing:.18em}
  /* zine_scrap: tilted polaroid, tape labels, round bold */
  body[data-layout="zine_scrap"] #oshiDetail .oshi-hero{text-align:center}
  body[data-layout="zine_scrap"] #oshiDetail .oshi-hero img{width:190px;height:220px;border-radius:6px;background:#fff;padding:8px 8px 26px;box-shadow:0 14px 28px rgba(0,0,0,.18);transform:rotate(-1.5deg)}
  body[data-layout="zine_scrap"] #oshiDetail .oshi-name{font-size:30px;font-weight:900;transform:rotate(1deg);margin-top:12px}
  body[data-layout="zine_scrap"] #oshiDetail .oshi-sub{display:inline-block;background:var(--accent);color:#fff;padding:3px 14px;transform:rotate(-1deg);margin-top:8px}
  body[data-layout="zine_scrap"] #oshiDetail .grid .chip:nth-child(odd){transform:rotate(-1.2deg)}
  body[data-layout="zine_scrap"] #oshiDetail .grid .chip:nth-child(even){transform:rotate(1.2deg)}
  body[data-layout="zine_scrap"] #oshiDetail>div[id^="oshiSec"]:nth-of-type(odd){transform:rotate(-.4deg)}
  body[data-layout="zine_scrap"] #oshiDetail>div[id^="oshiSec"]:nth-of-type(even){transform:rotate(.4deg)}
  /* minimal_stage: dark spotlight, centered typography */
  body[data-layout="minimal_stage"] #oshiDetail{background-image:radial-gradient(ellipse 90% 340px at 50% 0%,var(--stage-glow,rgba(255,255,255,.28)),transparent 70%),var(--bg-pattern,none)}
  body[data-layout="minimal_stage"] #oshiDetail .oshi-hero{text-align:center;padding-top:10px}
  body[data-layout="minimal_stage"] #oshiDetail .oshi-hero img{width:170px;height:170px;border-radius:50%;box-shadow:0 0 0 2px var(--accent),0 0 60px var(--stage-glow,rgba(255,255,255,.35))}
  body[data-layout="minimal_stage"] #oshiDetail .oshi-name{font-size:36px;letter-spacing:.06em;margin-top:16px}
  body[data-layout="minimal_stage"] #oshiDetail .oshi-sub{letter-spacing:.3em;text-transform:uppercase;font-size:11px}
  body[data-layout="minimal_stage"] #oshiDetail .grid{grid-template-columns:1fr 1fr !important}
  body[data-layout="minimal_stage"] #oshiDetail .oshi-sec-title{text-align:center;letter-spacing:.22em}
</style>
</head>
<body>
<div class="wrap">
  <div class="topbar"><span>☰&nbsp; OSHI SOCIETY</span><span class="tb-icons">♡ 🔔</span></div>
  <div class="gradbar"><span class="datepill" id="todayPill">TODAY</span><span class="gb-title" id="gbTitle">HELLO OSHI, I'M HERE</span></div>

  <div class="cover">
    <div class="cover-img" id="coverImg">
      <span class="cover-sticker cs1" id="coverSticker">cherish oshi ♡</span>
      <span class="cover-star" style="right:22px;top:52px;font-size:26px">🎀</span>
      <span class="cover-star" style="left:20px;top:96px;font-size:18px">✦</span>
      <span class="cover-sticker cs2">推し活ノート ✦</span>
      <span class="cover-sticker cs3">★ OSHI ★</span>
      <span class="cover-star" style="right:34px;top:110px;font-size:34px;transform:rotate(16deg)">★</span>
    </div>
    <div class="cover-body">
      <div class="prof-row">
        <img class="avatar" id="profAvatar" alt="">
        <div style="flex:1;min-width:0">
          <div class="prof-name"><span id="profName">oshi life .</span> <small id="profHandle">(k-pop)</small></div>
          <div class="prof-sub" id="profSub">推し活ぜんぶ入り ✦ ファンメイド</div>
          <div class="prof-flowers" id="profFlowers">✿ ✿ ✿ ✿ ✿</div>
        </div>
      </div>
      <div class="prof-actions">
        <button type="button" class="pa-main" id="heroOshiBtn">＋ 推しを登録</button>
        <button type="button" class="pa-sub" data-go="life:compat">✎ 相性診断</button>
      </div>
    </div>
  </div>

  <div class="poster-title" id="posterTitle"><span class="pt-star">★</span>OSHI LIFE!<span class="pt-star">♡</span></div>
  <div class="poster-sub" id="posterSub">you're beary special ♡ 推しとの毎日を、もっと楽しく</div>

  <div class="home-tabs" id="homeTabs">
    <button type="button" class="home-tab on" id="tabHome">ホーム</button>
    <button type="button" class="home-tab" id="tabOshi">✦ 推しページ</button>
    <button type="button" class="home-tab" id="tabLife">✦ 推し活</button>
  </div>

  <section id="homeScreen">
    <div class="collage" id="collageSec">
      <span class="blob" style="left:-70px;top:-30px;width:230px;height:200px;background:rgba(196,181,253,.55);border-radius:58% 42% 55% 45%/48% 58% 42% 52%"></span>
      <span class="blob" style="right:-80px;top:180px;width:240px;height:210px;background:rgba(186,230,253,.6);border-radius:45% 55% 48% 52%/55% 45% 58% 42%"></span>
      <span class="deco" style="right:6px;top:-6px;font-size:44px;color:#c9a86a;transform:rotate(18deg)">★</span>
      <span class="deco" style="left:2px;top:250px;font-size:36px;color:#f2a7c3;transform:rotate(-14deg)">✿</span>
      <div class="big-photo"><img id="collageImg" alt="">
        <span class="cover-sticker cs3" style="left:-6px;top:18px" id="collageSticker">my oshi ★</span>
      </div>
      <div class="badges" id="badgeRow"></div>
      <div class="members" id="membersCard"><h3><span>my</span> MEMBERS</h3><div class="member-row" id="memberRow"></div></div>
      <div class="photo-strip" id="photoStrip"><img data-strip-img alt=""><img data-strip-img alt=""><img data-strip-img alt=""></div>
    </div>

    <div class="sheet" id="introSheet">
      <span class="deco" style="right:2px;top:-26px;font-size:34px;color:#ff8fb8;transform:rotate(14deg)">🎀</span><div class="sheet-head"><span class="dots">●●</span><span>FEED</span><span class="sp"></span><span class="hearts">♡ ✿</span></div>
      <div class="intro-grid">
        <div class="feed-card">
          <h3>Feed</h3>
          <div class="feed-note">about my oshi! トレカ交換・質問箱・当落報告は下のアーカイブから ✿</div>
          <div class="idcard" id="idCard">
            <img id="idImg" alt="">
            <div><div class="id-t">OSHI ID CARD</div><div class="id-n" id="idName">まだ未登録</div><div class="id-s" id="idSub">推しを登録してね</div></div>
          </div>
        </div>
      </div>
      <div class="notebook" id="notebook">✎ <b>今日の推しメモ</b><br><span id="noteBody">次の誕生日をチェック中…</span></div>
      <div class="sticker-row">
        <span class="bubble">推し活ノート ✦</span>
        <button type="button" class="sticker" style="background:#ffe08a;transform:rotate(-2deg)" data-go="life:gacha">♪ 今日の推し曲</button>
        <button type="button" class="sticker" style="background:#b8f1ff;transform:rotate(2deg)" data-go="life:count">誕生日カウントダウン</button>
        <button type="button" class="sticker" style="background:#ffc7dd;transform:rotate(-1deg)" id="homeMusicBtn">曲・MV検索</button>
      </div>
    </div>

    <div class="sheet" id="archSheet">
      <span class="deco" style="left:-4px;top:-24px;font-size:30px;color:#ffe08a;text-shadow:2px 2px 0 #2b2430;transform:rotate(-14deg)">★</span><span class="bubble" style="position:absolute;right:10px;top:-14px;z-index:6;transform:rotate(4deg)">archive ♡</span><div class="sheet-head"><span class="dots">●●</span><span>OSHI ARCHIVE</span><span class="sp"></span><span class="hearts">♡ 💬 🔖</span></div>
      <div class="arch-tools">
        <div class="arch-cats" id="archCats" role="tablist" aria-label="アーカイブのカテゴリ">
          <button type="button" class="arch-cat" data-arch-cat="all">すべて</button>
          <button type="button" class="arch-cat" data-arch-cat="daily">毎日使う</button>
          <button type="button" class="arch-cat" data-arch-cat="genba">現場</button>
          <button type="button" class="arch-cat" data-arch-cat="record">記録</button>
          <button type="button" class="arch-cat" data-arch-cat="play">遊ぶ</button>
        </div>
        <div class="arch-cats arch-subcats" id="archSubcats" role="tablist" aria-label="似た機能の絞り込み"></div>
        <div class="arch-pinbar" id="archPinbar"><span class="pin-label">✦ ピン留め</span></div>
        <div class="life-meta" style="margin-top:7px">カード右下の♡を押すと、よく使う機能を3つまでピン留めできるよ</div>
      </div>
      <div class="arch-grid" id="archGrid">
        <button type="button" class="arch wide" data-go="oshi"><span class="ph"><img data-arch-img alt=""><span class="tag">PROFILE</span><span class="heart">♡</span></span><b>推しページ</b><small>人気曲・アルバム・MV・スケジュール</small></button>
        <button type="button" class="arch" data-go="life:compat"><span class="ph"><img data-arch-img alt=""><span class="tag">DIAGNOSIS</span><span class="heart">♡</span></span><b>推し相性診断</b><small>結果はシェアできるよ</small></button>
        <button type="button" class="arch" data-go="life:trade"><span class="ph"><img data-arch-img alt=""><span class="tag">TRADE</span><span class="heart">♡</span></span><b>トレカ交換</b><small>譲・求を掲示板で</small></button>
        <button type="button" class="arch" data-go="life:gacha"><span class="ph"><img data-arch-img alt=""><span class="tag">SONG</span><span class="heart">♡</span></span><b>今日の推し曲</b><small>全曲ガチャで運命の1曲</small></button>
        <button type="button" class="arch" data-go="life:count"><span class="ph"><img data-arch-img alt=""><span class="tag">BIRTHDAY</span><span class="heart">♡</span></span><b>カウントダウン</b><small>誕生日まであと何日</small></button>
        <button type="button" class="arch" data-go="life:checkin"><span class="ph"><img data-arch-img alt=""><span class="tag">LIVE</span><span class="heart">♡</span></span><b>現場チェックイン</b><small>同じ公演の人を探そう</small></button>
        <button type="button" class="arch" data-go="life:cal"><span class="ph"><img data-arch-img alt=""><span class="tag">CALENDAR</span><span class="heart">♡</span></span><b>推し活カレンダー</b><small>誕生日・自分の予定・みんなの共有</small></button>
        <button type="button" class="arch" data-go="life:goods"><span class="ph"><img data-arch-img alt=""><span class="tag">GOODS</span><span class="heart">♡</span></span><b>欲しいもの</b><small>グッズリスト管理</small></button>
        <button type="button" class="arch" data-go="life:vote"><span class="ph"><img data-arch-img alt=""><span class="tag">VOTE</span><span class="heart">♡</span></span><b>投票ランキング</b><small>今週のお題に投票</small></button>
        <button type="button" class="arch" data-go="life:qbox"><span class="ph"><img data-arch-img alt=""><span class="tag">QUESTION</span><span class="heart">♡</span></span><b>匿名質問箱</b><small>同担に聞いてみよう</small></button>
        <button type="button" class="arch" data-go="life:korean"><span class="ph"><img data-arch-img alt=""><span class="tag">KOREAN</span><span class="heart">♡</span></span><b>韓国語フレーズ</b><small>現場・サイン会の一言</small></button>
        <button type="button" class="arch" data-go="life:ticket"><span class="ph"><img data-arch-img alt=""><span class="tag">TICKET</span><span class="heart">♡</span></span><b>当落報告</b><small>公演ごとの当選率</small></button>
        <button type="button" class="arch" data-go="life:comeback"><span class="ph"><img data-arch-img alt=""><span class="tag">COMEBACK</span><span class="heart">♡</span></span><b>カムバカレンダー</b><small>JST変換つき予定管理</small></button>
        <button type="button" class="arch" data-go="life:deadline"><span class="ph"><img data-arch-img alt=""><span class="tag">DEADLINE</span><span class="heart">♡</span></span><b>締切リマインダー</b><small>申込・当落・入金チェック</small></button>
        <button type="button" class="arch" data-go="life:collection"><span class="ph"><img data-arch-img alt=""><span class="tag">COLLECTION</span><span class="heart">♡</span></span><b>所持チェック</b><small>所持・求め・譲り管理</small></button>
        <button type="button" class="arch" data-go="life:log"><span class="ph"><img data-arch-img alt=""><span class="tag">LOG</span><span class="heart">♡</span></span><b>参戦ログ</b><small>現場の思い出カード</small></button>
        <button type="button" class="arch" data-go="life:since"><span class="ph"><img data-arch-img alt=""><span class="tag">SINCE</span><span class="heart">♡</span></span><b>推し歴</b><small>好きになった日から何日</small></button>
        <button type="button" class="arch" data-go="life:chant"><span class="ph"><img data-arch-img alt=""><span class="tag">CHANT</span><span class="heart">♡</span></span><b>掛け声練習</b><small>歌詞・カナルビ・訳</small></button>
        <button type="button" class="arch" data-go="life:share"><span class="ph"><img data-arch-img alt=""><span class="tag">SHARE</span><span class="heart">♡</span></span><b>シェア画像</b><small>9:16 / 16:9書き出し</small></button>
        <button type="button" class="arch" data-go="life:letter"><span class="ph"><img data-arch-img alt=""><span class="tag">LETTER</span><span class="heart">♡</span></span><b>ファンレター帳</b><small>韓国語フレーズと下書き</small></button>
        <button type="button" class="arch" data-go="life:godpart"><span class="ph"><img data-arch-img alt=""><span class="tag">GOD PART</span><span class="heart">♡</span></span><b>神パート帳</b><small>代表MVの神パート入り</small></button>
        <button type="button" class="arch" data-go="life:versions"><span class="ph"><img data-arch-img alt=""><span class="tag">VERSION</span><span class="heart">♡</span></span><b>バージョン比較</b><small>通常・日本語・リミックス</small></button>
        <button type="button" class="arch" data-go="life:lore"><span class="ph"><img data-arch-img alt=""><span class="tag">LORE</span><span class="heart">♡</span></span><b>世界観マップ</b><small>ストーリー時系列</small></button>
        <button type="button" class="arch" data-go="life:money"><span class="ph"><img data-arch-img alt=""><span class="tag">MONEY</span><span class="heart">♡</span></span><b>推し活家計簿</b><small>積立メーター付き</small></button>
        <button type="button" class="arch" data-go="life:packing"><span class="ph"><img data-arch-img alt=""><span class="tag">PACKING</span><span class="heart">♡</span></span><b>持ち物リスト</b><small>会場規模別テンプレ</small></button>
        <button type="button" class="arch" data-go="life:venue"><span class="ph"><img data-arch-img alt=""><span class="tag">VENUE</span><span class="heart">♡</span></span><b>会場メモ</b><small>見え方・アクセス</small></button>
      </div>
    </div>
    <div class="note" style="margin-top:18px">投稿は16歳以上のみ。みんなが見える場所では個人情報・SNS IDの交換は禁止です（SNS ID交換は取引ルームのDMの中だけOK）。</div>
  </section>

  <section id="oshiScreen" class="card hidden">
    <div class="oshi-switch" id="oshiSwitch"></div>
    <div id="oshiEmpty">
      <div class="oshi-hero">
        <div class="oshi-name">推しを登録しよう</div>
        <div class="oshi-sub">グループでも個人でも、いくらでも登録できます</div>
      </div>
    </div>
    <div id="oshiDetail" class="hidden">
      <div class="oshi-hero">
        <img id="oshiImg" alt="">
        <div class="oshi-name" id="oshiName"></div>
        <div class="oshi-sub" id="oshiMeta"></div>
        <div class="oshi-actions">
          <button type="button" class="chip" id="oshiMainBtn">メイン推しにする</button>
          <button type="button" class="chip" id="oshiRemoveBtn">登録を外す</button>
        </div>
      </div>
      <div class="oshi-sec-title">推し活メニュー</div>
      <div class="grid" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center">
        <button type="button" class="chip" data-oshi-menu="tracks" style="padding:14px 4px">♪<br>人気曲</button>
        <button type="button" class="chip" data-oshi-menu="albums" style="padding:14px 4px">✦<br>アルバム</button>
        <button type="button" class="chip" data-oshi-menu="mvs" style="padding:14px 4px">▶<br>MV一覧</button>
        <button type="button" class="chip" data-oshi-menu="schedule" style="padding:14px 4px">✦<br>スケジュール</button>
        <button type="button" class="chip" data-oshi-menu="links" style="padding:14px 4px">✦<br>公式リンク集</button>
        <button type="button" class="chip" data-oshi-menu="poll" style="padding:14px 4px">✦<br>同担アンケート</button>
      </div>
      <div id="oshiSecTracks" class="hidden">
        <div class="oshi-sec-title">人気曲</div>
        <div id="oshiTracks"></div>
      </div>
      <div id="oshiSecAlbums" class="hidden">
        <div class="oshi-sec-title">アルバム</div>
        <div class="album-grid" id="oshiAlbums"></div>
      </div>
      <div id="oshiSecMvs" class="hidden">
        <div class="oshi-sec-title">MV</div>
        <div style="display:flex;gap:8px;margin-bottom:10px">
          <input id="mvQuery" type="text" maxlength="40" placeholder="MVを検索（曲名）" autocomplete="off" style="flex:1">
          <button type="button" class="chip" id="mvSearchBtn">検索</button>
        </div>
        <div id="oshiMvs"></div>
      </div>
      <div id="oshiSecSchedule" class="hidden">
        <div class="oshi-sec-title">スケジュール</div>
        <div class="chips">
          <button type="button" class="chip" id="schedLiveBtn" aria-pressed="true">ライブ情報</button>
          <button type="button" class="chip" id="schedAlbumBtn" aria-pressed="false">アルバム情報</button>
        </div>
        <div id="oshiSchedule"></div>
        <div class="note">確認できた情報のみ表示しています</div>
      </div>
      <div id="oshiSecLinks" class="hidden">
        <div class="oshi-sec-title">公式リンク集</div>
        <div id="oshiLinks"></div>
      </div>
      <div id="oshiSecPoll" class="hidden">
        <div class="oshi-sec-title">同担アンケート「一番好きな曲は？」</div>
        <div id="oshiPoll"></div>
      </div>
    </div>
    <div class="oshi-sec-title">アーティストを追加</div>
    <div style="display:flex;gap:8px">
      <input id="artistQuery" type="text" maxlength="40" placeholder="推しの名前を入力" autocomplete="off" style="flex:1">
      <button type="button" class="chip" id="artistSearchBtn">検索</button>
    </div>
    <div id="artistResults" style="margin-top:12px"></div>
    <div class="note">情報は音楽サービスの公式データをもとに表示しています</div>
  </section>

  <section id="lifeScreen" class="card hidden">
    <div class="oshi-hero">
      <div class="oshi-name">✦ 推し活メニュー</div>
      <div class="oshi-sub">診断・掲示板・カウントダウン、ぜんぶ入り</div>
    </div>
    <div class="life-grid" id="lifeMenu"></div>
    <div id="lifeBody"></div>
    <div class="backup-box">
      <div class="oshi-sec-title">データ引き継ぎ</div>
      <div class="life-meta">推し登録・コレクション・参戦ログ・家計簿など、この端末に保存したデータをファイルに書き出して、機種変更やブラウザのデータ削除のあとに読み込めるよ。</div>
      <div class="row">
        <button type="button" class="btn" id="backupExport">書き出す</button>
        <button type="button" class="btn btn-sub" id="backupImportBtn">読み込む</button>
      </div>
      <div class="life-meta" style="margin-top:12px">公開前に、この端末の登録（推し・グッズ・ログ・家計簿など）と、みんなに共有した自分の投稿をまとめて消せるよ。固定した写真はそのまま残るよ。消す前に「書き出す」でバックアップがおすすめ。</div>
      <div class="row" style="margin-top:8px">
        <button type="button" class="btn btn-sub" id="resetMineBtn">私の登録をリセット</button>
      </div>
      <input type="file" id="backupFile" accept="application/json,.json" class="hidden">
      <div class="life-meta" id="backupMsg" style="margin-top:8px"></div>
    </div>
    <div class="note">投稿は16歳以上のみ。みんなが見える場所では個人情報・SNS IDの交換は禁止です（SNS ID交換は取引ルームのDMの中だけOK）。</div>
  </section>

  <footer>
    ファンメイドの非公式サイトです。各アーティスト・所属事務所とは関係ありません。<br>
    アーティスト・メンバー画像やジャケットは、音楽サービス・画像検索の公開画像を使用しています。
  </footer>
</div>

<!-- 音楽検索モーダル -->
<div id="musicModal" class="modal-back hidden">
  <div class="modal">
    <h2>♪ 曲を検索</h2>
    <p>曲名やアーティスト名で探して、30秒プレビューを聴けます。</p>
    <div class="music-search-row">
      <input id="musicQuery" type="text" maxlength="80" placeholder="曲名を入力" autocomplete="off">
      <button id="musicSearchBtn" type="button">検索</button>
    </div>
    <div class="music-results" id="musicResults"></div>
    <div class="music-note">「前半」はプレビューの先頭から、「後半」は15秒地点から再生します。<br>プレビュー音源：Deezer の30秒試聴</div>
    <div class="music-note">MVや未配信の曲はYouTubeで検索できます</div>
    <div class="yt-row">
      <input id="ytQuery" type="text" maxlength="80" placeholder="曲名 + MV" autocomplete="off">
      <button id="ytSearchBtn" type="button">YouTube検索</button>
    </div>
    <div class="music-results" id="ytResults"></div>
    <button id="musicClose" class="btn btn-sub">閉じる</button>
  </div>
</div>

<script>
(function(){
  "use strict";
  function storeGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function storeSet(k,v){ try { localStorage.setItem(k,v); return true; } catch(e){ return false; } }
  // 画像選び直し（2026-12-20）: 固定写真を一度だけ全部消して、
  // 高画質・顔が枠に収まる写真で全グループ選び直す。選び直した後は
  // また固定されて変わらない（マーカーがある端末では二度と消さない）。
  try {
    if(!storeGet("krt_photo_reselect_20261220e")){
      var __delKeys = [];
      for(var __i = 0; __i < localStorage.length; __i++){
        var __k = localStorage.key(__i);
        // BTSの固定写真は絶対に消さない（固定維持）
        if(__k && (__k.indexOf("krt_photo_fixed_") === 0 || __k.indexOf("krt_photo_good_") === 0)
          && __k.indexOf("_bts") === -1) __delKeys.push(__k);
      }
      __delKeys.forEach(function(k){ try { localStorage.removeItem(k); } catch(e){} });
      storeSet("krt_photo_reselect_20261220e", "1");
    }
  } catch(e){}
  var audio = new Audio();
  audio.preload = "none";
  var playingKey = "";
  var playingBtn = null;
  function $(id){ return document.getElementById(id); }
  // ===== アーティスト/メンバー画像（従来仕様） =====
  // カバー/アイコン/ID/推しページ = アーティスト写真（アー写）。
  // メンバー一覧 = 公式アー写（profile検索）。コラージュ/ストリップ/アーカイブ =
  // セルカ・マスター等の非宣材（candid検索）で、グループ写真とメンバー写真を混ぜる。
  // 一度決まった写真は固定キャッシュ（krt_photo_fixed_*）に保存し、同じ位置に
  // 同じ写真を出し続ける。固定済みがある枠は検索で上書きしない。
  function deezerPicOfKind(u, kind){
    u = String(u || "");
    var prefix = "https://cdn-images.dzcdn.net/images/" + kind + "/";
    if(u.indexOf(prefix) !== 0) return "";
    var rest = u.slice(prefix.length).split("/");
    if(rest.length < 2 || !/^[a-f0-9]+$/.test(rest[0])) return "";
    if(rest[1].indexOf("1000x1000-") !== 0 && rest[1].indexOf("500x500-") !== 0) return "";
    return u;
  }
  function deezerCoverPic(u){ return deezerPicOfKind(u, "cover"); }
  function hiRes(u){
    u = String(u || "").trim();
    if(u.indexOf("//") === 0) u = "https:" + u;
    if(u.indexOf("http://") === 0) u = "https://" + u.slice(7);
    if(u.indexOf("/photos/") === 0) return u;
    if(u.indexOf("data:image/jpeg;") === 0 || u.indexOf("data:image/png;") === 0
      || u.indexOf("data:image/webp;") === 0) return u;
    if(u.indexOf("https://") !== 0) return "";
    // Deezerは大きいサイズへ、Pinterestは原寸へ寄せる（表示用URLの正規化）
    u = u.replace(/(cdn-images\\.dzcdn\\.net\\/images\\/(?:artist|cover)\\/[a-f0-9]+\\/)\\d+x\\d+-/, "$11000x1000-");
    u = u.replace("i.pinimg.com/564x/", "i.pinimg.com/originals/")
         .replace("i.pinimg.com/736x/", "i.pinimg.com/originals/");
    return u;
  }
  // 表示枠の大きさに合ったサイズで読む（同じ写真・同じ位置のまま）。
  // 小さいタイルに原寸（originals/1000px）を落とすのが読み込み遅さの主因。
  // 固定・重複判定は従来どおり原寸URL（hiRes）で行う。
  function sizedPhotoUrl(u, el){
    u = hiRes(u);
    if(!u) return u;
    var need = 0;
    if(!el) need = 736; // 先読みはタイル表示用サイズで温める
    else {
      var w = 0;
      try { w = el.clientWidth || 0; } catch(e){}
      if(!w) return u; // 大きさ不明（非表示等）は原寸のまま
      need = w * Math.min(window.devicePixelRatio || 2, 3);
    }
    if(need <= 800 && u.indexOf("i.pinimg.com/originals/") !== -1)
      return u.replace("i.pinimg.com/originals/", "i.pinimg.com/736x/");
    if(need <= 560 && u.indexOf("cdn-images.dzcdn.net") !== -1)
      return u.replace("1000x1000-", "500x500-");
    return u;
  }
  // アーカイブ（下の方のタイル）は低優先で読み、画面に近づいたら高優先に上げる。
  // 上部の写真と帯域を取り合って全部遅くなるのを防ぐ。
  var __imgPriorityObserver = null;
  function prioritizeImg(el){
    if(!el) return;
    if(!el.hasAttribute || !el.hasAttribute("data-arch-img")){
      try { el.fetchPriority = "high"; } catch(e){}
      return;
    }
    try { el.fetchPriority = "low"; } catch(e){}
    if(typeof IntersectionObserver === "undefined"){
      try { el.fetchPriority = "auto"; } catch(e){}
      return;
    }
    if(!__imgPriorityObserver){
      __imgPriorityObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){
            try { en.target.fetchPriority = "high"; } catch(e){}
            __imgPriorityObserver.unobserve(en.target);
          }
        });
      }, { rootMargin: "700px 0px" });
    }
    __imgPriorityObserver.observe(el);
  }

  // 同一写真クラスタ（別URL再投稿・別クロップを事前に知覚ハッシュ等で同一視したもの）
  var PHOTO_DUP_CLUSTERS = {"https://i.ytimg.com/vi/yk2ifpmttnm/maxresdefault.jpg": "aespa-73", "https://i.ytimg.com/vi/euj87bkevi8/maxresdefault.jpg": "aespa-73", "https://pinkvilla.com/images/2025-01/133995648_aespa-6-2.jpg": "aespa-70", "https://preview.redd.it/karina-aespa-makes-her-official-met-gala-debut-at-the-2026-v0-tfyc66wze7zg1.jpg": "aespa-240", "https://preview.redd.it/karina-aespa-makes-her-official-met-gala-debut-at-the-2026-v0-kneqzw10f7zg1.jpg": "aespa-240", "https://i.redd.it/9fr0ctvzegv51.jpg": "aespa-263", "https://i.redd.it/x2v0o5z0fgv51.jpg": "aespa-263", "https://phinf.wevpstatic.net/mjaynja1mjlfmtq4/mdaxnzgwmdi2oda4ntk5.ewurvv_ng3tsfsyixh3wii9c6d6hbuz_659ya1runu0g.zbxlo68ibrngmyd_ouzl5cmgff1om17oulzvs43qid8g.jpeg/9f482684-7dab-4ced-a47d-3e4622b50e55.jpeg": "aespa-247", "https://phinf.wevpstatic.net/mjaynja1mjlfmtu2/mdaxnzgwmdi2nzgzota2.xrwa4zuf-7zen_un1qhw6vqhibe9-hsldimglowooxag.jp8b4ybifqnuoyazvl0vazbm5gjklodoe97jwl2wkysg.jpeg/cad349f6-c112-4df1-a041-8a936969003a.jpeg": "aespa-247", "https://phinf.wevpstatic.net/mjaynja1mjlfmty0/mdaxnzgwmdi2nzk1mjcz.8o235n2eihjgrid8wg_hzsvfaxtgnsgzaq36wbabyaug.8tvo-khmlg8vz-ghi2goa8wvvk0rt2kgg63ngmqjozqg.jpeg/1370dc30-0e45-46cf-9e0d-97091a089016.jpeg": "aespa-247", "https://dbkpop.com/wp-content/uploads/2020/10/aespa_winter_profile_3.jpg": "aespa-257", "https://dbkpop.com/wp-content/uploads/2020/10/aespa_winter_profile_1.jpg": "aespa-257", "https://dbkpop.com/wp-content/uploads/2022/06/aespa_girls_winter_teaser_1.jpg": "aespa-261", "https://dbkpop.com/wp-content/uploads/2020/10/aespa_winter_profile.jpg": "aespa-261", "https://i.redd.it/6mu0uv8mt1w51.jpg": "aespa-156", "https://dbkpop.com/wp-content/uploads/2020/10/aespa_giselle_profile_3.jpg": "aespa-156", "https://i.redd.it/nupjrgjgouv51.jpg": "aespa-202", "https://dbkpop.com/wp-content/uploads/2020/10/aespa_ningning_profile_2.jpg": "aespa-202", "https://static.wikia.nocookie.net/aespa/images/f/f8/the_culture%2c_the_future_teaser_ningning_%282%29.jpg/revision/latest": "aespa-205", "https://i.redd.it/q1rv719ya6de1.jpg": "aespa-205", "https://i.redd.it/80nxc2ala6de1.jpg": "aespa-205", "https://media.hearstapps.com/loop/seventeencover-v3b-1603815346.mp4/poster.jpg": "seventeen-34", "https://hips.hearstapps.com/hmg-prod/images/portrait-new-1603826191.png": "seventeen-34", "https://i.pinimg.com/95/e0/b3/95e0b32dc2a38f50fb1e33728b8bd3ff.jpg": "seventeen-19", "https://i.pinimg.com/7e/1e/7f/7e1e7fca5c702ea7b342c9cdec8c2fcc.jpg": "seventeen-19", "https://preview.redd.it/s-coups-at-met-gala-2025-seventeen-v0-yu45zlxo6tze1.jpg": "seventeen-684", "https://i.redd.it/yu45zlxo6tze1.jpg": "seventeen-684", "https://legacy.kpopping.com/b1/4/250525-seventeen-s-coups-10th-anniversary-b-day-party-burst-stage-documents-1.jpeg": "seventeen-54", "https://kpopping.com/documents/cb/4/250525-seventeen-s-coups-10th-anniversary-b-day-party-burst-stage-documents-14.jpeg": "seventeen-54", "https://i.pinimg.com/236x/60/ca/38/60ca38aff79d27d17acb57e054e1c066.jpg": "seventeen-381", "https://i.pinimg.com/474x/60/ca/38/60ca38aff79d27d17acb57e054e1c066.jpg": "seventeen-381", "https://i.redd.it/v943724sitd91.jpg": "seventeen-155", "https://0.soompi.io/wp-content/uploads/2022/07/26155616/hoshi-9.jpeg": "seventeen-155", "https://phinf.wevpstatic.net/mjaynja5mjhfmty1/mdaxnzkwntixntmzmzm2.1ktwwkmnjtbfujokfwkxm3cglbtqocab3vengwphv-qg.z9aciyogxkmxfjgze7vpf9hqxrq9smohvynwne7jzzqg.jpeg/0bc5c599-b29b-4974-af94-53610e6c90f7.jpeg": "seventeen-720", "https://i.scdn.co/image/ab6761610000e5eb9aa91d54d381fc35e8396846": "seventeen-720", "https://phinf.wevpstatic.net/mjaynta5mdlfmjy4/mdaxnzu3ndizmzyxmtq0.4vljsseyr41dyucsxlsrowrhqcpm102q5u7mldrus8ag.s7y_saeife90fohu-k7jkixh9yicoqqsdch6ssth1t4g.jpeg/88266df2-2c22-429b-83f4-0797f5428d83.jpeg": "seventeen-720", "https://cdn.kpopping.com/idols/joshua/_live/profile_1790532612581_80f9555f-1013-47df-a922-b8c759d82c1d.jpg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynja5mjhfmjyy/mdaxnzkwntixntiyndi1.lyle7cgtzjbmrtvdu9nmisyx7xs7u21vwzxcljklpjog.i9myu_fwlhoy8utvnt3xc0xrdbeuqx_s1ghl3aftkreg.jpeg/998c9a19-a7be-4e0c-beb9-fafcb995dc97.jpeg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynta1mdhfmtu2/mdaxnzq2nza3ndgxmtcw.m483zkrlgy3nqpmutfndqg_8iwhfb6hhbz9hitxdpjmg.okyx1kqemckq6p9sgniql2hdwywxxkotn0fgbt66v4wg.jpeg/f6cc84d3-eb64-445a-aae8-2bcbbf3a2ba0.jpeg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynta1mdhfotag/mdaxnzq2nza3ndk3mday.brfm1l3ttfqfqe-gaozv_2pidh962ankwarwb0ls03yg.0oefdnxzobulfpv77fn2_nvtmvrjizyobucvvd5nfcug.jpeg/b399ef13-96a3-44d0-b6a8-567ac922b949.jpeg": "seventeen-720", "https://cdn.kpopping.com/idols/jun/_live/profile_1790565030934_179a2731-6bdb-4c4d-9014-f182c648d660.jpg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynjewmtzfmjuy/mdaxnzkymtyxodq5ntqx.r101xmnxiqiis7hxpveyzipijqrsnrr2newjls9-g28g.4hwjbtsyetcxvo5kdno2agukb0ydhxqftkekdxqqwzgg.jpeg/c146870b-7c35-407c-b16f-8d1957d345cc.jpeg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynja2mtffmju4/mdaxnzgxmtg5nzm0mdm4.iyl2zxqnjfrmedm3rsi8prgbsf1ij2uhnak1uuqpn0yg.q2bqh2fukmxmjqonyg-0g_4joyk-eao99iaw3x2sxkig.png/7f773b95-8e46-43be-9efa-162e974e8932.png": "seventeen-720", "https://phinf.wevpstatic.net/mjaynta5mdlfmjgz/mdaxnzu3ndizmzmxmzax.ozoofa1ymj527uml57q1mo6km9djtozitklyrmniileg.ootgxgz1xk4gxxwlhrsyenfvnwnpy0gqopbuofwuogcg.jpeg/8c9169eb-062c-4dcc-b07c-33a5014ff5de.jpeg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynteymjnfnzgg/mdaxnzy2ndk1mjizmdg2.aflg7nnqrtdccygganyvmi8ssg4jkvnbcn_36xlf-zeg.u-zt2z7_dxw4qnrrsr4cquvrycnpxcr7xckpyrwuolcg.jpeg/231164a9-0ae3-43b2-b632-59f82e3d1771.jpeg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynteymjnfmjey/mdaxnzy2ndk1mjqwnzg1.hghx64ntw-njmezljzjvoogygcqgtglhaue0ovkfpgeg.dizbxgt7gqe-n-0pdal7vbbbddngerypgndjsji5ig8g.jpeg/db05cfaa-313c-4bad-a967-b72104f3922a.jpeg": "seventeen-720", "https://phinf.wevpstatic.net/mjaynja2mtffmtc3/mdaxnzgxmtg5nzezndm4.9-pugw27mviochblesczihxyyn5ncw8guljsogp6tueg.y2y8bsa1kunco06nti50f6kamxjmw3g0r1lrwuii73kg.png/6817db2c-fb81-48f8-ae7b-4928ec0a8de8.png": "seventeen-720", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/238a4e6c7ce941a997ee07204b6d0f43859.jpg": "seventeen-734", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/seventeen-8th-mini-album-your-choice-official-photo-documents-3_1.jpg": "seventeen-734", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/seventeen/members/dino-1790119889690-weverse_1-295000276-compressed.jpg": "seventeen-429", "https://billboard.com/wp-content/uploads/2025/07/dino-cr-courtesy-of-pledis-entertainment-press-2025-billboard-1548-.jpg": "seventeen-429", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/240909-seventeen-mingyu-lollapalooza-in-berlin-documents-1.jpg": "seventeen-749", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/seventeen-8th-mini-album-your-choice-official-photo-documents-2_8.jpg": "seventeen-749", "https://cdn.kpopping.com/idols/seungkwan/profile.png": "seventeen-540", "https://pub-dc9a9c6ac2a64ba48bce426ced0ac56a.r2.dev/idols/seungkwan/profile.png": "seventeen-540", "https://image.koreajoongangdaily.com/10840804.webp": "seventeen-541", "https://i.pinimg.com/62/df/87/62df87c7ca44ba3409d55ba19116823a.jpg": "seventeen-541", "https://imgix.bustle.com/uploads/image/2022/12/22/8c9cd5d8-f739-4075-b71d-7bafbc103a86-clean_vernon-black-eye_3.jpeg": "seventeen-583", "https://i.redd.it/n9zvtadm8o6a1.jpg": "seventeen-583", "https://i.pinimg.com/e5/7b/7c/e57b7c4baf1d3364bdc8805308d94bb7.jpg": "seventeen-590", "https://i.pinimg.com/23/3a/25/233a2591b64c84021385700defa26c53.jpg": "seventeen-590", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/scoups.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/joshua.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/wonwoo.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/woozi.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/the8.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/dk.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/seungkwan.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/dino.jpg": "seventeen-780", "https://s3-ap-northeast-1.amazonaws.com/pf-web/fanclubs/15/assets/17/images/profile/vernon.jpg": "seventeen-780", "https://pbs.twimg.com/media/gp3v1xia4aa7vpf": "seventeen-707", "https://pbs.twimg.com/media/gqbxqk5wmaagqls": "seventeen-707", "https://legacy.kpopping.com/ae/1/230425-seventeen-son-ogong-super-mv-filming-behind-cuts-exclusive-photos-by-dispatch-jun-documents-1.jpeg": "seventeen-747", "https://legacy.kpopping.com/35/4/230425-seventeen-son-ogong-super-mv-filming-behind-cuts-exclusive-photos-by-dispatch-woozi-documents-1.jpeg": "seventeen-747", "https://legacy.kpopping.com/bc/1/230425-seventeen-son-ogong-super-mv-filming-behind-cuts-exclusive-photos-by-dispatch-mingyu-documents-1.jpeg": "seventeen-747", "https://i.pinimg.com/6b/7b/db/6b7bdbca0cf245702c7044f6c5458d2c.jpg": "blackpink-110", "https://pbs.twimg.com/media/fzku0ljacaaqyx2": "blackpink-199", "https://assets.teenvogue.com/photos/65e747615328122f45512978/16:9/w_2560%2cc_limit/self-portrait_ss24%2520campaign_jisoo_%25c2%25a9self-portrait_yoon%2520jiyong_01_press%2520(clean).jpg": "blackpink-75", "https://billboard.com/wp-content/uploads/2024/03/do-not-reuse-blackpink-self-portrait-billboard.jpg": "blackpink-75", "https://media.allure.com/photos/5f8dac2d2689023f4ca7091a/1:1/w_2333,h_2333,c_limit/lisa%20blackpink%20mac%20campaign.jpg": "blackpink-233", "https://media.allure.com/photos/5f8dac2d2689023f4ca7091a/16:9/w_2560%2cc_limit/lisa%2520blackpink%2520mac%2520campaign.jpg": "blackpink-233", "https://dims.apnews.com/dims4/default/f3b0768/2147483647/strip/true/crop/6229x4153+0+0/resize/599x399!/quality/90/": "twice-15", "https://courant.com/wp-content/uploads/2026/03/twice_portrait_session_76028-1.jpg": "twice-15", "https://i.ytimg.com/vi/rzm4ddrj3ky/maxresdefault.jpg": "twice-419", "https://i.ytimg.com/vi/_vn7x-ijnho/maxresdefault.jpg": "twice-419", "https://i.ytimg.com/vi/_k-u_xm_ruy/maxresdefault.jpg": "twice-419", "https://i.ytimg.com/vi/edjbiabu4we/maxresdefault.jpg": "twice-419", "https://i.ytimg.com/vi/rp-hg6-qtli/maxresdefault.jpg": "twice-419", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/twice-taste-of-love-10th-mini-album-teasers-documents-3.jpg": "twice-170", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/twice-taste-of-love-10th-mini-album-teasers-documents-4.jpg": "twice-170", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/twice-taste-of-love-10th-mini-album-teasers-documents-5.jpg": "twice-170", "https://dbkpop.com/wp-content/uploads/2021/05/twice_taste_of_love_teaser_concept_taste_sana.jpg": "twice-170", "https://kpopping.com/_next/image": "exo-450", "https://upload.wikimedia.org/wikipedia/commons/7/72/nayeon_251120_1.jpg": "twice-137", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/twice/members/nayeon-1765414669759-nayeon_251120_1.jpg": "twice-137", "https://msp.c.yimg.jp/images/v2/tpvpbyox1wpnvi1uonsgelgi4izfm1ib29jislotgfglmw6efrssimcacfcmfcpppvdbmz1cdhgx70rao-jjam0kitgh0bcryejl4yskg5urifanuxk_sbsjy6uctejf9our823zi2ttqg0w8pyrfhzzhkrnaowpfi7jcfgiuulx4kvq_1o1uv3xcjxnpffg7m8wm2rdu82vmifn1pv4ryvswppxn31fukyptly68-0umdfe7x7o07klkkqviypigk7z1olrbzjnj0ey3vhgy5tdra64fseciuleh2tkfgiw6n8kd7dimo0fmu7ucxu_t7rdjsib2rjaxod4jqfojpwuodq1_u0s7pwsrkmcjnc=/452384387_1834419747039461_7460423078003623848_n.jpg": "twice-223", "https://i.pinimg.com/9f/ba/6b/9fba6bebd7e05e23bbb378331d987b4e.jpg": "twice-223", "https://i.redd.it/flxl177m0hia1.jpg": "twice-313", "https://i.pinimg.com/34/e2/1a/34e21a2f0c492caec57f87b053ccabe6.jpg": "twice-313", "https://i.pinimg.com/a8/78/88/a878882362328056fd7693c3ee2de903.jpg": "twice-339", "https://i.pinimg.com/8e/8e/d3/8e8ed3242c4f6c31fdcb4b19bd3b7347.jpg": "twice-339", "https://i.redd.it/witomp7ya9hd1.jpg": "twice-502", "https://preview.redd.it/twice-tzuyu-the-1st-mini-album-aboutzu-concept-photo-1-v0-witomp7ya9hd1.jpg": "twice-502", "https://legacy.kpopping.com/b1/1/twice-chaeyoung-for-esquire-2024-special-photobook-once-more-scans-documents-1.jpeg": "twice-389", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/twice-chaeyoung-for-esquire-2024-special-photobook-once-more-scans-documents-4.jpg": "twice-389", "https://dbkpop.com/wp-content/uploads/2022/06/twice_im_nayeon_teaser_concept_5.jpg": "twice-435", "https://legacy.kpopping.com/b4/3/twice-nayeon-im-nayeon-concept-teasers-documents-1.jpeg": "twice-435", "https://aop-emtg-jp.s3-ap-northeast-1.amazonaws.com/prod/public/twice/contents/information/67330da5bf3b152f09750cb4ad02c036.jpg": "twice-470", "https://aop-emtg-jp.s3-ap-northeast-1.amazonaws.com/prod/public/twice/contents/information/b727f9f25732f2530409581622d8eb2c.jpg": "twice-470", "https://aop-emtg-jp.s3-ap-northeast-1.amazonaws.com/prod/public/twice/contents/information/74004d2c59f041379e9e28bafc5b6638.jpg": "twice-470", "https://dbkpop.com/wp-content/uploads/2018/10/twice_yes_or_yes_dahyun_1.jpg": "twice-500", "https://dbkpop.com/wp-content/uploads/2018/10/twice_yes_or_yes_tzuyu_1.jpg": "twice-500", "https://media.voguearabia.com/photos/6849780b0bacb0ceac7bd8b2/1:1/w_3750,h_3750,c_limit/2176298441": "straykids-24", "https://media.voguearabia.com/photos/6849780b0bacb0ceac7bd8b2/2:3/w_2560%2cc_limit/2176298441": "straykids-24", "https://lemon8-app.com/seo/image": "straykids-234", "https://pub-dc9a9c6ac2a64ba48bce426ced0ac56a.r2.dev/idols/bang-chan/_live/bio_1792073597013_00fcfdbc-03b6-41b0-b564-682eae3d4415.jpg": "straykids-378", "https://cdn.kpopping.com/idols/bang-chan/_live/profile_1791233113318_d27eac37-dc77-420c-b2aa-04537c209517.jpg": "straykids-378", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/bildschirmfoto_2024-03-20_um_14.24.31.png": "straykids-405", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/bildschirmfoto_2024-03-20_um_14.59.56.png": "straykids-405", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/bildschirmfoto_2024-03-27_um_11.01.34_168b9ee3-e724-41d4-b1ca-b67edc3787ff.png": "straykids-398", "https://nolae.eu/cdn/shop/articles/han-stray-kids-profil-127726.jpg": "straykids-398", "https://pub-dc9a9c6ac2a64ba48bce426ced0ac56a.r2.dev/idols/han/profile.jpg": "straykids-411", "https://pub-dc9a9c6ac2a64ba48bce426ced0ac56a.r2.dev/idols/changbin/profile.jpg": "straykids-411", "https://assets.teenvogue.com/photos/634db26f40ce7fba82300c09/master/w_1600%2cc_limit/ive3.png": "ive-27", "https://assets.teenvogue.com/photos/634da51c3dddfe8a6cda30b7/3:2/w_2007,h_1338,c_limit/ive3.png": "ive-27", "https://dbkpop.com/wp-content/uploads/2021/11/ive_members_profile_love_dive.jpg": "ive-336", "https://dbkpop.com/wp-content/uploads/2023/04/ive_ive_ive_teaser_rei_1.jpg": "ive-336", "https://static.asiachan.com/kim.gaeul.full.280404.png": "ive-152", "https://i.redd.it/ctl91weuzdx71.jpg": "ive-152", "https://legacy.kpopping.com/d5/0/ive-liz-first-world-tour-show-what-i-have-bts-with-dispatch-documents-1.jpeg": "ive-182", "https://dispatch.cdnser.be/cms-content/uploads/2023/11/22/4786c278-953e-4b84-af97-1223bd4d37a1.jpg": "ive-182", "https://i.pinimg.com/a9/22/08/a922082772f299ee8755fd3a37ce159e.jpg": "ive-239", "https://i.pinimg.com/da/37/1e/da371e4bf379dadd96cd55ce5854dd82.jpg": "ive-239", "https://dbkpop.com/wp-content/uploads/2021/11/ive_leeseo_debut_profile_photo_1.jpg": "ive-258", "https://static.wikia.nocookie.net/kpop/images/7/77/ive_leeseo_profile_photo_%281%29.png/revision/latest/scale-to-width-down/1200": "ive-258", "https://i.redd.it/b0vmmrhhj6y71.jpg": "ive-258", "https://static.wikia.nocookie.net/ive/images/b/b1/leeseo_eleven_concept_photo_(1).jpg/revision/latest": "ive-281", "https://lh3.googleusercontent.com/itogd-8sltd5j7bok9bdd9s4h7ycyaj-1lzivpkarry4d9anoqo3kh5v8qym-rnbfb-mpnmyb101bwyrengzkkn3d-s2w1izgvjjhul8zd856w=nu-e365-rj-q80-w925": "ive-281", "https://i.redd.it/sj1dix9yu6x71.jpg": "ive-304", "https://i.redd.it/i37u7k6zu6x71.jpg": "ive-304", "https://i.redd.it/1mdp4ixkezx71.jpg": "ive-332", "https://preview.redd.it/211106-ive-rei-debut-profile-photos-v0-h2o6cbhnezx71.jpg": "ive-332", "https://image.koreajoongangdaily.com/12767443.webp": "enhypen-2", "https://images.squarespace-cdn.com/content/v1/62886298592584625be0e1f6/c7e82027-891f-425e-9f36-f47b966706fc/enhypen+ot6.jpg": "enhypen-2", "https://i.ytimg.com/vi/5e2lzcyfafw/maxresdefault.jpg": "enhypen-167", "https://i.ytimg.com/vi/sx0uq13n0_y/maxresdefault.jpg": "enhypen-167", "https://legacy.kpopping.com/8a/5/240912-enhypen-instagram-update-heeseung-documents-1.jpeg": "enhypen-134", "https://kpopping.com/documents/0c/5/800/240912-enhypen-instagram-update-heeseung-documents-2.jpeg": "enhypen-134", "https://i0.wp.com/kstationtv.com/wp-content/uploads/2025/07/enhypen-jay.jpg": "enhypen-149", "https://wimg.mk.co.kr/news/cms/202507/18/news-p.v1.20250718.278f37eac0a3467f88e8589a5fea58b7_p1.jpg": "enhypen-149", "https://realsound.jp/wp-content/uploads/2025/06/20250611-enhypen-04.jpg": "enhypen-187", "https://i.pinimg.com/d5/e1/47/d5e147b7e2eb214306520c6433332481.jpg": "enhypen-187", "https://preview.redd.it/am-i-going-insane-or-is-this-not-jake-v0-x683mxgp3w9d1.jpeg": "enhypen-191", "https://i.pinimg.com/75/e9/30/75e93018ff0d5e7d4d018df9d416e1ad.jpg": "enhypen-191", "https://kpopping.com/documents/8d/3/230928-enhypen-jake-at-dark-moon-x-lotte-world-special-stage-documents-15.jpeg": "enhypen-200", "https://legacy.kpopping.com/a3/1/230928-enhypen-jake-at-dark-moon-x-lotte-world-special-stage-documents-1.jpeg": "enhypen-200", "https://i.pinimg.com/e4/07/d8/e407d82306acfebfa8eeb5cd786d7dc3.jpg": "enhypen-248", "https://i.pinimg.com/f0/8e/d4/f08ed4eb8f828c4e4e9e37f80f197c8c.jpg": "enhypen-248", "https://i.pinimg.com/8d/6a/05/8d6a05b81886916b75fc3b3829b1a48a.jpg": "enhypen-265", "https://i.pinimg.com/c2/49/e2/c249e20cd8c7be2948d74dd178f7422a.jpg": "enhypen-265", "https://i.pinimg.com/24/59/0f/24590f993fe9a38969bfd689f214b10a.jpg": "enhypen-317", "https://i.pinimg.com/da/06/e3/da06e3fca4fa8985894ddffdad2c1379.jpg": "enhypen-317", "https://dbkpop.com/wp-content/uploads/2020/09/enhypen_official_profile_jungwoo_3.jpg": "enhypen-400", "https://dbkpop.com/wp-content/uploads/2020/09/enhypen_official_profile_jay_3.jpg": "enhypen-400", "https://dbkpop.com/wp-content/uploads/2020/09/enhypen_official_profile_sunghoon_2.jpg": "enhypen-400", "https://dbkpop.com/wp-content/uploads/2020/11/enhypen_border_day_one_concept_dawn_jay_1.jpg": "enhypen-417", "https://dbkpop.com/wp-content/uploads/2020/11/enhypen_border_day_one_concept_dawn_jake_1.jpg": "enhypen-417", "https://dbkpop.com/wp-content/uploads/2020/11/enhypen_border_day_one_concept_dawn_sunghoon_1.jpg": "enhypen-417", "https://dbkpop.com/wp-content/uploads/2020/11/enhypen_border_day_one_concept_dawn_sunoo_1.jpg": "enhypen-417", "https://dbkpop.com/wp-content/uploads/2020/11/enhypen_border_day_one_concept_dawn_ni-ki_1.jpg": "enhypen-417", "https://i.redd.it/t0fs09pygdvg1.jpg": "enhypen-418", "https://i.redd.it/v8v08xpvgdvg1.jpg": "enhypen-418", "https://images.squarespace-cdn.com/content/v1/62886298592584625be0e1f6/aacefe48-0ab4-41eb-9104-79af47953443/enhypen+bw+sin+bliss-23.jpeg": "enhypen-404", "https://images.squarespace-cdn.com/content/v1/62886298592584625be0e1f6/aacefe48-0ab4-41eb-9104-79af47953443/enhypen%20bw%20sin%20bliss-23.jpeg": "enhypen-404", "https://billboard.com/wp-content/uploads/media/tomorrow-x-together-txt-press-photo-2019-billboard.jpg": "txt-7", "https://dbkpop.com/wp-content/uploads/2019/01/txt_profile_1.jpg": "txt-7", "https://dbkpop.com/wp-content/uploads/2019/01/txt_soobin_profile_blue_hour.jpg": "txt-7", "https://dbkpop.com/wp-content/uploads/2019/01/txt_members_profile_minisode_2_thursdays_child.jpg": "txt-7", "https://kpopofficial.com/wp-content/uploads/2023/01/25-kpop-txt-members-yeonjun-profile.jpg": "txt-267", "https://kpopofficial.com/wp-content/uploads/2023/01/26-kpop-txt-members-soobin-profile.jpg": "txt-267", "https://pbs.twimg.com/media/frhjujfuyairsqj": "txt-29", "https://api.elle.com.hk/var/site/storage/images/9/0/2/5/38265209-1-chi-hk/3364a6307795b77c6adb1d14fc7dd998__1_.jpg": "txt-29", "https://papermag.com/media-library/image.jpg": "txt-248", "https://0.soompi.io/wp-content/uploads/2024/09/11080708/yeonjun_ce339d.jpeg": "txt-136", "https://i.redd.it/g4mkwu0k37od1.jpg": "txt-136", "https://legacy.kpopping.com/31/4/230212-txt-twitter-update-yeonjun-documents-3.jpeg": "txt-146", "https://i.pinimg.com/d4/ec/13/d4ec13a6c86505c2b912b8d6a32b9976.jpg": "txt-146", "https://i.redd.it/2mg0rmzoync91.png": "txt-239", "https://i.pinimg.com/d9/4a/58/d94a5893e74a91956ffa82ff62ef8dc2.jpg": "txt-239", "https://cdn.kpopping.com/idols/soobin2/_live/profile_1793269473959_71d2619f-10ed-493d-bc05-284b739ef10c.jpg": "txt-263", "https://officialsite.cds-jp.online/prod/profile_member/103/217/458171111ebb4f40ac024d55dbe7182d.webp": "txt-263", "https://phinf.wevpstatic.net/mjaynjexmtzfmzgg/mdaxnzk0ode5mjcymtkz.jkvzo-6e5qbb4djn9k-wra6q4tqgr32blujxv6d3t6ig.hvlne74_h-vohfizlambxzs8ttprymmnbdn-ck3dgnwg.jpeg/cd095c84-03c3-49f1-b5c7-5152996a0fb0.jpeg": "txt-299", "https://phinf.wevpstatic.net/mjaynjexmtzfmte1/mdaxnzk0ode5nje3otex.o39mzj-8tutltiutw9r6rcylud8llz7mucbyoqhzfseg.rqwfk3xhbfj9nhi43c8xoiixpllbx8h-x8vwm6nzh6cg.jpeg/a9dffbcd-e431-4ad6-ac17-a55bb2396f01.jpeg": "txt-299", "https://phinf.wevpstatic.net/mjaynjexmtzfmjew/mdaxnzk0ode5njm5nzi2.yc-_d_s3fucamlc5ue0jlbsn9k4samgt8g7a_a1wq7ig.l1k-8kfnrmpayqige4iumegsahudkmde1sjq2xbnpdog.jpeg/745a5005-7a24-4c35-8fb0-05642a5cbac0.jpeg": "txt-299", "https://phinf.wevpstatic.net/mjaynjexmtzfmjgg/mdaxnzk0ode5njcznti5.sgux7cz5xkvlz7rqioxrguzu-cormepmcujuauejbl0g.kx_zoo95vqdw198iceayvnwdm8r-e3w7kdmfw8nk224g.jpeg/d74860d4-77e5-4a7a-a696-005d140b0b07.jpeg": "txt-299", "https://cdn.kpopping.com/idols/yeonjun/_live/profile_1793269461151_9a2e7c1c-76f8-4042-ae3b-ac98755cea85.jpg": "txt-272", "https://officialsite.cds-jp.online/prod/profile_member/103/218/08b41ba0d93f42e388688a8b6c6901f7.webp": "txt-272", "https://cdn.kpopping.com/idols/huening-kai/_live/profile_1793269531488_de2f88db-3b0d-4627-a46f-d591302b2379.jpg": "txt-296", "https://officialsite.cds-jp.online/prod/profile_member/103/221/5840a1e9fa2645f495a0d20be23e0f24.webp": "txt-296", "https://assets-metrostyle.abs-cbn.com/prod/metrostyle/attachments/97e75ffd-5bed-4b15-8ded-727f5a7a967e_newjeans2.jpeg": "newjeans-49", "https://assets-metrostyle.abs-cbn.com/prod/metrostyle/attachments/60d20df5-70d4-4dcd-a7ce-9170a04c2dfe_newjeans.jpg": "newjeans-49", "https://cdn.i-scmp.com/sites/default/files/styles/public/d8/images/canvas/2023/01/13/317dc96f-2f4d-4dd9-8111-ec47d1af2d3f_b6ba558d.jpg": "newjeans-33", "https://img.i-scmp.com/cdn-cgi/image/fit=contain,width=1024,format=auto/sites/default/files/d8/images/canvas/2023/05/22/20d1e54e-d0b2-4dda-8c6f-3fcc9908d698_d7491f3d.jpg": "newjeans-33", "https://i.pinimg.com/1f/7f/68/1f7f686045155dde23eddd43e69e2d79.jpg": "newjeans-142", "https://i.pinimg.com/15/91/fb/1591fbfbc8a5fc1d3f5732ccaf1600c3.jpg": "newjeans-244", "https://i.pinimg.com/d0/69/5b/d0695b4af7160d86da995cccf99a0345.jpg": "newjeans-244", "https://designscene.net/wp-content/uploads/2023/11/newjeans-minji-harpers-bazaar-thailand-02.jpg": "newjeans-226", "https://i.pinimg.com/bc/5b/66/bc5b66a981e5a0b7a2d93a0265a16362.jpg": "newjeans-99", "https://i.pinimg.com/3a/5d/c8/3a5dc8c0e09ea08e9efc328d3fa4572f.jpg": "newjeans-62", "https://i.pinimg.com/de/80/2a/de802a5edc80e6f9d2d6588f5f8253ad.jpg": "newjeans-62", "https://i.pinimg.com/03/71/5b/03715b2f8dcb42c0d1d7531bab0ff900.jpg": "newjeans-110", "https://i.pinimg.com/3b/12/5a/3b125a722b94b8edc449a99f2b7bbed0.jpg": "newjeans-110", "https://neo2.com/wp-content/uploads/2025/01/danielle-marsh-de-new-jeans-embajadora-de-omega-y-nuevo-speedmaster-de-meteorito-03.jpg": "newjeans-111", "https://i.redd.it/f5vhqwv35e7e1.jpg": "newjeans-111", "https://celebmafia.com/wp-content/uploads/2023/11/danielle-newjeans-photo-shoot-for-allure-magazine-korea-december-2023-4.jpg": "newjeans-114", "https://kpopbeen.com/wp-content/uploads/2025/12/danielle.jpg": "newjeans-114", "https://kpopping.com/documents/65/2/800/241210-newjeans-instagram-update-danielle-documents-8.jpeg": "newjeans-144", "https://i.pinimg.com/1d/a5/10/1da510d03eb23421350f35bf9dfe8703.jpg": "newjeans-144", "https://i.pinimg.com/34/4d/be/344dbe3c677fd915d0d7e13d5ed733f4.jpg": "newjeans-154", "https://i.pinimg.com/41/49/31/4149319da40a9486352c42a7230e8b20.jpg": "newjeans-154", "https://i.redd.it/6cxqnsamyqrd1.jpg": "newjeans-172", "https://legacy.kpopping.com/f8/1/240929-newjeans-instagram-update-with-haerin-documents-1.jpeg": "newjeans-172", "https://i.redd.it/zhi263u0qobd1.jpg": "newjeans-206", "https://f.ptcdn.info/782/084/000/lyglxqlmilypwsn5j88-o.jpg": "newjeans-206", "https://image.koreaboo.com/2024/05/hyein_sbs-1.jpg": "newjeans-273", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/newjeans/members/hyein-1764909057118-hyeinnewjeans.jpg": "newjeans-273", "https://phinf.wevpstatic.net/mjaynja3mjjfmtq0/mdaxnzg0nza3njqxody3.2jbrqbe81lbwhtk4eexluqqr0qrvcih644pgo6hewe8g.1ytdqsaqqpe9-4ckvuxgzqi55uddsgqvg43-z61ixzsg.jpeg/edb91bcb-4c7b-42a1-80b7-3ed7edd057e3.jpeg": "newjeans-297", "https://phinf.wevpstatic.net/mjaynja3mjjfmjc2/mdaxnzg0nza3njy3mjk2.hlg5ejtucjnnuvmkxees535ebujrtqzz4w7ysyprlweg.k_uh0e8wlw-oxecfctajrcil96jymekaik2bh9euq7ag.jpeg/f343ce77-c935-4d63-aad7-cdb9fc23b737.jpeg": "newjeans-297", "https://i.redd.it/jqr7b1cppis81.jpg": "lesserafim-3", "https://lh3.googleusercontent.com/hydykh0vstf6_mhfr07t0ehcehklynhpda2gjdtk7kukprljwp2s1q56ekn3jft1zq9pfwn23vvpqsqf4rjpeapl493xwmf6fd3fw8jqxhk526xnmfnwhp_p0hy1dllfim_kzhrshrs=w2400": "lesserafim-3", "https://interviewmagazine.com/wp-content/uploads/2026/09/4_le-sserafim_pureflow_backstage.jpg": "lesserafim-93", "https://interviewmagazine.com/wp-content/uploads/2026/09/huh-yunjin.jpg": "lesserafim-93", "https://i.redd.it/60ckzjq7xbr81.jpg": "lesserafim-260", "https://i.redd.it/aem31wq7xbr81.jpg": "lesserafim-260", "https://static.wikia.nocookie.net/le-sserafim/images/0/0d/sakura_pureflow_pt.1_yusu_lily_concept_photo_%281%29.jpeg/revision/latest/scale-to-width-down/1200": "lesserafim-65", "https://allkpop.com/upload/2026/10/content/211111/1792595463-allkpop-header-photo.jpg": "lesserafim-65", "https://upload.wikimedia.org/wikipedia/commons/2/20/huh_yunjin_of_le_sserafim%2c_january_10%2c.png": "lesserafim-89", "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/huh_yunjin_of_le_sserafim%2c_january_10%2c_2025.png/960px-huh_yunjin_of_le_sserafim%2c_january_10%2c.png": "lesserafim-89", "https://legacy.kpopping.com/5e/1/221109-le-sserafim-huh-yunjin-instagram-update-documents-1.jpeg": "lesserafim-113", "https://i.pinimg.com/7c/25/9e/7c259e517ae0654da262729418455e4d.jpg": "lesserafim-113", "https://media.gettyimages.com/id/2026607023/photo/le-sserafims-3rd-mini-album-easy-showcase.jpg": "lesserafim-187", "https://media.gettyimages.com/id/2026613924/photo/le-sserafims-3rd-mini-album-easy-showcase.jpg": "lesserafim-187", "https://media.gettyimages.com/id/2205974366/photo/le-sserafim-release-5th-mini-album-hot.jpg": "lesserafim-186", "https://media.gettyimages.com/id/2205974371/photo/le-sserafim-release-5th-mini-album-hot.jpg": "lesserafim-186", "https://i.redd.it/tma8iu6vf4s81.jpg": "lesserafim-284", "https://dbkpop.com/wp-content/uploads/2022/04/le_sserafim_kazuha_profile_1.jpg": "lesserafim-284", "https://i.redd.it/9s6zr15vf4s81.jpg": "lesserafim-284", "https://dbkpop.com/wp-content/uploads/cache/2022/04/le_sserafim_kazuha_profile_2/1420124579.jpg": "lesserafim-284", "https://phinf.wevpstatic.net/mjaynta1mddfmjkw/mdaxnzq2njizntyxmdq1.3-0t0g7ptk00-y4ckjdwq4slgwfqj3vc-76emxhdmzcg.cxnhk90k9lthsp5fkk1zb2dq4ejsgek665azh_wkpzqg.jpeg/343d4b70-7e7f-4218-b5e2-0066e275afa6.jpeg": "lesserafim-266", "https://phinf.wevpstatic.net/mjaynta1mddfmje1/mdaxnzq2njizmtk3mzc2.krwudfa9mgbuslrd2kpxfigxunw1frljnfud-xe2edeg.w7jtus7i6c7uife4bx-aazsidiwkdn7efa9gtnq-btag.jpeg/f5f792f2-56d3-4207-abd5-75a3cd9f97ed.jpeg": "lesserafim-266", "https://i.redd.it/w0woija16qr81.jpg": "lesserafim-246", "https://static.wikia.nocookie.net/love-talk/images/0/0a/le-sserafim-hong-eunchae.jpg/revision/latest": "lesserafim-246", "https://i.redd.it/ee2t7ka16qr81.jpg": "lesserafim-246", "https://cdn.koreaverse.com/artist/e5a3ac5384f5e7f0.webp": "lesserafim-262", "https://officialsite.cds-jp.online/prod/profile_member/104/213/03ac298d790c47f283fbc581f48ab6ae.webp": "lesserafim-262", "https://c8.alamy.com/comp/2wwwcf3/26th-mar-2024-s-korean-girl-group-illit-south-korean-girl-group-illit-poses-for-a-photo-during-a-showcase-for-the-groups-debut-mini-album-super-real-me-with-title-song-magnetic-in-seoul-on-march-25-2024-credit-yonhapnewcomalamy-live-news-2wwwcf3.jpg": "illit-18", "https://c8.alamy.com/comp/2wwwcf4/26th-mar-2024-s-korean-girl-group-illit-south-korean-girl-group-illit-poses-for-a-photo-during-a-showcase-for-the-groups-debut-mini-album-super-real-me-with-title-song-magnetic-in-seoul-on-march-25-2024-credit-yonhapnewcomalamy-live-news-2wwwcf4.jpg": "illit-18", "https://0.soompi.io/wp-content/uploads/2024/02/06075033/illit-2-2.jpeg": "illit-19", "https://imageio.forbes.com/specials-images/imageserve/660a2cdc41fe75f40b573b06/0x0.jpg": "illit-19", "https://i.pinimg.com/99/b5/d1/99b5d18b409e2109b5ec93c186ffcd05.jpg": "illit-187", "https://i.pinimg.com/4b/c2/c1/4bc2c11ae272cc8808899a910a8aa131.jpg": "illit-43", "https://static.wikia.nocookie.net/illit/images/c/cb/not_cute_anymore_-_not_cute_ver._-_yunah_2.png/revision/latest": "illit-43", "https://i.redd.it/82oktazuvp6i1.jpeg": "illit-67", "https://images.complex.com/complex/image/fetch/f_auto,q_auto,c_limit,w_1600/https%3a%2f%2fd2iij5si2ohp81.cloudfront.net%2fagent%7cillit-lockin%2ffandom_post_media%2f1796916903-d65351b7.jpg": "illit-67", "https://static.wikia.nocookie.net/illit/images/f/f9/yunah_profile_photo.jpg/revision/latest": "illit-68", "https://starviamedia.com/_next/image": "andteam-534", "https://legacy.kpopping.com/af/5/240604-illit-x-update-moka-documents-1.jpeg": "illit-143", "https://i.pinimg.com/66/28/4e/66284e921c2bcabecce545f9387105b8.jpg": "illit-143", "https://phinf.wevpstatic.net/mjaynja2mjvfmtm5/mdaxnzgymzywmdi4nju1.jq9eucpioeexv0mn7n26a1yl0kbrgijmmbwr8h3hkfgg.ig4-nbtfp2qv7j1jkfpn_p4ounuoxxoelp0wg1gufn8g.jpeg/0b1f5abf-b7f9-40d2-af23-68e701c564db.jpeg": "illit-293", "https://phinf.wevpstatic.net/mjaynja2mjvfntmg/mdaxnzgymzywmtk4mte0.1lirismibyumfq4wthypogz3edhzqfexuaidd3rck60g.sxboks2t9rzcb03zq5fvz7zltk5g7tvkmd2lhdinmicg.jpeg/33e4b28a-9a50-4f2d-9680-004060d45c17.jpeg": "illit-293", "https://phinf.wevpstatic.net/mjaynja2mjvfmtag/mdaxnzgymzywmjc1mtkw.xonv2wa93yt81ayx7w447jz1cxrehn7scfz8e3jumkgg.k54utuzbxeeduust-esxhiczdcp6elyqwxpotsrtkh0g.jpeg/89b89b20-ffc0-425e-afef-9f4d3750b2d3.jpeg": "illit-293", "https://phinf.wevpstatic.net/mjaynja0mjnfmjyz/mdaxnzc2otm0nze4njqz.l_ohrhxjlmhlz2vsix5qizixj9q7muq8ug0wmw_5-vwg.jgmmbyzkn4musxxrd7y3d_wzhkd9fgzukzj7_rx_la8g.jpeg/2e7b6c4d-2c5a-420e-af15-4cc452100685.jpeg": "illit-294", "https://phinf.wevpstatic.net/mjaynja0mjnfmtgy/mdaxnzc2otm0ota2ndg0.mmjweuj5smzt2blbfr1rv79lgdop5zwonbtkkhe1hh0g.shzy9klgt0dcknkcscwmlyn1posc8adilfoang3dbdog.jpeg/92f5789c-69fd-4428-a017-07702490e7b9.jpeg": "illit-294", "https://img.i-scmp.com/cdn-cgi/image/fit=contain,width=1024,format=auto/sites/default/files/d8/images/canvas/2023/09/01/c673e956-fe0e-40f3-8195-fc94d0c272b5_d7491f3d.jpg": "riize-248", "https://img.i-scmp.com/cdn-cgi/image/fit=contain,width=1024,format=auto/sites/default/files/d8/images/canvas/2023/09/01/4b9d42e7-935b-41c8-8a91-596f81970955_7390c88c.jpg": "riize-248", "https://i.ytimg.com/vi/b-7v7_mun5k/maxresdefault.jpg": "riize-210", "https://i.ytimg.com/vi/iccktwdxgcy/maxresdefault.jpg": "riize-210", "https://pbs.twimg.com/amplify_video_thumb/2125245857775878144/img/mltve3m2sndnlkyq.jpg": "riize-72", "https://pbs.twimg.com/amplify_video_thumb/2125267624259108865/img/coq_sobkgscuxxqp.jpg": "riize-72", "https://media.nowinseoul.com/2026/02/hbgjvfjb0aa9aax.jpg": "riize-106", "https://cdn11.bigcommerce.com/s-7uw7zc08qw/images/stencil/products/19997/28863/ina%2f0001%2f0219r3__52463.1771483637.jpg": "riize-106", "https://cdn.kpopping.com/kpics/2026/08/1787225579596-ntarfg-0.jpg": "riize-334", "https://cdn.kpopping.com/idols/wonbin2/_live/profile_1792946952898_a45beb3c-2b54-411c-a618-943c9e2704b4.jpg": "riize-334", "https://lh3.googleusercontent.com/sr5bb_2v3jvw-ghjzo90o7ao4udysmoiinms_5hmjuk2-0thgsaikrvzcvd4xi84i54jwachmprqsudlwecjzc6_5jgsvllik0kdm-j2e8q5pp4=w960-rj-nu-e365": "riize-138", "https://i.redd.it/k2rll499uahb1.jpg": "riize-138", "https://universal-music.co.jp/riize/wp-content/uploads/sites/4033/2025/09/riize_sohee.jpg": "riize-225", "https://universal-music.co.jp/riize/wp-content/uploads/sites/4033/2025/09/riize_shotaro.jpg": "riize-225", "https://i.redd.it/cpl1z067b2rd1.jpg": "riize-263", "https://blogger.googleusercontent.com/img/a/avvxseinwrzvbufmjcedn5wrklezhfwoec7rguqzizaolesvyq4-gmpusqm4k8bdxqzeijqj1-_4nj3r0o9sfyhtwv15wwqhr_pcuk2ra3orvqa7-4ruobdibvvhjug2gmw-hih5aum-hps5goaoxivwudr6mwmkeayfurqb7vqgbtwmexhkacbd55r891mabduu": "riize-263", "https://phinf.wevpstatic.net/mjaynjewmjvfmji1/mdaxnzkyotqwmtcyndy3.vsnyosizonmn295gau362afil7kf51-wvuwjbq5ixnsg.pzo4lv61r1a740qpjhpzg30ramatvxnbhdtmretnpg0g.jpeg/fad15ec6-ef04-4fc2-b8d0-98efbd3f5bd2.jpeg": "riize-356", "https://phinf.wevpstatic.net/mjaynjewmjvfmtcg/mdaxnzkyotqwmjqznzi0.5dyj3g0_dwf2qrwp3gsz3bouwewdybhqhkf4coef4d8g.h7uqdoypsjkg-cmlbwwvlzkcduflwzamrccp0a1igvog.jpeg/9b3815d2-6d18-4c83-b948-3457c89f2778.jpeg": "riize-356", "https://preview.redd.it/250114-eunseok-sohee-2025-smtown-the-culture-the-future-v0-zqq0gt57uzce1.jpg": "riize-343", "https://i.redd.it/r194tyd7uzce1.jpg": "riize-343", "https://cdn11.bigcommerce.com/s-7uw7zc08qw/images/stencil/products/19604/28432/ina%2f0001%2f1223p17__73424.1766481865.jpg": "riize-355", "https://cdn11.bigcommerce.com/s-7uw7zc08qw/images/stencil/products/19606/28434/ina%2f0001%2f1223p17__14455.1766481892.jpg": "riize-355", "https://img.i-scmp.com/cdn-cgi/image/fit=contain,width=1024,format=auto/sites/default/files/images/methode/2018/06/21/ff5e7f68-7460-11e8-aa4d-d2a0e82fc143_1320x770_170249.jpg": "redvelvet-233", "https://cdn.i-scmp.com/sites/default/files/styles/660w/public/images/methode/2018/06/21/ff5e7f68-7460-11e8-aa4d-d2a0e82fc143_1320x770_170249.jpg": "redvelvet-233", "https://publicdomainpictures.net/pictures/30000/velka/solid-red-background.jpg": "redvelvet-25", "https://img.freepik.com/premium-photo/red-background_1314592.jpg": "redvelvet-25", "https://i.redd.it/iaimtd0h85pe1.jpg": "redvelvet-111", "https://i.redd.it/5wpqeija85pe1.jpg": "redvelvet-111", "https://i.redd.it/af6uuxz47wwe1.jpg": "redvelvet-280", "https://preview.redd.it/red-velvet-wendy-asnd-label-new-profile-photos-v0-af6uuxz47wwe1.jpg": "redvelvet-280", "https://pbs.twimg.com/media/gz6t7vubiaalgeu": "redvelvet-150", "https://i.redd.it/oncpt54tsymf1.jpg": "redvelvet-150", "https://static.wikia.nocookie.net/kpop/images/e/ed/wendy_gleam_hour_concept_photo_1.png/revision/latest/scale-to-width-down/1200": "redvelvet-153", "https://cdn.topstarnews.net/news/photo/202611/16280899_2093657.jpg": "redvelvet-153", "https://i.ytimg.com/vi/cvfc2zuocy0/maxresdefault.jpg": "redvelvet-208", "https://i.ytimg.com/vi/yl0d46mm6k4/maxresdefault.jpg": "redvelvet-208", "https://i.redd.it/uvkjwsmt92ye1.jpg": "redvelvet-300", "https://i.redd.it/d1j2ysmt92ye1.jpg": "redvelvet-300", "https://phinf.wevpstatic.net/mjaynja4mdnfmjq3/mdaxnzg1nzuxmtmzmjc1.jkd80ofazztsqlauba4hsofmndfozitdvt7n3c5cabcg.wuiab63ct9xwenoudsivgt7l4_c4y3v0rkin4jglyrkg.jpeg/95a53ce7-406d-4cd7-982a-2117f8ecc863.jpeg": "redvelvet-275", "https://phinf.wevpstatic.net/mjaynja4mdnfmtg3/mdaxnzg1nzuxmtqymje3.p2wxpniqyca5mkj6-gmlslo8c2klcx1cijpwf3ukliig.i7smnerbnbiq404j_a6g8finu-nei6gms221bgwpnimg.jpeg/6f161dc4-0d7b-4c3c-92a9-04e56c01b5d8.jpeg": "redvelvet-275", "https://i.redd.it/yy510jrua6de1.jpg": "redvelvet-297", "https://i.redd.it/uesx8pnua6de1.jpg": "redvelvet-297", "https://i.redd.it/q7sig40z19a81.png": "itzy-15", "https://i.pinimg.com/da/6d/0a/da6d0a39c4a86bd6f939d913abf467f1.jpg": "itzy-15", "https://pub-dc9a9c6ac2a64ba48bce426ced0ac56a.r2.dev/idols/lia/profile.jpg": "itzy-65", "https://i.redd.it/1oimxdz0ax6b1.jpg": "itzy-71", "https://legacy.kpopping.com/29/2/230619-itzy-lia-instagram-update-documents-1.jpeg": "itzy-71", "https://cdn.kpopping.com/kpics/2026/09/1790521950767-n2m8rp-0.jpg": "itzy-153", "https://cdn.en.sportalkorea.com/news/photo/202609/34165_66365_1790522728.jpg": "itzy-153", "https://legacy.kpopping.com/48/1/240114-itzy-yeji-born-to-be-at-inkigayo-documents-1.jpeg": "itzy-197", "https://i.pinimg.com/2a/55/8b/2a558bbfad9c22d94c12a1aac82ee4ce.jpg": "itzy-197", "https://i.namu.wiki/i/uyfx-wne-fcvxunbedtfuw9krzixygosaddnxhzwczi0onbltvyonjjrs_00ma85pmq292eoau4le5xjxbmzrw.webp": "itzy-208", "https://d1meds70430yck.cloudfront.net/artists/itzy/profiles/1777460087440-7cdb0255.jpg": "itzy-208", "https://dbkpop.com/wp-content/uploads/2023/05/gidle_i_feel_concept_all_group_4.jpg": "gidle-276", "https://dbkpop.com/wp-content/uploads/2022/03/gi-dle_i_never_die_concept_all_group_2.jpg": "gidle-276", "https://external-preview.redd.it/nme-g-i-dles-soyeon-reveals-she-earns-up-to-us-700-000-a-v0-xdko1hchdszbs4xplmx5ahqutvsic6ehg_yifsbybow.jpeg": "gidle-45", "https://nme.com/wp-content/uploads/2024/07/jeon-soyeon-gi-dle-getty.jpg": "gidle-45", "https://0.soompi.io/wp-content/uploads/2022/04/17083515/miyeon-3.jpg": "gidle-120", "https://i.redd.it/5y00hup6b8wa1.jpg": "gidle-120", "https://i.pinimg.com/f7/69/38/f769384795d87404e81cc0dc958c54db.jpg": "gidle-213", "https://i.pinimg.com/4e/86/b2/4e86b20360d0ae543b5b6a6781ecc41a.jpg": "gidle-213", "https://phinf.wevpstatic.net/mjaynta1mtnfnzeg/mdaxnzq3mdc0nzc0ndk0.a3sgdl8e83tkwzjuparffzzksrtz2y5metnc9wqzi9ug.squvp09ufvy6xe3efbidqt0_hsb070kehuism1nlj6yg.jpeg/baec3906-b862-438b-9249-07506916cd0e.jpeg": "gidle-292", "https://phinf.wevpstatic.net/mjaynta1mtnfmtgy/mdaxnzq3mdc0odkyodg4.g3sq8b1xqq2laxhotpas_4w54ly3el1ug8_i6v0nm6og.m-hiw0njnpdauv_hfvbwcd2yskoqf_lknrypvvzbnfog.jpeg/40cd3b18-beba-4c2b-8034-46bc5de92dc2.jpeg": "gidle-292", "https://i.redd.it/xrba2hgap1wa1.jpg": "zerobaseone-1", "https://pbs.twimg.com/media/hdtu9cdwcaa7szr": "zerobaseone-1", "https://i.redd.it/mkgzu1segsxa1.jpg": "zerobaseone-122", "https://pbs.twimg.com/media/fvrlddkaqaa5_fl": "zerobaseone-122", "https://dbkpop.com/wp-content/uploads/2023/05/zerobaseone_profile_all_group_2.jpg": "zerobaseone-122", "https://dbkpop.com/wp-content/uploads/2023/05/zerobaseone_profile_kim_jiwoong_1.jpg": "zerobaseone-122", "https://dbkpop.com/wp-content/uploads/2023/05/zerobaseone_profile_zhang_hao_1.jpg": "zerobaseone-122", "https://dbkpop.com/wp-content/uploads/2023/05/zerobaseone_profile_ricky_1.jpg": "zerobaseone-122", "https://dbkpop.com/wp-content/uploads/2023/05/zerobaseone_profile_kim_gyuvin_1.jpg": "zerobaseone-122", "https://dbkpop.com/wp-content/uploads/2023/05/zerobaseone_profile_han_yujin_1.jpg": "zerobaseone-122", "https://img.youtube.com/vi/pgtonjjw6wk/maxresdefault.jpg": "zerobaseone-414", "https://i.ytimg.com/vi/05ctpuvcvhs/maxresdefault.jpg": "zerobaseone-414", "https://i.ytimg.com/vi/-lvgl1vdblu/maxresdefault.jpg": "zerobaseone-414", "https://i.ytimg.com/vi/umq4gr2aweo/maxresdefault.jpg": "zerobaseone-414", "https://i.ytimg.com/vi/t7cyqgryzdm/maxresdefault.jpg": "zerobaseone-414", "https://i.ytimg.com/vi/pbmxkloa4wa/maxresdefault.jpg": "zerobaseone-414", "https://i.redd.it/fdjwvzcqfsxa1.jpg": "zerobaseone-333", "https://static.wikia.nocookie.net/kpop/images/d/df/zerobaseone_seok_matthew_profile_photo_1.png/revision/latest/scale-to-width-down/250": "zerobaseone-333", "https://i.redd.it/invuuhpxfsxa1.jpg": "zerobaseone-333", "https://i.pinimg.com/3c/72/4a/3c724af7cb61d2d90f42acad124e5b41.jpg": "zerobaseone-67", "https://preview.redd.it/230826-gunwook-mnet-plus-update-v0-srl2lrpemdkb1.jpg": "zerobaseone-67", "https://i.redd.it/f119cjtqkz6g1.jpg": "zerobaseone-71", "https://legacy.kpopping.com/61/1/251214-zb1-sns-update-kim-jiwoong-documents-1.jpeg": "zerobaseone-71", "https://i.redd.it/0u1z6ic460jb1.jpg": "zerobaseone-93", "https://i.pinimg.com/fa/28/65/fa2865819063c8f7b35f8f69e224bf2b.jpg": "zerobaseone-93", "https://dbkpop.com/wp-content/uploads/2023/04/zerobaseone_zhang_hao.jpg": "zerobaseone-455", "https://i.redd.it/pxkteip2pncf1.jpg": "zerobaseone-468", "https://i.redd.it/24pgzgp2pncf1.jpg": "zerobaseone-468", "https://kstationtv.com/wp-content/uploads/2023/06/zerobaseone-kim-taerae-1.jpg": "zerobaseone-165", "https://static.wikia.nocookie.net/zerobaseone/images/3/3f/taerae_youth_concept_photo_1.jpeg/revision/latest/scale-to-width-down/1200": "zerobaseone-165", "https://legacy.kpopping.com/5b/0/230710-zerobaseone-kim-taerae-youth-in-the-shade-debut-showcase-documents-6.jpeg": "zerobaseone-465", "https://legacy.kpopping.com/df/1/230710-zerobaseone-kim-taerae-youth-in-the-shade-debut-showcase-documents-1.jpeg": "zerobaseone-465", "https://static.wikia.nocookie.net/kpop/images/4/40/kim_tae_rae_boys_planet_profile_photo_1.png/revision/latest/scale-to-width-down/1200": "zerobaseone-179", "https://dbkpop.com/wp-content/uploads/2023/04/zerobaseone_kim_taerae.jpg": "zerobaseone-179", "https://kstationtv.com/wp-content/uploads/2023/06/zerobaseone-kim-gyuvin-1.jpg": "zerobaseone-210", "https://static.wikia.nocookie.net/zerobaseone/images/e/eb/gyuvin_youth_concept_photo_1.jpeg/revision/latest/scale-to-width-down/1200": "zerobaseone-210", "https://dbkpop.com/wp-content/uploads/2023/01/boys_planet_4_kim_gyu_vin_1.jpg": "zerobaseone-488", "https://i.pinimg.com/1b/13/c0/1b13c01ae59ccfbd46f09f6b38ab115c.jpg": "zerobaseone-214", "https://i.pinimg.com/4c/5d/2a/4c5d2aa31d1f1c73e2e3793063123e19.jpg": "zerobaseone-214", "https://preview.redd.it/we-love-our-moodmaker-puppy-kim-gyuvin-v0-4xr4eomzapbe1.jpg": "zerobaseone-491", "https://i.redd.it/81r0g7rzapbe1.jpg": "zerobaseone-491", "https://preview.redd.it/zerobaseone-zb1-han-yujin-allure-korea-december-2025-v0-pz1dxf763v8g1.jpg": "zerobaseone-498", "https://i.redd.it/9mfu9y663v8g1.jpg": "zerobaseone-498", "https://preview.redd.it/260406-zerobaseone-profile-photo-seok-matthew-v0-6xocry871etg1.jpg": "zerobaseone-448", "https://i.redd.it/bz4n5j971etg1.jpg": "zerobaseone-448", "https://i.redd.it/0olhf4uhnk8e1.jpg": "zerobaseone-482", "https://i.redd.it/8quhcyegnk8e1.jpg": "zerobaseone-482", "https://dbkpop.com/wp-content/uploads/2023/04/zerobaseone_park_gunwook.jpg": "zerobaseone-479", "https://kstationtv.com/wp-content/uploads/2023/06/zerobaseone-park-gun-wook-1.jpg": "zerobaseone-358", "https://static.wikia.nocookie.net/zerobaseone/images/5/5b/gunwook_youth_concept_photo_1.jpeg/revision/latest/scale-to-width-down/1200": "zerobaseone-358", "https://i.pinimg.com/0c/02/50/0c0250d5c953bee3b55ffa1f3b67216a.jpg": "zerobaseone-388", "https://i.pinimg.com/1f/76/23/1f7623d665d86832b6b0d319cc2f2f70.jpg": "zerobaseone-388", "https://media.voguearabia.com/photos/68d51a1e190518adba8abc42/3:2/w_2560%2cc_limit/gettyimages-2219881193.jpg": "ateez-31", "https://media.voguearabia.com/photos/68d51a1e190518adba8abc42/16:9/w_7456,h_4194,c_limit/gettyimages-2219881193.jpg": "ateez-31", "https://wallpapers.com/images/hd/ateez-black-suits-mryrmnl487titc32.jpg": "ateez-26", "https://allkpop.com/upload/2023/07/content/131437/1689273458-20230713-213051.jpg": "ateez-26", "https://i.pinimg.com/4d/1d/87/4d1d872669be786dc269a25105640f7c.jpg": "ateez-74", "https://legacy.kpopping.com/03/1/241118-ateez-yunho-ice-on-my-teeth-mv-photoshoot-by-dispatch-documents-1.jpeg": "ateez-74", "https://i.redd.it/z1plwmf3oukh1.jpg": "ateez-77", "https://i.redd.it/ifci7a7pwvkh1.jpg": "ateez-77", "https://pbs.twimg.com/media/gvvvzfaa0aastt3": "ateez-334", "https://pbs.twimg.com/media/gtfhrq_bmaabhqq": "ateez-334", "https://pbs.twimg.com/media/gtkriaiaaaa4x5l": "ateez-334", "https://pbs.twimg.com/media/gtukwrkbeaa9-sh": "ateez-334", "https://preview.redd.it/who-is-wooyoung-v0-8ujkjqjsyx4c1.jpeg": "ateez-124", "https://i.pinimg.com/54/06/9a/54069a71ecfd51a4dd1c9d1c561bcffc.jpg": "ateez-124", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/7e7dedfd625eb8e4d64e610cbe3b7582.jpg": "ateez-440", "https://nolae.eu/cdn/shop/articles/jongho-ateez-profil-265420.jpg": "ateez-440", "https://preview.redd.it/230429-jongho-b-stage-v0-lvfwod92unwa1.jpg": "ateez-219", "https://i.redd.it/k3e7b7fd0nwa1.jpg": "ateez-219", "https://preview.redd.it/san-ateez-v0-5pz7tv6wciah1.jpeg": "ateez-305", "https://preview.redd.it/260701-ateez-san-instagram-story-v0-rfv4xl7kbiah1.jpeg": "ateez-305", "https://pub-dc9a9c6ac2a64ba48bce426ced0ac56a.r2.dev/idols/hongjoong/profile.jpg": "ateez-380", "https://i.redd.it/yyqzk0filmte1.jpg": "nct-0", "https://miamihighnews.com/wp-content/uploads/2024/03/nct.jpg": "nct-0", "https://i.pinimg.com/35/7c/79/357c79dcd4c80e04f60a1ff749628db0.jpg": "nct-9", "https://i.pinimg.com/cb/3e/7f/cb3e7f734c2dba406a6ffa0c83ed9fab.jpg": "nct-9", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/fxhohb_akaes-vs_1.jpg": "nct-450", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/bildschirmfoto_2024-07-12_um_11.19.39_63c167d9-50c6-43ca-985e-7764ddcdfc5b.png": "nct-450", "https://pbs.twimg.com/media/fxhohb_akaes-vs": "nct-450", "https://i.redd.it/7hfauu0d2kkc1.jpg": "nct-47", "https://preview.redd.it/240224-taeyong-ty-track-concert-day-1-nct-twitter-and-v0-blosx4k8yjkc1.jpg": "nct-47", "https://pbs.twimg.com/media/ei0ofqhuwaaef_d": "nct-116", "https://i.pinimg.com/df/16/17/df1617cec6f2f511be6512fbdbf677c8.jpg": "nct-116", "https://lh3.googleusercontent.com/_iersbhn7btteole9unpnrcjq0ve2eidwamwobujvjqy_0vbljqyxuuo_boxlh-3qla7y763tpaua81nemuymrvqwvvlcaalfwumjs547cb5rik=w960-rj-nu-e365": "nct-157", "https://katherinedoeskpop.com/wp-content/uploads/2021/01/taeil-2.jpg": "nct-157", "https://static.wikia.nocookie.net/kpop/images/8/8f/jungwoo_sugar_concept_photo_2.png/revision/latest": "nct-234", "https://i.namu.wiki/i/p878-gxdxuhoqjldf17kq-_24phnjaegxrv98sbcxjmcvhc_xwfgaj4rm78afcoovsvrmu2maluywx01tfkddq.webp": "nct-234", "https://i.redd.it/6kacz8haygtc1.jpg": "nct-476", "https://i.redd.it/3lyyizj9ygtc1.jpg": "nct-476", "https://pbs.twimg.com/media/f7cxntrayaapumx": "nct-277", "https://m.media-amazon.com/images/m/mv5bn2mwm2y2ztktzjawns00nzaxlwfhnzytm2u3y2vhmmm4mjk0xkeyxkfqcgc@._v1_.jpg": "nct-277", "https://preview.redd.it/yuta-the-first-full-album-persona-teaser-images-limited-v0-okgckhb4x99g1.jpg": "nct-470", "https://i.redd.it/lzy3vyd4x99g1.jpg": "nct-470", "https://img.imageimg.net/artist/nct/img/member_1001791.jpg": "nct-490", "https://img.imageimg.net/artist/nct/img/member_1001790.jpg": "nct-490", "https://img.imageimg.net/artist/nct/img/member_1001788.jpg": "nct-490", "https://img.imageimg.net/artist/nct/img/member_1001793.jpg": "nct-490", "https://img.imageimg.net/artist/nct/img/member_1001794.jpg": "nct-490", "https://img.imageimg.net/artist/nct/img/member_1001956.jpg": "nct-490", "https://assets.vogue.com/photos/597a5c2b6235692790007cc1/master/w_1600%2cc_limit/01-exo.jpg": "exo-483", "https://assets.vogue.com/photos/597a5be4ba90bc32d772dde3/master/w_1600%2cc_limit/00-tout-exo.jpg": "exo-483", "https://i.pinimg.com/92/1f/fc/921ffc49e87cd2ee758eb81581d5d181.jpg": "exo-3", "https://i.pinimg.com/c8/7c/2e/c87c2e623924371915670514b215f494.jpg": "exo-3", "https://i.pinimg.com/19/2c/65/192c65bd68024119da52f0a23684cb07.jpg": "exo-8", "https://i.pinimg.com/0b/3a/54/0b3a54ebc476958840812413bc63601e.jpg": "exo-8", "https://0.soompi.io/wp-content/uploads/2018/04/07105131/exo-9.jpg": "exo-10", "https://i.pinimg.com/18/41/67/184167985573d464e1bb4a3243fafadc.jpg": "exo-10", "https://static.asiachan.com/exo.full.4301.jpg": "exo-13", "https://cdn2.i-scmp.com/sites/default/files/images/methode/2018/05/30/68a46be2-62f8-11e8-82ea-2acc56ad2bf7_image_hires_104813.jpg": "exo-13", "https://i.pinimg.com/8b/ab/bc/8babbc280736dad46c6eae0bb410dbf5.jpg": "exo-65", "https://i.scdn.co/image/ab6761610000e5ebb8d1d74a895c61d915cc2cb1": "exo-42", "https://phinf.wevpstatic.net/mjayntexmtbfmje3/mdaxnzyynzm4mzq4odm2.4ql0ovytspqbke7dr5fd3xgwx2tjw0fqpjlpfohfh-4g.snyvdgoasygoswo_4n7-h5291mcbqbei7serv-lxdfgg.jpeg/3f0abcca-54db-4b1a-b727-589cd6e2ddcf.jpeg": "exo-42", "https://phinf.wevpstatic.net/mjaynda1mtvfmti0/mdaxnze1nzczotcxnti2.dvvprgvju5f9cpp9cqr_4iwmwr2zul4l0qngzufibcog._hb-v1amu8kjskeiszfun6go6wwacbfcvcpkyzbfdhkg.png/240516205bweverse20ec9584ed8bb0ec8aa4ed8ab820ecbba4ebaea4eb8b88ed8bb020ec98a.png": "exo-415", "https://phinf.wevpstatic.net/mjaynda1mtvfmtm5/mdaxnze1nzc0mty5mzm2.wgayu33jj0hwrjiwagbyyjfrpkwctbssq5sdy6ndtgig.doj0ux2p5knoweqvzmfcipbpfpql1zobqjjwqoygzpcg.png/240516205bweverse20ec9584ed8bb0ec8aa4ed8ab820ecbba4ebaea4eb8b88ed8bb020ec98a.png": "exo-415", "https://cdn.kpopping.com/kpics/2026/06/1780811511226-novv9e-0.jpg": "exo-443", "https://cdn.kpopping.com/idols/suho/profile.png": "exo-443", "https://preview.redd.it/since-we-have-suho-back-in-less-than-2-weeks-i-thought-we-v0-d6keeqcgjef81.png": "exo-78", "https://i.pinimg.com/80/14/6c/80146c027a7ba09c739283ec75714eca.jpg": "exo-78", "https://img.wattpad.com/63494539fb56b509813459241c182e4f5e82dff7/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f763873663167354f4e4d36676e513d3d2d3836303639363932332e313731313931653861356435303933623935343438363135383638352e6a7067": "exo-90", "https://i.pinimg.com/27/f6/7b/27f67b4e4fb4491defdc6c9925a58b64.jpg": "exo-90", "https://legacy.kpopping.com/5b/2/250127-lay-zhang-instagram-update-documents-1.jpeg": "exo-450", "https://pbs.twimg.com/media/g9072zaaeaifytw": "exo-176", "https://static.wikia.nocookie.net/kpop/images/e/eb/exo_lay_reverxe_concept_photo_10.png/revision/latest/scale-to-width-down/1200": "exo-176", "https://i.ytimg.com/vi/bbmcitky9es/maxresdefault.jpg": "exo-337", "https://i.ytimg.com/vi/_5mauqxm_pw/maxresdefault.jpg": "exo-337", "https://i.redd.it/zk5zt8o77e1c1.jpg": "exo-207", "https://i.pinimg.com/b1/95/c2/b195c25c6bb4924ccd3ae9492b967f49.jpg": "exo-207", "https://legacy.kpopping.com/05/1/d-o-3rd-mini-album-blossom-concept-photos-documents-1.jpeg": "exo-477", "https://legacy.kpopping.com/c6/5/260112-d-o-2026-profile-behind-cut-naver-post-documents-1.jpeg": "exo-477", "https://i.pinimg.com/3d/1a/72/3d1a7289018bce52e225be5c8b8658e7.jpg": "exo-215", "https://i.pinimg.com/61/f6/89/61f689a1157c69621f8144c550a2f7df.jpg": "exo-215", "https://kpopnewswire.com/wp-content/uploads/2025/01/exos-d.o.-for-album-cream-soda-sm-entertainment.jpg": "exo-246", "https://external-preview.redd.it/d-o-reveals-exo-comeback-not-happening-in-2025-v0-sl5qjq8bqgwbueh1fzxu0e32ba4tt6fbwzz0k0yatza.jpg": "exo-246", "https://thefamousbirthdays.com/photo/2020/06/chanyeol_during_the_exo_planet_5_e2_80_93_exploration_concert_on_december_2019_add7d3ca_large.jpg": "exo-263", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/chanyeol_during_the_exo_planet_5_%e2%80%93_exploration_concert_on_december_2019.jpg/960px-chanyeol_during_the_exo_planet_5_%e2%80%93_exploration_concert_on_december.jpg": "exo-263", "https://image.koreaboo.com/2024/11/exo_sehun_cream_soda_concept_photo_1.jpg": "exo-302", "https://m.media-amazon.com/images/m/mv5bzgjmngzkmzqtngeyoc00m2i4ltg1mwetowqymwy3yzmzoge2xkeyxkfqcgc@._v1_.jpg": "exo-302", "https://static.wikia.nocookie.net/thelostplanet/images/8/81/sehun_reverxe_11.jpg/revision/latest": "exo-319", "https://pbs.twimg.com/media/g907u5rboaejxdl": "exo-319", "https://lh3.googleusercontent.com/tfysvtvj6akveqzdcn9hov83p5ljn2m_duftluchhqlhaptkn-z4vstjiysbx7eojp38ni5sxm4dukpui3cms7zidsgfecqtst7q6pffwfmqt0gk=nu-e365-rj-q80-w925": "exo-387", "https://image.koreajoongangdaily.com/11534874.webp": "exo-387", "https://0.soompi.io/wp-content/uploads/2025/04/22001312/chen-01.jpeg": "exo-388", "https://preview.redd.it/chen-love-appreciation-post-what-hooked-you-what-keeps-you-v0-oc6cn8r6xpnf1.jpg": "exo-388", "https://preview.redd.it/chen-baekhyun-xiumin-exo-inb100-profile-photos-v0-45qsai1t86bc1.jpg": "exo-460", "https://preview.redd.it/chen-baekhyun-xiumin-exo-inb100-profile-photos-v0-0568ovet86bc1.jpg": "exo-460", "https://assets.bandwagon.asia/system/tinymce/image/file/6460/content__team_photo__2_.jpg": "andteam-3", "https://wimg.heraldcorp.com/content/default/2022/09/05/20220905000541_0.jpg": "andteam-3", "https://image.koreajoongangdaily.com/12170122.webp": "andteam-6", "https://cineplay-cms.s3.amazonaws.com/article-images/2025-09-04/0e05bef7-e521-411b-be2d-33bfc9a35858.jpg": "andteam-6", "https://pimg.mk.co.kr/news/cms/202609/08/news-p.v1.20260908.03f53140a6a74a648fabddcd17e52496_r.jpeg": "andteam-20", "https://pimg.mk.co.kr/news/cms/202609/08/news-p.v1.20260908.64b3ebb9119447c7bd79ecfafb7b85c5_r.jpeg": "andteam-20", "https://pimg.mk.co.kr/news/cms/202609/08/news-p.v1.20260908.7e36ad6733ff4bf7a39ec48bf0468334_r.jpeg": "andteam-20", "https://hellokpop.com/wp-content/uploads/2022/12/team.png": "andteam-10", "https://ekr.chosunonline.com/site/data/img_dir/2022/11/12/2022111280053_0.jpg": "andteam-10", "https://afpbb.ismcdn.jp/mwimgs/a/d/-/img_ad5e5efeb35a683ea27d952cc205a8b7278504.jpg": "andteam-10", "https://image.koreajoongangdaily.com/11112367.webp": "andteam-10", "https://i.pinimg.com/81/71/64/8171643cc0afcdb27939327ab2e24069.jpg": "andteam-17", "https://i.pinimg.com/1d/2b/82/1d2b82bde5d2cef42e6a010584da43c8.jpg": "andteam-17", "https://hellokpop.com/wp-content/uploads/2025/12/team.jpg": "andteam-21", "https://ucsdguardian.org/wp-content/uploads/2025/11/team-image-courtesy-of-k-en-news-1.jpg": "andteam-21", "https://k4us.com.br/wp-content/uploads/2025/09/team_first_howling_now_group_concept_photo_startline_ver._1-scaled.webp": "andteam-334", "https://altselection.com/wp-content/uploads/2022/11/le-nouveau-groupe-de-hybe-team-debute-les-plans-de-lagence-sans-bts-kpop.jpeg": "andteam-201", "https://altselection.com/wp-content/uploads/2022/11/le-nouveau-groupe-de-hybe-team-debute-les-plans-de-lagence-sans-bts-78686.jpeg": "andteam-201", "https://i.ytimg.com/vi/fiwtht6sbza/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/mg5jrgir-zm/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/cll40t9cczw/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/dgicfgtecci/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/drmtnhq1oh0/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/zkbohojjjr0/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/4eecpetkzoq/maxresdefault.jpg": "andteam-494", "https://i.ytimg.com/vi/zmybeqy7xg0/maxresdefault.jpg": "andteam-494", "https://lh3.googleusercontent.com/mmnqmwozemdzwa_cnpluadcvtglti0iti-6_4h5ex3wgbt-j-yx4ktwlb60l38-1cipl7iracmswfv3qi1_h0mgng00dllkg3uipgg7t8hiwna=w960-rj-nu-e365": "andteam-481", "https://teamharua.carrd.co/assets/images/gallery01/1febb9ea_original.jpg": "andteam-481", "https://lh3.googleusercontent.com/mmnqmwozemdzwa_cnpluadcvtglti0iti-6_4h5ex3wgbt-j-yx4ktwlb60l38-1cipl7iracmswfv3qi1_h0mgng00dllkg3uipgg7t8hiwna=nu-e365-rj-q80-w925": "andteam-481", "https://k-plaza.com/wp-content/uploads/2022/09/taki.jpg": "andteam-481", "https://lh3.googleusercontent.com/okafyfut2mtemdmchisc3tvpnnvbvtqvf97nhu8_rteytkl1hs1oqpnw8dlfhzctr1v_9jmqc2vsvi_drvgqbgw18t25-fdthmnhlxepxmukjzg=w960-rj-nu-e365": "andteam-481", "https://pbs.twimg.com/media/fbub_h6vsaerffw": "andteam-481", "https://i.redd.it/x272n5w31ml91.jpg": "andteam-481", "https://i.redd.it/mvx1rle21ml91.jpg": "andteam-481", "https://i.redd.it/jr8x2tgc1ml91.jpg": "andteam-481", "https://i.redd.it/pvirp7sd1ml91.jpg": "andteam-481", "https://pbs.twimg.com/media/fbub9wiusaaamxp": "andteam-481", "https://i.redd.it/o9uc0vpe1ml91.jpg": "andteam-481", "https://k-gen.fr/wp-content/uploads/2022/09/team.jpg": "andteam-322", "https://allkpop.com/upload/2022/09/content/081758/web_data/allkpop_1662674532_fbyqe1macaawiaw-1.jpg": "andteam-322", "https://prcdn.freetls.fastly.net/release_image/45862/175/45862-175-ed83b906e7b7b586da8f28471e1780e2.jpg": "andteam-322", "https://allkpop.com/upload/2022/09/content/081808/1662674931-taki-1.jpg": "andteam-322", "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/2/27/1469311/hybe-shareholder.jpg": "andteam-302", "https://image.koreaboo.com/2025/02/hybe-shareholder.jpg": "andteam-302", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/andteam/members/fuma-1789162288288-fuma-1.jpeg": "andteam-43", "https://images.genius.com/074ce59a2bd571948337e0ce1d37b6d9.667x1000x1.jpg": "andteam-43", "https://pbs.twimg.com/media/fhm2plmakae9efm": "andteam-257", "https://pbs.twimg.com/media/fhm2ratauae8aup": "andteam-257", "https://i.namu.wiki/i/1vcu9bt53bd0fhse2-xnbbkwr5w0d7pqmool97dm4agl5x_bnopil9lnrt1ioveqljec0q8etd9gqwn24zypaw.webp": "andteam-257", "https://pbs.twimg.com/media/fhm2tseaeaeawph.jpg:large": "andteam-257", "https://hallyuhub.com.br/_next/image": "andteam-425", "https://i.namu.wiki/i/h9eaufuvxkbke0h-gh_habs1r0plor8nwudmp41dajmfteafntfibovbrzh8ojsjnx2_vsrmnf4y61-awbhf8g.webp": "andteam-136", "https://preview.redd.it/audition-boys-k-nicholas-ej-taki-hybe-labels-japan-global-v0-vtsy08l63ix71.jpg": "andteam-136", "https://i.redd.it/h8ydnxu73ix71.jpg": "andteam-136", "https://i.redd.it/z33uwhb73ix71.jpg": "andteam-136", "https://i.redd.it/3n0vp3u83ix71.jpg": "andteam-136", "https://i.namu.wiki/i/pfyssauu5fdu5rtvgxwhbrbigmym7zhmdmm85ve6ja7rxt4ttb3azcjuqdbwwtv6tnnnjrjbbnqtc9vhobow-g.webp": "andteam-137", "https://pbs.twimg.com/media/fbub21mucaekpmn": "andteam-137", "https://static.wikia.nocookie.net/jpop/images/c/ca/%26team_nicholas_mark_on_me_%288%29.jpg/revision/latest": "andteam-143", "https://officialsite.cds-jp.online/prod/profile_member/106/193/28edf829bc564de28d73ec7c95e22dc5.webp": "andteam-143", "https://kprofiles.com/wp-content/uploads/2024/01/team-harua-aoarashi.webp": "andteam-153", "https://i.pinimg.com/f2/f8/38/f2f8380628f5f0a0f745d10c7247f839.jpg": "andteam-153", "https://static.wikia.nocookie.net/jpop/images/f/fc/%26team_harua_mark_on_me_%288%29.jpg/revision/latest": "andteam-160", "https://i.namu.wiki/i/hn5-afkznl-ehpffhzsguyw9jmezkdp8alnbozrzok2bvpyxn8vh6nr61cmhpy1cli7ncraerparseo8t5dmzw.webp": "andteam-160", "https://fhnpdpzwsxoyiubjjhtt.supabase.co/storage/v1/object/public/profiles/people/yuma/profile/yuma__team_profile_pic_0_1785798405357_ryuvpdyb.webp": "andteam-534", "https://assets.teenvogue.com/photos/63936bbc56672ee86c7fb5b3/master/w_1600%2cc_limit/02_yuma_juv.jpg": "andteam-466", "https://i.pinimg.com/61/30/9b/61309b1772b2553da3c029ab6e107c7a.jpg": "andteam-466", "https://assets.teenvogue.com/photos/63936bbfb72e9a2b0369d157/master/w_1600%2cc_limit/02_taki_juv.jpg": "andteam-466", "https://assets.teenvogue.com/photos/63936aac1957b6e0728398c2/master/w_1600%2cc_limit/01_maki_juv.jpg": "andteam-466", "https://static.wikia.nocookie.net/jpop/images/2/2c/%26team_yuma_mark_on_me_%288%29.jpg/revision/latest": "andteam-205", "https://officialsite.cds-jp.online/prod/profile_member/106/194/17db41b4ff094b18b7207baef55d6446.webp": "andteam-205", "https://legacy.kpopping.com/b2/1/250511-team-members-twitter-update-with-yuma-documents-1.jpeg": "andteam-207", "https://pbs.twimg.com/media/gqq51z6xaaacamu": "andteam-207", "https://i.pinimg.com/78/b9/c9/78b9c959dd6afd4b22f2574d7859b40f.jpg": "andteam-220", "https://i.pinimg.com/e9/06/05/e906058a11b458af73fd5dab18788415.jpg": "andteam-220", "https://kpopanswers.com/wp-content/uploads/2023/12/ej-fuma-are-leader-sub-leader-of-and-team.jpg": "andteam-317", "https://numero.jp/wp-content/uploads/2022/12/8718e2c8593963f310e80c23d22f9c21.jpg": "andteam-554", "https://numero.jp/wp-content/uploads/2022/09/taki_photo.jpg": "andteam-554", "https://numero.jp/wp-content/uploads/2022/09/maki_photo.jpg": "andteam-554", "https://numero.jp/wp-content/uploads/2022/09/jo_photo.jpg": "andteam-554", "https://i.namu.wiki/i/xfkla8baivyctc-wwihyypf5cd7yufuu_9fkcyzl0xpnndpantwag4yow5acmjd96icphb1ldx79qwivog7k_w.webp": "andteam-327", "https://officialsite.cds-jp.online/prod/profile_member/106/152/3b0ac49a2141456cb034445048669d02.webp": "andteam-327", "https://contents.oricon.co.jp/upimg/news/2300000/2299332/20231016_194239_p_o_41756940.jpg": "andteam-347", "https://ilarge.lisimg.com/image/28272093/740full-takayama-riki.jpg": "andteam-347", "https://img-mdpr.freetls.fastly.net/article/xfkx/nm/xfkxvwnqgfcht8t8rehkrzhcbm9f3gg-npkhakkigns.jpg": "andteam-354", "https://iv1.lisimg.com/image/28272125/700full-takayama-riki.jpg": "andteam-354", "https://images.genius.com/73af35b395551095f2d669acf9e7fe89.1000x1000x1.jpg": "andteam-414", "https://prcdn.freetls.fastly.net/release_image/45862/171/45862-171-8c53afd7a411db437abeac389acc9080.jpg": "andteam-404", "https://pbs.twimg.com/media/fbub67cveaerawy": "andteam-404", "https://i.namu.wiki/i/2ixvvyqngyhfemjemgbpgwxkp04sbtit9aef5vgoxpdbhtzifrmtub1cqkcne70sl-b_lbe_8ehc0azxh4wnmg.webp": "andteam-404", "https://static.wikia.nocookie.net/andteam/images/5/51/jo_go_in_blind_artist_photo.jpeg/revision/latest": "andteam-409", "https://i.namu.wiki/i/telf3ogrzpxtw3u5sbjm4inqjwlp2m4s4bbh_nrrd60vtdczixpr1qmj87q6igklziiqf5r7abvilhyjswyyzq.webp": "andteam-409", "https://legacy.kpopping.com/66/4/250302-team-members-twitter-update-with-maki-documents-1.jpeg": "andteam-469", "https://pbs.twimg.com/media/glck7jiaqaan4bq": "andteam-469", "https://kprofiles.com/wp-content/uploads/2024/01/26team_jo_aoarashi_concept_photo_1.webp": "andteam-548", "https://pbs.twimg.com/media/gfioqeebqaantey": "andteam-521", "https://pbs.twimg.com/media/gfioyviaoaacwbd": "andteam-521", "https://pbs.twimg.com/media/gnl6aoqayaatlyh": "andteam-519", "https://pbs.twimg.com/media/gnqbh5haiaaal44": "andteam-519", "https://pbs.twimg.com/media/gnl6t4gamaiotfx": "andteam-519", "https://pbs.twimg.com/media/gnl6t4hamamfzbe": "andteam-519", "https://pbs.twimg.com/media/gnl6ij6a4aekx33": "andteam-519", "https://pbs.twimg.com/media/gnl6ij_awaam2-v": "andteam-519", "https://oggi.jp/wp-content/uploads/2025/01/andtm-1-1.jpg": "andteam-535", "https://oggi.jp/wp-content/uploads/2025/01/andtm-1.jpg": "andteam-535", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/bts/members/jimin-1784250146331-jimin.webp": "bts-15", "https://static.wikia.nocookie.net/the-bangtan-boys/images/2/2c/jimin_arirang_concept_photo_2.png/revision/latest": "bts-15", "https://kpopping.com/documents/00/1/800/230114-bts-jimin-instagram-update-with-bigbang-taeyang-documents-2.jpeg": "bts-28", "https://dbkpop.com/wp-content/uploads/2023/03/idols_named_jimin_bts_jimin.jpg": "bts-28", "https://legacy.kpopping.com/52/1/220923-bts-j-hope-instagram-update-documents-1.jpeg": "bts-47", "https://legacy.kpopping.com/f7/3/220923-bts-j-hope-instagram-update-documents-2.jpeg": "bts-47", "https://i.pinimg.com/f0/7e/4f/f07e4fe4a13a077637e59d49aa50a269.jpg": "bts-49", "https://i.pinimg.com/5a/81/8c/5a818c2f95dfdf5ef43d6c5c910163ca.jpg": "bts-49", "https://kpopping.com/api/kpics-image": "bts-65", "https://legacy.kpopping.com/b4/0/221008-bts-j-hope-instagram-update-documents-1.jpeg": "bts-65", "https://static.wikia.nocookie.net/the-bangtan-boys/images/d/da/rm_arirang_concept_photo_2.png/revision/latest": "bts-145", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/bts/members/rm-1784250061322-rm.webp": "bts-145", "https://static.wikia.nocookie.net/the-bangtan-boys/images/3/30/jung_kook_arirang_concept_photo_2.png/revision/latest": "bts-220", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/bts/members/jungkook-1784250178079-jungkook.webp": "bts-220", "https://i.redd.it/matp13j5gqma1.jpg": "bts-269", "https://cdn.shopify.com/s/files/1/0469/3927/5428/files/fqybhbnamae03jx.jpg": "bts-269", "https://images.squarespace-cdn.com/content/v1/5aa2069c25bf02363bf5c7c4/1739736484581-36cxany8002r162c4b7p/jhope-wkorea-b.jpg": "bts-301", "https://msp.c.yimg.jp/images/v2/tpvpbyox1wpnvi1uonsgeuazyhfths_gcz2su6pxr5g2ycwigsmvcdaj8p4l9i-mq-sjfmqk8_wedselzppmye-l1lx9njyo6njzc0ju2ewofq5_v6jeza-k4tohkmx_u2dmeildjigyfbx42konjlprepkc-fwexmru90ogkr7-b23jo2tpti3z2hzqlg3hm6zjfjstfzinrmyljd9tjxiyh0yz-ggfzrqkcezl5fv5wuquabp88wsbsprnktthoewxhiilwttjvr0xurjaesloq86yinn9-0lxwxvrqju48goubyuuk1b4pzdifjgmdafcba4pldwcs31swwnjclnsfs_yjcwwluowhj5uonk=/w-volume-2025-march-cover-bts-j-hope-type-b-best-kpop-store-515025.jpg": "bts-301", "https://static.wikia.nocookie.net/the-bangtan-boys/images/d/de/jin_arirang_concept_photo_2.png/revision/latest": "bts-310", "https://cwxzygvczfupnbvclufg.supabase.co/storage/v1/object/public/group/groups/bts/members/jin-1784250107127-jin.webp": "bts-310"};
  // ===== 写真の重複完全禁止レジストリ =====
  // 1枚の写真（URL違い・サイズ違い・再投稿含む）は1つの枠だけが所有する。
  var __photoOwners = {};
  // 固定キャッシュの写真はその枠専用に予約する。仮写真・救済検索・
  // 推しページ側が横取りして、固定枠が別写真に置き換わるのを防ぐ。
  var __fixedPhotoOwners = {};
  // タイトルが同じ写真（別URL再投稿）は同一写真として1枠だけが所有する
  var __titleOwners = {};
  function titleKeyOfUrl(u){
    try {
      var k = photoKey(u);
      if(!k) return "";
      var raw = storeGet("krt_photo_meta_" + k);
      if(!raw) return "";
      var meta = JSON.parse(raw);
      if(!meta || !meta.t || typeof normTitle !== "function") return "";
      var nt = normTitle(meta.t);
      return (nt.length >= 12 && !/photo\d+$/.test(nt)) ? "title:" + nt : "";
    } catch(e){ return ""; }
  }
  function reserveFixedPhoto(el, u){
    if(!el || !u) return;
    photoKeys(u).forEach(function(k){ __fixedPhotoOwners[k] = el; });
    el.__fixedPhotoUrl = hiRes(u);
  }
  function fixedOwnerOf(u){
    var keys = photoKeys(u);
    for(var i=0;i<keys.length;i++) if(__fixedPhotoOwners[keys[i]]) return __fixedPhotoOwners[keys[i]];
    return null;
  }
  function photoKeys(u){
    u = hiRes(u);
    if(!u) return [];
    var keys = [];
    var add = function(k){ if(k && keys.indexOf(k) === -1) keys.push(k); };
    var noQuery = u.split("#")[0].split("?")[0];
    var dz = noQuery.match(/dzcdn\\.net\\/images\\/(?:artist|cover|album)\\/([a-f0-9]{16,})/i);
    if(dz) add("dz:" + dz[1].toLowerCase());
    var bing = u.match(/[?&]id=([^&]+)/);
    if(u.indexOf("bing.net/th") !== -1 && bing){
      try { add("bing:" + decodeURIComponent(bing[1]).toLowerCase()); } catch(e){}
    }
    // 同一写真の別ホスト再投稿・サイズ違いを同一視するCDN固有ID
    var tw = noQuery.match(/pbs\\.twimg\\.com\\/media\\/([a-z0-9_-]+)/i);
    if(tw) add("tw:" + tw[1].toLowerCase());
    var rd = noQuery.match(/(?:i|preview|external-preview)\\.redd\\.it\\/(?:[^/]*-v0-)?([a-z0-9]{10,})(?:\\.[a-z0-9]+)?$/i);
    if(rd) add("rd:" + rd[1].toLowerCase());
    var kp = noQuery.match(/kpopping\\.com\\/(?:documents\\/\\d+\\/\\d+\\/(?:800\\/)?|[^/]+\\/[^/]+\\/)([a-z0-9][a-z0-9_-]{9,}?)(?:-documents-\\d+)?(?:\\.[a-z0-9]+)?$/i);
    if(kp) add("kp:" + kp[1].toLowerCase());
    var yt = noQuery.match(/ytimg\\.com\\/vi\\/([a-z0-9_-]{8,})\\//i);
    if(yt) add("yt:" + yt[1].toLowerCase());
    var wiki = noQuery.match(/wikimedia\\.org\\/wikipedia\\/commons\\/(?:thumb\\/)?[a-f0-9]\\/[a-f0-9]{2}\\/([^/]+?)(?:\\/\\d+px-[^/]+)?$/i);
    if(wiki) add("wiki:" + wiki[1].toLowerCase());
    var norm = noQuery.toLowerCase();
    try { norm = decodeURIComponent(norm); } catch(e){}
    norm = norm.replace(/^https:\\/\\/(www\\.)?/, "https://")
      .replace(/\\/(?:564x|736x|originals|\\d{2,4}x\\d{2,4})\\//g, "/")
      .replace(/[-_](\\d{2,4}x\\d{2,4}|\\d{3,4})(?=\\.[a-z0-9]+$)/, "")
      .replace(/=[a-z0-9_-]+$/, "");
    add("u:" + norm);
    if(PHOTO_DUP_CLUSTERS[norm]) add("cluster:" + PHOTO_DUP_CLUSTERS[norm]);
    var tail = norm.split("/").pop() || "";
    var stem = tail.replace(/\\.[a-z0-9]+$/, "")
      .replace(/[-_](\\d{2,4}x\\d{2,4}|\\d{3,4})$/, "")
      .replace(/[-_](large|small|medium|original|scaled|thumb|thumbnail|n|o)$/, "")
      .replace(/[-_]documents-\\d+$/, "");
    var generic = ["image","images","photo","picture","profile","thumbnail","media","img","crawler","default","untitled"];
    if(stem.length >= 10 && generic.indexOf(stem) === -1) add("file:" + stem);
    return keys;
  }
  function photoKey(u){ return photoKeys(u)[0] || ""; }
  // BTS固定写真の絶対維持: 一度固定されたBTSの写真は、重複・本人判定・
  // 読込失敗・救済検索のどれでも別写真に差し替えない（他グループは従来どおり）。
  function btsFrozenUrlOf(el){ return el && el.__btsFrozenUrl ? hiRes(el.__btsFrozenUrl) : ""; }
  function isBtsFrozenPhoto(el, u){
    var f = btsFrozenUrlOf(el);
    if(!f || !u) return false;
    var fk = photoKeys(f);
    return photoKeys(u).some(function(k){ return fk.indexOf(k) !== -1; });
  }
  function markBtsFrozen(el, u){ if(el && u) el.__btsFrozenUrl = hiRes(u); }
  function releasePhoto(el){
    if(!el) return;
    if(el.__titleKey && __titleOwners[el.__titleKey] === el) delete __titleOwners[el.__titleKey];
    el.__titleKey = "";
    if(!el.__photoKeys) return;
    el.__photoKeys.forEach(function(k){
      if(__photoOwners[k] === el) delete __photoOwners[k];
    });
    el.__photoKeys = null;
    el.__photoUrl = "";
  }
  function releasePhotosIn(root){
    if(!root) return;
    if(root.tagName === "IMG") releasePhoto(root);
    if(root.querySelectorAll){
      Array.prototype.forEach.call(root.querySelectorAll("img"), function(img){ releasePhoto(img); });
    }
  }
  // アーティスト背景（coverImg）・アイコン（profAvatar）・推しページ（oshiImg）は
  // どれもアー写。切替アイコン等の __artistIconUrl も同じアー写の同一表示なので、
  // この範囲だけ共有を許す（推しページ写真が重複判定で弾かれて空になる防止）。
  // 他枠（コラージュ/ストリップ/アーカイブ/メンバー/ID）との重複は禁止する。
  function isArtistSharePair(owner, other, u){
    if(!owner || !other || owner === other) return false;
    var shareIds = { coverImg: 1, profAvatar: 1, oshiImg: 1 };
    var pair = (shareIds[owner.id] && shareIds[other.id])
      || (shareIds[owner.id] && !!other.__artistIconUrl)
      || (shareIds[other.id] && !!owner.__artistIconUrl);
    if(!pair) return false;
    var otherUrl = other.__artistIconUrl || other.__fixedPhotoUrl || other.__photoUrl || "";
    if(!otherUrl && other.getAttribute) otherUrl = other.getAttribute("src") || "";
    if(!otherUrl && other.style && other.style.backgroundImage){
      var m = other.style.backgroundImage.match(/url\\("([^"]+)"\\)/);
      if(m) otherUrl = m[1];
    }
    if(!otherUrl) return false;
    var ok = photoKeys(otherUrl);
    return photoKeys(u).some(function(k){ return ok.indexOf(k) !== -1; });
  }
  function photoInUse(u, owner){
    var keys = photoKeys(u);
    if(!keys.length) return false;
    var fixedOwner = fixedOwnerOf(u);
    if(fixedOwner && isArtistSharePair(owner, fixedOwner, u)) fixedOwner = null;
    if(fixedOwner && fixedOwner !== owner && fixedOwner.isConnected === false){
      keys.forEach(function(k){ if(__fixedPhotoOwners[k] === fixedOwner) delete __fixedPhotoOwners[k]; });
      fixedOwner = null;
    }
    if(fixedOwner) return fixedOwner !== owner;
    for(var i=0;i<keys.length;i++){
      var o = __photoOwners[keys[i]];
      if(o && o !== owner && o.isConnected === false){ releasePhoto(o); continue; }
      if(o && o !== owner && !isArtistSharePair(owner, o, u)) return true;
    }
    var tk2 = titleKeyOfUrl(u);
    if(tk2){
      var to = __titleOwners[tk2];
      if(to && to !== owner && to.isConnected === false){ delete __titleOwners[tk2]; to = null; }
      if(to && to !== owner && !isArtistSharePair(owner, to, u)) return true;
    }
    if(typeof document !== "undefined" && document.querySelectorAll){
      var imgs = document.querySelectorAll("img");
      for(var j=0;j<imgs.length;j++){
        var img = imgs[j];
        if(img === owner || isArtistSharePair(owner, img, u)) continue;
        var src = img.getAttribute && img.getAttribute("src");
        if(!src || src.indexOf("data:image/svg") === 0) continue;
        var ik = photoKeys(src);
        for(var a=0;a<keys.length;a++) if(ik.indexOf(keys[a]) !== -1) return true;
      }
      var cover = document.getElementById && document.getElementById("coverImg");
      if(cover && cover !== owner && !isArtistSharePair(owner, cover, u)
        && cover.style && cover.style.backgroundImage){
        var m = cover.style.backgroundImage.match(/url\\("([^"]+)"\\)/);
        if(m){
          var ck = photoKeys(m[1]);
          for(var b=0;b<keys.length;b++) if(ck.indexOf(keys[b]) !== -1) return true;
        }
      }
    }
    return false;
  }
  function claimPhoto(el, u){
    u = hiRes(u);
    if(!el || !u) return false;
    // BTS固定でも他枠が所有中の写真は横取りしない（重複完全禁止が優先）。
    // 重複していた固定は割り当て側で後ろの枠だけ別写真に差し替える。
    if(photoInUse(u, el)) return false;
    if(fixedOwnerOf(u) === el || isArtistSharePair(el, fixedOwnerOf(u), u)){
      photoKeys(u).forEach(function(k){
        var o = __photoOwners[k];
        if(o && o !== el && !isArtistSharePair(el, o, u)) releasePhoto(o);
      });
    }
    releasePhoto(el);
    var keys = photoKeys(u);
    keys.forEach(function(k){ __photoOwners[k] = el; });
    el.__photoKeys = keys;
    el.__photoUrl = u;
    var tk3 = titleKeyOfUrl(u);
    if(tk3){ __titleOwners[tk3] = el; el.__titleKey = tk3; }
    return true;
  }
  // 文字（イニシャル）プレースホルダーは使わない。
  // 読み込めた写真を覚えておき、失敗した枠は別の写真・救済検索で必ず写真にする。
  var __badPhotoKeys = {};
  function markBadPhoto(u){ photoKeys(u).forEach(function(k){ __badPhotoKeys[k] = 1; }); }
  function isBadPhoto(u){ return photoKeys(u).some(function(k){ return !!__badPhotoKeys[k]; }); }
  var __goodPhotos = {};
  var __goodPhotosAll = [];
  // ソロ時はそのメンバー専用の「覚えた写真」だけを使う。
  // グループ共用のプールには他メンバー・集合写真が混ざるため、
  // ソロ表示のフォールバックには絶対に使わない（逆にソロ写真も共用に入れない）。
  function goodPhotoScope(themeKey, soloMember){
    return soloMember ? themeKey + "_solo_" + soloMember : themeKey;
  }
  function rememberPhoto(u, themeKey, soloMember){
    u = hiRes(u);
    if(!u) return;
    if(!soloMember && __goodPhotosAll.indexOf(u) === -1){
      __goodPhotosAll.push(u);
      if(__goodPhotosAll.length > 60) __goodPhotosAll.shift();
    }
    if(themeKey){
      var scope = goodPhotoScope(themeKey, soloMember);
      var list = __goodPhotos[scope] || (__goodPhotos[scope] = []);
      if(list.indexOf(u) === -1){
        list.push(u);
        if(list.length > 24) list.shift();
        try { storeSet("krt_photo_good_" + scope, JSON.stringify(list.slice(-12))); } catch(e){}
      }
    }
  }
  function fallbackPhotoFor(themeKey, exclude, owner, soloMember){
    var bad = {};
    (exclude || []).forEach(function(u){
      bad[hiRes(u)] = 1;
      photoKeys(u).forEach(function(k){ bad[k] = 1; });
    });
    var pickFrom = function(list){
      if(!list) return "";
      for(var i = list.length - 1; i >= 0; i--){
        var u = hiRes(list[i]);
        if(u && !bad[u] && !isBadPhoto(u) && !photoKeys(u).some(function(k){ return bad[k]; })
          && !photoInUse(u, owner)) return u;
      }
      return "";
    };
    if(themeKey){
      var scope = goodPhotoScope(themeKey, soloMember);
      var saved = [];
      try { saved = parseFixedPhotos(storeGet("krt_photo_good_" + scope)); } catch(e){}
      var u1 = pickFrom(__goodPhotos[scope]) || pickFrom(saved);
      if(u1) return u1;
      return "";
    }
    if(soloMember) return "";
    if(typeof oshiList !== "undefined" && oshiList){
      for(var i = 0; i < oshiList.length; i++){
        var u2 = hiRes(oshiList[i] && oshiList[i].picture);
        if(u2 && !bad[u2] && !photoInUse(u2, owner)) return u2;
      }
    }
    return pickFrom(__goodPhotosAll);
  }
  // 顔見切れ防止: 画像と枠の比率から表示位置を決める（枠いっぱいcoverのまま）。
  // 縦長画像を横長枠に入れると上下が切れるので顔のある上寄りを見せ、
  // 横長画像（集合写真）を縦・正方形枠に入れると左右が切れるので中央寄せで
  // 端のメンバーを残す。比率が近い時は顔が少し上に来る位置にする。
  function facePosition(nw, nh, cw, ch){
    if(!nw || !nh) return "50% 20%";
    var ir = nw / nh;
    var fr = (cw && ch) ? cw / ch : 1;
    if(ir < fr * 0.8) return "50% 16%";       // 縦長→横枠: 上（顔）優先
    if(ir > fr * 1.35) return "50% 32%";      // 横長→縦枠: 中央で端を残す
    if(ir < 0.75) return "50% 18%";           // 縦長ポートレート
    return "50% 24%";
  }
  function fitPersonImg(el){
    if(!el || !el.naturalWidth) return;
    try {
      el.style.setProperty("object-fit", "cover", "important");
      el.style.setProperty("object-position",
        facePosition(el.naturalWidth, el.naturalHeight, el.clientWidth, el.clientHeight), "important");
    } catch(e){}
  }
  function paintPhotoDirect(el, u){
    if(!el || !u) return false;
    if(!claimPhoto(el, u)) return false;
    var disp = sizedPhotoUrl(u, el);
    el.classList.remove("person-placeholder");
    el.classList.remove("img-placeholder");
    el.style.setProperty("object-fit", "cover", "important");
    el.style.setProperty("object-position", "50% 20%", "important");
    el.onload = function(){ fitPersonImg(el); };
    el.decoding = "async";
    prioritizeImg(el);
    try { el.referrerPolicy = "no-referrer"; } catch(e){}
    el.onerror = function(){
      // サイズ違いURL（736x等）だけ読めない場合は同じ写真の原寸で出し直す
      // （写真そのものは変えないので固定維持のまま「？」エラーを直す）
      var orig = hiRes(u);
      if(orig && disp !== orig && el.getAttribute("src") === disp){
        el.onerror = function(){
          if(isBtsFrozenPhoto(el, u)) return;
          if(el.getAttribute("src") === orig){ markBadPhoto(u); releasePhoto(el); el.removeAttribute("src"); }
        };
        el.src = orig;
        return;
      }
      if(isBtsFrozenPhoto(el, u)) return; // BTS固定は失敗でも外さない・変えない
      if(el.getAttribute("src") === disp){ markBadPhoto(u); releasePhoto(el); el.removeAttribute("src"); }
    };
    if(el.getAttribute("src") !== disp) el.src = disp;
    if(el.complete && el.naturalWidth) fitPersonImg(el);
    return true;
  }
  // アーティストアイコン（プロフィール／切替アイコン／検索結果）はアー写そのもの。
  // 読込完了を待たず即座に src を差し替えるので、切替時に前のアーティストの
  // アイコンが残らない。同じアーティストのアイコン同士は同一表示のため
  // 写真所有権レジストリには入れず、その代わりホームの写真枠側で
  // アー写を予約して他枠に同じ写真を使わせない（重複禁止）。
  function paintArtistIcon(el, u, onFail){
    if(!el) return false;
    var pic = hiRes(u);
    if(!pic) return false;
    releasePhoto(el);
    el.__artistIconUrl = pic;
    var dispIcon = sizedPhotoUrl(pic, el);
    el.classList.remove("person-placeholder");
    el.classList.remove("img-placeholder");
    el.style.setProperty("object-fit", "cover", "important");
    el.style.setProperty("object-position", "50% 20%", "important");
    el.decoding = "async";
    try { el.fetchPriority = "high"; el.referrerPolicy = "no-referrer"; } catch(e){}
    el.onload = function(){ if(el.__artistIconUrl === pic) fitPersonImg(el); };
    el.onerror = function(){
      if(isBtsFrozenPhoto(el, pic)) return; // BTS固定アイコンは変えない
      if(el.__artistIconUrl !== pic) return;
      el.__artistIconUrl = "";
      if(el.getAttribute("src") === dispIcon) el.removeAttribute("src");
      if(onFail) onFail(pic);
    };
    if(el.getAttribute("src") !== dispIcon) el.src = dispIcon;
    if(el.complete && el.naturalWidth) fitPersonImg(el);
    return true;
  }
  // 検索で写真を探して枠を埋める（候補が尽きた枠・読込失敗枠の最終救済）
  function rescuePhotoImg(el, seq, name, themeKey, failed, onSuccess){
    if(!el) return;
    if(btsFrozenUrlOf(el)) return; // BTS固定枠は救済検索で差し替えない
    // 前アーティストの救済が残って __rescuing が立ったままだと空枠が直らない。
    // 一定時間たった救済は詰まったものとして再開を許す。
    if(el.__rescuing && Date.now() - (el.__rescueStartedAt || 0) < 20000) return;
    el.__rescueStartedAt = Date.now();
    if(el.isConnected === false){ releasePhoto(el); return; }
    var stale = function(){ return (seq !== undefined && seq !== homePhotoSeq) || el.isConnected === false; };
    if(stale()) return;
    el.__rescuing = true;
    var group = "";
    try { group = (typeof GROUP_SEARCH !== "undefined" && themeKey && GROUP_SEARCH[themeKey]) || ""; } catch(e){}
    var queries = [];
    var addQ = function(q){ q = String(q || "").trim(); if(q && queries.indexOf(q) === -1) queries.push(q); };
    addQ(el.__rescueQuery);
    if(group && name && group !== name) addQ(group + " " + name + " photo");
    if(name) addQ(name + " photo");
    if(group) addQ(group + " photo");
    if(name) addQ(name + " selfie");
    var bad = {};
    (failed || []).forEach(function(u){
      bad[hiRes(u)] = 1;
      photoKeys(u).forEach(function(k){ bad[k] = 1; });
    });
    var memberName = "";
    try {
      if(typeof MEMBERS !== "undefined" && themeKey && MEMBERS[themeKey]
        && MEMBERS[themeKey].indexOf(name) !== -1) memberName = name;
    } catch(e){}
    // ソロ枠の救済はそのメンバーだけ。グループ名だけの検索や
    // 本人判定を緩めた候補（集合写真・他メンバー）には絶対に落とさない。
    var soloMember = el.__soloMember || "";
    if(!soloMember && themeKey && typeof soloMemberFor === "function"){
      try { soloMember = soloMemberFor(name, themeKey) || ""; } catch(e){}
    }
    if(soloMember){
      memberName = soloMember;
      queries = [];
      addQ(el.__rescueQuery);
      if(group) addQ(group + " " + soloMember + " photo");
      addQ(soloMember + " photo");
      if(group) addQ(group + " " + soloMember + " selfie portrait");
      addQ(soloMember + " selfie portrait");
    }
    // TWICE最初の1枚の救済も厳格判定＋旧写真の再使用禁止で探す
    var twiceFirstStrict = !!(el.__twiceFirstStrict && !soloMember);
    var btsLogStrict = !!(el.__btsLogStrict && !soloMember);
    if(twiceFirstStrict){
      memberName = "";
      queries = [];
      TWICE_FIRST_QUERIES.forEach(addQ);
      (el.__bannedPhotoUrls || []).forEach(function(u){
        bad[hiRes(u)] = 1;
        photoKeys(u).forEach(function(k){ bad[k] = 1; });
      });
    }
    // BTS参戦ログ枠の救済も厳格判定＋旧（雲）写真の再使用禁止で探す
    if(btsLogStrict){
      memberName = "";
      queries = [];
      BTS_LOG_QUERIES.forEach(addQ);
      (el.__bannedPhotoUrls || []).forEach(function(u){
        bad[hiRes(u)] = 1;
        photoKeys(u).forEach(function(k){ bad[k] = 1; });
      });
    }
    // V / RM / K 等の短い名前は本名・別名のクエリの方が候補が集まる
    var rescueAlias = (memberName && typeof longAliasFor === "function")
      ? longAliasFor(themeKey, memberName) : "";
    if(rescueAlias){
      addQ((group ? group + " " : "") + rescueAlias + " photo");
      addQ((group ? group + " " : "") + rescueAlias + " selfie portrait");
      addQ(rescueAlias + " profile photo");
    }
    var succeed = function(url){
      el.__rescuing = false;
      el.__rescueAttempts = 0;
      if(el.__photoCacheKey && url){
        // 固定済みキャッシュは救済写真で上書きしない（その時の写真を守る）。
        // 重複で弾かれた枠だけ、安定させるため上書きを許可する。
        var existing = parseFixedPhotos(storeGet(el.__photoCacheKey))[0] || "";
        var existingBad = existing && (bad[hiRes(existing)]
          || photoKeys(existing).some(function(k){ return bad[k]; }));
        if(!existing || el.__photoCacheOverwrite || (existingBad && !el.__photoCachePreserve)){
          try { storeSet(el.__photoCacheKey, JSON.stringify([url])); } catch(e){}
        }
        el.__photoCacheOverwrite = false;
      }
      if(onSuccess) onSuccess(url);
    };
    var qi = 0;
    var finish = function(){
      el.__rescuing = false;
      if(stale()) return;
      // TWICE最初の1枚は覚えた写真プール（旧・別人写真が混ざりうる）に落とさない
      // theme不明時は覚えた写真・他推しのアー写に落とさない（別人の写真防止）
      var fb = (twiceFirstStrict || btsLogStrict || !themeKey) ? "" : fallbackPhotoFor(themeKey, failed, el, soloMember);
      if(fb && paintPhotoDirect(el, fb)){ succeed(fb); return; }
      // 写真が1枚も無い時は間隔を空けて数回再試行する（文字・空枠で終わらせない）
      el.__rescueAttempts = (el.__rescueAttempts || 0) + 1;
      if(el.__rescueAttempts <= 4){
        var wait = [4000, 8000, 16000, 30000][el.__rescueAttempts - 1];
        setTimeout(function(){ if(!stale()) rescuePhotoImg(el, seq, name, themeKey, failed, onSuccess); }, wait);
      }
    };
    var nextQuery = function(){
      if(stale()){ el.__rescuing = false; return; }
      if(qi >= queries.length){ finish(); return; }
      var q = queries[qi++];
      fetchImgSearch("candid", q, seq, 1).then(function(results){
        if(stale()){ el.__rescuing = false; releasePhoto(el); return; }
        var cands = [];
        var orderedRes = (results || []).slice().sort(function(a, b){
          var qa = Math.min((a && a.w) || 0, 1600), qb = Math.min((b && b.w) || 0, 1600);
          return qb - qa;
        });
        var collectCands = function(strict){
          orderedRes.forEach(function(r){
            if(twiceFirstStrict){
              if(!twiceFirstIdentityOk(r)) return;
            } else if(btsLogStrict){
              if(!btsLogIdentityOk(r)) return;
            } else if(nonPersonTitleBad(String((r && r.title) || "").toLowerCase())){
              return;
            } else if(typeof titleIdentityOk === "function"
              && !(strict ? titleIdentityOk(r, themeKey, memberName, soloMember)
                          : relaxedIdentityOk(r, themeKey, memberName, soloMember))) return;
            recordPhotoMeta(hiRes(r && (r.img || r.thumb)), r && r.title, themeKey, soloMember || memberName);
            var u = hiRes(r && (r.img || r.thumb));
            if(!u || bad[u] || isBadPhoto(u) || photoKeys(u).some(function(k){ return bad[k]; })) return;
            if(photoInUse(u, el)) return;
            var rtk = "";
            if(typeof normTitle === "function"){
              var rnt = normTitle((r && r.title) || "");
              if(rnt.length >= 12 && !/photo\d+$/.test(rnt)) rtk = "title:" + rnt;
            }
            var rck = (r && r.c) ? "cluster:" + r.c : "";
            if(rtk && cands.some(function(x){ return titleKeyOfUrl(x) === rtk; })) return;
            if(rck && cands.__clusters && cands.__clusters[rck]) return;
            if(cands.indexOf(u) === -1){
              cands.push(u);
              if(rck){ cands.__clusters = cands.__clusters || {}; cands.__clusters[rck] = 1; }
            }
          });
        };
        collectCands(true);
        if(cands.length < 3) collectCands(false);
        if(!cands.length){ nextQuery(); return; }
        setImgWhenReady(el, cands.slice(0, 6), seq, function(el2, url){
          succeed(url);
        }, function(){
          cands.forEach(function(u){
            bad[u] = 1;
            photoKeys(u).forEach(function(k){ bad[k] = 1; });
          });
          nextQuery();
        }, name, themeKey);
      }).catch(function(){ nextQuery(); });
    };
    if(!queries.length){ finish(); return; }
    nextQuery();
  }
  // 読込待ちの間に出す写真（アー写・覚えている写真）。文字は出さない。
  function paintInterimPhoto(el, u, name, themeKey, rescueQuery){
    if(!el) return;
    if(name) el.__personName = name;
    if(themeKey) el.__personTheme = themeKey;
    if(rescueQuery) el.__rescueQuery = rescueQuery;
    el.__rescueRetried = false;
    var pic = hiRes(u);
    if(pic && photoInUse(pic, el)) pic = "";
    // 仮写真に別の写真を代用しない（固定写真を弾いて毎回変わる原因になる）
    if(pic && paintPhotoDirect(el, pic)) return;
    el.__imgToken = (el.__imgToken || 0) + 1;
    el.onload = null; el.onerror = null;
    el.classList.remove("person-placeholder");
    releasePhoto(el);
    el.removeAttribute("src");
  }
  function clearImgEl(el){
    if(!el) return;
    el.__imgToken = (el.__imgToken || 0) + 1;
    el.onload = null; el.onerror = null;
    el.classList.remove("person-placeholder");
    releasePhoto(el);
    el.removeAttribute("src");
  }
  var homePhotoSeq = 0;
  var homeRenderedFor = "__none__";
  var __preloadedImgs = {};
  // 低優先の先読み（他グループ分）を一斉に落とすと表示中の写真が遅くなる。
  // 同時4件までに絞り、表示用（high/auto）は待ちなしで始める。
  var __preloadQueue = [];
  var __preloadActive = 0;
  function preloadImg(u, pri, el){
    if(!u) return null;
    u = sizedPhotoUrl(u, el || null);
    if(!u) return null;
    if(__preloadedImgs[u]) return __preloadedImgs[u];
    var im = new Image();
    im.decoding = "async";
    try { im.referrerPolicy = "no-referrer"; } catch(e){}
    try { im.fetchPriority = pri || "low"; } catch(e){}
    im.onerror = function(){ delete __preloadedImgs[u]; };
    __preloadedImgs[u] = im;
    if(pri === "high" || pri === "auto"){
      im.src = u;
    } else {
      var job = function(){
        __preloadActive++;
        var finished = false;
        var done = function(){
          if(finished) return;
          finished = true;
          __preloadActive--;
          var next = __preloadQueue.shift();
          if(next) next();
        };
        im.addEventListener("load", done);
        im.addEventListener("error", done);
        // 応答しない画像サーバーで先読みキューが止まり続けないようにする
        setTimeout(done, 15000);
        im.src = u;
      };
      if(__preloadActive < 4) job(); else __preloadQueue.push(job);
    }
    return im;
  }
  // 写真を枠いっぱい（cover・顔は上寄せ）で表示。
  // u はURL文字列でも候補URLの配列でもよい。読込失敗したら次の候補へ進み、
  // 全候補が失敗したら onFail（無ければ救済検索）で必ず別の写真にする。
  // 失敗しても文字プレースホルダーは出さない。
  function setImgWhenReady(el, u, seq, onLoad, onFail, name, themeKey){
    if(!el) return;
    if(name) el.__personName = name;
    if(themeKey) el.__personTheme = themeKey;
    var token = el.__imgToken = (el.__imgToken || 0) + 1;
    var stale = function(){ return token !== el.__imgToken || (seq !== undefined && seq !== homePhotoSeq)
      || el.isConnected === false; };
    var urls = [];
    (Array.isArray(u) ? u : [u]).forEach(function(x){
      var pic = hiRes(x);
      if(pic && urls.indexOf(pic) === -1) urls.push(pic);
    });
    if(btsFrozenUrlOf(el)){
      // BTS固定は別写真に差し替えない。ただし他枠と重複している固定だけは
      // 重複完全禁止のため固定を解き、候補・救済で別写真にする。
      if(photoInUse(btsFrozenUrlOf(el), el)) el.__btsFrozenUrl = "";
      else urls = [btsFrozenUrlOf(el)];
    }
    // 仮写真は出さない。別写真が残っていると固定写真と重複判定され、
    // 本命が弾かれて検索し直し＝毎回写真が変わる原因になる。
    var curSrc = el.getAttribute("src") || "";
    if(curSrc && urls.indexOf(hiRes(curSrc)) === -1 && !isBtsFrozenPhoto(el, curSrc)){
      releasePhoto(el);
      el.removeAttribute("src");
    }
    var failed = [];
    var idx = 0;
    var allFailed = function(){
      if(stale()) return;
      if(onFail){ onFail(failed); return; }
      rescuePhotoImg(el, seq, name || el.__personName || el.alt || "",
        themeKey || el.__personTheme || "", failed);
    };
    var tryNext = function(){
      if(stale()) return;
      if(idx >= urls.length){ allFailed(); return; }
      var pic = urls[idx++];
      if(photoInUse(pic, el)){ failed.push(pic); tryNext(); return; }
      var pre = preloadImg(pic, (el.hasAttribute && el.hasAttribute("data-arch-img")) ? "auto" : "high", el);
      var done = false;
      var fail = function(timedOut){
        if(done || stale()) return; done = true;
        if(isBtsFrozenPhoto(el, pic)){
          // BTS固定写真は読込失敗でも別写真に変えない。そのまま表示し続ける
          paintPhotoDirect(el, pic);
          if(onLoad) onLoad(el, pic);
          return;
        }
        // タイムアウトは回線が遅いだけの可能性もあるので不良写真にはしない。
        // ただし止まった画像をキャッシュに残すと再試行も止まるので外す。
        if(timedOut) delete __preloadedImgs[sizedPhotoUrl(pic, el)];
        else markBadPhoto(pic);
        failed.push(pic);
        tryNext();
      };
      var apply = function(){
        if(done || stale()) return;
        if(!pre.naturalWidth){ fail(); return; }
        // 低画質は、他に候補がある時だけ飛ばして高画質を優先する
        // （候補が尽きたら低画質でも写真を出す。文字・空枠にはしない）
        if(pre.naturalWidth < 480 && idx < urls.length && !isBtsFrozenPhoto(el, pic)){ failed.push(pic); tryNext(); return; }
        if(!paintPhotoDirect(el, pic)){ failed.push(pic); tryNext(); return; }
        done = true;
        rememberPhoto(pic, themeKey || el.__personTheme || "", el.__soloMember || "");
        el.onerror = function(){
          if(stale() || isBtsFrozenPhoto(el, pic)) return;
          failed.push(pic);
          // 表示後に壊れたら次の候補・救済検索へ（文字に戻さない）
          if(idx < urls.length) tryNext();
          else allFailed();
        };
        el.onload = function(){
          if(stale()) return;
          fitPersonImg(el);
        };
        if(el.complete && el.naturalWidth) fitPersonImg(el);
        if(onLoad) onLoad(el, pic);
      };
      if(pre.complete){ if(pre.naturalWidth) apply(); else fail(); }
      else {
        pre.addEventListener("load", apply);
        pre.addEventListener("error", function(){ fail(); });
        // 読込が止まったまま空枠で残らないよう、時間切れで次候補・救済へ進む。
        // アーカイブ下部タイルは低優先読込なので長めに待つ。BTS固定は変えない。
        if(!isBtsFrozenPhoto(el, pic)){
          setTimeout(function(){ fail(true); },
            (el.hasAttribute && el.hasAttribute("data-arch-img")) ? 25000 : 12000);
        }
      }
    };
    tryNext();
  }
  function applyPersonImgEl(el, u, name, themeKey, rescueQuery){
    if(el && rescueQuery) el.__rescueQuery = rescueQuery;
    setImgWhenReady(el, u, undefined, null, null, name, themeKey);
  }
  function setCoverWhenReady(u, seq, name, themeKey, onLoad, onFail){
    var el = $("coverImg"); if(!el) return;
    var urls = [];
    (Array.isArray(u) ? u : [u]).forEach(function(x){
      var pic = hiRes(x);
      if(pic && urls.indexOf(pic) === -1) urls.push(pic);
    });
    if(btsFrozenUrlOf(el)){
      if(photoInUse(btsFrozenUrlOf(el), el)) el.__btsFrozenUrl = "";
      else urls = [btsFrozenUrlOf(el)]; // BTS固定背景は差し替えない
    }
    var stale = function(){ return seq !== undefined && seq !== homePhotoSeq; };
    var paintCover = function(pic, nw, nh){
      if(!claimPhoto(el, pic)) return false;
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = facePosition(nw, nh, el.clientWidth, el.clientHeight);
      el.style.backgroundImage = 'url("' + String(pic).replace(/"/g, "") + '")';
      return true;
    };
    // 仮写真は出さない。本命そのものを即座に背景にして固定する。
    if(!urls.length){ releasePhoto(el); el.style.backgroundImage = ""; }
    else if(!photoInUse(urls[0], el) || isBtsFrozenPhoto(el, urls[0])) paintCover(urls[0]);
    var idx = 0;
    var failed = [];
    var rescueCover = function(){
      if(stale()) return;
      var rescueKey = String(seq) + "|" + String(name || "") + "|" + String(themeKey || "");
      if(el.__coverRescueKey === rescueKey && Date.now() - (el.__coverRescueAt || 0) < 15000){
        var fbDone = fallbackPhotoFor(themeKey, failed, el, el.__soloMember || "");
        if(fbDone && paintCover(fbDone)){ if(onLoad) onLoad(fbDone); }
        else if(onFail) onFail(failed);
        return;
      }
      el.__coverRescueKey = rescueKey;
      el.__coverRescueAt = Date.now();
      var group = "";
      try { group = (typeof GROUP_SEARCH !== "undefined" && themeKey && GROUP_SEARCH[themeKey]) || ""; } catch(e){}
      var coverSolo = el.__soloMember || "";
      var q = coverSolo
        ? ((group ? group + " " : "") + coverSolo + " photo")
        : (group ? group + " photo" : (name ? name + " photo" : ""));
      if(!q){
        var fb0 = fallbackPhotoFor(themeKey, failed, el, coverSolo);
        if(fb0 && paintCover(fb0)){ if(onLoad) onLoad(fb0); }
        else if(onFail) onFail(failed);
        return;
      }
      fetchImgSearch("candid", q, seq, 1).then(function(results){
        if(stale()) return;
        var cands = [];
        (results || []).forEach(function(r){
          if(typeof titleIdentityOk === "function"
            && !titleIdentityOk(r, themeKey, coverSolo, coverSolo)) return;
          var c = hiRes(r && (r.img || r.thumb));
          if(c && failed.indexOf(c) === -1 && !photoInUse(c, el) && cands.indexOf(c) === -1) cands.push(c);
        });
        if(cands.length) setCoverWhenReady(cands.slice(0, 6), seq, name, themeKey, onLoad, onFail);
        else {
          var fb = fallbackPhotoFor(themeKey, failed, el, coverSolo);
          if(fb && paintCover(fb)){ if(onLoad) onLoad(fb); }
          else if(onFail) onFail(failed);
        }
      }).catch(function(){
        if(stale()) return;
        var fb = fallbackPhotoFor(themeKey, failed, el, coverSolo);
        if(fb && paintCover(fb)){ if(onLoad) onLoad(fb); }
        else if(onFail) onFail(failed);
      });
    };
    var tryNext = function(){
      if(stale()) return;
      if(idx >= urls.length){ rescueCover(); return; }
      var pic = urls[idx++];
      if(photoInUse(pic, el) && !isBtsFrozenPhoto(el, pic)){ failed.push(pic); tryNext(); return; }
      var pre = preloadImg(pic, "high", el);
      var done = false;
      var fail = function(timedOut){
        if(done || stale()) return; done = true;
        if(timedOut) delete __preloadedImgs[sizedPhotoUrl(pic, el)];
        if(isBtsFrozenPhoto(el, pic)){
          // BTS固定背景は読込失敗でも別写真に変えない
          paintCover(pic);
          el.__coverOkUrl = pic;
          if(onLoad) onLoad(pic);
          return;
        }
        failed.push(pic);
        if(el.style.backgroundImage && el.style.backgroundImage.indexOf(pic) !== -1
          && el.__coverOkUrl !== pic){
          releasePhoto(el);
          el.style.backgroundImage = "";
        }
        tryNext();
      };
      var apply = function(){
        if(done || stale()) return;
        if(!pre.naturalWidth){ fail(); return; }
        var isArtistBg = el.__artistPicUrl && photoKeys(pic).some(function(k){
          return photoKeys(el.__artistPicUrl).indexOf(k) !== -1; });
        if(!isArtistBg && !isBtsFrozenPhoto(el, pic) && pre.naturalWidth < 640 && idx < urls.length){ failed.push(pic); tryNext(); return; }
        if(!paintCover(pic, pre.naturalWidth, pre.naturalHeight)){ failed.push(pic); tryNext(); return; }
        el.__coverOkUrl = pic;
        done = true;
        rememberPhoto(pic, themeKey || "", el.__soloMember || "");
        if(onLoad) onLoad(pic);
      };
      if(pre.complete){ if(pre.naturalWidth) apply(); else fail(); }
      else {
        pre.addEventListener("load", apply);
        pre.addEventListener("error", function(){ fail(); });
        // 背景画像は失敗しても見た目が空のまま残るので、時間切れで次へ進む
        if(!isBtsFrozenPhoto(el, pic)) setTimeout(function(){ fail(true); }, 12000);
      }
    };
    tryNext();
  }
  // ---- 固定写真キャッシュ ----
  // 保存形式の揺れ（URL文字列 / JSON配列 / {img,url,thumb}オブジェクト）に耐える。
  function fixedUrlOf(v){
    if(!v) return "";
    if(typeof v === "string") return hiRes(v);
    if(typeof v === "object") return hiRes(v.img || v.url || v.thumb || v.src || v.picture || "");
    return "";
  }
  function parseFixedPhotos(raw){
    if(!raw) return [];
    var out = [];
    var push = function(v){ var u = fixedUrlOf(v); if(u) out.push(u); };
    try {
      var data = JSON.parse(raw);
      if(Array.isArray(data)) data.forEach(push);
      else if(data && typeof data === "object"){
        if(fixedUrlOf(data)) push(data);
        else Object.keys(data).sort().forEach(function(k){ push(data[k]); });
      }
      else push(data);
    } catch(e){ push(raw); }
    return out;
  }
  function readFixedPhotos(keys){
    for(var i=0;i<keys.length;i++){
      var list = parseFixedPhotos(storeGet(keys[i]));
      if(list.length) return list;
    }
    return [];
  }
  function memberFixedKeys(themeKey, mname, soloMember){
    // ソロ時はソロ専用キーだけ。グループ表示で決まったメンバー写真は
    // 本人判定が緩い時期のもの（他メンバー・集合）が混ざりうるため使わない。
    // グループ側の固定自体は消さず、そのまま残す。
    if(soloMember) return ["krt_photo_fixed_member_" + themeKey + "_solo_" + mname];
    return [
      "krt_photo_fixed_member_" + themeKey + "_" + mname,
      "krt_photo_fixed_member_" + themeKey + "_" + String(mname).toLowerCase()
    ];
  }
  function candidFixedKeys(themeKey, soloMember){
    // ソロ時はソロ専用キーだけ。グループのcandid並び（他メンバー・集合写真）を
    // フォールバックで読むとソロ表示に混ざるため絶対に読まない。
    if(soloMember) return ["krt_photo_fixed_candid_" + themeKey + "_solo_" + soloMember];
    return ["krt_photo_fixed_candid_" + themeKey];
  }
  function imgKey(u){ return photoKey(u); }
  function normTitle(x){
    return String(x || "").toLowerCase().normalize("NFD")
      .replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
  }
  var GROUP_TITLE_TOKENS = {bts:["bts","bangtan"],aespa:["aespa"],seventeen:["seventeen","svt"],
    blackpink:["blackpink"],twice:["twice"],straykids:["straykids","skz"],ive:["ive"],
    enhypen:["enhypen"],txt:["txt","tomorrowxtogether"],newjeans:["newjeans","njz"],
    lesserafim:["lesserafim"],illit:["illit"],riize:["riize"],redvelvet:["redvelvet"],
    itzy:["itzy"],gidle:["gidle"],zerobaseone:["zerobaseone","zb1"],ateez:["ateez"],
    nct:["nct"],exo:["exo"],andteam:["andteam","teamhybe","hybeteam"]};
  // 本人判定: タイトルにグループ名（短いメンバー名はグループ必須）か
  // 十分に長いメンバー名が入っている候補だけを使う。同名の別人・合成タイトルは除外。
  // ソロ本人判定: タイトルにそのメンバーの名前（別名含む）があり、
  // 他メンバーの名前や集合写真をうたう語が無い候補だけを使う。
  // グループ名だけ・他メンバー名のタイトルは、その人の写真とはみなさない。
  // 別名ヒット判定: 長い別名は正規化タイトルへの包含、短い名前（V/RM/K/HAN等）は
  // 単語として出た時だけ。ドット入り（I.N / D.O.）はその表記そのものだけを見る
  // （"in" / "do" のような英単語で誤判定しない）。1文字の非ASCII別名（진/뷔）は
  // 単独トークンの時だけ（사진 の中の 진 で別メンバー扱いしない）。
  function memberAliasHit(raw, t, alias){
    var a = String(alias || "").toLowerCase();
    if(!a) return "";
    var na = normTitle(a);
    var nonAscii = false;
    for(var ci = 0; ci < a.length; ci++){ if(a.charCodeAt(ci) > 127) nonAscii = true; }
    if(nonAscii){
      if(a.length >= 2) return raw.indexOf(a) !== -1 ? a : "";
      var ntoks = raw.split(/[\\s,;:|()\\[\\]{}<>"']+/);
      return ntoks.indexOf(a) !== -1 ? a : "";
    }
    if(na.length >= 6) return t.indexOf(na) !== -1 ? na : "";
    var tokens = raw.split(/[^a-z0-9.]+/);
    if(na.length >= 4){
      // 空白・ドット入りの別名（THE 8等）は正規化包含で見る。
      // 1語の短い別名は単語の先頭にある時だけ（dominateの中のmina、
      // momolandの中のmomo、ryujinの中のyujinで別人を通さない）
      if(/[ .-]/.test(a)) return t.indexOf(na) !== -1 ? na : ""; // J-HOPE/NI-KI等ハイフン入りも
      var wordHit = tokens.some(function(tok){
        return tok === na || (tok.indexOf(na) === 0 && tok.length <= na.length + 2);
      });
      return wordHit ? na : "";
    }
    if(tokens.indexOf(a) !== -1) return na || a;
    if(a.indexOf(".") === -1 && na && tokens.indexOf(na) !== -1) return na;
    return "";
  }
  function memberAliasesOf(themeKey, mn){
    return [mn].concat((typeof SOLO_ALIASES !== "undefined"
      && SOLO_ALIASES[themeKey] && SOLO_ALIASES[themeKey][mn]) || []);
  }
  // 検索クエリ用の長い別名（V -> kim taehyung 等）。短い名前の候補不足対策。
  function longAliasFor(themeKey, mn){
    var best = "";
    memberAliasesOf(themeKey, mn).forEach(function(al){
      var a = String(al || "");
      var na = normTitle(a);
      var ascii = true;
      for(var ci = 0; ci < a.length; ci++){ if(a.charCodeAt(ci) > 127) ascii = false; }
      if(ascii && na.length >= 5 && na.length > normTitle(best).length) best = a;
    });
    return best;
  }
  function soloIdentityOk(result, themeKey, soloMember){
    var title = String((result && result.title) || "");
    if(/ photo [0-9]+$/.test(title)) return false;
    if(typeof MEMBERS === "undefined" || !MEMBERS[themeKey]) return false;
    var raw = (title + " " + String((result && result.host) || "")).toLowerCase();
    if(/group photo|all members|full group|ot7|集合写真|全員集合/.test(raw)) return false;
    var t = normTitle(raw);
    var soloHits = [];
    memberAliasesOf(themeKey, soloMember).forEach(function(al){
      var hit = memberAliasHit(raw, t, al);
      if(hit && soloHits.indexOf(hit) === -1) soloHits.push(hit);
    });
    if(!soloHits.length) return false;
    var otherHit = false;
    MEMBERS[themeKey].forEach(function(mn){
      if(mn === soloMember || otherHit) return;
      memberAliasesOf(themeKey, mn).forEach(function(al){
        if(otherHit) return;
        var hit = memberAliasHit(raw, t, al);
        if(!hit) return;
        // 本人の長い別名に含まれる短い他者別名（例: TAKAYAMA RIKI の RIKI）は無視
        var contained = soloHits.some(function(sh){
          return sh.length > hit.length && sh.indexOf(hit) !== -1;
        });
        if(!contained) otherHit = true;
      });
    });
    return !otherHit;
  }
  function groupTitleHit(raw, t, themeKey){
    if(!themeKey) return false;
    if(themeKey === "gidle"
      && (/(^|[^a-z])i-?dle([^a-z]|$)/.test(raw) || raw.indexOf("여자아이들") !== -1
        || raw.indexOf("アイドゥル") !== -1)) return true;
    if(themeKey === "andteam"
      && (raw.indexOf("&team") !== -1 || raw.indexOf("andteam") !== -1
        || raw.indexOf("앤팀") !== -1 || raw.indexOf("エンティーム") !== -1)) return true;
    var tokens = GROUP_TITLE_TOKENS[themeKey] || [normTitle(themeKey)];
    var words = raw.split(/[^a-z0-9]+/);
    return tokens.some(function(tok){
      if(!tok) return false;
      // IVE/NCT/EXO/TXT等の短い名前は単語として出た時だけ
      // （live/give の中の ive 等で別人写真を通さない）
      if(tok.length <= 3) return words.indexOf(tok) !== -1;
      return t.indexOf(tok) !== -1;
    });
  }
  function otherMemberHit(raw, t, themeKey, mname, ownHits){
    if(typeof MEMBERS === "undefined" || !MEMBERS[themeKey]) return false;
    return MEMBERS[themeKey].some(function(mn){
      if(mn === mname) return false;
      return memberAliasesOf(themeKey, mn).some(function(al){
        var hit = memberAliasHit(raw, t, al);
        // 短い名前（V/RM/K/JO等）も本人の正式名として単語で出たら他メンバー扱い
        if(!hit || (hit.length < 4 && al !== mn)) return false;
        // 本人の長い別名に含まれる他者別名は無視
        return !(ownHits || []).some(function(sh){
          return sh.length > hit.length && sh.indexOf(hit) !== -1;
        });
      });
    });
  }
  function titleIdentityOk(result, themeKey, mname, soloMember){
    if(soloMember) return soloIdentityOk(result, themeKey, soloMember);
    var title = String((result && result.title) || "");
    if(/ photo [0-9]+$/.test(title)) return false;
    var raw = (title + " " + ((result && result.host) || "")).toLowerCase();
    var t = normTitle(raw);
    var groupHit = groupTitleHit(raw, t, themeKey);
    if(!mname) return groupHit || !themeKey;
    // メンバー指定時は本人の別名ヒットを優先し、他メンバーの写真は弾く。
    // 別名が無くてもグループ名だけの候補は従来どおり使える（空枠防止）。
    if(typeof MEMBERS !== "undefined" && MEMBERS[themeKey]
      && MEMBERS[themeKey].indexOf(mname) !== -1){
      var ownHits = [];
      memberAliasesOf(themeKey, mname).forEach(function(al){
        var hit = memberAliasHit(raw, t, al);
        if(hit && ownHits.indexOf(hit) === -1) ownHits.push(hit);
      });
      // 他メンバー名も入っている写真（2人写り等）はメンバー枠には使わない。
      // その枠だけ別写真で埋め直し、他の固定写真は動かさない。
      if(otherMemberHit(raw, t, themeKey, mname, ownHits)) return false;
      if(ownHits.length) return true;
      return groupHit;
    }
    var mn = normTitle(mname);
    if(mn.length >= 4) return groupHit || t.indexOf(mn) !== -1;
    return groupHit;
  }
  // 緩和パスでも本人判定を外さない: グループ名か本人名があり、
  // 他メンバー・他グループだけの写真は使わない（別人混入防止）。
  function relaxedIdentityOk(result, themeKey, mname, soloMember){
    if(soloMember) return soloIdentityOk(result, themeKey, soloMember);
    if(!themeKey) return true;
    var title = String((result && result.title) || "");
    if(/ photo [0-9]+$/.test(title)) return false;
    var raw = (title + " " + ((result && result.host) || "")).toLowerCase();
    var t = normTitle(raw);
    var ownHits = [];
    if(mname && typeof MEMBERS !== "undefined" && MEMBERS[themeKey]
      && MEMBERS[themeKey].indexOf(mname) !== -1){
      memberAliasesOf(themeKey, mname).forEach(function(al){
        var hit = memberAliasHit(raw, t, al);
        if(hit && ownHits.indexOf(hit) === -1) ownHits.push(hit);
      });
      if(otherMemberHit(raw, t, themeKey, mname, ownHits)) return false;
    }
    if(groupTitleHit(raw, t, themeKey) || ownHits.length) return true;
    return false;
  }
  // TWICE最初の1枚（コラージュ）専用の厳格判定: 「twice」は一般英単語でも
  // あるため、グループ名だけのタイトルでは別グループ（ITZY/NMIXX等と一緒の
  // 写真やME:I等）が混ざった。TWICE/트와이스＋集合写真を示す語があり、
  // 他グループ名が入っていない候補だけを最初の1枚に使う。他の枠は従来どおり。
  // ユーザーが送ってくれたTWICE写真（全員/ダヒョン/ナヨン）。
  // 最初の全員写真とメンバー一覧の該当枠だけをこの写真に置き換え、
  // 他の固定写真・位置は一切変えない。実体はserver.mjsが配信する。
  var TWICE_USER_PHOTOS = {
    all: "/photos/twice-all-20261220.jpg",
    DAHYUN: "/photos/twice-dahyun-20261220.jpg",
    NAYEON: "/photos/twice-nayeon-20261220.jpg"
  };
  // BTS正規写真セット（りこの端末で固定されていた写真を自前配信に移したもの）。
  // X内ブラウザ等、固定写真が無い端末でも全員同じ写真・同じ位置で出る。
  // ローカル固定より優先する。変える時は bts-v2 に版を上げる。
  var BTS_CANONICAL = {
    artist: "/photos/bts-v1/artist.jpg",
    id: "/photos/bts-v1/id.jpg",
    members: {
      "RM": "/photos/bts-v1/member-rm.jpg",
      "JIN": "/photos/bts-v1/member-jin.jpg",
      "SUGA": "/photos/bts-v1/member-suga.jpg",
      "J-HOPE": "/photos/bts-v1/member-j-hope.jpg",
      "JIMIN": "/photos/bts-v1/member-jimin.jpg",
      "V": "/photos/bts-v1/member-v.jpg",
      "JUNGKOOK": "/photos/bts-v1/member-jungkook.jpg"
    },
    slots: [
      "/photos/bts-v1/slot00.jpg",
      "/photos/bts-v1/slot01.jpg",
      "/photos/bts-v1/slot02.jpg",
      "/photos/bts-v1/slot03.jpg",
      "/photos/bts-v1/slot04.jpg",
      "/photos/bts-v1/slot05.jpg",
      "/photos/bts-v1/slot06.jpg",
      "/photos/bts-v1/slot07.jpg",
      "/photos/bts-v1/slot08.jpg",
      "/photos/bts-v1/slot09.jpg",
      "/photos/bts-v1/slot10.jpg",
      "/photos/bts-v1/slot11.jpg",
      "/photos/bts-v1/slot12.jpg",
      "/photos/bts-v1/slot13.jpg",
      "/photos/bts-v1/slot14.jpg",
      "/photos/bts-v1/slot15.jpg",
      "/photos/bts-v1/slot16.jpg",
      "/photos/bts-v1/slot17.jpg",
      "/photos/bts-v1/slot18.jpg",
      "/photos/bts-v1/slot19.jpg",
      "/photos/bts-v1/slot20.jpg",
      "/photos/bts-v1/slot21.jpg",
      "/photos/bts-v1/slot22.jpg",
      "/photos/bts-v1/slot23.jpg",
      "/photos/bts-v1/slot24.jpg",
      "/photos/bts-v1/slot25.jpg",
      "/photos/bts-v1/slot26.jpg",
      "/photos/bts-v1/slot27.jpg",
      "/photos/bts-v1/slot28.jpg",
      "/photos/bts-v1/slot29.jpg"
    ]
  };
  var TWICE_FIRST_QUERIES = [
    "TWICE ot9 group selfie",
    "TWICE members group selca",
    "트와이스 단체사진",
    "TWICE group photo JYP Nayeon Jeongyeon Momo Sana Jihyo Mina Dahyun Chaeyoung Tzuyu",
    "TWICE 9 members group photo"
  ];
  function twiceFirstIdentityOk(result){
    var title = String((result && result.title) || "");
    if(/ photo [0-9]+$/.test(title)) return false;
    var raw = (title + " " + ((result && result.host) || "")).toLowerCase();
    var words = raw.split(/[^a-z0-9]+/);
    var others = ["itzy","nmixx","niziu","aespa","blackpink","newjeans","lesserafim",
      "illit","babymonster","kep1er","stayc","mamamoo","katseye","riize","seventeen",
      "enhypen","bts","txt","ive","xg"];
    for(var i = 0; i < others.length; i++){
      if(words.indexOf(others[i]) !== -1) return false;
    }
    if(raw.indexOf("me:i") !== -1 || raw.indexOf("le sserafim") !== -1
      || raw.indexOf("red velvet") !== -1 || raw.indexOf("stray kids") !== -1
      || raw.indexOf("kiss of life") !== -1) return false;
    if(words.indexOf("twice") === -1 && raw.indexOf("트와이스") === -1) return false;
    // 一般英単語としての twice（think twice / twice as nice 等）は本人ではない
    if(raw.indexOf("think twice") !== -1 || raw.indexOf("twice as") !== -1
      || raw.indexOf("twice a ") !== -1 || raw.indexOf("twice the") !== -1) return false;
    return raw.indexOf("ot9") !== -1 || raw.indexOf("0t9") !== -1
      || raw.indexOf("group photo") !== -1 || raw.indexOf("group selfie") !== -1
      || raw.indexOf("group selca") !== -1 || raw.indexOf("group picture") !== -1
      || raw.indexOf("단체") !== -1 || raw.indexOf("all members") !== -1
      || raw.indexOf("9 members") !== -1 || raw.indexOf("members group") !== -1;
  }
  // BTS参戦ログ枠専用の厳格判定: 雲・空・壁紙等の「BTSの文字だけ入った
  // 風景画像」が固定されてしまったため、この枠だけはBTS本人（メンバー名 or
  // 集合写真を示す語）がタイトルにある写真だけを使う。他の枠は従来どおり。
  var BTS_LOG_QUERIES = [
    "BTS ot7 group selfie",
    "BTS members group selca",
    "방탄소년단 단체사진",
    "BTS group photo RM Jin Suga J-Hope Jimin V Jungkook",
    "BTS 7 members group photo"
  ];
  function nonPersonTitleBad(raw){
    return /(^|[^a-z])(clouds?|sky|wallpaper|landscape|scenery|sunset|sunrise|logo|icon|banner|lightstick|merch)([^a-z]|$)/.test(raw)
      || raw.indexOf("album cover") !== -1 || raw.indexOf("cover art") !== -1
      || raw.indexOf("army bomb") !== -1
      || raw.indexOf("雲") !== -1 || raw.indexOf("壁紙") !== -1
      || raw.indexOf("風景") !== -1 || raw.indexOf("ロゴ") !== -1;
  }
  function btsLogIdentityOk(result){
    var title = String((result && result.title) || "");
    if(/ photo [0-9]+$/.test(title)) return false;
    var raw = (title + " " + ((result && result.host) || "")).toLowerCase();
    if(nonPersonTitleBad(raw)) return false;
    var words = raw.split(/[^a-z0-9]+/);
    if(words.indexOf("bts") === -1 && raw.indexOf("bangtan") === -1
      && raw.indexOf("방탄소년단") === -1) return false;
    // 雲・空系の壁紙は「BTS ○○ aesthetic/background」等のタイトルで
    // メンバー名やselfie語だけでは弾けなかったため、この枠では集合写真を
    // 示す語がある写真だけを使う（メンバー名単独・selfie単独は不可）。
    if(/(^|[^a-z])(aesthetic|backgrounds?|fanart|drawing|painting|paint|poster|photocard|purple|galaxy|dreamy|edits?)([^a-z]|$)/.test(raw)
      || raw.indexOf("fan art") !== -1 || raw.indexOf("photo card") !== -1
      || raw.indexOf("hand-painted") !== -1 || raw.indexOf("드로잉") !== -1
      || raw.indexOf("배경화면") !== -1) return false;
    if(raw.indexOf("ot7") !== -1 || raw.indexOf("group photo") !== -1
      || raw.indexOf("group selfie") !== -1 || raw.indexOf("group selca") !== -1
      || raw.indexOf("group picture") !== -1 || raw.indexOf("group portrait") !== -1
      || raw.indexOf("groupshot") !== -1 || raw.indexOf("단체") !== -1
      || raw.indexOf("all members") !== -1 || raw.indexOf("all 7") !== -1
      || raw.indexOf("7 members") !== -1 || raw.indexOf("seven members") !== -1
      || raw.indexOf("members group") !== -1) return true;
    // メンバー名が3人以上並ぶタイトルは集合写真として使う
    var t = normTitle(raw);
    var mems = (typeof MEMBERS !== "undefined" && MEMBERS.bts) || [];
    var hitCount = 0;
    mems.forEach(function(mn){
      if(memberAliasesOf("bts", mn).some(function(al){
        return !!memberAliasHit(raw, t, al);
      })) hitCount++;
    });
    return hitCount >= 3;
  }
  // 写真を選んだ時のタイトルを覚えておき、固定写真が本人でないと
  // 分かった枠だけを次回選び直す（他の固定写真・位置は維持）。
  function recordPhotoMeta(u, title, themeKey, mname){
    // BTSもタイトル重複判定の材料として記録する（本人判定で外す経路は
    // btsFreezeガードで別途止めているので固定は外れない）
    try {
      var k = photoKey(u);
      if(!k || !title) return;
      storeSet("krt_photo_meta_" + k,
        JSON.stringify({ t: String(title).slice(0, 120), tk: themeKey || "", m: mname || "" }));
    } catch(e){}
  }
  function fixedIdentityBad(u, themeKey, mname, soloMember){
    try {
      var k = photoKey(u);
      if(!k || !themeKey) return false;
      var rawMeta = storeGet("krt_photo_meta_" + k);
      if(!rawMeta) return false; // 記録が無い固定写真はそのまま守る
      var meta = JSON.parse(rawMeta);
      if(!meta || !meta.t) return false;
      if(meta.tk && meta.tk !== themeKey) return true;
      return !titleIdentityOk({ title: meta.t, host: "" }, themeKey, mname, soloMember);
    } catch(e){ return false; }
  }
  var __imgSearchCache = {};
  // 画像検索を一斉に投げすぎると上流が詰まって全部遅くなるので同時実行を絞る。
  // ただしアーティスト切替で古くなった待ち検索は実行せず捨てる
  // （前のグループの検索が詰まって他グループの画像が出ない原因になる）。
  // コラージュ等のプール検索を優先し、メンバー検索は後回しにする。
  var __imgSearchActive = 0;
  var __imgSearchActiveLow = 0;
  var __imgSearchQueue = [];
  // 表示用検索（priority）を先に流し、先読み検索は同時3件まで。
  // 先読みが枠を全部埋めて表示用が待たされる／上流が詰まるのを防ぐ。
  function imgSearchSlot(task, seq, priority){
    return new Promise(function(resolve, reject){
      __imgSearchQueue.push({ priority: priority || 0, seq: seq, task: task,
        resolve: resolve, reject: reject });
      pumpImgSearchQueue();
    });
  }
  function pumpImgSearchQueue(){
    while(__imgSearchActive < 8 && __imgSearchQueue.length){
      var at = -1;
      for(var i = 0; i < __imgSearchQueue.length; i++){
        if(__imgSearchQueue[i].priority){ at = i; break; }
      }
      if(at === -1){
        if(__imgSearchActiveLow >= 3) return;
        at = 0;
      }
      var entry = __imgSearchQueue.splice(at, 1)[0];
      if(entry.seq !== undefined && entry.seq !== homePhotoSeq){
        entry.resolve([]);
        continue;
      }
      __imgSearchActive++;
      if(!entry.priority) __imgSearchActiveLow++;
      (function(en){
        var done = function(){
          __imgSearchActive--;
          if(!en.priority) __imgSearchActiveLow--;
          pumpImgSearchQueue();
        };
        en.task().then(function(v){ done(); en.resolve(v); },
          function(e){ done(); en.reject(e); });
      })(entry);
    }
  }
  function imgSearchStoreGet(key){
    try {
      var raw = localStorage.getItem("krt_imgsearch_v3:" + key);
      if(!raw) return null;
      var obj = JSON.parse(raw);
      if(!obj || !obj.at || Date.now() - obj.at > 24 * 60 * 60 * 1000) return null;
      return (obj.results && obj.results.length) ? obj.results : null;
    } catch(e){ return null; }
  }
  function imgSearchStoreSet(key, results){
    try {
      localStorage.setItem("krt_imgsearch_v3:" + key,
        JSON.stringify({ at: Date.now(), results: results.slice(0, 48) }));
      var keys = [];
      for(var i = 0; i < localStorage.length; i++){
        var k = localStorage.key(i);
        if(k && k.indexOf("krt_imgsearch_v3:") === 0) keys.push(k);
      }
      // 固定写真等の保存領域を圧迫しないよう古い順に間引く
      if(keys.length > 48){
        keys.map(function(k){
          var at = 0;
          try { at = JSON.parse(localStorage.getItem(k) || "{}").at || 0; } catch(e){}
          return [at, k];
        }).sort(function(a, b){ return a[0] - b[0]; })
          .slice(0, keys.length - 48)
          .forEach(function(pair){ try { localStorage.removeItem(pair[1]); } catch(e){} });
      }
    } catch(e){}
  }
  function fetchImgSearch(kind, q, seq, priority){
    var key = kind + ":" + q;
    var hit = __imgSearchCache[key];
    if(hit && !(hit.seq !== undefined && hit.seq !== homePhotoSeq
      && seq !== undefined && seq === homePhotoSeq)) return hit.promise;
    var stored = imgSearchStoreGet(key);
    if(stored){
      var storedPromise = Promise.resolve(stored);
      __imgSearchCache[key] = { promise: storedPromise, seq: seq };
      return storedPromise;
    }
    var attempt = function(n){
      if(seq !== undefined && seq !== homePhotoSeq) return Promise.resolve([]);
      var status = 0;
      // 検索が止まると救済・割り当ての枠が空のままになるので時間切れにする
      var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var abortTimer = ctrl ? setTimeout(function(){ try { ctrl.abort(); } catch(e){} }, 10000) : null;
      var fetchOpts = { headers: { "Accept": "application/json" } };
      if(ctrl) fetchOpts.signal = ctrl.signal;
      return fetch("/api/imgsearch?kind=" + encodeURIComponent(kind) + "&q=" + encodeURIComponent(q),
        fetchOpts)
        .then(function(res){ status = res.status; return res.ok ? res.json() : null; })
        .then(function(data){ if(abortTimer) clearTimeout(abortTimer); return (data && data.results) || []; })
        .catch(function(){ if(abortTimer) clearTimeout(abortTimer); status = -1; return []; })
        .then(function(results){
          if(results.length){ imgSearchStoreSet(key, results); return results; }
          // レート制限・一時エラーだけ少し待って再試行。空結果はキャッシュに残さない
          if((status === 429 || status >= 500 || status === -1) && n < 2
            && !(seq !== undefined && seq !== homePhotoSeq)){
            return new Promise(function(resolve){ setTimeout(resolve, 1300 * (n + 1)); })
              .then(function(){ return attempt(n + 1); });
          }
          if(__imgSearchCache[key] && __imgSearchCache[key].promise === promise)
            delete __imgSearchCache[key];
          return results;
        });
    };
    var promise = imgSearchSlot(function(){ return attempt(0); }, seq, priority);
    __imgSearchCache[key] = { promise: promise, seq: seq };
    return promise;
  }
  // 候補を複数取る（1枚目が読込失敗しても次候補で写真にできるように）。
  // relaxed=true の時は本人判定を緩めて、検索クエリに合った候補も使う。
  function pickPhotos(results, used, themeKey, mname, banned, limit, relaxed, soloMember, strictFirst, btsLogStrict){
    var out = [];
    var localSeen = {};
    var take = function(r, mode){
      if(out.length >= limit) return;
      if(strictFirst && !twiceFirstIdentityOk(r)) return;
      if(btsLogStrict && !btsLogIdentityOk(r)) return;
      if(nonPersonTitleBad(String((r && r.title) || "").toLowerCase())) return;
      if(mode === true && !titleIdentityOk(r, themeKey, mname, soloMember)) return;
      if(mode === "relaxed" && !relaxedIdentityOk(r, themeKey, mname, soloMember)) return;
      var u = hiRes(r && (r.img || r.thumb));
      if(!u || isBadPhoto(u)) return;
      var keys = photoKeys(u);
      var titleKey = "";
      if(typeof normTitle === "function"){
        var nt = normTitle((r && r.title) || "");
        if(nt.length >= 12 && !/photo\d+$/.test(nt)) titleKey = "title:" + nt;
      }
      if(keys.some(function(k){ return used[k] || localSeen[k] || (banned && banned[k]); })) return;
      var clusterKey = (r && r.c) ? "cluster:" + r.c : "";
      if(clusterKey && (used[clusterKey] || localSeen[clusterKey])) return;
      if(titleKey && (used[titleKey] || localSeen[titleKey])) return;
      if(photoInUse(u, null)) return;
      keys.forEach(function(k){ localSeen[k] = 1; });
      if(titleKey) localSeen[titleKey] = 1;
      if(clusterKey) localSeen[clusterKey] = 1;
      // 予約するのは実際に表示する1枚目だけ。予備候補まで予約すると
      // 30枠+メンバー分で候補が枯れて一部が空枠になる（V等）。
      // 予備が他枠で使われた場合は表示時の重複判定で弾かれて次候補へ進む。
      if(out.length === 0){
        keys.forEach(function(k){ used[k] = 1; });
        if(titleKey) used[titleKey] = 1;
        if(clusterKey) used[clusterKey] = 1;
      }
      recordPhotoMeta(u, r && r.title, themeKey, soloMember || mname);
      out.push(u);
    };
    // 高画質を先に取る（同画質帯の中ではサーバーの関連順を維持）。
    // 候補が足りなければ低画質・サイズ不明も使うので空枠にはならない。
    var tier = function(r){
      var w = (r && r.w) || 0, h = (r && r.h) || 0;
      if(w >= 1000 && h >= 650) return 0;
      if(w >= 800 && h >= 500) return 1;
      if(w >= 600) return 2;
      if(!w) return 3;
      return 4;
    };
    // メンバー指定時は本人の名前が入った写真を、グループ名だけの写真より先に取る
    var ownScore = function(r){
      var who = soloMember || mname;
      if(!who || typeof MEMBERS === "undefined" || !MEMBERS[themeKey]
        || MEMBERS[themeKey].indexOf(who) === -1) return 0;
      var raw = (String((r && r.title) || "") + " " + String((r && r.host) || "")).toLowerCase();
      var t = normTitle(raw);
      return memberAliasesOf(themeKey, who).some(function(al){
        return !!memberAliasHit(raw, t, al);
      }) ? 0 : 1;
    };
    var ordered = (results || []).map(function(r, i){ return { r: r, i: i, t: tier(r), o: ownScore(r) }; })
      .sort(function(a, b){ return (a.o - b.o) || (a.t - b.t) || (a.i - b.i); })
      .map(function(x){ return x.r; });
    ordered.forEach(function(r){ take(r, true); });
    // 緩和パスでも本人判定を外さない（他メンバー・他グループ・別人入れない）
    if(relaxed && out.length < limit) ordered.forEach(function(r){ take(r, "relaxed"); });
    return out;
  }
  function pickPhoto(results, used, themeKey, mname, banned){
    var list = pickPhotos(results, used, themeKey, mname, banned, 1, false);
    return list[0] || "";
  }
  function bannedKeysFor(themeKey, mname){
    var banned = {};
    if(themeKey === "bts" && String(mname).toUpperCase() === "JUNGKOOK"){
      parseFixedPhotos(storeGet("krt_jungkook_member_banned_keys")).forEach(function(u){ banned[imgKey(u)] = 1; });
      var raw = storeGet("krt_jungkook_member_banned_keys");
      try {
        var arr = JSON.parse(raw || "[]");
        if(Array.isArray(arr)) arr.forEach(function(x){ banned[String(x)] = 1; banned[imgKey(x)] = 1; });
      } catch(e){}
    }
    return banned;
  }
  // BTSのアー写も一度決めたら固定する（再登録・再取得で背景/アイコンが変わらない）。
  function btsArtistPicKey(solo){ return "krt_photo_fixed_artist_bts" + (solo ? "_solo_" + solo : ""); }
  function frozenBtsArtistPic(artist, saveCurrent){
    try {
      if(!artist) return "";
      var tk = themeFor(artist.name);
      if(tk !== "bts") return "";
      var solo = (typeof soloMemberFor === "function") ? (soloMemberFor(artist.name, tk) || "") : "";
      if(!solo) return BTS_CANONICAL.artist; // グループBTSのアー写は全端末で同じ正規写真
      var saved = readFixedPhotos([btsArtistPicKey(solo)])[0] || "";
      if(saved) return saved;
      var pic = hiRes(artist.picture);
      if(pic && saveCurrent !== false){
        try { storeSet(btsArtistPicKey(solo), JSON.stringify([pic])); } catch(e){}
      }
      return pic;
    } catch(e){ return ""; }
  }
  // アー写が保存されていない推し（登録時にpictureが無い場合）は検索APIから補う
  var __artistPicCache = {};
  function fetchArtistPicture(artist, seq){
    if(!artist) return Promise.resolve("");
    var frozenPic = frozenBtsArtistPic(artist);
    if(frozenPic) return Promise.resolve(frozenPic);
    if(hiRes(artist.picture)) return Promise.resolve(hiRes(artist.picture));
    var key = String(artist.id) + ":" + String(artist.name || "") + ":" + (seq === undefined ? "" : seq);
    if(__artistPicCache[key]) return __artistPicCache[key];
    var picTheme = "";
    var picSolo = "";
    try {
      picTheme = themeFor(artist.name);
      picSolo = (typeof soloMemberFor === "function") ? soloMemberFor(artist.name, picTheme) : "";
    } catch(e){}
    var savePic = function(pic){
      pic = hiRes(pic);
      if(pic){
        if(picTheme === "bts" && !readFixedPhotos([btsArtistPicKey(picSolo)]).length){
          try { storeSet(btsArtistPicKey(picSolo), JSON.stringify([pic])); } catch(e){}
        }
        artist.picture = pic;
        try { storeSet("krt_oshi_list", JSON.stringify(oshiList)); } catch(e){}
        rememberPhoto(pic, picTheme, picSolo);
      }
      return pic;
    };
    __artistPicCache[key] = fetch("/api/artistsearch?q=" + encodeURIComponent(artist.name || ""),
      { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(data){
        var list = (data && data.results) || [];
        // 同名の別アーティスト写真を使わない: ID一致か名前完全一致だけ。
        // 表記ゆれ（&TEAM/andTEAM、(G)I-DLE/I-DLE、TXT/TOMORROW X TOGETHER）は寄せる。
        var normArtistExact = function(x){
          var v = normTitle(x);
          if(v === "andteam") v = "team";
          if(v === "gidle") v = "idle";
          if(v === "tomorrowxtogether") v = "txt";
          return v;
        };
        var exact = list.filter(function(r){ return String(r.id) === String(artist.id); })[0]
          || list.filter(function(r){ return normArtistExact(r.name) === normArtistExact(artist.name); })[0]
          || null;
        var pic = exact ? hiRes(exact.picture) : "";
        if(pic) return savePic(pic);
        // Deezerに写真が無い/落ちている時は画像検索で写真を補う（文字にしない）
        var tk = picTheme;
        var group = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[tk]) || artist.name;
        var picQuery = picSolo ? group + " " + picSolo + " photo" : group + " photo";
        return fetchImgSearch("candid", picQuery, seq, 1).then(function(results){
          var used = {};
          var cands = pickPhotos(results, used, tk, picSolo, null, 1, true, picSolo);
          return savePic(cands[0] || "");
        });
      })
      .catch(function(){ return ""; })
      .then(function(pic){
        if(!pic) delete __artistPicCache[key];
        return pic;
      });
    return __artistPicCache[key];
  }
  // ホームの写真割り当て（重複完全禁止・全部写真）:
  // カバー/アバター/ID/コラージュ/ストリップ/メンバー一覧/アーカイブの
  // 全枠を1つの used 集合で管理し、同じ写真は1枠だけに出す。
  // 固定済み写真は同じ位置を優先するが、固定同士が重複していたら
  // 先の枠だけ残し、重複した枠は未使用の別写真で埋め直して固定を更新する。
  // 読込失敗・候補不足でも文字プレースホルダーや既出写真の再利用はせず、
  // 追加クエリ・救済検索で未使用の写真を探し続ける。
  function assignHomePhotos(main, themeKey, soloMember, members, memberImgs, archImgs, stripImgs, photoSeq){
    var groupSearch = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[themeKey]) || main.name;
    var used = {};
    var stale = function(){ return photoSeq !== homePhotoSeq; };
    var mark = function(u){
      photoKeys(u).forEach(function(k){ used[k] = 1; });
      var tk = titleKeyOfUrl(u); if(tk) used[tk] = 1;
    };
    var unmark = function(u){
      photoKeys(u).forEach(function(k){ delete used[k]; });
      var tk = titleKeyOfUrl(u); if(tk) delete used[tk];
    };
    var isUsed = function(u){
      if(photoKeys(u).some(function(k){ return !!used[k]; })) return true;
      var tk = titleKeyOfUrl(u);
      return !!(tk && used[tk]);
    };
    var intersects = function(a, b){
      if(!a || !b) return false;
      var bk = photoKeys(b);
      return photoKeys(a).some(function(k){ return bk.indexOf(k) !== -1; });
    };
    var soloSuffix = soloMember ? "_solo_" + soloMember : "";
    var subject = soloMember ? (groupSearch + " " + soloMember) : groupSearch;
    var btsFreeze = themeKey === "bts"; // BTS固定写真は絶対に変えない（他グループは従来どおり）
    var btsCanon = btsFreeze && !soloMember; // グループBTSは正規セットをローカル固定より優先
    // アーティストアイコン用のアー写を最初に予約する。固定写真がアー写と
    // 同じだった枠は重複禁止のため別写真で埋め直し、アイコンだけがアー写になる。
    var artistPic = btsFreeze ? (frozenBtsArtistPic(main) || hiRes(main.picture)) : hiRes(main.picture);
    if(artistPic) mark(artistPic);

    // candid枠: コラージュ / ストリップ0,1,2 / アーカイブ
    var slots = [];
    slots.push({ el: $("collageImg"), name: soloMember || main.name, group: !soloMember });
    stripImgs.forEach(function(el, i){
      slots.push({ el: el, name: soloMember || (i === 2 ? main.name : (members[i] || main.name)),
        group: i === 2 && !soloMember });
    });
    archImgs.forEach(function(el, i){
      slots.push({ el: el, name: soloMember || (members.length ? members[i % members.length] : main.name), group: false });
    });
    slots.forEach(function(slot){
      if(!slot.el) return;
      slot.el.__rescueQuery = soloMember
        ? groupSearch + " " + soloMember + " photo"
        : slot.group ? groupSearch + " group photo"
        : (slot.name && slot.name !== main.name ? groupSearch + " " + slot.name + " photo" : groupSearch + " photo");
      slot.el.__photoCacheKey = "";
      slot.el.__personName = slot.name;
      slot.el.__personTheme = themeKey;
      slot.el.__soloMember = soloMember || "";
      slot.el.__twiceFirstStrict = false;
      slot.el.__btsLogStrict = false;
      slot.el.__btsFrozenUrl = "";
      slot.el.__bannedPhotoUrls = [];
      slot.el.__rescuing = false;
      slot.el.__rescueAttempts = 0;
    });
    var assigned = slots.map(function(){ return ""; });
    var slotFixedKey = function(i){
      return "krt_photo_fixed_slot_" + themeKey + soloSuffix + "_" + i;
    };
    var fixedCandid = readFixedPhotos(candidFixedKeys(themeKey, soloMember));
    var fixedOffset = 0;
    if(fixedCandid.length === archImgs.length) fixedOffset = 1 + stripImgs.length;
    else if(fixedCandid.length === stripImgs.length + archImgs.length) fixedOffset = 1;
    var candidAt = function(idx){
      var i = idx - fixedOffset;
      return (i >= 0 && i < fixedCandid.length) ? fixedCandid[i] : "";
    };
    var hadCompleteCandid = fixedCandid.length >= stripImgs.length + archImgs.length;
    // その時表示された写真を枠ごとに固定する。枠別固定を最優先し、
    // 無ければ従来のcandid並びの同じ位置を使う（位置をずらさない）。
    // コラージュ1枚目の固定もここで先に確保し、メンバー/カバー等に
    // 先取りされて別の写真に変わらないようにする。
    // TWICE最初の1枚は別人写真が固定されていたため、旧固定（first/candid先頭/
    // 枠別）は使わず、厳格判定で選び直した写真だけを v2 キーに固定する。
    // 他の枠の固定・位置は一切変えない。
    var twiceFirst = themeKey === "twice" && !soloMember;
    // 全員写真はユーザーが送ってくれた写真を最優先で使う（旧固定は上書きしない）
    var firstFixedEarly = twiceFirst ? [TWICE_USER_PHOTOS.all]
      : readFixedPhotos(themeKey === "aespa" && !soloMember
        ? ["krt_photo_fixed_first_aespa", "krt_photo_fixed_first_" + themeKey + soloSuffix]
        : ["krt_photo_fixed_first_" + themeKey + soloSuffix]);
    var twiceOldFirstUrls = [];
    var twiceOldFirstBanned = {};
    if(twiceFirst && !firstFixedEarly.length){
      [readFixedPhotos(["krt_photo_fixed_first_twice"])[0] || "",
       candidAt(0), readFixedPhotos([slotFixedKey(0)])[0] || ""].forEach(function(u){
        if(u && twiceOldFirstUrls.indexOf(u) === -1) twiceOldFirstUrls.push(u);
      });
      twiceOldFirstUrls.forEach(function(u){
        photoKeys(u).forEach(function(k){ twiceOldFirstBanned[k] = 1; });
      });
    }
    // BTS参戦ログ枠は雲画像が固定されていたため、旧固定（log/candid該当位置/
    // 枠別）は使わず厳格判定で選び直し、v2キーに固定する。他枠は一切変えない。
    var btsLogIdx = 1 + stripImgs.length + 15;
    var btsLog = themeKey === "bts" && !soloMember && !btsCanon && btsLogIdx < slots.length;
    var btsLogFixed = btsLog ? readFixedPhotos(["krt_photo_fixed_log_bts_v3"]) : [];
    var btsLogOldUrls = [];
    var btsLogBanned = {};
    if(btsLog && !btsLogFixed.length){
      [readFixedPhotos(["krt_photo_fixed_log_bts_v2"])[0] || "",
       readFixedPhotos(["krt_photo_fixed_log_bts"])[0] || "",
       candidAt(btsLogIdx), readFixedPhotos([slotFixedKey(btsLogIdx)])[0] || ""].forEach(function(u){
        if(u && btsLogOldUrls.indexOf(u) === -1) btsLogOldUrls.push(u);
      });
      btsLogOldUrls.forEach(function(u){
        photoKeys(u).forEach(function(k){ btsLogBanned[k] = 1; });
      });
    }
    // BTS投票ランキング枠も雲画像が固定されていたため、旧固定（candid該当位置/
    // 枠別）は使わず参戦ログと同じ厳格判定で選び直し、専用キーに固定する。
    // 他の枠の固定・位置は一切変えない。
    var btsVoteIdx = 1 + stripImgs.length + 8;
    var btsVote = themeKey === "bts" && !soloMember && !btsCanon && btsVoteIdx < slots.length;
    var btsVoteFixed = btsVote ? readFixedPhotos(["krt_photo_fixed_vote_bts_v1"]) : [];
    var btsVoteOldUrls = [];
    var btsVoteBanned = {};
    if(btsVote && !btsVoteFixed.length){
      [candidAt(btsVoteIdx), readFixedPhotos([slotFixedKey(btsVoteIdx)])[0] || ""].forEach(function(u){
        if(u && btsVoteOldUrls.indexOf(u) === -1) btsVoteOldUrls.push(u);
      });
      btsVoteOldUrls.forEach(function(u){
        photoKeys(u).forEach(function(k){ btsVoteBanned[k] = 1; });
      });
    }
    // BTS韓国語フレーズ枠は固定写真が読めず「？」エラーになっていたため、
    // 旧固定（candid該当位置/枠別）は使わず厳格判定で選び直し、専用キーに
    // 固定する。他の枠の固定・位置は一切変えない。
    var btsKoreanIdx = 1 + stripImgs.length + 10;
    var btsKorean = themeKey === "bts" && !soloMember && !btsCanon && btsKoreanIdx < slots.length;
    var btsKoreanFixed = btsKorean ? readFixedPhotos(["krt_photo_fixed_korean_bts_v1"]) : [];
    var btsKoreanOldUrls = [];
    var btsKoreanBanned = {};
    if(btsKorean && !btsKoreanFixed.length){
      [candidAt(btsKoreanIdx), readFixedPhotos([slotFixedKey(btsKoreanIdx)])[0] || ""].forEach(function(u){
        if(u && btsKoreanOldUrls.indexOf(u) === -1) btsKoreanOldUrls.push(u);
      });
      btsKoreanOldUrls.forEach(function(u){
        photoKeys(u).forEach(function(k){ btsKoreanBanned[k] = 1; });
      });
    }
    var slotDropped = slots.map(function(){ return false; });
    slots.forEach(function(slot, idx){
      var perSlot = readFixedPhotos([slotFixedKey(idx)])[0] || "";
      // 「固定」と言った時の並び（first固定・candid固定）を最優先する。
      // 枠別固定は後から作られた補助なので、元の固定が無い枠だけに使う。
      var choices = btsCanon
        ? [BTS_CANONICAL.slots[idx] || ""]
        : (btsKorean && idx === btsKoreanIdx)
        ? [btsKoreanFixed[0] || ""]
        : (btsVote && idx === btsVoteIdx)
        ? [btsVoteFixed[0] || ""]
        : (btsLog && idx === btsLogIdx)
        ? [btsLogFixed[0] || ""]
        : (idx === 0 && twiceFirst)
        ? [firstFixedEarly[0] || ""]
        : idx === 0
        ? [firstFixedEarly[0] || "", candidAt(idx), perSlot]
        : [candidAt(idx), perSlot];
      for(var ci = 0; ci < choices.length; ci++){
        var u = choices[ci];
        // 本人でないと記録で分かった固定写真はその枠だけ選び直す
        // ただしBTS固定は本人判定・重複のどちらでも絶対に外さない
        if(u && !btsFreeze && fixedIdentityBad(u, themeKey, soloMember || "", soloMember)){
          slotDropped[idx] = true; continue;
        }
        if(u && !isUsed(u)){ assigned[idx] = u; mark(u); break; }
        if(u && ci < 2) slotDropped[idx] = true;
      }
      slot.fixedUrl = assigned[idx] || "";
      if(btsFreeze && assigned[idx]) markBtsFrozen(slot.el, assigned[idx]);
    });
    if(twiceFirst && slots[0].el){
      slots[0].el.__twiceFirstStrict = true;
      slots[0].el.__bannedPhotoUrls = twiceOldFirstUrls.slice();
      slots[0].el.__rescueQuery = TWICE_FIRST_QUERIES[0];
      if(!firstFixedEarly.length){
        slots[0].el.__photoCacheKey = "krt_photo_fixed_first_twice_v2";
        slots[0].el.__photoCachePreserve = false;
        slots[0].el.__photoCacheOverwrite = true;
        if(twiceOldFirstUrls.length) slotDropped[0] = true;
      }
    }

    if(btsLog && slots[btsLogIdx].el){
      slots[btsLogIdx].el.__btsLogStrict = true;
      slots[btsLogIdx].el.__bannedPhotoUrls = btsLogOldUrls.slice();
      slots[btsLogIdx].el.__rescueQuery = BTS_LOG_QUERIES[0];
      if(!btsLogFixed.length){
        slots[btsLogIdx].el.__photoCacheKey = "krt_photo_fixed_log_bts_v3";
        slots[btsLogIdx].el.__photoCachePreserve = false;
        slots[btsLogIdx].el.__photoCacheOverwrite = true;
        if(btsLogOldUrls.length) slotDropped[btsLogIdx] = true;
      }
    }
    if(btsVote && slots[btsVoteIdx].el){
      slots[btsVoteIdx].el.__btsLogStrict = true;
      slots[btsVoteIdx].el.__bannedPhotoUrls = btsVoteOldUrls.slice();
      slots[btsVoteIdx].el.__rescueQuery = BTS_LOG_QUERIES[0];
      if(!btsVoteFixed.length){
        slots[btsVoteIdx].el.__photoCacheKey = "krt_photo_fixed_vote_bts_v1";
        slots[btsVoteIdx].el.__photoCachePreserve = false;
        slots[btsVoteIdx].el.__photoCacheOverwrite = true;
        if(btsVoteOldUrls.length) slotDropped[btsVoteIdx] = true;
      }
    }

    if(btsKorean && slots[btsKoreanIdx].el){
      slots[btsKoreanIdx].el.__btsLogStrict = true;
      slots[btsKoreanIdx].el.__bannedPhotoUrls = btsKoreanOldUrls.slice();
      slots[btsKoreanIdx].el.__rescueQuery = BTS_LOG_QUERIES[0];
      if(!btsKoreanFixed.length){
        slots[btsKoreanIdx].el.__photoCacheKey = "krt_photo_fixed_korean_bts_v1";
        slots[btsKoreanIdx].el.__photoCachePreserve = false;
        slots[btsKoreanIdx].el.__photoCacheOverwrite = true;
        if(btsKoreanOldUrls.length) slotDropped[btsKoreanIdx] = true;
      }
    }

    // メンバー固定（重複・禁止写真は使わず再検索へ）
    var memberFixedRaw = members.map(function(mname){
      if(btsCanon && BTS_CANONICAL.members[mname]) return BTS_CANONICAL.members[mname];
      // ダヒョン/ナヨンはユーザーが送ってくれた写真に置き換える（他メンバーは固定維持）
      if(themeKey === "twice" && TWICE_USER_PHOTOS[mname]) return TWICE_USER_PHOTOS[mname];
      var fixed = readFixedPhotos(memberFixedKeys(themeKey, mname, soloMember));
      var banned = bannedKeysFor(themeKey, mname);
      if(fixed.length && !banned[imgKey(fixed[0])]
        && (btsFreeze || !fixedIdentityBad(fixed[0], themeKey, mname, soloMember))) return fixed[0];
      return "";
    });
    var memberFixed = memberFixedRaw.slice();

    // 特別固定（aespa最初の1枚 / BTS参戦ログ・会場メモ）は最優先。
    // 他枠・メンバー固定と重なっていたら、そちらを空けて別写真で埋め直す。
    var forceSlot = function(idx, u){
      if(!u || idx >= slots.length || assigned[idx] === u) return;
      // 前の枠と重複する特別固定は使わない（前の枠は変えず、この枠を
      // 別候補で埋め直す）。後ろの枠と重複する場合は後ろだけ空ける。
      var earlierDup = false;
      slots.forEach(function(slot, j){
        if(j < idx && assigned[j] && (intersects(assigned[j], u)
          || (titleKeyOfUrl(assigned[j]) && titleKeyOfUrl(assigned[j]) === titleKeyOfUrl(u)))){
          earlierDup = true;
        }
      });
      if(earlierDup || (artistPic && intersects(artistPic, u))){
        slotDropped[idx] = true;
        return;
      }
      slots.forEach(function(slot, j){
        if(j > idx && assigned[j] && intersects(assigned[j], u)){
          unmark(assigned[j]);
          assigned[j] = "";
          slotDropped[j] = true;
          slot.fixedUrl = "";
        }
      });
      memberFixed = memberFixed.map(function(f){ return intersects(f, u) ? "" : f; });
      if(assigned[idx]) unmark(assigned[idx]);
      assigned[idx] = u;
      slots[idx].fixedUrl = u;
      if(btsFreeze) markBtsFrozen(slots[idx].el, u);
      mark(u);
    };
    if(themeKey === "aespa" && !soloMember){
      var firstFixed = readFixedPhotos(["krt_photo_fixed_first_aespa"]);
      if(firstFixed.length) forceSlot(0, firstFixed[0]);
    }
    if(themeKey === "bts" && !soloMember && !btsCanon){
      [["krt_photo_fixed_korean_bts_v1", 1 + stripImgs.length + 10],
       ["krt_photo_fixed_vote_bts_v1", 1 + stripImgs.length + 8],
       ["krt_photo_fixed_log_bts_v3", 1 + stripImgs.length + 15],
       ["krt_photo_fixed_venue_bts", 1 + stripImgs.length + 25]].forEach(function(pair){
        var f = readFixedPhotos([pair[0]]);
        if(f.length) forceSlot(pair[1], f[0]);
      });
    }
    memberFixed = memberFixed.map(function(f){
      if(!f || isUsed(f)) return "";
      mark(f);
      return f;
    });

    // カバー / ID は別々の写真にする。アバター（アーティストアイコン）はアー写で、
    // アー写は予約済みなので他枠には出ない（重複禁止）。
    var extras = [
      { role: "cover", el: $("coverImg"), cover: true, name: soloMember || main.name, group: !soloMember,
        fixedKey: "krt_photo_fixed_cover_" + themeKey + soloSuffix, assigned: "" },
      { role: "avatar", el: $("profAvatar"), cover: false, name: soloMember || main.name, group: false,
        fixedKey: "krt_photo_fixed_avatar_" + themeKey + soloSuffix, assigned: "" },
      { role: "id", el: $("idImg"), cover: false, name: soloMember || main.name, group: !soloMember,
        fixedKey: "krt_photo_fixed_id_" + themeKey + soloSuffix, assigned: "" }
    ];
    extras.forEach(function(x){
      if(x.el){
        x.el.__rescueQuery = x.group ? groupSearch + " group photo" : subject + " photo";
        x.el.__photoCacheKey = x.fixedKey;
        x.el.__personName = x.name;
        x.el.__personTheme = themeKey;
        x.el.__soloMember = soloMember || "";
        x.el.__rescuing = false;
        x.el.__rescueAttempts = 0;
      }
      var f = (btsCanon && x.role === "id") ? [BTS_CANONICAL.id] : readFixedPhotos([x.fixedKey]);
      if(f.length && !btsFreeze && fixedIdentityBad(f[0], themeKey, soloMember || "", soloMember)) f = [];
      x.fixedUrl = f[0] || "";
      x.hadFixed = !!(f.length && !isUsed(f[0]));
      if(x.el){
        x.el.__btsFrozenUrl = "";
        x.el.__photoCachePreserve = x.hadFixed;
        x.el.__photoCacheOverwrite = !x.hadFixed && !!f.length;
        if(btsFreeze && x.hadFixed) markBtsFrozen(x.el, f[0]);
      }
      if(x.hadFixed){
        x.assigned = f[0];
        mark(f[0]);
      }
    });
    var avatarExtra = extras[1];
    var coverExtra = extras[0];
    if(artistPic){
      // アーティスト背景もアー写にする。固定カバー写真のキャッシュは
      // 上書きせず残し（アー写が読めない時の戻り先）、他枠にも出さない。
      coverExtra.assigned = artistPic;
      coverExtra.isArtistCover = true;
      coverExtra.hadFixed = true;
      if(coverExtra.el){
        coverExtra.el.__photoCachePreserve = true;
        coverExtra.el.__photoCacheOverwrite = false;
        coverExtra.el.__artistPicUrl = artistPic;
        if(btsFreeze) markBtsFrozen(coverExtra.el, artistPic);
      }
      // アイコンは固定写真よりアー写を優先する。固定キャッシュ自体は
      // 上書きせず残し（アー写が読めない時の戻り先にする）。
      if(avatarExtra.assigned && !intersects(avatarExtra.assigned, artistPic)){
        unmark(avatarExtra.assigned);
      }
      avatarExtra.assigned = artistPic;
      avatarExtra.isArtistIcon = true;
      avatarExtra.hadFixed = true;
      if(avatarExtra.el){
        avatarExtra.el.__photoCachePreserve = true;
        avatarExtra.el.__photoCacheOverwrite = false;
        if(btsFreeze) markBtsFrozen(avatarExtra.el, artistPic);
      }
    }

    // 読込待ちの仮写真が固定割り当てと重なる場合は仮写真だけ外す。
    // 重ならない仮写真は予約して、検索候補が同じ写真を選ばないようにする。
    var assignedByEl = [];
    slots.forEach(function(slot, i){ if(slot.el && assigned[i]) assignedByEl.push([slot.el, assigned[i]]); });
    extras.forEach(function(x){ if(x.el && x.assigned) assignedByEl.push([x.el, x.assigned]); });
    memberImgs.forEach(function(im, i){ if(im && memberFixed[i]) assignedByEl.push([im, memberFixed[i]]); });
    var interimEls = [$("coverImg"), $("profAvatar"), $("idImg"), $("collageImg")]
      .concat(stripImgs).concat(archImgs).concat(memberImgs);
    interimEls.forEach(function(el){
      if(!el || !el.__photoUrl) return;
      var mine = assignedByEl.some(function(pair){
        return pair[0] === el && intersects(pair[1], el.__photoUrl);
      });
      if(!mine){
        // 割り当てと違う仮写真は予約せず外す（固定写真を弾かない）
        releasePhoto(el);
        if(el === $("coverImg")) el.style.backgroundImage = "";
        else el.removeAttribute("src");
      }
    });

    // 固定割り当てを全部予約してから描く（横取り防止）
    __fixedPhotoOwners = {};
    slots.forEach(function(slot, i){ if(slot.el && assigned[i]) reserveFixedPhoto(slot.el, assigned[i]); });
    extras.forEach(function(x){ if(x.el && x.assigned) reserveFixedPhoto(x.el, x.assigned); });
    memberImgs.forEach(function(im, i){ if(im && memberFixed[i]) reserveFixedPhoto(im, memberFixed[i]); });

    var paintExtra = function(x, cands){
      if(stale() || !x.el) return;
      var save = function(url){
        x.assigned = url;
        if(url) mark(url);
        if(x.el) reserveFixedPhoto(x.el, url);
        // 固定済みがある時は救済写真で上書きしない（その時の写真を守る）
        if(!x.hadFixed){
          try { storeSet(x.fixedKey, JSON.stringify([url])); } catch(e){}
          x.hadFixed = true;
        }
      };
      if(x.role === "avatar" && x.isArtistIcon){
        // アイコンはアー写を即時表示（読込待ちで前のアーティストを残さない）
        var iconPic = cands && cands[0];
        reserveFixedPhoto(x.el, iconPic);
        paintArtistIcon(x.el, iconPic, function(){
          if(stale() || btsFreeze) return; // BTS固定アイコンは別写真に変えない
          unmark(iconPic);
          x.assigned = "";
          x.isArtistIcon = false;
          var fb = x.fixedUrl && !isUsed(x.fixedUrl) ? x.fixedUrl : "";
          if(fb){
            x.assigned = fb;
            mark(fb);
            paintExtra(x, [fb]);
          } else {
            rescuePhotoImg(x.el, photoSeq, x.name, themeKey, [iconPic], save);
          }
        });
      } else if(x.cover){
        var coverCands = (cands || []).slice();
        if(!btsFreeze && x.isArtistCover && x.fixedUrl && coverCands.indexOf(x.fixedUrl) === -1
          && !intersects(x.fixedUrl, coverCands[0] || "")) coverCands.push(x.fixedUrl);
        setCoverWhenReady(coverCands, photoSeq, main.name, themeKey, save, function(){});
      } else {
        if(cands && cands[0]) paintPhotoDirect(x.el, cands[0]);
        setImgWhenReady(x.el, cands, photoSeq, function(el, url){ save(url); },
          function(failed){
            (failed || []).forEach(function(u){ unmark(u); });
            x.assigned = "";
            rescuePhotoImg(x.el, photoSeq, x.name, themeKey, failed, save);
          }, x.name, themeKey);
      }
    };
    extras.forEach(function(x){ if(x.assigned) paintExtra(x, [x.assigned]); });
    if(!artistPic){
      // アー写が未保存の推しは取得してアイコンに差し替える。
      // それまでは固定写真を即時表示しておく（空枠・前アーティスト残りを防ぐ）。
      fetchArtistPicture(main, photoSeq).then(function(pic){
        if(stale() || !pic) return;
        // 固定枠・メンバー・IDが既に同じ写真を使っている場合は重複させない
        var takenElsewhere = assigned.some(function(u){ return intersects(u, pic); })
          || memberFixed.some(function(u){ return intersects(u, pic); })
          || intersects(extras[2].assigned, pic);
        if(takenElsewhere) return;
        if(avatarExtra.assigned && !intersects(avatarExtra.assigned, pic)){
          unmark(avatarExtra.assigned);
        }
        avatarExtra.assigned = pic;
        avatarExtra.isArtistIcon = true;
        avatarExtra.hadFixed = true;
        coverExtra.assigned = pic;
        coverExtra.isArtistCover = true;
        coverExtra.hadFixed = true;
        if(coverExtra.el) coverExtra.el.__artistPicUrl = pic;
        if(btsFreeze){
          markBtsFrozen(coverExtra.el, pic);
          markBtsFrozen(avatarExtra.el, pic);
        }
        mark(pic);
        paintExtra(coverExtra, [pic]);
        paintExtra(avatarExtra, [pic]);
      });
    }

    // メンバー一覧（公式アー写・固定済み優先）
    members.forEach(function(mname, mi){
      var im = memberImgs[mi];
      if(!im) return;
      im.__rescueQuery = groupSearch + " " + mname + " photo";
      im.__personName = mname;
      im.__personTheme = themeKey;
      im.__soloMember = soloMember || "";
      im.__photoCacheKey = memberFixed[mi] ? "" : memberFixedKeys(themeKey, mname, soloMember)[0];
      im.__photoCachePreserve = !!memberFixed[mi];
      im.__photoCacheOverwrite = !memberFixed[mi] && !!memberFixedRaw[mi];
      im.__btsFrozenUrl = (btsFreeze && memberFixed[mi]) ? memberFixed[mi] : "";
      if(memberFixed[mi]) paintPhotoDirect(im, memberFixed[mi]);
      var banned = bannedKeysFor(themeKey, mname);
      var memberBad = {};
      var searchMember = function(){
        var aliasQ = longAliasFor(themeKey, mname);
        var queries = [
          { kind: "profile", q: groupSearch + " " + mname },
          { kind: "profile", q: mname + " " + groupSearch },
          { kind: "candid", q: groupSearch + " " + mname + " selfie portrait" },
          { kind: "candid", q: groupSearch + " " + mname + " photo" },
          { kind: "candid", q: groupSearch + " " + mname + " stage portrait" },
          { kind: "candid", q: mname + " " + groupSearch + " instagram photo" }
        ];
        if(aliasQ){
          queries.splice(2, 0,
            { kind: "profile", q: groupSearch + " " + aliasQ },
            { kind: "candid", q: groupSearch + " " + aliasQ + " selfie portrait" },
            { kind: "candid", q: aliasQ + " " + groupSearch + " photo" });
        }
        var qi = 0;
        var relaxedPass = false;
        var next = function(){
          if(stale()) return;
          if(qi >= queries.length){
            if(!relaxedPass){ relaxedPass = true; qi = 0; next(); return; }
            var fb = "";
            var fbPic = btsFreeze ? artistPic : hiRes(main.picture);
            if(fbPic && !isUsed(fbPic) && !photoInUse(fbPic, im)){
              fb = fbPic;
            } else {
              fb = fallbackPhotoFor(themeKey, [], im, soloMember);
              if(fb && isUsed(fb)) fb = "";
            }
            if(fb){
              mark(fb);
              setImgWhenReady(im, fb, photoSeq, function(el, url){
                reserveFixedPhoto(im, url);
                if(!memberFixed[mi]) storeSet(memberFixedKeys(themeKey, mname, soloMember)[0], JSON.stringify([url]));
                if(btsFreeze) markBtsFrozen(im, url);
              }, function(){ rescuePhotoImg(im, photoSeq, mname, themeKey, [fb]); }, mname, themeKey);
            } else {
              rescuePhotoImg(im, photoSeq, mname, themeKey, []);
            }
            return;
          }
          var query = queries[qi++];
          fetchImgSearch(query.kind, query.q, photoSeq, 1).then(function(results){
            if(stale()) return;
            var banAll = {};
            Object.keys(banned).forEach(function(k){ banAll[k] = 1; });
            Object.keys(memberBad).forEach(function(k){ banAll[k] = 1; });
            var cands = pickPhotos(results, used, themeKey, mname, banAll, 4, relaxedPass, soloMember);
            if(!cands.length){ next(); return; }
            setImgWhenReady(im, cands, photoSeq, function(el, url){
              if(url) mark(url);
              reserveFixedPhoto(im, url);
              if(!memberFixed[mi]) storeSet(memberFixedKeys(themeKey, mname, soloMember)[0], JSON.stringify([url]));
              if(btsFreeze) markBtsFrozen(im, url);
            }, function(failed){
              (failed || []).forEach(function(u){
                photoKeys(u).forEach(function(k){ memberBad[k] = 1; });
              });
              next();
            }, mname, themeKey);
          }).catch(function(){ next(); });
        };
        next();
      };
      if(memberFixed[mi]){
        var fixedUrl = memberFixed[mi];
        setImgWhenReady(im, fixedUrl, photoSeq, null, function(){
          unmark(fixedUrl);
          searchMember();
        }, mname, themeKey);
        return;
      }
      searchMember();
    });

    // candid枠の表示と固定保存
    var loadedUrl = slots.map(function(){ return ""; });
    var settled = slots.map(function(){ return false; });
    var btsFirstHadFixed = btsFreeze && !!(slots[0] && slots[0].fixedUrl);
    var btsVenueIdx0 = 1 + stripImgs.length + 25;
    var btsVenueHadFixed = btsFreeze && !!(slots[btsVenueIdx0] && slots[btsVenueIdx0].fixedUrl);
    var trySave = function(){
      if(stale()) return;
      if(!settled.every(function(v){ return v; })) return;
      if(!loadedUrl.every(function(u){ return !!u; })) return;
      if(btsFreeze){
        // BTSは既存の固定並び(candid)を一切書き換えない。長さが変わると
        // 位置の解釈がずれて写真が移動するため、空き枠は枠別キーで固定する。
        // 初回だけ first/参戦ログ/会場メモを保存し、既存固定は上書きしない。
        if(!soloMember){
          var bLogIdx = 1 + stripImgs.length + 15;
          var bVenueIdx = 1 + stripImgs.length + 25;
          if(loadedUrl[0] && !firstFixedEarly.length && !btsFirstHadFixed){
            try { storeSet("krt_photo_fixed_first_bts" + soloSuffix, JSON.stringify([loadedUrl[0]])); } catch(e){}
          }
          if(loadedUrl[bLogIdx] && !readFixedPhotos(["krt_photo_fixed_log_bts_v3"]).length){
            try { storeSet("krt_photo_fixed_log_bts_v3", JSON.stringify([loadedUrl[bLogIdx]])); } catch(e){}
          }
          var bVoteIdx = 1 + stripImgs.length + 8;
          if(loadedUrl[bVoteIdx] && !readFixedPhotos(["krt_photo_fixed_vote_bts_v1"]).length){
            try { storeSet("krt_photo_fixed_vote_bts_v1", JSON.stringify([loadedUrl[bVoteIdx]])); } catch(e){}
          }
          var bKoreanIdx = 1 + stripImgs.length + 10;
          if(loadedUrl[bKoreanIdx] && !readFixedPhotos(["krt_photo_fixed_korean_bts_v1"]).length){
            try { storeSet("krt_photo_fixed_korean_bts_v1", JSON.stringify([loadedUrl[bKoreanIdx]])); } catch(e){}
          }
          if(loadedUrl[bVenueIdx] && !btsVenueHadFixed
            && !readFixedPhotos(["krt_photo_fixed_venue_bts"]).length){
            try { storeSet("krt_photo_fixed_venue_bts", JSON.stringify([loadedUrl[bVenueIdx]])); } catch(e){}
          }
        } else {
          if(loadedUrl[0] && !firstFixedEarly.length && !btsFirstHadFixed){
            try { storeSet("krt_photo_fixed_first_bts" + soloSuffix, JSON.stringify([loadedUrl[0]])); } catch(e){}
          }
          // ソロで重複解消した枠だけ、固定並びの該当位置を差し替えて保存する
          // （他の位置の写真は書き換えない）
          var mergedSolo = fixedCandid.slice();
          var soloChanged = false;
          for(var si2 = 1; si2 < loadedUrl.length; si2++){
            var pos2 = si2 - fixedOffset;
            if(pos2 < 0 || pos2 >= mergedSolo.length) continue;
            if(slotDropped[si2] && mergedSolo[pos2] !== loadedUrl[si2]){
              mergedSolo[pos2] = loadedUrl[si2];
              soloChanged = true;
            }
          }
          if(soloChanged && mergedSolo.every(function(u){ return !!u; })){
            try { storeSet(candidFixedKeys(themeKey, soloMember)[0], JSON.stringify(mergedSolo)); } catch(e){}
          }
        }
        return;
      }
      var seen = {};
      for(var i=0;i<loadedUrl.length;i++){
        var ks = photoKeys(loadedUrl[i]);
        for(var j=0;j<ks.length;j++){
          if(seen[ks[j]]) return; // 重複した並びは固定保存しない
          seen[ks[j]] = 1;
        }
      }
      // 既存の固定並びはそのまま守る。空き・重複で外した枠だけを
      // 今回決まった写真で埋めて保存し、元の位置の写真は書き換えない。
      var merged = fixedCandid.slice();
      var mergeChanged = false;
      for(var mi2 = 1; mi2 < loadedUrl.length; mi2++){
        var pos = mi2 - fixedOffset;
        if(pos < 0) continue;
        if(pos >= merged.length){
          if(hadCompleteCandid) continue;
          merged[pos] = loadedUrl[mi2];
          mergeChanged = true;
        } else if(slotDropped[mi2] && merged[pos] !== loadedUrl[mi2]){
          merged[pos] = loadedUrl[mi2];
          mergeChanged = true;
        }
      }
      if(mergeChanged && merged.every(function(u){ return !!u; })){
        storeSet(candidFixedKeys(themeKey, soloMember)[0], JSON.stringify(merged));
      }
      if(loadedUrl[0] && !firstFixedEarly.length){
        if(twiceFirst){
          storeSet("krt_photo_fixed_first_twice_v2", JSON.stringify([loadedUrl[0]]));
        } else {
          storeSet("krt_photo_fixed_first_" + themeKey + soloSuffix, JSON.stringify([loadedUrl[0]]));
        }
        if(themeKey === "aespa" && !soloMember){
          storeSet("krt_photo_fixed_first_aespa", JSON.stringify([loadedUrl[0]]));
        }
      }
      if(themeKey === "bts" && !soloMember){
        var logIdx = 1 + stripImgs.length + 15, venueIdx = 1 + stripImgs.length + 25;
        if(loadedUrl[logIdx] && !readFixedPhotos(["krt_photo_fixed_log_bts_v3"]).length){
          storeSet("krt_photo_fixed_log_bts_v3", JSON.stringify([loadedUrl[logIdx]]));
        }
        if(loadedUrl[venueIdx] && !readFixedPhotos(["krt_photo_fixed_venue_bts"]).length){
          storeSet("krt_photo_fixed_venue_bts", JSON.stringify([loadedUrl[venueIdx]]));
        }
      }
    };
    var paintSlot = function(i, cands){
      var slot = slots[i];
      if(cands && cands[0]) paintPhotoDirect(slot.el, cands[0]);
      setImgWhenReady(slot.el, cands, photoSeq, function(el, url){
        if(url) mark(url);
        loadedUrl[i] = url;
        assigned[i] = url;
        settled[i] = true;
        if(i === 0 && twiceFirst && url && !firstFixedEarly.length){
          try { storeSet("krt_photo_fixed_first_twice_v2", JSON.stringify([url])); } catch(e){}
        }
        if(btsLog && i === btsLogIdx && url && !btsLogFixed.length){
          try { storeSet("krt_photo_fixed_log_bts_v3", JSON.stringify([url])); } catch(e){}
        }
        if(btsVote && i === btsVoteIdx && url && !btsVoteFixed.length){
          try { storeSet("krt_photo_fixed_vote_bts_v1", JSON.stringify([url])); } catch(e){}
        }
        if(btsKorean && i === btsKoreanIdx && url && !btsKoreanFixed.length){
          try { storeSet("krt_photo_fixed_korean_bts_v1", JSON.stringify([url])); } catch(e){}
        }
        // 元の固定が無い枠と、重複で外した枠だけ枠別に固定する
        // （重複解消で決まった写真を次回も同じ位置に保つ）
        if(slotDropped[i] || (!candidAt(i) && !(i === 0 && firstFixedEarly.length)
          && !readFixedPhotos([slotFixedKey(i)]).length)){
          try { storeSet(slotFixedKey(i), JSON.stringify([url])); } catch(e){}
        }
        if(btsFreeze) markBtsFrozen(slot.el, url);
        reserveFixedPhoto(slot.el, url);
        trySave();
      }, function(failed){
        (failed || []).forEach(function(u){ unmark(u); });
        assigned[i] = "";
        rescuePhotoImg(slot.el, photoSeq, slot.name, themeKey, failed, function(url){
          if(url && !isUsed(url)) mark(url);
          loadedUrl[i] = url || "";
          assigned[i] = url || "";
          settled[i] = true;
          if(btsFreeze && url){
            markBtsFrozen(slot.el, url);
            if(!candidAt(i) && !readFixedPhotos([slotFixedKey(i)]).length){
              try { storeSet(slotFixedKey(i), JSON.stringify([url])); } catch(e){}
            }
          }
          if(i === 0 && twiceFirst && url && !firstFixedEarly.length){
            try { storeSet("krt_photo_fixed_first_twice_v2", JSON.stringify([url])); } catch(e){}
          }
          if(btsLog && i === btsLogIdx && url && !btsLogFixed.length){
            try { storeSet("krt_photo_fixed_log_bts_v3", JSON.stringify([url])); } catch(e){}
          }
          if(btsVote && i === btsVoteIdx && url && !btsVoteFixed.length){
            try { storeSet("krt_photo_fixed_vote_bts_v1", JSON.stringify([url])); } catch(e){}
          }
          if(btsKorean && i === btsKoreanIdx && url && !btsKoreanFixed.length){
            try { storeSet("krt_photo_fixed_korean_bts_v1", JSON.stringify([url])); } catch(e){}
          }
          trySave();
        });
      }, slot.name, themeKey);
    };
    slots.forEach(function(slot, i){
      if(assigned[i]) paintSlot(i, [assigned[i]]);
    });

    // TWICE最初の1枚だけ専用の厳格検索で選び直す（他枠の検索・固定は従来どおり）。
    // 旧写真は禁止リストで再使用せず、他枠で使用中の写真も重複させない。
    if(twiceFirst && !assigned[0]){
      var twiceQi = 0;
      var twiceNext = function(){
        if(stale() || assigned[0]) return;
        if(twiceQi >= TWICE_FIRST_QUERIES.length){
          rescuePhotoImg(slots[0].el, photoSeq, slots[0].name, themeKey,
            twiceOldFirstUrls.slice(), function(url){
              if(url && !isUsed(url)) mark(url);
              loadedUrl[0] = url || "";
              assigned[0] = url || "";
              settled[0] = true;
              if(url && !firstFixedEarly.length){
                try { storeSet("krt_photo_fixed_first_twice_v2", JSON.stringify([url])); } catch(e){}
              }
              trySave();
            });
          return;
        }
        fetchImgSearch("candid", TWICE_FIRST_QUERIES[twiceQi++], photoSeq, 1)
          .then(function(results){
            if(stale() || assigned[0]) return;
            // ウォッチドッグの厳格救済が先に埋めた場合はその写真を採用する
            var already = slots[0].el && slots[0].el.__photoUrl;
            if(already && !twiceOldFirstBanned[photoKey(already)]){
              if(!isUsed(already)) mark(already);
              loadedUrl[0] = already;
              assigned[0] = already;
              settled[0] = true;
              if(!firstFixedEarly.length){
                try { storeSet("krt_photo_fixed_first_twice_v2", JSON.stringify([already])); } catch(e){}
              }
              trySave();
              return;
            }
            var cands = pickPhotos(results, used, themeKey, "",
              twiceOldFirstBanned, 4, false, "", true);
            if(!cands.length){ twiceNext(); return; }
            assigned[0] = cands[0];
            paintSlot(0, cands);
          }).catch(function(){ twiceNext(); });
      };
      twiceNext();
    }
    // BTS参戦ログ/投票ランキング枠だけ専用の厳格検索で選び直す
    // （他枠の検索・固定は従来どおり）。旧（雲）写真は禁止リストで
    // 再使用せず、他枠で使用中の写真も重複させない。
    var runBtsStrictSlot = function(idx, oldUrls, banned, fixed, fixedKey){
      if(assigned[idx]) return;
      var qi = 0;
      var next = function(){
        if(stale() || assigned[idx]) return;
        if(qi >= BTS_LOG_QUERIES.length){
          rescuePhotoImg(slots[idx].el, photoSeq, slots[idx].name, themeKey,
            oldUrls.slice(), function(url){
              if(url && !isUsed(url)) mark(url);
              loadedUrl[idx] = url || "";
              assigned[idx] = url || "";
              settled[idx] = true;
              if(url && !fixed.length){
                try { storeSet(fixedKey, JSON.stringify([url])); } catch(e){}
              }
              trySave();
            });
          return;
        }
        fetchImgSearch("candid", BTS_LOG_QUERIES[qi++], photoSeq, 1)
          .then(function(results){
            if(stale() || assigned[idx]) return;
            var already = slots[idx].el && slots[idx].el.__photoUrl;
            if(already && !banned[photoKey(already)]){
              if(!isUsed(already)) mark(already);
              loadedUrl[idx] = already;
              assigned[idx] = already;
              settled[idx] = true;
              if(!fixed.length){
                try { storeSet(fixedKey, JSON.stringify([already])); } catch(e){}
              }
              trySave();
              return;
            }
            var cands = pickPhotos(results, used, themeKey, "",
              banned, 4, false, "", false, true);
            if(!cands.length){ next(); return; }
            assigned[idx] = cands[0];
            paintSlot(idx, cands);
          }).catch(function(){ next(); });
      };
      next();
    };
    if(btsLog) runBtsStrictSlot(btsLogIdx, btsLogOldUrls, btsLogBanned,
      btsLogFixed, "krt_photo_fixed_log_bts_v3");
    if(btsVote) runBtsStrictSlot(btsVoteIdx, btsVoteOldUrls, btsVoteBanned,
      btsVoteFixed, "krt_photo_fixed_vote_bts_v1");
    if(btsKorean) runBtsStrictSlot(btsKoreanIdx, btsKoreanOldUrls, btsKoreanBanned,
      btsKoreanFixed, "krt_photo_fixed_korean_bts_v1");
    var missingIdx = function(){
      return slots.map(function(slot, i){ return assigned[i] ? -1 : i; })
        .filter(function(i){ return i >= 0; });
    };
    var missingExtras = function(){
      return extras.filter(function(x){ return !x.assigned; });
    };
    if(!missingIdx().length && !missingExtras().length) return;

    var pools = [];
    var fetchPools = function(list){
      // 直列だと他グループ（固定なし）で何十秒も空枠になるので並行に取り、
      // 届いたプールから順に枠を埋める
      return Promise.all(list.map(function(query){
        if(stale()) return null;
        return fetchImgSearch(query.kind, query.q, photoSeq, 1).then(function(results){
          if(stale()) return;
          pools.push({ results: results, mname: query.mname || "" });
          fillOnce();
        });
      }));
    };
    var collect = function(slotLike, relaxed){
      var order = slotLike.group && !soloMember ? pools : pools.slice().reverse();
      var cands = [];
      // 枠の担当メンバーが決まっている場合は、その本人の写真を先に探す
      var slotMember = (!soloMember && !slotLike.group && slotLike.name
        && typeof MEMBERS !== "undefined" && MEMBERS[themeKey]
        && MEMBERS[themeKey].indexOf(slotLike.name) !== -1) ? slotLike.name : "";
      if(slotMember){
        for(var spi = 0; spi < order.length && cands.length < 3; spi++){
          cands = cands.concat(pickPhotos(order[spi].results, used, themeKey,
            slotMember, null, 3 - cands.length, relaxed, soloMember));
        }
        if(cands.length) return cands;
      }
      for(var pi = 0; pi < order.length && cands.length < 3; pi++){
        cands = cands.concat(pickPhotos(order[pi].results, used, themeKey,
          order[pi].mname, null, 3 - cands.length, relaxed, soloMember));
      }
      return cands;
    };
    var fillOnce = function(){
      missingIdx().forEach(function(idx){
        if(idx === 0 && twiceFirst) return; // 最初の1枚は専用の厳格検索だけ
        if(btsLog && idx === btsLogIdx) return; // 参戦ログは専用の厳格検索だけ
        if(btsVote && idx === btsVoteIdx) return; // 投票ランキングも専用の厳格検索だけ
        if(btsKorean && idx === btsKoreanIdx) return; // 韓国語フレーズも専用の厳格検索だけ
        var cands = collect(slots[idx], false);
        if(!cands.length) cands = collect(slots[idx], true);
        if(cands.length){
          assigned[idx] = cands[0];
          paintSlot(idx, cands);
        }
      });
      missingExtras().forEach(function(x){
        var cands = collect(x, false);
        if(!cands.length) cands = collect(x, true);
        if(cands.length){
          x.assigned = cands[0];
          paintExtra(x, cands);
        }
      });
    };
    var q = function(kind, query, mname){ return { kind: kind, q: query, mname: mname || "" }; };
    var rounds = [];
    if(soloMember){
      rounds.push([
        q("candid", subject + " selfie pretty portrait", soloMember),
        q("candid", subject + " fansite stage portrait", soloMember),
        q("candid", subject + " mirror selfie", soloMember),
        q("candid", subject + " photo", soloMember)
      ]);
      rounds.push([
        q("profile", subject, soloMember),
        q("candid", subject + " instagram photo", soloMember),
        q("candid", subject + " weverse photo", soloMember),
        q("candid", subject + " behind photo", soloMember)
      ]);
      rounds.push([
        q("candid", subject + " 2026 photo", soloMember),
        q("candid", subject + " 2025 photo", soloMember),
        q("candid", soloMember + " " + groupSearch + " portrait", soloMember),
        q("candid", subject + " music show photo", soloMember)
      ]);
      var soloAlias = longAliasFor(themeKey, soloMember);
      if(soloAlias){
        var aliasSubject = groupSearch + " " + soloAlias;
        rounds.push([
          q("candid", aliasSubject + " selfie portrait", soloMember),
          q("candid", aliasSubject + " photo", soloMember),
          q("profile", aliasSubject, soloMember),
          q("candid", soloAlias + " instagram selfie", soloMember)
        ]);
      }
    } else {
      var firstRound = [
        q("candid", groupSearch + " group photo selfie"),
        q("candid", groupSearch + " selfie pretty portrait"),
        q("candid", groupSearch + " fansite stage group portrait"),
        q("candid", groupSearch + " members aesthetic selfie")
      ];
      if(themeKey === "aespa" && !assigned[0]){
        firstRound.unshift(q("candid", "aespa 2025 group selfie pretty portrait"));
      }
      rounds.push(firstRound);
      rounds.push([
        q("candid", groupSearch + " photo"),
        q("candid", groupSearch + " members photo"),
        q("candid", groupSearch + " official photo"),
        q("candid", groupSearch + " instagram photo")
      ]);
      rounds.push(members.map(function(mname){
        return q("candid", groupSearch + " " + mname + " photo", mname);
      }));
      rounds.push([
        q("candid", groupSearch + " 2026 group photo"),
        q("candid", groupSearch + " 2025 group photo"),
        q("candid", groupSearch + " weverse photo"),
        q("candid", groupSearch + " behind photo"),
        q("profile", groupSearch + " members")
      ]);
      rounds.push(members.map(function(mname){
        return q("candid", groupSearch + " " + mname + " selfie portrait", mname);
      }));
    }
    var runRound = function(ri){
      if(stale()) return;
      if(!missingIdx().length && !missingExtras().length) return;
      if(ri >= rounds.length){
        // 最後まで既出写真は再利用しない。救済検索で未使用写真を探す。
        missingIdx().forEach(function(idx){
          if(idx === 0 && twiceFirst) return; // 最初の1枚は専用の厳格検索だけ
          if(btsLog && idx === btsLogIdx) return; // 参戦ログは専用の厳格検索だけ
        if(btsVote && idx === btsVoteIdx) return; // 投票ランキングも専用の厳格検索だけ
          if(btsKorean && idx === btsKoreanIdx) return; // 韓国語フレーズも専用の厳格検索だけ
          rescuePhotoImg(slots[idx].el, photoSeq, slots[idx].name, themeKey, [], function(url){
            if(url && !isUsed(url)) mark(url);
            loadedUrl[idx] = url || "";
            assigned[idx] = url || "";
            settled[idx] = true;
            if(btsFreeze && url){
              markBtsFrozen(slots[idx].el, url);
              if(!candidAt(idx) && !readFixedPhotos([slotFixedKey(idx)]).length){
                try { storeSet(slotFixedKey(idx), JSON.stringify([url])); } catch(e){}
              }
            }
            trySave();
          });
        });
        missingExtras().forEach(function(x){
          if(x.cover){
            setCoverWhenReady("", photoSeq, main.name, themeKey, function(url){
              x.assigned = url;
              reserveFixedPhoto(x.el, url);
              if(!x.hadFixed){
                try { storeSet(x.fixedKey, JSON.stringify([url])); } catch(e){}
                x.hadFixed = true;
              }
            }, function(){});
          } else {
            rescuePhotoImg(x.el, photoSeq, x.name, themeKey, [], function(url){
              x.assigned = url || "";
            });
          }
        });
        return;
      }
      var roundDone = false;
      var nextRound = function(){
        if(roundDone) return;
        roundDone = true;
        if(stale()) return;
        fillOnce();
        runRound(ri + 1);
      };
      fetchPools(rounds[ri]).then(nextRound);
      // 遅い1クエリで次ラウンドを止めない（届いた分は随時fillOnceで埋まる）
      setTimeout(nextRound, 1100);
    };
    runRound(0);
  }
  // 登録済みアーティストの固定写真・アー写を先読みしておき、
  // 切替した瞬間にキャッシュから即表示できるようにする。
  function fixedPhotoUrlsFor(a){
    var urls = [];
    var add = function(u){
      u = hiRes(u);
      if(u && urls.indexOf(u) === -1) urls.push(u);
    };
    if(!a) return urls;
    add(a.picture);
    try {
      var tk = (typeof themeFor === "function") ? themeFor(a.name) : "";
      if(tk){
        var solo = (typeof soloMemberFor === "function") ? soloMemberFor(a.name, tk) : "";
        var suffix = solo ? "_solo_" + solo : "";
        readFixedPhotos(candidFixedKeys(tk, solo)).forEach(add);
        ["cover", "avatar", "id"].forEach(function(role){
          readFixedPhotos(["krt_photo_fixed_" + role + "_" + tk + suffix]).forEach(add);
        });
        readFixedPhotos(["krt_photo_fixed_first_" + tk + suffix]).forEach(add);
        if(tk === "aespa" && !solo) readFixedPhotos(["krt_photo_fixed_first_aespa"]).forEach(add);
        if(tk === "twice" && !solo) readFixedPhotos(["krt_photo_fixed_first_twice_v2"]).forEach(add);
        if(tk === "twice"){
          if(!solo) add(TWICE_USER_PHOTOS.all);
          (solo ? [solo] : ["DAHYUN", "NAYEON"]).forEach(function(m){
            if(TWICE_USER_PHOTOS[m]) add(TWICE_USER_PHOTOS[m]);
          });
        }
        if(tk === "bts" && !solo){
          add(BTS_CANONICAL.artist); add(BTS_CANONICAL.id);
          BTS_CANONICAL.slots.forEach(add);
          Object.keys(BTS_CANONICAL.members).forEach(function(m){ add(BTS_CANONICAL.members[m]); });
        }
        if(tk === "bts"){
          readFixedPhotos([btsArtistPicKey(solo)]).forEach(add);
          if(!solo){
            readFixedPhotos(["krt_photo_fixed_korean_bts_v1"]).forEach(add);
            readFixedPhotos(["krt_photo_fixed_vote_bts_v1"]).forEach(add);
            readFixedPhotos(["krt_photo_fixed_log_bts_v3"]).forEach(add);
            readFixedPhotos(["krt_photo_fixed_venue_bts"]).forEach(add);
          }
        }
        for(var i = 0; i < 30; i++){
          readFixedPhotos(["krt_photo_fixed_slot_" + tk + suffix + "_" + i]).forEach(add);
        }
        var mems = (typeof MEMBERS !== "undefined" && MEMBERS[tk]) || [];
        (solo ? [solo] : mems).forEach(function(m){
          readFixedPhotos(memberFixedKeys(tk, m, solo)).forEach(add);
        });
      }
      readFixedPhotos(["krt_photo_fixed_switch_" + String(a.id)]).forEach(add);
      readFixedPhotos(["krt_photo_fixed_oshi_" + String(a.id)]).forEach(add);
    } catch(e){}
    return urls;
  }
  function preloadArtistPhotos(a, pri){
    fixedPhotoUrlsFor(a).forEach(function(u){ preloadImg(u, pri || "low"); });
  }
  // 固定写真が揃っていない登録済みアーティストは、切替前に画像検索結果も
  // 温めておく（切替時に検索待ちで空枠にならない）。現在の表示を邪魔しない
  // ようアイドル時に1件ずつ直列で取り、結果は fetchImgSearch のキャッシュに残る。
  var __prefetchKey = "";
  function prefetchArtistPools(list){
    list.forEach(function(a){
      (function(){
        try {
          var tk = (typeof themeFor === "function") ? themeFor(a.name) : "";
          var solo = tk && typeof soloMemberFor === "function" ? soloMemberFor(a.name, tk) : "";
          if(tk === "bts" && !solo) return; // 正規セットがあるので検索先読み不要
          var groupSearch = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[tk]) || a.name;
          var fixedCandid = tk ? readFixedPhotos(candidFixedKeys(tk, solo)) : [];
          var mems = (typeof MEMBERS !== "undefined" && MEMBERS[tk]) || [];
          var queries = [];
          if(fixedCandid.length < 29){
            if(solo){
              var subject = groupSearch + " " + solo;
              queries.push(["candid", subject + " selfie pretty portrait"]);
              queries.push(["candid", subject + " fansite stage portrait"]);
              queries.push(["candid", subject + " mirror selfie"]);
              queries.push(["candid", subject + " photo"]);
            } else {
              if(tk === "aespa") queries.push(["candid", "aespa 2025 group selfie pretty portrait"]);
              queries.push(["candid", groupSearch + " group photo selfie"]);
              queries.push(["candid", groupSearch + " selfie pretty portrait"]);
              queries.push(["candid", groupSearch + " fansite stage group portrait"]);
              queries.push(["candid", groupSearch + " members aesthetic selfie"]);
            }
          }
          (solo ? [solo] : mems).forEach(function(m){
            if(tk && !readFixedPhotos(memberFixedKeys(tk, m, solo)).length){
              queries.push(["profile", groupSearch + " " + m]);
            }
          });
          // 直列だと他グループ全員分に何分もかかる。キュー側で同時実行を
          // 絞っているので、ここでは一斉に投げてキャッシュを温める。
          queries.forEach(function(pair){
            fetchImgSearch(pair[0], pair[1], undefined, 0).catch(function(){ return []; });
          });
        } catch(e){}
      })();
    });
  }
  var __preloadKey = "";
  function preloadOshiPhotos(){
    try {
      var cur = (typeof currentOshi === "function") ? currentOshi() : null;
      if(cur) preloadArtistPhotos(cur, "high");
      var key = oshiList.map(function(a){ return String(a.id) + ":" + hiRes(a.picture); }).join(",");
      if(__preloadKey === key) return;
      __preloadKey = key;
      var others = oshiList.filter(function(a){
        return !cur || String(a.id) !== String(cur.id);
      });
      // アイドル待ちにすると切替までに温まらないので即開始する。
      // 現在の推しを先に、他グループも続けて温める。
      if(__prefetchKey !== key){
        __prefetchKey = key;
        if(cur) prefetchArtistPools([cur]);
        // 他グループの先読みは表示中の写真を邪魔しないようアイドル時に回す
        // （切替ボタンを押した瞬間は pointerdown で即温める）。
        var warmOthers = function(){
          if(__preloadKey !== key) return;
          others.forEach(function(a){ preloadArtistPhotos(a, "low"); });
          prefetchArtistPools(others);
        };
        if(window.requestIdleCallback) requestIdleCallback(warmOthers, { timeout: 2500 });
        else setTimeout(warmOthers, 1200);
      }
    } catch(e){}
  }
  function stopAudio(){
    try { audio.pause(); } catch(e){}
    if(playingBtn){ playingBtn.classList.remove("playing"); playingBtn.textContent = playingBtn.getAttribute("data-label") || "再生"; }
    playingKey = "";
    playingBtn = null;
  }
  audio.addEventListener("ended", stopAudio);
  function togglePlay(btn, previewUrl, startAt){
    var key = previewUrl + "@" + startAt;
    if(playingKey === key && !audio.paused){ stopAudio(); return; }
    stopAudio();
    audio.src = previewUrl;
    var seek = function(){
      try { audio.currentTime = startAt; } catch(e){}
      audio.removeEventListener("loadedmetadata", seek);
    };
    if(startAt > 0) audio.addEventListener("loadedmetadata", seek);
    playingKey = key;
    playingBtn = btn;
    btn.classList.add("playing");
    btn.textContent = "停止";
    var pr = audio.play();
    if(pr && pr.catch) pr.catch(function(){ stopAudio(); });
  }
  function makePlayBtn(label, track, startAt){
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("data-label", label);
    if(track.startAt === startAt) b.className = "selected";
    b.addEventListener("click", function(){ togglePlay(b, track.previewUrl, startAt); });
    return b;
  }
  // 推しページ
  var oshiList = [];
  try { oshiList = JSON.parse(storeGet("krt_oshi_list") || "[]"); } catch(e){ oshiList = []; }
  var oshiMainId = storeGet("krt_oshi_main") || "";
  var oshiCurrentId = storeGet("krt_oshi_current") || oshiMainId || (oshiList[0] ? String(oshiList[0].id) : "");
  function findOshi(id){
    for(var i=0;i<oshiList.length;i++) if(String(oshiList[i].id)===String(id)) return oshiList[i];
    return null;
  }
  function normalizeOshi(){
    if(!oshiList.length){ oshiMainId = ""; oshiCurrentId = ""; return; }
    if(!findOshi(oshiMainId)) oshiMainId = String(oshiList[0].id);
    if(!findOshi(oshiCurrentId)) oshiCurrentId = oshiMainId;
  }
  function saveOshi(){
    normalizeOshi();
    storeSet("krt_oshi_list", JSON.stringify(oshiList));
    storeSet("krt_oshi_main", oshiMainId);
    storeSet("krt_oshi_current", oshiCurrentId);
    if(typeof THEMES !== "undefined" && THEMES) applyTheme();
  }
  function currentOshi(){ return findOshi(oshiCurrentId) || findOshi(oshiMainId) || oshiList[0] || null; }
  function selectedOshi(){ return currentOshi(); }
  function mainOshi(){ return selectedOshi(); }
  // アーティスト別テーマ（公式カラー）
  var THEMES = {
    bts:{match:["bts","bangtan","防弾少年団","방탄소년단","バンタン","jungkook","jung kook","ジョングク","グク","jimin","ジミン","taehyung","テヒョン","テテ","v","suga","シュガ","j-hope","jhope","ジェイホープ","ホビ","jin","ジン","rm","ナムジュン","정국","지민","뷔","슈가","제이홉"],
      accent:"#9333ea",accent2:"#c026d3",accentSoft:"#d8b4fe",accent2Soft:"#f0abfc",softBg:"rgba(216,180,254,.55)",glow:"rgba(168,85,247,.45)",
      bg1:"#2e1065",bg2:"#7e22ce",bg3:"#f3e8ff",gradbar:"linear-gradient(90deg,#7e22ce,#a855f7 55%,#e879f9)",poster:"#d8b4fe",posterShadow:"#7e22ce",
      gb:"BORAHAE ♡ ARMY",sticker:"borahae ♡",sub:"i purple you ♡ ARMYの毎日を、もっと楽しく",flowers:"☾ ★ ☾ ★ ☾",idSub:"ARMY 会員証 ♡ BORAHAE"},
    seventeen:{match:["seventeen","セブチ","세븐틴","svt","s.coups","エスクプス","jeonghan","ジョンハン","joshua","ジョシュア","jun","ジュン","hoshi","ホシ","wonwoo","ウォヌ","woozi","ウジ","dk","ドギョム","the 8","minghao","mingyu","ミンギュ","the8","ミンハオ","seungkwan","スングァン","vernon","バーノン","dino","ディノ"],
      accent:"#f472b6",accent2:"#7dd3fc",accentSoft:"#fbcfe8",accent2Soft:"#bae6fd",softBg:"rgba(251,207,232,.6)",glow:"rgba(244,114,182,.35)",
      bg1:"#bae6fd",bg2:"#fbcfe8",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#f9a8d4,#fbcfe8 45%,#7dd3fc)",poster:"#f472b6",posterShadow:"#bae6fd",
      gb:"SAY THE NAME ♡ CARAT",sticker:"rose quartz ♡ serenity",sub:"say the name! CARATの毎日を、もっと楽しく",flowers:"✿ ♡ ✿ ♡ ✿",idSub:"CARAT 会員証 ♡"},
    aespa:{match:["aespa","エスパ","에스파","karina","カリナ","winter","ウィンター","giselle","ジゼル","ningning","ニンニン"],
      accent:"#6366f1",accent2:"#06b6d4",accentSoft:"#a5b4fc",accent2Soft:"#67e8f9",softBg:"rgba(165,180,252,.5)",glow:"rgba(99,102,241,.45)",
      bg1:"#0f172a",bg2:"#312e81",bg3:"#e0e7ff",gradbar:"linear-gradient(90deg,#0f172a,#6366f1 55%,#22d3ee)",poster:"#a5b4fc",posterShadow:"#164e63",
      gb:"WELCOME TO KWANGYA ✦",sticker:"æspa ✦ MY",sub:"next level ✦ MYの毎日を、もっと楽しく",flowers:"✦ ✧ ✦ ✧ ✦",idSub:"MY 会員証 ✦"},
    blackpink:{match:["blackpink","ブルピン","블랙핑크","jennie","ジェニ","jisoo","ジス","rosé","rose","ロゼ","lisa","リサ"],
      accent:"#ec4899",accent2:"#111111",accentSoft:"#f9a8d4",accent2Soft:"#525252",softBg:"rgba(249,168,212,.55)",glow:"rgba(236,72,153,.45)",
      bg1:"#111111",bg2:"#3f3f46",bg3:"#fdf2f8",gradbar:"linear-gradient(90deg,#111,#ec4899)",poster:"#ff8fc7",posterShadow:"#111111",
      gb:"BLACKPINK IN YOUR AREA ♡",sticker:"blink ♡",sub:"born pink ♡ BLINKの毎日を、もっと楽しく",flowers:"♡ ✦ ♡ ✦ ♡",idSub:"BLINK 会員証 ♡"},
    twice:{match:["twice","トゥワイス","트와이스","nayeon","ナヨン","jeongyeon","ジョンヨン","momo","モモ","sana","サナ","jihyo","ジヒョ","mina","ミナ","dahyun","ダヒョン","chaeyoung","チェヨン","tzuyu","ツウィ"],
      accent:"#f97316",accent2:"#d946ef",accentSoft:"#fdba74",accent2Soft:"#f0abfc",softBg:"rgba(253,186,116,.55)",glow:"rgba(249,115,22,.4)",
      bg1:"#ffedd5",bg2:"#fae8ff",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#fdba74,#f0abfc)",poster:"#fb923c",posterShadow:"#f0abfc",
      gb:"ONE IN A MILLION ♡ ONCE",sticker:"once ♡ twice",sub:"feel special ♡ ONCEの毎日を、もっと楽しく",flowers:"✿ ♡ ✿ ♡ ✿",idSub:"ONCE 会員証 ♡"},
    straykids:{match:["stray kids","straykids","スキズ","스트레이 키즈","bang chan","バンチャン","lee know","リノ","changbin","チャンビン","hyunjin","ヒョンジン","han","ハン","felix","フィリックス","seungmin","スンミン","i.n","jeongin","アイエン"],
      accent:"#dc2626",accent2:"#111111",accentSoft:"#fca5a5",accent2Soft:"#525252",softBg:"rgba(252,165,165,.55)",glow:"rgba(220,38,38,.45)",
      bg1:"#18181b",bg2:"#7f1d1d",bg3:"#fef2f2",gradbar:"linear-gradient(90deg,#111,#dc2626)",poster:"#f87171",posterShadow:"#111111",
      gb:"STRAY KIDS EVERYWHERE ✦ STAY",sticker:"stay ✦ skz",sub:"god's menu ✦ STAYの毎日を、もっと楽しく",flowers:"✦ ★ ✦ ★ ✦",idSub:"STAY 会員証 ✦"},
    ive:{match:["ive","アイヴ","아이브","yujin","ユジン","gaeul","ガウル","rei","レイ","wonyoung","ウォニョン","liz","リズ","leeseo","イソ"],
      accent:"#db2777",accent2:"#7c3aed",accentSoft:"#f9a8d4",accent2Soft:"#c4b5fd",softBg:"rgba(249,168,212,.55)",glow:"rgba(219,39,119,.4)",
      bg1:"#fdf2f8",bg2:"#ede9fe",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#f9a8d4,#c4b5fd)",poster:"#ec4899",posterShadow:"#ddd6fe",
      gb:"I HAVE IVE ♡ DIVE",sticker:"dive ♡ ive",sub:"love dive ♡ DIVEの毎日を、もっと楽しく",flowers:"♡ ✿ ♡ ✿ ♡",idSub:"DIVE 会員証 ♡"},
    enhypen:{match:["enhypen","エナプ","엔하이픈","jungwon","ジョンウォン","heeseung","ヒスン","jay","ジェイ","jake","ジェイク","sunghoon","ソンフン","sunoo","ソヌ","ni-ki","ニキ"],
      accent:"#4f46e5",accent2:"#0ea5e9",accentSoft:"#a5b4fc",accent2Soft:"#7dd3fc",softBg:"rgba(165,180,252,.5)",glow:"rgba(79,70,229,.45)",
      bg1:"#1e1b4b",bg2:"#4338ca",bg3:"#eef2ff",gradbar:"linear-gradient(90deg,#312e81,#6366f1 55%,#38bdf8)",poster:"#a5b4fc",posterShadow:"#1e1b4b",
      gb:"CONNECT ✦ ENGENE",sticker:"engene ✦",sub:"bite me ✦ ENGENEの毎日を、もっと楽しく",flowers:"☾ ✦ ☾ ✦ ☾",idSub:"ENGENE 会員証 ✦"},
    txt:{match:["tomorrow x together","tomorrowxtogether","txt","トゥバ","투모로우바이투게더","soobin","スビン","yeonjun","ヨンジュン","beomgyu","ボムギュ","taehyun","テヒョン txt","huening","ヒュニンカイ"],
      accent:"#0ea5e9",accent2:"#a855f7",accentSoft:"#7dd3fc",accent2Soft:"#d8b4fe",softBg:"rgba(125,211,252,.5)",glow:"rgba(14,165,233,.4)",
      bg1:"#e0f2fe",bg2:"#f3e8ff",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#7dd3fc,#d8b4fe)",poster:"#38bdf8",posterShadow:"#e9d5ff",
      gb:"TOGETHER ✦ MOA",sticker:"moa ♡ txt",sub:"magic hour ✦ MOAの毎日を、もっと楽しく",flowers:"★ ☾ ★ ☾ ★",idSub:"MOA 会員証 ✦"},
    newjeans:{match:["newjeans","new jeans","ニュジ","뉴진스","njz","minji","ミンジ","hanni","ハニ","danielle","ダニエル","haerin","ヘリン","hyein","ヘイン"],
      accent:"#2563eb",accent2:"#f472b6",accentSoft:"#93c5fd",accent2Soft:"#f9a8d4",softBg:"rgba(147,197,253,.5)",glow:"rgba(37,99,235,.4)",
      bg1:"#dbeafe",bg2:"#fce7f3",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#93c5fd,#f9a8d4)",poster:"#3b82f6",posterShadow:"#fbcfe8",
      gb:"NEW JEANS ♡ BUNNIES",sticker:"bunnies ♡",sub:"hype boy ♡ Bunniesの毎日を、もっと楽しく",flowers:"♡ ★ ♡ ★ ♡",idSub:"Bunnies 会員証 ♡"},
    lesserafim:{match:["le sserafim","lesserafim","ルセラ","르세라핌","sakura","サクラ","chaewon","チェウォン","yunjin","ユンジン","kazuha","カズハ","eunchae","ウンチェ"],
      accent:"#0891b2",accent2:"#2563eb",accentSoft:"#67e8f9",accent2Soft:"#93c5fd",softBg:"rgba(103,232,249,.5)",glow:"rgba(8,145,178,.4)",
      bg1:"#ecfeff",bg2:"#dbeafe",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#67e8f9,#60a5fa)",poster:"#06b6d4",posterShadow:"#bfdbfe",
      gb:"FEARLESS ✦ FEARNOT",sticker:"fearnot ✦",sub:"antifragile ✦ FEARNOTの毎日を、もっと楽しく",flowers:"✦ ♡ ✦ ♡ ✦",idSub:"FEARNOT 会員証 ✦"},
    illit:{match:["illit","アイリット","아일릿","yunah","ユナ","minju","ミンジュ","moka","モカ","wonhee","ウォンヒ","iroha","イロハ"],
      accent:"#ec4899",accent2:"#a855f7",accentSoft:"#f9a8d4",accent2Soft:"#d8b4fe",softBg:"rgba(249,168,212,.55)",glow:"rgba(236,72,153,.4)",
      bg1:"#fdf2f8",bg2:"#f3e8ff",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#f9a8d4,#d8b4fe)",poster:"#f472b6",posterShadow:"#e9d5ff",
      gb:"MAGNETIC ♡ GLLIT",sticker:"gllit ♡",sub:"magnetic ♡ GLLITの毎日を、もっと楽しく",flowers:"♡ ✿ ♡ ✿ ♡",idSub:"GLLIT 会員証 ♡"},
    riize:{match:["riize","ライズ","라이즈","shotaro","ショウタロウ","eunseok","ウンソク","sungchan","ソンチャン","wonbin","ウォンビン","sohee","ソヒ","anton","アントン"],
      accent:"#f59e0b",accent2:"#f97316",accentSoft:"#fcd34d",accent2Soft:"#fdba74",softBg:"rgba(252,211,77,.55)",glow:"rgba(245,158,11,.4)",
      bg1:"#fffbeb",bg2:"#ffedd5",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#fcd34d,#fb923c)",poster:"#f59e0b",posterShadow:"#fed7aa",
      gb:"RISE & REALIZE ✦ BRIIZE",sticker:"briize ✦",sub:"get a guitar ✦ BRIIZEの毎日を、もっと楽しく",flowers:"★ ♡ ★ ♡ ★",idSub:"BRIIZE 会員証 ✦"},
    nct:{match:["nct","イリチル","엔시티","johnny","taeil","taeyong","テヨン","mark","マーク","haechan","ヘチャン","jaehyun","ジェヒョン","doyoung","ドヨン","jungwoo","ジョンウ","yuta","ユウタ"],
      accent:"#16a34a",accent2:"#65a30d",accentSoft:"#86efac",accent2Soft:"#bef264",softBg:"rgba(134,239,172,.55)",glow:"rgba(22,163,74,.4)",
      bg1:"#f0fdf4",bg2:"#ecfccb",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#4ade80,#a3e635)",poster:"#22c55e",posterShadow:"#bbf7d0",
      gb:"NEO CULTURE ✦ NCTZEN",sticker:"nctzen ✦",sub:"neo got my back ✦ シズニの毎日を、もっと楽しく",flowers:"✦ ♡ ✦ ♡ ✦",idSub:"NCTzen 会員証 ✦"},
    exo:{match:["exo","エクソ","엑소","lay","do kyungsoo","kyungsoo","baekhyun","ベッキョン","chanyeol","チャニョル","sehun","セフン","kai","カイ","suho","スホ","chen","チェン","xiumin","シウミン","d.o.","ギョンス"],
      accent:"#64748b",accent2:"#94a3b8",accentSoft:"#cbd5e1",accent2Soft:"#e2e8f0",softBg:"rgba(203,213,225,.6)",glow:"rgba(100,116,139,.4)",
      bg1:"#f1f5f9",bg2:"#e2e8f0",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#94a3b8,#cbd5e1)",poster:"#64748b",posterShadow:"#e2e8f0",
      gb:"WE ARE ONE ✦ EXO-L",sticker:"exo-l ✦",sub:"love shot ✦ EXO-Lの毎日を、もっと楽しく",flowers:"✦ ★ ✦ ★ ✦",idSub:"EXO-L 会員証 ✦"},
    redvelvet:{match:["red velvet","レドベル","레드벨벳","irene","アイリーン","seulgi","スルギ","wendy","ウェンディ","joy","ジョイ","yeri","イェリ"],
      accent:"#e11d48",accent2:"#f472b6",accentSoft:"#fda4af",accent2Soft:"#f9a8d4",softBg:"rgba(253,164,175,.55)",glow:"rgba(225,29,72,.4)",
      bg1:"#fff1f2",bg2:"#fce7f3",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#fb7185,#f472b6)",poster:"#f43f5e",posterShadow:"#fecdd3",
      gb:"HAPPINESS ♡ REVELUV",sticker:"reveluv ♡",sub:"red flavor ♡ ReVeluvの毎日を、もっと楽しく",flowers:"♡ ✿ ♡ ✿ ♡",idSub:"ReVeluv 会員証 ♡"},
    itzy:{match:["itzy","イッチ","있지","yeji","イェジ","lia","リア","ryujin","リュジン","chaeryeong","チェリョン","yuna","ユナ itzy"],
      accent:"#db2777",accent2:"#111111",accentSoft:"#f9a8d4",accent2Soft:"#525252",softBg:"rgba(249,168,212,.55)",glow:"rgba(219,39,119,.4)",
      bg1:"#fdf2f8",bg2:"#f5f5f5",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#f472b6,#111)",poster:"#ec4899",posterShadow:"#e5e5e5",
      gb:"ALL IN US ✦ MIDZY",sticker:"midzy ✦",sub:"wannabe ✦ MIDZYの毎日を、もっと楽しく",flowers:"✦ ♡ ✦ ♡ ✦",idSub:"MIDZY 会員証 ✦"},
    gidle:{match:["(g)i-dle","g-idle","gidle","i-dle","アイドゥル","여자아이들","miyeon","ミヨン","minnie","ミンニ","soyeon","ソヨン","yuqi","ウギ","shuhua","シュファ"],
      accent:"#7c3aed",accent2:"#db2777",accentSoft:"#c4b5fd",accent2Soft:"#f9a8d4",softBg:"rgba(196,181,253,.55)",glow:"rgba(124,58,237,.4)",
      bg1:"#f5f3ff",bg2:"#fdf2f8",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#a78bfa,#f472b6)",poster:"#8b5cf6",posterShadow:"#fbcfe8",
      gb:"I LOVE ✦ NEVERLAND",sticker:"neverland ✦",sub:"queencard ✦ NEVERLANDの毎日を、もっと楽しく",flowers:"✦ ♡ ✦ ♡ ✦",idSub:"NEVERLAND 会員証 ✦"},
    zerobaseone:{match:["zerobaseone","ゼベワン","제로베이스원","zb1","hanbin","ハンビン","jiwoong","ジウン","zhang hao","ジャンハオ","matthew","マシュー","taerae","テレ","ricky","リッキー","gyuvin","ギュビン","gunwook","ゴヌク","yujin zb1"],
      accent:"#0284c7",accent2:"#38bdf8",accentSoft:"#7dd3fc",accent2Soft:"#bae6fd",softBg:"rgba(125,211,252,.5)",glow:"rgba(2,132,199,.4)",
      bg1:"#f0f9ff",bg2:"#e0f2fe",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#38bdf8,#7dd3fc)",poster:"#0ea5e9",posterShadow:"#bae6fd",
      gb:"D1 BE THE ONE ✦ ZEROSE",sticker:"zerose ✦",sub:"in bloom ✦ ZEROSEの毎日を、もっと楽しく",flowers:"✿ ✦ ✿ ✦ ✿",idSub:"ZEROSE 会員証 ✦"},
    ateez:{match:["ateez","アチズ","에이티즈","hongjoong","ホンジュン","seonghwa","ソンファ","yunho","ユンホ","yeosang","ヨサン","san","サン","mingi","ミンギ","wooyoung","ウヨン","jongho","ジョンホ"],
      accent:"#b45309",accent2:"#111111",accentSoft:"#fcd34d",accent2Soft:"#525252",softBg:"rgba(252,211,77,.55)",glow:"rgba(180,83,9,.4)",
      bg1:"#fffbeb",bg2:"#f5f5f5",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#f59e0b,#111)",poster:"#d97706",posterShadow:"#e5e5e5",
      gb:"8 MAKES 1 TEAM ✦ ATINY",sticker:"atiny ✦",sub:"bouncy ✦ ATINYの毎日を、もっと楽しく",flowers:"✦ ★ ✦ ★ ✦",idSub:"ATINY 会員証 ✦"},
    andteam:{match:["&team","andteam","エンティーム","앤팀","k","ej","jo","fuma","フウマ","nicholas","ニコラス","euijoo","ウィジュ","yuma","ユウマ","harua","ハルア","taki","タキ","maki","マキ"],
      accent:"#0f766e",accent2:"#111111",accentSoft:"#99f6e4",accent2Soft:"#525252",softBg:"rgba(153,246,228,.55)",glow:"rgba(15,118,110,.4)",
      bg1:"#f0fdfa",bg2:"#ccfbf1",bg3:"#fff7fb",gradbar:"linear-gradient(90deg,#14b8a6,#111)",poster:"#0f766e",posterShadow:"#99f6e4",
      gb:"&TEAM ✦ LUNÉ",sticker:"luné ✦ &team",sub:"firework ✦ LUNÉの毎日を、もっと楽しく",flowers:"☾ ✦ ☾ ✦ ☾",idSub:"LUNÉ 会員証 ✦"}
  };
  var SHAPES = {
    _soft:["34px","24px","Georgia,serif",".01em","999px"],
    bts:["40px","28px","Georgia,serif",".01em","999px"],
    aespa:["8px","5px","ui-monospace,Menlo,monospace",".12em","8px"],
    blackpink:["10px","8px","Helvetica,Arial,sans-serif",".06em","10px"],
    straykids:["8px","6px","Helvetica,Arial,sans-serif",".04em","8px"],
    enhypen:["12px","10px","Georgia,serif",".08em","12px"],
    lesserafim:["14px","10px","Helvetica,Arial,sans-serif",".1em","14px"],
    itzy:["16px","12px","Helvetica,Arial,sans-serif",".05em","16px"],
    ateez:["12px","9px","Georgia,serif",".07em","12px"],
    seventeen:["36px","26px","Georgia,serif",".01em","999px"],
    twice:["36px","26px","Georgia,serif",".01em","999px"],
    ive:["32px","24px","Georgia,serif",".03em","999px"],
    illit:["38px","28px","Georgia,serif",".01em","999px"],
    newjeans:["26px","20px","Helvetica,Arial,sans-serif",".02em","999px"],
    txt:["30px","22px","Georgia,serif",".03em","999px"],
    riize:["24px","18px","Helvetica,Arial,sans-serif",".04em","18px"],
    nct:["16px","12px","Helvetica,Arial,sans-serif",".06em","12px"],
    exo:["18px","14px","Georgia,serif",".09em","14px"],
    redvelvet:["34px","24px","Georgia,serif",".02em","999px"],
    gidle:["22px","16px","Georgia,serif",".05em","18px"],
    zerobaseone:["28px","20px","Helvetica,Arial,sans-serif",".03em","999px"],
    andteam:["18px","14px","Helvetica,Arial,sans-serif",".07em","14px"]
  };
  var MEMBERS = {
    bts:["RM","JIN","SUGA","J-HOPE","JIMIN","V","JUNGKOOK"],
    aespa:["KARINA","GISELLE","WINTER","NINGNING"],
    seventeen:["S.COUPS","JEONGHAN","JOSHUA","JUN","HOSHI","WONWOO","WOOZI","THE 8","MINGYU","DK","SEUNGKWAN","VERNON","DINO"],
    blackpink:["JISOO","JENNIE","ROSÉ","LISA"],
    twice:["NAYEON","JEONGYEON","MOMO","SANA","JIHYO","MINA","DAHYUN","CHAEYOUNG","TZUYU"],
    straykids:["Bang Chan","Lee Know","Changbin","Hyunjin","HAN","Felix","Seungmin","I.N"],
    ive:["YUJIN","GAEUL","REI","WONYOUNG","LIZ","LEESEO"],
    enhypen:["JUNGWON","HEESEUNG","JAY","JAKE","SUNGHOON","SUNOO","NI-KI"],
    txt:["SOOBIN","YEONJUN","BEOMGYU","TAEHYUN","HUENINGKAI"],
    newjeans:["MINJI","HANNI","DANIELLE","HAERIN","HYEIN"],
    lesserafim:["SAKURA","CHAEWON","YUNJIN","KAZUHA","EUNCHAE"],
    illit:["YUNAH","MINJU","MOKA","WONHEE","IROHA"],
    riize:["SHOTARO","EUNSEOK","SUNGCHAN","WONBIN","SOHEE","ANTON"],
    redvelvet:["IRENE","SEULGI","WENDY","JOY","YERI"],
    itzy:["YEJI","LIA","RYUJIN","CHAERYEONG","YUNA"],
    gidle:["MIYEON","MINNIE","SOYEON","YUQI","SHUHUA"],
    zerobaseone:["HANBIN","JIWOONG","ZHANG HAO","MATTHEW","TAERAE","RICKY","GYUVIN","GUNWOOK","YUJIN"],
    ateez:["HONGJOONG","SEONGHWA","YUNHO","YEOSANG","SAN","MINGI","WOOYOUNG","JONGHO"],
    nct:["TAEYONG","JOHNNY","TAEIL","YUTA","DOYOUNG","JAEHYUN","JUNGWOO","MARK","HAECHAN"],
    exo:["XIUMIN","SUHO","LAY","BAEKHYUN","CHEN","CHANYEOL","D.O.","KAI","SEHUN"],
    andteam:["K","FUMA","NICHOLAS","EJ","YUMA","JO","HARUA","TAKI","MAKI"]
  };
  var LAYOUTS = {bts:"blob",aespa:"sharp",seventeen:"diamond",blackpink:"noir",twice:"pop",straykids:"slash",ive:"elegant",enhypen:"darkmoon",txt:"dream",newjeans:"y2k",lesserafim:"mono",illit:"candy",riize:"fresh",nct:"neon",exo:"silver",redvelvet:"velvet",itzy:"midzy",gidle:"crown",zerobaseone:"bloom",ateez:"pirate",andteam:"fresh"};
  // メンバー写真検索用グループ名（短いメンバー名でも本人に当たるよう必ず付ける）
  var GROUP_SEARCH = {bts:"BTS",aespa:"aespa",seventeen:"SEVENTEEN",blackpink:"BLACKPINK",twice:"TWICE",straykids:"Stray Kids",ive:"IVE",enhypen:"ENHYPEN",txt:"TXT",newjeans:"NewJeans",lesserafim:"LE SSERAFIM",illit:"ILLIT",riize:"RIIZE",redvelvet:"Red Velvet",itzy:"ITZY",gidle:"(G)I-DLE",zerobaseone:"ZEROBASEONE",ateez:"ATEEZ",nct:"NCT",exo:"EXO",andteam:"&TEAM HYBE"};

  // ===== ソロメンバー判定 =====
  // グループ名そのものではなく、所属グループのメンバー1人を選んだ場合を判定する。
  // テーマ（所属グループの色・レイアウト）はそのまま、写真はその人だけにするため。
  var SOLO_ALIASES = {
    bts:{"RM":["kim namjoon","namjoon","ナムジュン","김남준"],"JIN":["kim seokjin","seokjin","ジン","김석진","진"],"SUGA":["min yoongi","yoongi","agust d","シュガ","민윤기","슈가"],"J-HOPE":["jhope","jung hoseok","hoseok","ジェイホープ","ホビ","정호석","제이홉"],"JIMIN":["park jimin","ジミン","박지민","지민"],"V":["kim taehyung","taehyung","テテ","テヒョン","김태형","뷔"],"JUNGKOOK":["jung kook","jeon jungkook","jeon jung kook","ジョングク","グク","전정국","정국"]},
    aespa:{"KARINA":["yu jimin","カリナ","카리나"],"GISELLE":["ジゼル","지젤"],"WINTER":["kim minjeong","ウィンター","윈터"],"NINGNING":["ニンニン","닝닝"]},
    seventeen:{"S.COUPS":["choi seungcheol","seungcheol","エスクプス"],"JEONGHAN":["yoon jeonghan","ジョンハン"],"JOSHUA":["hong jisoo","ジョシュア"],"JUN":["wen junhui","junhui","ジュン","ミンジュン"],"HOSHI":["kwon soonyoung","soonyoung","ホシ"],"WONWOO":["jeon wonwoo","ウォヌ"],"WOOZI":["lee jihoon","jihoon","ウジ"],"THE 8":["the8","xu minghao","minghao","ミンハオ"],"MINGYU":["kim mingyu","ミンギュ"],"DK":["dokyeom","lee seokmin","seokmin","ドギョム"],"SEUNGKWAN":["boo seungkwan","スングァン"],"VERNON":["chwe hansol","hansol","バーノン"],"DINO":["lee chan","ディノ"]},
    blackpink:{"JISOO":["kim jisoo","ジス"],"JENNIE":["jennie kim","kim jennie","ジェニ"],"ROSÉ":["rose","roseanne park","park chaeyoung","ロゼ"],"LISA":["lalisa","lisa manoban","リサ"]},
    twice:{"NAYEON":["im nayeon","ナヨン"],"JEONGYEON":["yoo jeongyeon","ジョンヨン"],"MOMO":["hirai momo","モモ"],"SANA":["minatozaki sana","サナ"],"JIHYO":["park jihyo","ジヒョ"],"MINA":["myoi mina","ミナ"],"DAHYUN":["kim dahyun","ダヒョン"],"CHAEYOUNG":["son chaeyoung","チェヨン"],"TZUYU":["chou tzuyu","ツウィ"]},
    straykids:{"Bang Chan":["christopher bang","バンチャン"],"Lee Know":["lee minho","minho","リノ"],"Changbin":["seo changbin","チャンビン"],"Hyunjin":["hwang hyunjin","ヒョンジン"],"HAN":["han jisung","jisung","ハン"],"Felix":["lee felix","yongbok","フィリックス"],"Seungmin":["kim seungmin","スンミン"],"I.N":["yang jeongin","jeongin","アイエン"]},
    ive:{"YUJIN":["an yujin","ユジン"],"GAEUL":["kim gaeul","ガウル"],"REI":["naoi rei","レイ"],"WONYOUNG":["jang wonyoung","ウォニョン"],"LIZ":["kim jiwon","リズ"],"LEESEO":["lee hyunseo","イソ"]},
    enhypen:{"JUNGWON":["yang jungwon","ジョンウォン"],"HEESEUNG":["lee heeseung","ヒスン"],"JAY":["park jongseong","jongseong","ジェイ"],"JAKE":["sim jaeyun","jaeyun","ジェイク"],"SUNGHOON":["park sunghoon","ソンフン"],"SUNOO":["kim sunoo","ソヌ"],"NI-KI":["nishimura riki","riki","ニキ"]},
    txt:{"SOOBIN":["choi soobin","スビン"],"YEONJUN":["choi yeonjun","ヨンジュン"],"BEOMGYU":["choi beomgyu","ボムギュ"],"TAEHYUN":["kang taehyun","テヒョン"],"HUENINGKAI":["huening kai","ヒュニンカイ"]},
    newjeans:{"MINJI":["kim minji","ミンジ"],"HANNI":["pham hanni","ハニ"],"DANIELLE":["danielle marsh","mo jihye","ダニエル"],"HAERIN":["kang haerin","ヘリン"],"HYEIN":["lee hyein","ヘイン"]},
    lesserafim:{"SAKURA":["miyawaki sakura","サクラ"],"CHAEWON":["kim chaewon","チェウォン"],"YUNJIN":["huh yunjin","jennifer huh","ユンジン"],"KAZUHA":["nakamura kazuha","カズハ"],"EUNCHAE":["hong eunchae","ウンチェ"]},
    illit:{"YUNAH":["noh yunah","ユナ"],"MINJU":["park minju","ミンジュ"],"MOKA":["sakai moka","モカ"],"WONHEE":["lee wonhee","ウォンヒ"],"IROHA":["hokazono iroha","イロハ"]},
    riize:{"SHOTARO":["osaki shotaro","ショウタロウ"],"EUNSEOK":["song eunseok","ウンソク"],"SUNGCHAN":["jung sungchan","ソンチャン"],"WONBIN":["park wonbin","ウォンビン"],"SOHEE":["lee sohee","ソヒ"],"ANTON":["anton lee","lee chanyoung","アントン"]},
    redvelvet:{"IRENE":["bae joohyun","joohyun","アイリーン"],"SEULGI":["kang seulgi","スルギ"],"WENDY":["son seungwan","seungwan","ウェンディ"],"JOY":["park sooyoung","sooyoung","ジョイ"],"YERI":["kim yerim","yerim","イェリ"]},
    itzy:{"YEJI":["hwang yeji","イェジ"],"LIA":["choi jisu","jisu","リア"],"RYUJIN":["shin ryujin","リュジン"],"CHAERYEONG":["lee chaeryeong","チェリョン"],"YUNA":["shin yuna","ユナ"]},
    gidle:{"MIYEON":["cho miyeon","ミヨン"],"MINNIE":["nicha yontararak","ミンニ"],"SOYEON":["jeon soyeon","ソヨン"],"YUQI":["song yuqi","ウギ"],"SHUHUA":["yeh shuhua","シュファ"]},
    zerobaseone:{"HANBIN":["sung hanbin","ハンビン"],"JIWOONG":["kim jiwoong","ジウン"],"ZHANG HAO":["ジャンハオ"],"MATTHEW":["seok matthew","マシュー"],"TAERAE":["kim taerae","テレ"],"RICKY":["shen ricky","リッキー"],"GYUVIN":["kim gyuvin","ギュビン"],"GUNWOOK":["park gunwook","ゴヌク"],"YUJIN":["han yujin","ユジン"]},
    ateez:{"HONGJOONG":["kim hongjoong","ホンジュン"],"SEONGHWA":["park seonghwa","ソンファ"],"YUNHO":["jeong yunho","ユンホ"],"YEOSANG":["kang yeosang","ヨサン"],"SAN":["choi san","サン"],"MINGI":["song mingi","ミンギ"],"WOOYOUNG":["jung wooyoung","ウヨン"],"JONGHO":["choi jongho","ジョンホ"]},
    nct:{"TAEYONG":["lee taeyong","テヨン"],"JOHNNY":["johnny suh","seo youngho","ジャニー"],"TAEIL":["moon taeil","テイル"],"YUTA":["nakamoto yuta","ユウタ"],"DOYOUNG":["kim doyoung","ドヨン"],"JAEHYUN":["jeong jaehyun","ジェヒョン"],"JUNGWOO":["kim jungwoo","ジョンウ"],"MARK":["mark lee","マーク"],"HAECHAN":["lee haechan","lee donghyuck","donghyuck","ヘチャン"]},
    exo:{"XIUMIN":["kim minseok","minseok","シウミン"],"SUHO":["kim junmyeon","junmyeon","スホ"],"LAY":["zhang yixing","yixing","レイ"],"BAEKHYUN":["byun baekhyun","ベッキョン"],"CHEN":["kim jongdae","jongdae","チェン"],"CHANYEOL":["park chanyeol","チャニョル"],"D.O.":["do kyungsoo","kyungsoo","ギョンス"],"KAI":["kim jongin","jongin","カイ"],"SEHUN":["oh sehun","セフン"]},
    andteam:{"K":["koga yudai","ケイ","케이"],"FUMA":["murata fuma","フウマ","후마"],"NICHOLAS":["wang yixiang","ニコラス","니콜라스"],"EJ":["byun euijoo","euijoo","ウィジュ","의주"],"YUMA":["nakakita yuma","ユウマ","유마"],"JO":["asakura jo","ジョウ","조"],"HARUA":["shigeta harua","ハルア","하루아"],"TAKI":["takayama riki","タキ","타키"],"MAKI":["hirota riki","マキ","마키"]}
  };
  function normArtistName(x){
    var s = String(x || "").toLowerCase().normalize("NFD");
    var out = "";
    for(var i=0;i<s.length;i++){
      var c = s.charCodeAt(i);
      if((c>=97 && c<=122) || (c>=48 && c<=57) || c>=0x3040) out += s.charAt(i);
    }
    return out;
  }
  function soloMemberFor(name, themeKey){
    var tk = themeKey || themeFor(name);
    if(!tk || !MEMBERS[tk]) return "";
    var n = normArtistName(name);
    if(!n) return "";
    var groupNorms = [normArtistName(GROUP_SEARCH[tk] || ""), normArtistName(tk)];
    // グループ名そのもの（BTS / aespa等）はソロではない
    if(groupNorms.indexOf(n) !== -1) return "";
    var found = "";
    MEMBERS[tk].forEach(function(mn){
      var aliases = [mn].concat((SOLO_ALIASES[tk] && SOLO_ALIASES[tk][mn]) || []);
      aliases.forEach(function(al){
        var a = normArtistName(al);
        if(!a) return;
        if(n === a) found = mn;
        // "BTS JUNGKOOK" / "Jung Kook (BTS)" のようなグループ名付き表記
        groupNorms.forEach(function(g){
          if(g && (n === g + a || n === a + g)) found = mn;
        });
      });
    });
    return found;
  }
  // ソロ写真の厳格化（2026-12-20）: 以前はソロ表示でもグループの固定並びや
  // 共用プールをフォールバックしていたため、ソロ用固定に他メンバー・集合写真が
  // 混ざっている可能性がある。ソロ用固定だけ一度消して、そのメンバーだけの
  // 写真で選び直して固定し直す。グループ側の固定・メンバー固定は消さない。
  try {
    if(!storeGet("krt_photo_solo_only_20261220f")){
      var __soloDel = [];
      for(var __si = 0; __si < localStorage.length; __si++){
        var __sk = localStorage.key(__si);
        if(!__sk || __sk.indexOf("_bts") !== -1) continue; // BTS固定は絶対に消さない
        if(__sk.indexOf("krt_photo_fixed_candid_") === 0
          && __sk.split("_").length > 5) __soloDel.push(__sk);
        else if(__sk.indexOf("_solo_") !== -1
          && (__sk.indexOf("krt_photo_fixed_slot_") === 0
            || __sk.indexOf("krt_photo_fixed_first_") === 0
            || __sk.indexOf("krt_photo_fixed_cover_") === 0
            || __sk.indexOf("krt_photo_fixed_avatar_") === 0
            || __sk.indexOf("krt_photo_fixed_id_") === 0)) __soloDel.push(__sk);
      }
      if(typeof oshiList !== "undefined" && oshiList){
        oshiList.forEach(function(a){
          var tk0 = "";
          try { tk0 = themeFor(a.name); } catch(e){}
          if(tk0 && tk0 !== "bts" && soloMemberFor(a.name, tk0)){
            __soloDel.push("krt_photo_fixed_oshi_" + String(a.id));
            __soloDel.push("krt_photo_fixed_switch_" + String(a.id));
            __soloDel.push("krt_photo_fixed_search_" + String(a.id));
          }
        });
      }
      __soloDel.forEach(function(k){ try { localStorage.removeItem(k); } catch(e){} });
      storeSet("krt_photo_solo_only_20261220f", "1");
    }
  } catch(e){}
  var BDAY_PREFIX = {bts:"BTS",seventeen:"SEVENTEEN",aespa:"aespa",blackpink:"BLACKPINK",twice:"TWICE",straykids:"Stray Kids",ive:"IVE",enhypen:"ENHYPEN",txt:"TXT",newjeans:"NewJeans",lesserafim:"LE SSERAFIM",illit:"ILLIT",riize:"RIIZE",redvelvet:"Red Velvet",itzy:"ITZY",gidle:"(G)I-DLE",zerobaseone:"ZEROBASEONE",ateez:"ATEEZ",nct:"NCT",exo:"EXO",andteam:"&TEAM"};
  function oshiBirthdays(){
    var main = mainOshi();
    if(!main || typeof BIRTHDAYS === "undefined") return [];
    var tkB = themeFor(main.name);
    var soloB = soloMemberFor(main.name, tkB);
    var prefix = BDAY_PREFIX[tkB];
    if(soloB && prefix) return BIRTHDAYS.filter(function(b){ return b[0].indexOf(prefix + " ") === 0 && b[0].slice(prefix.length + 1).toUpperCase() === soloB.toUpperCase(); });
    if(soloB) return BIRTHDAYS.filter(function(b){ return b[0].toUpperCase().indexOf(soloB.toUpperCase()) !== -1 && b[0].indexOf("デビュー") === -1; });
    if(prefix) return BIRTHDAYS.filter(function(b){ return b[0].indexOf(prefix + " ") === 0; });
    var n = main.name.toLowerCase();
    return BIRTHDAYS.filter(function(b){ return b[0].toLowerCase().indexOf(n) !== -1; });
  }
  var THEME_DEFAULT = {gb:"HELLO OSHI, I'M HERE",sticker:"cherish oshi ♡",sub:"you're beary special ♡ 推しとの毎日を、もっと楽しく",flowers:"✿ ✿ ✿ ✿ ✿",idSub:"OSHI LIFE 会員証 ✦"};
  function themeFor(name){
    var n = String(name || "").toLowerCase().trim();
    var tokens = n.split(/[^a-z0-9]+/).filter(Boolean);
    // 完全一致を先に見る（RYUJINがIVEのYUJINに吸われる等の誤判定防止）
    for(var key0 in THEMES){
      if(THEMES[key0].match.indexOf(n) !== -1) return key0;
    }
    // 部分一致は最長マッチを優先する（"ZEROBASEONE YUJIN"がIVEのYUJINに、
    // "ITZY RYUJIN"がYUJIN部分一致に吸われて別グループ扱いになるのを防ぐ）
    var bestKey = "", bestLen = 0;
    for(var key in THEMES){
      var list = THEMES[key].match;
      for(var i=0;i<list.length;i++){
        var m = list[i];
        var hit = false;
        if(/^[a-z0-9 .()-]+$/.test(m) && m.length <= 4){
          hit = tokens.indexOf(m.replace(/[^a-z0-9]/g,"")) !== -1;
        } else hit = n.indexOf(m) !== -1;
        if(hit && m.length > bestLen){ bestLen = m.length; bestKey = key; }
      }
    }
    return bestKey;
  }

  // ===== アーティスト詳細テーマシステム =====
  // [layout, font, radius, cardStyle, pattern, bgSurface, bgCard, ink]
  var artistThemes = {
    bts:["minimal_stage","serif","8px","glass","noise","#1d0b38","rgba(59,27,110,.55)","#f3e8ff"],
    aespa:["y2k_cyber","mono","0px","flat","grid","#0b1026","#141a38","#e0e7ff"],
    seventeen:["zine_scrap","round","24px","shadow","dots","#fff5f9","#ffffff","#4a2b3d"],
    blackpink:["editorial","sans","0px","magazine","plain","#111111","#1c1c1c","#fdf2f8"],
    twice:["zine_scrap","round","24px","shadow","dots","#fff7ed","#ffffff","#5b2a1a"],
    straykids:["y2k_cyber","sans","0px","flat","grid","#101012","#1b1b1f","#fef2f2"],
    ive:["editorial","serif","0px","magazine","plain","#fdf6fa","#ffffff","#4a1633"],
    enhypen:["minimal_stage","serif","8px","glass","noise","#120e33","rgba(49,46,129,.5)","#eef2ff"],
    txt:["zine_scrap","round","24px","shadow","dots","#f0f9ff","#ffffff","#1e3a5f"],
    newjeans:["y2k_cyber","sans","8px","flat","grid","#eff6ff","#ffffff","#1e3a8a"],
    lesserafim:["editorial","sans","0px","magazine","plain","#f8fafc","#ffffff","#0f2a33"],
    illit:["zine_scrap","round","24px","shadow","dots","#fdf2f8","#ffffff","#5b2144"],
    riize:["y2k_cyber","sans","8px","flat","grid","#fffbeb","#ffffff","#5f3a08"],
    nct:["y2k_cyber","mono","0px","flat","grid","#06130a","#0d2416","#dcfce7"],
    exo:["minimal_stage","serif","8px","glass","noise","#141a22","rgba(71,85,105,.45)","#f1f5f9"],
    redvelvet:["editorial","serif","0px","magazine","dots","#fff5f6","#ffffff","#5f1220"],
    itzy:["y2k_cyber","sans","0px","flat","grid","#160a12","#24101d","#fdf2f8"],
    gidle:["editorial","serif","8px","magazine","plain","#faf7ff","#ffffff","#3b1d63"],
    zerobaseone:["zine_scrap","round","24px","shadow","dots","#f0f9ff","#ffffff","#0c3a57"],
    ateez:["minimal_stage","sans","8px","glass","noise","#17110a","rgba(120,72,20,.4)","#fffbeb"],
    andteam:["editorial","serif","8px","magazine","plain","#f4fbf9","#ffffff","#123b35"]
  };
  var THEME_FONTS = {
    serif:"Georgia,'Hiragino Mincho ProN','Yu Mincho',serif",
    sans:"'Helvetica Neue',Arial,'Hiragino Kaku Gothic ProN',sans-serif",
    mono:"ui-monospace,Menlo,Consolas,monospace",
    round:"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Hiragino Sans',sans-serif"
  };
  var THEME_PATTERNS = {
    plain:"none",
    dots:"radial-gradient(circle,rgba(127,127,127,.20) 1.4px,transparent 1.8px)",
    grid:"linear-gradient(rgba(127,127,127,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(127,127,127,.16) 1px,transparent 1px)",
    noise:"repeating-radial-gradient(circle at 17% 23%,rgba(255,255,255,.07) 0 1px,transparent 1px 3px),repeating-radial-gradient(circle at 73% 61%,rgba(0,0,0,.10) 0 1px,transparent 1px 4px)"
  };
  var THEME_PATTERN_SIZE = {plain:"auto",dots:"18px 18px",grid:"22px 22px",noise:"auto"};
  var THEME_CARD_STYLES = {
    flat:["1px solid var(--accent)","none","none"],
    shadow:["1px solid rgba(0,0,0,.06)","0 14px 30px rgba(0,0,0,.14)","none"],
    glass:["1px solid rgba(255,255,255,.28)","0 18px 40px rgba(0,0,0,.35)","blur(14px)"],
    magazine:["1px solid var(--accent)","6px 6px 0 var(--accent)","none"]
  };
  var THEME_LAYOUT_DEFAULTS = {
    editorial:["serif","0px","magazine","plain"],
    y2k_cyber:["mono","0px","flat","grid"],
    zine_scrap:["round","24px","shadow","dots"],
    minimal_stage:["serif","8px","glass","noise"]
  };
  // 未登録アーティスト用パレット [accent, surface, card, ink]
  var THEME_PALETTES = [
    ["#9333ea","#1d0b38","rgba(59,27,110,.55)","#f3e8ff"],
    ["#0891b2","#ecfeff","#ffffff","#083344"],
    ["#db2777","#fdf2f8","#ffffff","#500724"],
    ["#16a34a","#06130a","#0d2416","#dcfce7"],
    ["#f59e0b","#fffbeb","#ffffff","#451a03"],
    ["#4f46e5","#eef2ff","#ffffff","#1e1b4b"],
    ["#e11d48","#fff1f2","#ffffff","#4c0519"],
    ["#0f766e","#f0fdfa","#ffffff","#042f2e"]
  ];
  function artistHash(str){
    var h = 2166136261;
    str = String(str || "");
    for(var i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 16; h = Math.imul(h, 2246822519); h ^= h >>> 13;
    return h >>> 0;
  }
  function applyArtistTheme(main, key){
    var body = document.body;
    var detail = document.getElementById("oshiDetail");
    if(!main){
      body.removeAttribute("data-layout");
      if(detail){ detail.removeAttribute("data-theme"); detail.removeAttribute("data-layout"); }
      return "";
    }
    var preset = key ? artistThemes[key] : null;
    var layout, font, radius, cardStyle, pattern, surface, card, ink, accent;
    if(preset){
      layout = preset[0]; font = preset[1]; radius = preset[2]; cardStyle = preset[3];
      pattern = preset[4]; surface = preset[5]; card = preset[6]; ink = preset[7];
      accent = (THEMES[key] && THEMES[key].accent) || "#9333ea";
    } else {
      var h = artistHash(String(main.id) + ":" + String(main.name || ""));
      var layouts = ["editorial","y2k_cyber","zine_scrap","minimal_stage"];
      layout = layouts[h % 4];
      var d = THEME_LAYOUT_DEFAULTS[layout];
      font = d[0]; radius = d[1]; cardStyle = d[2]; pattern = d[3];
      var pal = THEME_PALETTES[(h >> 2) % THEME_PALETTES.length];
      accent = pal[0]; surface = pal[1]; card = pal[2]; ink = pal[3];
      // ホーム側の色変数も残らないようパレットで上書き
      body.style.setProperty("--t-accent", accent);
      body.style.setProperty("--t-accent2", accent);
      body.style.setProperty("--t-accent-soft", accent);
      body.style.setProperty("--t-accent2-soft", accent);
      body.style.setProperty("--t-soft-bg", surface);
      body.style.setProperty("--t-glow", "rgba(0,0,0,.25)");
      body.style.setProperty("--t-bg1", surface);
      body.style.setProperty("--t-bg2", surface);
      body.style.setProperty("--t-bg3", surface);
      body.style.setProperty("--t-gradbar", accent);
      body.style.setProperty("--t-poster", accent);
      body.style.setProperty("--t-poster-shadow", surface);
    }
    var themeName = key || ("custom-" + layout);
    body.setAttribute("data-theme", themeName);
    body.setAttribute("data-layout", layout);
    if(detail){
      detail.setAttribute("data-theme", themeName);
      detail.setAttribute("data-layout", layout);
    }
    var cs = THEME_CARD_STYLES[cardStyle] || THEME_CARD_STYLES.flat;
    var vars = {
      "--bg-surface":surface, "--bg-card":card, "--ink-primary":ink, "--accent":accent,
      "--font-display":THEME_FONTS[font] || THEME_FONTS.sans,
      "--radius-card":radius, "--card-style":cardStyle,
      "--bg-pattern":THEME_PATTERNS[pattern] || "none",
      "--card-border":cs[0], "--card-shadow":cs[1], "--card-backdrop":cs[2],
      "--stage-glow":accent
    };
    for(var v in vars) body.style.setProperty(v, vars[v]);
    if(detail) detail.style.backgroundSize = THEME_PATTERN_SIZE[pattern] || "auto";
    return layout;
  }
  function applyTheme(){
    var main = selectedOshi();
    var key = main ? themeFor(main.name) : "";
    var t = key ? THEMES[key] : null;
    var body = document.body;
    if(t){
      body.setAttribute("data-theme", key);
      body.setAttribute("data-home-layout", LAYOUTS[key] || "soft");
      var vars = {"--t-accent":t.accent,"--t-accent2":t.accent2,"--t-accent-soft":t.accentSoft,"--t-accent2-soft":t.accent2Soft,
        "--t-soft-bg":t.softBg,"--t-glow":t.glow,"--t-bg1":t.bg1,"--t-bg2":t.bg2,"--t-bg3":t.bg3,
        "--t-gradbar":t.gradbar,"--t-poster":t.poster,"--t-poster-shadow":t.posterShadow};
      for(var v in vars) body.style.setProperty(v, vars[v]);
      var shape = SHAPES[key] || SHAPES._soft;
      body.style.setProperty("--t-radius", shape[0]);
      body.style.setProperty("--t-ph-radius", shape[1]);
      body.style.setProperty("--t-font", shape[2]);
      body.style.setProperty("--t-ls", shape[3]);
      body.style.setProperty("--t-chip-radius", shape[4]);
    } else {
      body.removeAttribute("data-home-layout");
    }
    applyArtistTheme(main, key);
    document.body.classList.toggle("no-oshi", !main);
    var pt = $("posterTitle");
    if(pt) pt.textContent = main ? ("★" + main.name + "!♡") : "★OSHI LIFE!♡";
    var txt = t || THEME_DEFAULT;
    if($("gbTitle")) $("gbTitle").textContent = txt.gb;
    if($("coverSticker")) $("coverSticker").textContent = txt.sticker;
    if($("posterSub")) $("posterSub").textContent = txt.sub;
    if($("profFlowers")) $("profFlowers").textContent = txt.flowers;
    if(main && $("idSub")) $("idSub").textContent = txt.idSub;
    return key;
  }
  function renderOshiSwitch(){
    var box = $("oshiSwitch"); releasePhotosIn(box); box.innerHTML = "";
    var sorted = oshiList.slice().sort(function(a,b){
      return (String(b.id)===String(oshiMainId)?1:0) - (String(a.id)===String(oshiMainId)?1:0);
    });
    sorted.forEach(function(a){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "oshi-sw" + (String(a.id)===String(oshiMainId) ? " main" : "") + (String(a.id)===String(oshiCurrentId) ? " sel" : "");
      var img = document.createElement("img"); img.decoding = "async"; img.alt = a.name;
      // 切替アイコンはアー写。固定キャッシュはアー写が無い/読めない時の戻り先で、
      // 救済写真で上書きしないようキャッシュキーは付けない。
      img.__photoCacheKey = "";
      var switchFixed = readFixedPhotos(["krt_photo_fixed_switch_" + String(a.id)]);
      btn.appendChild(img);
      btn.appendChild(document.createTextNode(a.name));
      box.appendChild(btn);
      (function(artist, imgEl, fixed){
        var tkS = themeFor(artist.name);
        var soloS = (typeof soloMemberFor === "function") ? soloMemberFor(artist.name, tkS) : "";
        imgEl.__soloMember = soloS || "";
        imgEl.__personName = artist.name;
        imgEl.__personTheme = tkS || "";
        if(soloS) fixed = [];
        var groupS = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[tkS]) || artist.name;
        var rescueQ = soloS ? groupS + " " + soloS + " photo" : groupS + " photo";
        var paintIcon = function(pic){
          return paintArtistIcon(imgEl, pic, function(){
            if(imgEl.isConnected) applyPersonImgEl(imgEl, fixed[0] || "", artist.name, themeFor(artist.name), rescueQ);
          });
        };
        var iconPic = tkS === "bts" ? (frozenBtsArtistPic(artist) || hiRes(artist.picture)) : hiRes(artist.picture);
        if(tkS === "bts" && iconPic) markBtsFrozen(imgEl, iconPic);
        if(!paintIcon(iconPic)){
          if(fixed[0]) applyPersonImgEl(imgEl, fixed[0], artist.name, themeFor(artist.name), rescueQ);
          fetchArtistPicture(artist, homePhotoSeq).then(function(pic){
            if(pic && imgEl.isConnected) paintIcon(pic);
          });
        }
      })(a, img, switchFixed);
      if(String(a.id)===String(oshiCurrentId) || String(a.id)===String(oshiMainId)){
        var sm = document.createElement("small");
        sm.textContent = String(a.id)===String(oshiCurrentId) ? "選択中" : "メイン推し";
        btn.appendChild(sm);
      }
      // 押した瞬間からそのアーティストの写真を先読みし、切替表示を即時にする
      btn.addEventListener("pointerdown", function(){ preloadArtistPhotos(a, "high"); prefetchArtistPools([a]); }, { passive: true });
      btn.addEventListener("click", function(){ oshiCurrentId = String(a.id); saveOshi(); renderHome(); renderOshi(); });
    });
    var add = document.createElement("button");
    add.type = "button"; add.className = "oshi-sw";
    var plus = document.createElement("span"); plus.className = "oshi-add"; plus.textContent = "＋";
    add.appendChild(plus); add.appendChild(document.createTextNode("追加"));
    add.addEventListener("click", function(){ $("artistQuery").focus(); });
    box.appendChild(add);
  }
  var oshiSeq = 0;
  function renderOshi(){
    renderOshiSwitch();
    var a = currentOshi();
    $("oshiEmpty").classList.toggle("hidden", !!a);
    $("oshiDetail").classList.toggle("hidden", !a);
    if(!a) return;
    oshiCurrentId = String(a.id);
    var tkO = themeFor(a.name);
    var soloO = (typeof soloMemberFor === "function") ? soloMemberFor(a.name, tkO) : "";
    $("oshiImg").__soloMember = soloO || "";
    var groupO = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[tkO]) || a.name;
    $("oshiImg").__rescueQuery = soloO ? groupO + " " + soloO + " photo" : groupO + " photo";
    $("oshiImg").__photoCacheKey = "krt_photo_fixed_oshi_" + String(a.id);
    var oshiFixed = readFixedPhotos([$("oshiImg").__photoCacheKey]);
    // 固定写真が読めない/使えない時はアー写へ落として空枠にしない
    // （固定キャッシュ自体は上書きしない）。
    var oshiPics = [];
    if(tkO === "bts"){
      // BTS推しページ写真も固定絶対維持（固定があればそれだけ、無ければ固定アー写）
      var btsOshiPic = soloO ? (oshiFixed[0] || frozenBtsArtistPic(a) || hiRes(a.picture))
        : BTS_CANONICAL.artist;
      if(btsOshiPic) oshiPics = [btsOshiPic];
      $("oshiImg").__btsFrozenUrl = btsOshiPic || "";
    } else {
      $("oshiImg").__btsFrozenUrl = "";
      [oshiFixed[0] || "", a.picture || ""].forEach(function(u){
        var p = hiRes(u);
        if(p && oshiPics.indexOf(p) === -1) oshiPics.push(p);
      });
    }
    paintInterimPhoto($("oshiImg"), oshiPics[0] || "", a.name, themeFor(a.name), $("oshiImg").__rescueQuery);
    setImgWhenReady($("oshiImg"), oshiPics, homePhotoSeq, function(el, url){
      if(!storeGet(el.__photoCacheKey)){
        try { storeSet(el.__photoCacheKey, JSON.stringify([url])); } catch(e){}
      }
    }, null, a.name, themeFor(a.name));
    if(!hiRes(a.picture) && !(tkO === "bts" && !soloO)) (function(artist){
      fetchArtistPicture(artist, homePhotoSeq).then(function(pic){
        if(pic && currentOshi() && String(currentOshi().id) === String(artist.id)){
          if(themeFor(artist.name) === "bts") markBtsFrozen($("oshiImg"), pic);
          setImgWhenReady($("oshiImg"), pic, homePhotoSeq, null, null, artist.name, themeFor(artist.name));
        }
      });
    })(a);
    $("oshiName").textContent = a.name;
    $("oshiMeta").textContent = String(a.id)===String(oshiMainId) ? "メイン推し" : "登録中の推し";
    $("oshiMainBtn").style.display = String(a.id)===String(oshiMainId) ? "none" : "";
    ["oshiSecTracks","oshiSecAlbums","oshiSecMvs","oshiSecSchedule","oshiSecLinks","oshiSecPoll"].forEach(function(id){ $(id).classList.add("hidden"); });
    var seq = ++oshiSeq;
    $("oshiTracks").innerHTML = ""; releasePhotosIn($("oshiAlbums")); $("oshiAlbums").innerHTML = ""; $("oshiMvs").innerHTML = "";
    fetch("/api/artist?id=" + encodeURIComponent(a.id), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(data){
        if(seq !== oshiSeq || !data) return;
        (data.tracks || []).slice(0,5).forEach(function(r, idx){
          var row = document.createElement("div"); row.className = "mv-row";
          var no = document.createElement("span"); no.textContent = String(idx+1);
          var meta = document.createElement("div"); meta.style.flex = "1"; meta.textContent = r.trackName;
          var sm = document.createElement("small"); sm.textContent = r.artistName; meta.appendChild(sm);
          var btn = makePlayBtn("試聴", { title:r.trackName, artist:r.artistName, previewUrl:r.previewUrl, artworkUrl:r.artworkUrl100, startAt:0 }, 0);
          row.appendChild(no); row.appendChild(meta); row.appendChild(btn);
          $("oshiTracks").appendChild(row);
        });
        window.__oshiAlbums = data.albums || [];
        renderSchedule(a, "live");
        var links = $("oshiLinks"); links.innerHTML = "";
        var linkList = [
          ["YouTube公式", "https://www.youtube.com/results?search_query=" + encodeURIComponent(a.name + " official")],
          ["X（旧Twitter）公式検索", "https://x.com/search?q=" + encodeURIComponent(a.name + " 公式")],
          ["Instagram検索", "https://www.instagram.com/explore/search/keyword/?q=" + encodeURIComponent(a.name)],
          ["TikTok検索", "https://www.tiktok.com/search?q=" + encodeURIComponent(a.name)],
          ["Spotifyで聴く", "https://open.spotify.com/search/" + encodeURIComponent(a.name)],
          ["Apple Musicで聴く", "https://music.apple.com/jp/search?term=" + encodeURIComponent(a.name)]
        ];
        linkList.forEach(function(pair){
          var row = document.createElement("button"); row.type = "button"; row.className = "mv-row";
          row.textContent = pair[0];
          row.addEventListener("click", function(){ window.open(pair[1], "_blank"); });
          links.appendChild(row);
        });
        renderPoll(a, (data.tracks || []).slice(0,4).map(function(r){ return r.trackName; }));
        (data.albums || []).forEach(function(al){
          var item = document.createElement("button"); item.type = "button"; item.className = "album-item";
          item.style.background = "none"; item.style.border = "none"; item.style.cursor = "pointer"; item.style.padding = "0";
          item.addEventListener("click", function(){ openAlbum(a, al); });
          var img = document.createElement("img");
          img.alt = "";
          var tkA = themeFor(a.name);
          var soloA = (typeof soloMemberFor === "function") ? soloMemberFor(a.name, tkA) : "";
          img.__soloMember = soloA || "";
          img.__personName = a.name;
          img.__personTheme = tkA || "";
          img.__rescueQuery = soloA
            ? (((typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[tkA]) || a.name) + " " + soloA + " photo")
            : a.name + " " + al.title + " photo";
          var coverPic = deezerCoverPic(al.cover);
          if(coverPic && !photoInUse(coverPic, img)){
            paintPhotoDirect(img, coverPic);
            img.onerror = function(){
              var failedSrc = img.getAttribute("src") || coverPic;
              releasePhoto(img);
              img.removeAttribute("src");
              rescuePhotoImg(img, undefined, a.name, themeFor(a.name), [failedSrc]);
            };
          } else {
            rescuePhotoImg(img, undefined, a.name, themeFor(a.name), coverPic ? [coverPic] : []);
          }
          item.appendChild(img);
          item.appendChild(document.createTextNode(al.title));
          var sm = document.createElement("small"); sm.textContent = (al.date || "").slice(0,4); item.appendChild(sm);
          $("oshiAlbums").appendChild(item);
        });
      }).catch(function(){});
    loadMvs(a, a.name + " MV", seq);
  }




  function openAlbum(a, al){
    ["oshiSecTracks","oshiSecAlbums","oshiSecMvs","oshiSecSchedule","oshiSecLinks","oshiSecPoll"].forEach(function(id){ $(id).classList.add("hidden"); });
    var sec = $("oshiSecAlbums"); sec.classList.remove("hidden");
    var grid = $("oshiAlbums");
    grid.style.display = "block";
    releasePhotosIn(grid);
    grid.innerHTML = "";
    var back = document.createElement("button"); back.type = "button"; back.className = "chip";
    back.textContent = "← アルバム一覧に戻る";
    back.addEventListener("click", function(){ grid.style.display = ""; renderOshi(); $("oshiSecAlbums").classList.remove("hidden"); });
    grid.appendChild(back);
    var head = document.createElement("div"); head.className = "oshi-sec-title";
    head.textContent = al.title + "（" + (al.date || "") + "）";
    grid.appendChild(head);
    var list = document.createElement("div"); list.textContent = "読み込み中…";
    grid.appendChild(list);
    fetch("/api/album?id=" + encodeURIComponent(al.id), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(data){
        list.innerHTML = "";
        (data && data.tracks ? data.tracks : []).forEach(function(r, idx){
          var row = document.createElement("div"); row.className = "mv-row";
          var no = document.createElement("span"); no.textContent = String(idx+1);
          var meta = document.createElement("div"); meta.style.flex = "1"; meta.textContent = r.trackName;
          row.appendChild(no); row.appendChild(meta);
          if(r.previewUrl){
            row.appendChild(makePlayBtn("試聴", { title:r.trackName, artist:r.artistName, previewUrl:r.previewUrl, artworkUrl:al.cover, startAt:0 }, 0));
          }
          var mvBtn = document.createElement("button"); mvBtn.type = "button"; mvBtn.className = "chip";
          mvBtn.textContent = "MV";
          mvBtn.disabled = true;
          mvBtn.style.opacity = "0.4";
          fetch("/api/ytsearch?sort=relevance&q=" + encodeURIComponent(a.name + " " + r.trackName + " Official MV"), { headers: { "Accept": "application/json" } })
            .then(function(res){ return res.ok ? res.json() : null; })
            .then(function(d){
              var norm = function(t){ return String(t || "").toLowerCase().replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7a3]/g, ""); };
              var trackNorm = norm(r.trackName);
              var officialChannels = ["hybe labels", "bangtantv", "big hit", "sm entertainment", "jyp entertainment", "yg entertainment", "pledis", "starship", "cube entertainment", "source music", "ador", "belift", "kq entertainment", "ateez", "vevo", "official"];
              var match = (d && d.results ? d.results : []).find(function(v){
                var titleOk = norm(v.title).indexOf(trackNorm) !== -1;
                var lt = String(v.title || "").toLowerCase();
                var officialTitle = lt.indexOf("official mv") !== -1 || lt.indexOf("official m/v") !== -1 || lt.indexOf("official music video") !== -1;
                var ch = String(v.artist || "").toLowerCase();
                var officialChannel = officialChannels.some(function(c){ return ch.indexOf(c) !== -1; }) ||
                  ch.indexOf(a.name.toLowerCase()) !== -1;
                return titleOk && officialTitle && officialChannel;
              });
              if(match){
                mvBtn.disabled = false;
                mvBtn.style.opacity = "";
                mvBtn.addEventListener("click", function(){
                  window.open("https://www.youtube.com/watch?v=" + match.youtubeId, "_blank");
                });
              } else {
                mvBtn.textContent = "MVなし";
              }
            }).catch(function(){ mvBtn.textContent = "MVなし"; });
          row.appendChild(mvBtn);
          list.appendChild(row);
        });
        if(!list.children.length) list.textContent = "収録曲が取得できませんでした。";
      }).catch(function(){ list.textContent = "取得できませんでした。"; });
  }
  function loadMvs(a, query, seq){
    var box = $("oshiMvs"); box.innerHTML = "読み込み中…";
    fetch("/api/ytsearch?sort=relevance&q=" + encodeURIComponent(query), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(data){
        if(seq !== undefined && seq !== oshiSeq) return;
        box.innerHTML = "";
        var results = data && data.results ? data.results : [];
        var nameVariants = { "Jungkook": ["jung kook", "jungkook", "정국"], "V": ["v of bts", "뷔"], "Jimin": ["jimin", "지민"], "Jin": ["jin of bts", "진"], "SUGA": ["suga", "슈가"], "RM": ["rm of bts"], "j-hope": ["j-hope", "제이홉"] };
        var variants = nameVariants[a.name] || [a.name.toLowerCase()];
        var filtered = results.filter(function(r){
          var t = (r.title + " " + r.artist).toLowerCase();
          return variants.some(function(v){ return t.indexOf(v) !== -1; });
        });
        if(filtered.length >= 2) results = filtered;
        if(!results.length){ box.textContent = "見つかりませんでした。"; return; }
        results.slice(0,8).forEach(function(r){
          var row = document.createElement("button"); row.type = "button"; row.className = "mv-row";
          var img = document.createElement("img"); img.src = r.artworkUrl || ""; img.alt = "";
          var meta = document.createElement("div"); meta.textContent = r.title;
          var sm = document.createElement("small"); sm.textContent = r.artist; meta.appendChild(sm);
          row.appendChild(img); row.appendChild(meta);
          row.addEventListener("click", function(){
            window.open("https://www.youtube.com/watch?v=" + r.youtubeId, "_blank");
          });
          box.appendChild(row);
        });
      }).catch(function(){ box.textContent = "取得できませんでした。"; });
  }
  $("mvSearchBtn").addEventListener("click", function(){
    var a = currentOshi(); if(!a) return;
    var q = $("mvQuery").value.trim();
    loadMvs(a, q ? a.name + " " + q + " MV" : a.name + " MV");
  });
  $("mvQuery").addEventListener("keydown", function(e){
    if(e.key === "Enter") $("mvSearchBtn").click();
  });
  var schedMode = "live";
  function renderSchedule(a, mode){
    schedMode = mode;
    $("schedLiveBtn").setAttribute("aria-pressed", mode === "live" ? "true" : "false");
    $("schedAlbumBtn").setAttribute("aria-pressed", mode === "album" ? "true" : "false");
    var box = $("oshiSchedule"); box.innerHTML = "";
    if(mode === "album"){
      (window.__oshiAlbums || []).slice(0,8).forEach(function(al){
        var row = document.createElement("div"); row.className = "mv-row";
        var meta = document.createElement("div"); meta.style.flex = "1"; meta.textContent = al.title;
        var sm = document.createElement("small"); sm.textContent = "発売日 " + (al.date || ""); meta.appendChild(sm);
        row.appendChild(meta); box.appendChild(row);
      });
      if(!box.children.length) box.textContent = "アルバム情報が取得できませんでした。";
      return;
    }
    var tourData = {
      "BTS": [
        ["2026-12-17・19・20・22", "シンガポール"],
        ["2026-12-26・27・29", "ジャカルタ・ゲロラ・ブン・カルノ主競技場"],
        ["2027-02-10・12・13", "メルボルン・マーベル・スタジアム"],
        ["2027-02-20・21", "シドニー・アコー・スタジアム"],
        ["2027-03-04・06・07", "香港・カイタック・スタジアム"],
        ["2027-03-13・14・16", "ブラカン・フィリピン・スポーツ・スタジアム"],
        ["2027-03-27・28", "札幌"],
        ["2027-04-08・10・11・24・25・27・28", "東京 MUFG"]
      ]
    };
    var dates = tourData[a.name];
    if(dates){
      var title = document.createElement("div"); title.className = "oshi-sec-title";
      title.textContent = "次のツアー日程";
      box.appendChild(title);
      dates.forEach(function(d){
        var row = document.createElement("div"); row.className = "mv-row";
        var meta = document.createElement("div"); meta.style.flex = "1"; meta.textContent = d[1];
        var sm = document.createElement("small"); sm.textContent = d[0]; meta.appendChild(sm);
        row.appendChild(meta); box.appendChild(row);
      });
    } else {
      var msg = document.createElement("div");
      msg.textContent = "登録済みのツアー日程はまだありません。公式情報を確認してね。";
      box.appendChild(msg);
    }
    var link = document.createElement("button"); link.type = "button"; link.className = "mv-row";
    link.textContent = a.name + " 公式ツアー・チケット情報を検索";
    link.addEventListener("click", function(){
      window.open("https://www.google.com/search?q=" + encodeURIComponent(a.name + " ツアー 日程 公式"), "_blank");
    });
    box.appendChild(link);
  }
  $("schedLiveBtn").addEventListener("click", function(){ var a = currentOshi(); if(a) renderSchedule(a, "live"); });
  $("schedAlbumBtn").addEventListener("click", function(){ var a = currentOshi(); if(a) renderSchedule(a, "album"); });
  function renderPoll(a, choices){
    var box = $("oshiPoll"); box.innerHTML = "";
    if(!choices.length){ box.textContent = "曲情報が取得できませんでした。"; return; }
    var votedKey = "krt_poll_" + a.id;
    function draw(votes){
      box.innerHTML = "";
      var total = 0;
      choices.forEach(function(c){ total += votes[c] || 0; });
      choices.forEach(function(c){
        var pct = total ? Math.round((votes[c] || 0) / total * 100) : 0;
        var row = document.createElement("button"); row.type = "button"; row.className = "mv-row";
        var meta = document.createElement("div"); meta.style.flex = "1";
        meta.textContent = c + (storeGet(votedKey) ? "　" + pct + "%" : "");
        row.appendChild(meta);
        row.addEventListener("click", function(){
          if(storeGet(votedKey)) return;
          storeSet(votedKey, c);
          fetch("/api/poll?artist=" + encodeURIComponent(String(a.id)), {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ choice: c })
          }).then(function(res){ return res.ok ? res.json() : null; })
            .then(function(d){ draw(d && d.votes ? d.votes : votes); })
            .catch(function(){ draw(votes); });
        });
        box.appendChild(row);
      });
      var note = document.createElement("div"); note.className = "note";
      note.textContent = storeGet(votedKey) ? "投票済み・" + total + "票" : "タップで投票できます";
      box.appendChild(note);
      renderCustomPolls(a, box);
    }
    fetch("/api/poll?artist=" + encodeURIComponent(String(a.id)), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(d){ draw(d && d.votes ? d.votes : {}); })
      .catch(function(){ draw({}); });
  }

  function renderCustomPolls(a, box){
    fetch("/api/poll?artist=" + encodeURIComponent(String(a.id)), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(d){
        var customs = d && d.custom ? d.custom : [];
        customs.forEach(function(cp){
          var title = document.createElement("div"); title.className = "oshi-sec-title";
          title.textContent = cp.question;
          box.appendChild(title);
          var total = 0;
          cp.choices.forEach(function(c){ total += cp.votes[c] || 0; });
          var votedKey = "krt_poll_custom_" + cp.id;
          cp.choices.forEach(function(c){
            var pct = total ? Math.round((cp.votes[c] || 0) / total * 100) : 0;
            var row = document.createElement("button"); row.type = "button"; row.className = "mv-row";
            row.textContent = c + (storeGet(votedKey) ? "　" + pct + "%" : "");
            row.addEventListener("click", function(){
              if(storeGet(votedKey)) return;
              storeSet(votedKey, c);
              fetch("/api/poll?artist=" + encodeURIComponent(String(a.id)), {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ customId: cp.id, choice: c })
              }).then(function(){ renderOshi(); }).catch(function(){});
            });
            box.appendChild(row);
          });
        });
        var title2 = document.createElement("div"); title2.className = "oshi-sec-title";
        title2.textContent = "アンケートを作る";
        box.appendChild(title2);
        var qInput = document.createElement("input");
        qInput.type = "text"; qInput.maxLength = 60; qInput.placeholder = "質問（例：一番好きなMVは？）";
        box.appendChild(qInput);
        var cInputs = [];
        for(var i=0;i<3;i++){
          var ci = document.createElement("input");
          ci.type = "text"; ci.maxLength = 40; ci.placeholder = "選択肢" + (i+1) + (i===2 ? "（任意）" : "");
          ci.style.marginTop = "8px";
          box.appendChild(ci); cInputs.push(ci);
        }
        var createBtn = document.createElement("button");
        createBtn.type = "button"; createBtn.className = "btn"; createBtn.style.marginTop = "12px";
        createBtn.textContent = "アンケートを作成";
        createBtn.addEventListener("click", function(){
          var q = qInput.value.trim();
          var choices = cInputs.map(function(x){ return x.value.trim(); }).filter(Boolean);
          if(!q || choices.length < 2) return;
          fetch("/api/poll?artist=" + encodeURIComponent(String(a.id)), {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ create: { question: q, choices: choices } })
          }).then(function(){ renderOshi(); }).catch(function(){});
        });
        box.appendChild(createBtn);
      }).catch(function(){});
  }
  function searchArtist(){
    var q = $("artistQuery").value.trim(); if(!q) return;
    var box = $("artistResults"); releasePhotosIn(box); box.innerHTML = "検索中…";
    fetch("/api/artistsearch?q=" + encodeURIComponent(q), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : fetch("/api/artistsearch?q=" + encodeURIComponent(q)).then(function(r2){ return r2.ok ? r2.json() : null; }); })
      .then(function(data){
        releasePhotosIn(box); box.innerHTML = "";
        var results = data && data.results ? data.results : [];
        if(!results.length){ box.textContent = "見つかりませんでした。英語名でも試してみてね。"; return; }
        results.forEach(function(r){
          var btn = document.createElement("button"); btn.type = "button"; btn.className = "artist-result";
          var img = document.createElement("img"); img.alt = r.name;
          // 検索結果のアイコンもアー写を即時表示する
          img.__photoCacheKey = "";
          var searchFixed = readFixedPhotos(["krt_photo_fixed_search_" + String(r.id)]);
          btn.appendChild(img); btn.appendChild(document.createTextNode(r.name));
          box.appendChild(btn);
          (function(result, imgEl, fixed){
            var tkR = themeFor(result.name);
            var soloR = (typeof soloMemberFor === "function") ? soloMemberFor(result.name, tkR) : "";
            imgEl.__soloMember = soloR || "";
            if(soloR) fixed = [];
            var groupR = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[tkR]) || result.name;
            var rescueQ = soloR ? groupR + " " + soloR + " photo" : groupR + " photo";
            var resultPic = tkR === "bts"
              ? (frozenBtsArtistPic(result, false) || hiRes(result.picture)) : result.picture;
            if(tkR === "bts" && resultPic) markBtsFrozen(imgEl, resultPic);
            if(!paintArtistIcon(imgEl, resultPic, function(){
              if(imgEl.isConnected) applyPersonImgEl(imgEl, fixed[0] || "", result.name, themeFor(result.name), rescueQ);
            })){
              applyPersonImgEl(imgEl, fixed[0] || "", result.name, themeFor(result.name), rescueQ);
            }
          })(r, img, searchFixed);
          btn.addEventListener("click", function(){
            var existing = oshiList.filter(function(x){ return String(x.id)===String(r.id); })[0];
            if(!existing) oshiList.push({ id:r.id, name:r.name, picture:hiRes(r.picture) });
            else if(hiRes(r.picture) && themeFor(existing.name) !== "bts") existing.picture = hiRes(r.picture); // BTSアー写は固定維持
            if(!oshiMainId) oshiMainId = String(r.id);
            oshiCurrentId = String(r.id);
            saveOshi(); releasePhotosIn(box); box.innerHTML = ""; $("artistQuery").value = "";
            renderHome(); renderOshi();
          });
        });
      }).catch(function(){ box.textContent = "検索できませんでした。"; });
  }
  $("artistSearchBtn").addEventListener("click", searchArtist);
  $("artistQuery").addEventListener("keydown", function(e){ if(e.key === "Enter") searchArtist(); });
  $("oshiMainBtn").addEventListener("click", function(){
    var a = currentOshi(); if(!a) return;
    oshiMainId = String(a.id); oshiCurrentId = String(a.id); saveOshi(); renderHome(); renderOshi();
  });
  $("oshiRemoveBtn").addEventListener("click", function(){
    var a = currentOshi(); if(!a) return;
    oshiList = oshiList.filter(function(x){ return String(x.id)!==String(a.id); });
    if(String(oshiMainId)===String(a.id)) oshiMainId = oshiList[0] ? String(oshiList[0].id) : "";
    oshiCurrentId = oshiMainId;
    saveOshi(); renderHome(); renderOshi();
  });

  function renderHome(){
    var photoSeq = ++homePhotoSeq;
    // 前アーティストの写真を残さず、今の推しのアー写/覚えている写真から始める
    normalizeOshi();
    var main = selectedOshi();
    var themeKey = main ? themeFor(main.name) : "";
    var soloMember = main ? soloMemberFor(main.name, themeKey) : "";
    var allMembers = MEMBERS[themeKey] || [];
    var members = soloMember ? [soloMember] : allMembers;
    var interimPic = main
      ? (themeKey === "bts" ? (frozenBtsArtistPic(main) || hiRes(main.picture)) : hiRes(main.picture))
      : "";
    var groupSearch0 = (typeof GROUP_SEARCH !== "undefined" && GROUP_SEARCH[themeKey]) || (main ? main.name : "");
    // 前回の所有権を全て解放してから、枠ごとに別々の写真で始める
    releasePhoto($("coverImg"));
    ["profAvatar","idImg","collageImg"].forEach(function(id){ releasePhoto($(id)); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-arch-img],[data-strip-img]"), function(el){
      releasePhoto(el);
    });
    releasePhotosIn($("memberRow"));
    // 推しページ側（切替アイコン・ヒーロー）が同じ写真を掴んでいると
    // ホームの固定写真が重複判定で弾かれるため、ホーム優先で解放する
    // （推しページは開いた時に別写真で描き直される）
    releasePhotosIn($("oshiSwitch"));
    if($("oshiSwitch")) $("oshiSwitch").innerHTML = "";
    releasePhoto($("oshiImg"));
    if($("oshiImg")){ $("oshiImg").removeAttribute("src"); $("oshiImg").__btsFrozenUrl = ""; }
    if($("coverImg")) $("coverImg").__btsFrozenUrl = "";
    // 仮写真は一切出さない（固定写真を重複判定で弾いて毎回変わる原因）。
    // assignHomePhotosが固定写真そのものを即座に表示する。
    var coverEl0 = $("coverImg");
    if(coverEl0) coverEl0.style.backgroundImage = "";
    ["profAvatar","idImg","collageImg"].forEach(function(id){
      var el0 = $(id);
      if(el0){ el0.__imgToken = (el0.__imgToken || 0) + 1; el0.removeAttribute("src");
        el0.__rescuing = false; el0.__rescueAttempts = 0; el0.__btsFrozenUrl = ""; }
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-arch-img],[data-strip-img]"), function(el){
      el.__imgToken = (el.__imgToken || 0) + 1;
      el.removeAttribute("src");
      el.__rescuing = false; el.__rescueAttempts = 0; el.__btsFrozenUrl = "";
    });
    // アーティストアイコンは切替の最初にアー写へ差し替える（即時切替）。
    // assignHomePhotos 側でも同じアー写を予約・表示するので重複しない。
    if(interimPic){
      if(themeKey === "bts") markBtsFrozen($("profAvatar"), interimPic);
      paintArtistIcon($("profAvatar"), interimPic, null);
    }
    $("memberRow").innerHTML = ""; $("badgeRow").innerHTML = "";
    var now = new Date();
    var months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
    $("todayPill").textContent = months[now.getMonth()] + ", " + now.getDate() + "TH";
    homeRenderedFor = main ? String(main.id) : "";
    preloadOshiPhotos();
    document.body.classList.toggle("no-oshi", !main);
    if(main){
      $("profName").textContent = main.name + " .";
      $("profHandle").textContent = "(my oshi)";
      $("profSub").textContent = (String(main.id)===String(oshiMainId) ? "メイン推し" : "選択中") + " ♡ 登録中 " + oshiList.length + "組";
      $("idName").textContent = main.name;
      $("idSub").textContent = "OSHI LIFE 会員証 ✦";
    } else {
      $("profName").textContent = "oshi life .";
      $("profHandle").textContent = "(k-pop)";
      $("profSub").textContent = "推し活ぜんぶ入り ✦ ファンメイド";
      $("idName").textContent = "まだ未登録";
      $("idSub").textContent = "推しを登録してね";
    }
    themeKey = applyTheme() || themeKey;
    if(main){
      $("collageSticker").textContent = main.name + " ★";
      var bdays = oshiBirthdays();
      var nextB = null;
      if(bdays.length && typeof daysUntil === "function"){
        nextB = bdays.map(function(b){ return {name:b[0],left:daysUntil(b[1],b[2])}; }).sort(function(a,b){ return a.left-b.left; })[0];
      }
      $("badgeRow").innerHTML = "";
      [[String(oshiList.length) + "組","登録中の推し"],
       [soloMember ? "1人" : (members.length ? members.length + "人" : main.name), soloMember ? "ソロ推し" : (members.length ? "メンバー" : "メイン推し")],
       [nextB ? "あと" + nextB.left + "日" : "—", nextB ? "次の誕生日" : "誕生日"]].forEach(function(pair){
        var d = document.createElement("div"); d.className = "badge";
        var bb = document.createElement("b"); bb.textContent = pair[0];
        var sm = document.createElement("small"); sm.textContent = pair[1];
        d.appendChild(bb); d.appendChild(sm); $("badgeRow").appendChild(d);
      });
      $("membersCard").style.display = members.length ? "" : "none";
      var mrow = $("memberRow"); mrow.innerHTML = "";
      var mcols = members.length <= 4 ? Math.max(members.length, 1)
        : members.length <= 6 ? members.length
        : members.length <= 8 ? 4 : 5;
      mrow.style.gridTemplateColumns = "repeat(" + mcols + ",1fr)";
      var archImgs = Array.prototype.slice.call(document.querySelectorAll("[data-arch-img]"));
      var stripImgs = Array.prototype.slice.call(document.querySelectorAll("[data-strip-img]"));
      var memberImgs = members.map(function(mname){
        var d = document.createElement("div"); d.className = "member";
        var im = document.createElement("img"); im.alt = mname;
        d.appendChild(im); d.appendChild(document.createTextNode(mname));
        mrow.appendChild(d);
        return im;
      });
      assignHomePhotos(main, themeKey, soloMember, members, memberImgs, archImgs, stripImgs, photoSeq);
      var subs = {oshi:main.name + "の人気曲・アルバム・MV","life:compat":(soloMember || !allMembers.length ? main.name + "との相性は？" : main.name + "の誰と相性いい？"),
        "life:trade":main.name + "のトレカ譲・求","life:gacha":"今日の" + main.name + "曲",
        "life:count":main.name + "の誕生日まで","life:checkin":main.name + "の現場で会おう",
        "life:cal":main.name + "の記念日と予定","life:goods":main.name + "グッズリスト",
        "life:vote":"今週のお題に投票","life:qbox":"同担に聞いてみよう",
        "life:korean":"現場・サイン会の一言","life:ticket":main.name + "公演の当選率","life:comeback":main.name + "の予定をJSTで","life:deadline":"入金し忘れ防止","life:collection":main.name + "トレカ所持・求め・譲り","life:log":main.name + "現場の思い出","life:since":main.name + "を好きになって何日","life:chant":main.name + "の掛け声練習","life:share":"SNS用画像を作る","life:letter":"韓国語で気持ちを伝えよう","life:godpart":main.name+"の神パート","life:versions":main.name+"のバージョン違い","life:lore":main.name+"の世界観マップ","life:money":"積立と支出を管理","life:packing":"現場の持ち物チェック","life:venue":"見え方・アクセスメモ"};
      Array.prototype.forEach.call(document.querySelectorAll("#archGrid .arch"), function(card){
        var sm = card.querySelector("small");
        var txt = subs[card.getAttribute("data-go")];
        if(sm && txt) sm.textContent = txt;
      });
    }
    if(typeof daysUntil === "function"){
      var soon = oshiBirthdays().map(function(b){ return {name:b[0],left:daysUntil(b[1],b[2]),m:b[1],d:b[2]}; })
        .sort(function(a,b){ return a.left-b.left; }).slice(0,3);
      $("noteBody").innerHTML = soon.length ? soon.map(function(b){
        return "♡ " + b.name + "（" + b.m + "/" + b.d + "）まで <b>あと" + b.left + "日</b>";
      }).join("<br>") : "登録した推しの誕生日データはまだないよ";
    }
  }
  function showHomeTab(tab){
    $("tabHome").classList.toggle("on", tab==="home");
    $("tabOshi").classList.toggle("on", tab==="oshi");
    $("tabLife").classList.toggle("on", tab==="life");
    $("homeScreen").classList.toggle("hidden", tab!=="home");
    $("oshiScreen").classList.toggle("hidden", tab!=="oshi");
    $("lifeScreen").classList.toggle("hidden", tab!=="life");
    if(tab==="home"){ var curHome = currentOshi(); if(homeRenderedFor !== (curHome ? String(curHome.id) : "")) renderHome(); }
    else if(tab==="oshi"){ applyTheme(); renderOshi(); }
    else if(tab==="life"){
      // アーティスト切替後は推し活タブも今のアーティストで描き直す
      // （前のアーティストの画像・内容を残さない）
      var curLife = currentOshi();
      var curLifeId = curLife ? String(curLife.id) : "";
      if(!lifeCur) openLife("compat");
      else if(lifeRenderedFor !== curLifeId) openLife(lifeCur);
    }
    window.scrollTo(0,0);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-oshi-menu]"), function(btn){
    btn.addEventListener("click", function(){
      var key = btn.getAttribute("data-oshi-menu");
      ["tracks","albums","mvs","schedule","links","poll"].forEach(function(k){
        var sec = $("oshiSec" + k.charAt(0).toUpperCase() + k.slice(1));
        if(k === key) sec.classList.toggle("hidden");
        else sec.classList.add("hidden");
      });
    });
  });
  $("tabHome").addEventListener("click", function(){ showHomeTab("home"); });
  $("tabOshi").addEventListener("click", function(){ showHomeTab("oshi"); });
  $("tabLife").addEventListener("click", function(){ showHomeTab("life"); });
  $("heroOshiBtn").addEventListener("click", function(){ showHomeTab("oshi"); $("artistQuery").focus(); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function(btn){
    btn.addEventListener("click", function(){
      var go = btn.getAttribute("data-go");
      if(go === "oshi"){ showHomeTab("oshi"); return; }
      showHomeTab("life");
      openLife(go.slice(5));
    });
  });

  // ---- 音楽検索（iTunes Search API / JSONP） ----
  var musicSeq = 0;
  function searchMusic(){
    var q = $("musicQuery").value.trim();
    var box = $("musicResults");
    if(!q) return;
    box.innerHTML = "";
    var loading = document.createElement("div");
    loading.className = "music-empty";
    loading.textContent = "検索中…";
    box.appendChild(loading);
    var seq = ++musicSeq;
    fetch("/api/music?term=" + encodeURIComponent(q), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .then(function(data){ if(seq === musicSeq) renderMusicResults(data); })
      .catch(function(){ if(seq === musicSeq) renderMusicResults(null); });
  }
  function renderMusicResults(data){
    var box = $("musicResults");
    box.innerHTML = "";
    var results = data && data.results ? data.results.filter(function(r){ return r.previewUrl; }) : [];
    if(!results.length){
      var empty = document.createElement("div");
      empty.className = "music-empty";
      empty.textContent = "見つかりませんでした。MVや未配信の曲は、下のYouTube検索から探せるよ。";
      box.appendChild(empty);
      return;
    }
    results.forEach(function(r){
      var track = {
        title: r.trackName || "",
        artist: r.artistName || "",
        previewUrl: r.previewUrl,
        artworkUrl: r.artworkUrl100 || "",
        startAt: 0
      };
      var item = document.createElement("div");
      item.className = "music-item";
      if(track.artworkUrl){
        var img = document.createElement("img");
        img.className = "track-art";
        img.src = track.artworkUrl;
        img.alt = "";
        item.appendChild(img);
      }
      var meta = document.createElement("div");
      meta.className = "track-meta";
      var t = document.createElement("div");
      t.className = "track-title";
      t.textContent = track.title;
      var a = document.createElement("div");
      a.className = "track-artist";
      a.textContent = track.artist;
      meta.appendChild(t);
      meta.appendChild(a);
      var btns = document.createElement("div");
      btns.className = "track-btns";
      var introBtn = makePlayBtn("前半", track, 0);
      var sabiBtn = makePlayBtn("後半", track, 15);
      introBtn.addEventListener("click", function(){
        track.startAt = 0;
        introBtn.classList.add("selected");
        sabiBtn.classList.remove("selected");
      });
      sabiBtn.addEventListener("click", function(){
        track.startAt = 15;
        sabiBtn.classList.add("selected");
        introBtn.classList.remove("selected");
      });
      btns.appendChild(introBtn);
      btns.appendChild(sabiBtn);
      meta.appendChild(btns);
      var acts = document.createElement("div");
      acts.className = "track-actions";
      [["＋神パートに追加", function(){ addGodpartFromTrack(track); }],
       ["＋掛け声を開く", function(){ openChantForTrack(track); }],
       ["＋今日の推し曲にする", function(){ setTodaySong(track); }]].forEach(function(pair){
        var ab = document.createElement("button");
        ab.type = "button";
        ab.textContent = pair[0];
        ab.addEventListener("click", pair[1]);
        acts.appendChild(ab);
      });
      meta.appendChild(acts);
      item.appendChild(meta);
      box.appendChild(item);
    });
  }
  function parseYoutubeId(text){
    var t = String(text || "").trim();
    if(/^[A-Za-z0-9_-]{11}$/.test(t)) return t;
    var markers = ["youtu.be/", "shorts/", "embed/", "live/", "v="];
    for(var i = 0; i < markers.length; i++){
      var idx = t.indexOf(markers[i]);
      if(idx >= 0){
        var cand = t.slice(idx + markers[i].length, idx + markers[i].length + 11);
        if(/^[A-Za-z0-9_-]{11}$/.test(cand)) return cand;
      }
    }
    return "";
  }
  function searchYoutube(){
    var q = $("ytQuery").value.trim();
    var box = $("ytResults");
    if(!q) return;
    box.innerHTML = "";
    var loading = document.createElement("div");
    loading.className = "music-empty";
    loading.textContent = "YouTubeで検索中…";
    box.appendChild(loading);
    fetch("/api/ytsearch?q=" + encodeURIComponent(q), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : null; })
      .catch(function(){ return null; })
      .then(function(data){
        box.innerHTML = "";
        var results = data && data.results ? data.results : [];
        if(!results.length){
          var empty = document.createElement("div");
          empty.className = "music-empty";
          empty.textContent = "見つかりませんでした。別の言葉で探してみてね。";
          box.appendChild(empty);
          return;
        }
        results.forEach(function(r){
          var item = document.createElement("div");
          item.className = "music-item";
          var img = document.createElement("img");
          img.className = "track-art";
          img.src = r.artworkUrl;
          img.alt = "";
          item.appendChild(img);
          var meta = document.createElement("div");
          meta.className = "track-meta";
          var t = document.createElement("div");
          t.className = "track-title";
          t.textContent = r.title;
          var a = document.createElement("div");
          a.className = "track-artist";
          a.textContent = r.artist;
          meta.appendChild(t);
          meta.appendChild(a);
          var btns = document.createElement("div");
          btns.className = "track-btns";
          var playBtn = document.createElement("button");
          playBtn.type = "button";
          playBtn.textContent = "ここで見る";
          playBtn.addEventListener("click", function(){
            if(item.querySelector("iframe")) return;
            var frame = document.createElement("iframe");
            frame.className = "track-yt";
            frame.src = "https://www.youtube-nocookie.com/embed/" + r.youtubeId + "?autoplay=1";
            frame.setAttribute("allow", "accelerometer; autoplay; encrypted-media; picture-in-picture");
            frame.setAttribute("allowfullscreen", "");
            item.appendChild(frame);
          });
          btns.appendChild(playBtn);
          meta.appendChild(btns);
          item.appendChild(meta);
          box.appendChild(item);
        });
      });
  }
  $("ytSearchBtn").addEventListener("click", searchYoutube);
  $("ytQuery").addEventListener("keydown", function(ev){
    if(ev.key === "Enter" && !ev.isComposing){ ev.preventDefault(); searchYoutube(); }
  });
  $("homeMusicBtn").addEventListener("click", function(){
    $("musicModal").classList.remove("hidden");
    $("musicQuery").focus();
  });
  $("musicClose").addEventListener("click", function(){
    $("musicModal").classList.add("hidden");
  });
  $("musicSearchBtn").addEventListener("click", searchMusic);
  $("musicQuery").addEventListener("keydown", function(ev){
    if(ev.key === "Enter" && !ev.isComposing){
      ev.preventDefault();
      searchMusic();
    }
  });

  // ===== 推し活メニュー =====
  var NL = String.fromCharCode(10);
  function esc(s){ var d=document.createElement("div"); d.textContent=String(s==null?"":s); return d.innerHTML; }
  function lifeToken(){ var t=storeGet("krt_life_token"); if(!t){ t="t"+Date.now().toString(36)+Math.random().toString(36).slice(2,10); storeSet("krt_life_token",t); } return t; }
  function boardGet(type){ return fetch("/api/board?type="+type+"&token="+encodeURIComponent(lifeToken())).then(function(r){return r.json();}).catch(function(){return {items:[]};}); }
  function boardPost(type,data){ data.type=type; data.token=lifeToken(); return fetch("/api/board",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(function(r){return r.json();}); }
  function boardDel(id){ return fetch("/api/board",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({del:id,token:lifeToken()})}).then(function(r){return r.json();}); }
  var LIFE_MENU=[["compat","✦","推し相性診断"],["count","✦","カウントダウン"],["trade","✦","トレカ交換"],["gacha","♪","今日の推し曲"],["checkin","✦","現場チェックイン"],["cal","✦","推し活カレンダー"],["goods","✦","欲しいもの"],["vote","✦","投票ランキング"],["qbox","✦","匿名質問箱"],["korean","✦","韓国語フレーズ"],["ticket","✦","当落報告"],["comeback","✦","カムバカレンダー"],["deadline","✦","締切リマインダー"],["collection","✦","所持チェック"],["log","✦","参戦ログ"],["since","♡","推し歴・年表"],["chant","♪","掛け声練習"],["share","✦","シェア画像"],["letter","✎","ファンレター帳"],["godpart","▶","神パート帳"],["versions","✦","バージョン比較"],["lore","✦","世界観マップ"],["money","✦","推し活家計簿"],["packing","✦","持ち物リスト"],["venue","✦","会場メモ"]];
  var lifeCur="";
  var lifeRenderedFor="__none__";
  LIFE_MENU.forEach(function(m){
    var b=document.createElement("button"); b.type="button"; b.className="life-btn"; b.setAttribute("data-life",m[0]);
    b.innerHTML="<span class='ic'>"+m[1]+"</span>"+m[2];
    b.addEventListener("click",function(){ openLife(m[0]); });
    $("lifeMenu").appendChild(b);
  });
  function openLife(key){
    lifeCur=key;
    var curLifeArtist = (typeof currentOshi === "function") ? currentOshi() : null;
    lifeRenderedFor = curLifeArtist ? String(curLifeArtist.id) : "";
    Array.prototype.forEach.call(document.querySelectorAll("[data-life]"),function(b){ b.classList.toggle("on",b.getAttribute("data-life")===key); });
    ({compat:lifeCompat,count:lifeCount,trade:lifeTrade,gacha:lifeGacha,checkin:lifeCheckin,cal:lifeCal,goods:lifeGoods,vote:lifeVote,qbox:lifeQbox,korean:lifeKorean,ticket:lifeTicket,comeback:lifeComeback,deadline:lifeDeadline,collection:lifeCollection,log:lifeLog,since:lifeSince,chant:lifeChant,share:lifeShare,letter:lifeLetter,godpart:lifeGodpart,versions:lifeVersions,lore:lifeLore,money:lifeMoney,packing:lifePacking,venue:lifeVenue}[key]||function(){})();
    renderLifeCatTabs(key);
  }
  function lifeTitle(t,sub){ return "<div class='oshi-sec-title'>"+t+"</div>"+(sub?"<div class='life-meta' style='margin-bottom:10px'>"+sub+"</div>":""); }

  // 1. 相性診断
  // グループ選択時: 全メンバーとの相性を出してランキング表示。
  // ソロ選択時: その人との相性%と理由を表示。写真には一切触らない。
  var COMPAT_DIMS=[
    ["元気","一緒に盛り上がれるテンション","現場でも日常でも、明るいエネルギーで引っ張ってくれる"],
    ["癒し","落ち着いて寄り添える空気","無理しなくていい、ほっとできる距離感"],
    ["カリスマ","ステージで惹かれる強さ","パフォーマンスの迫力に目が離せなくなる"],
    ["愛嬌","笑顔でほっとできる可愛さ","素の笑顔や可愛い仕草に癒される"],
    ["センス","曲や世界観を深く楽しめる感性","音楽や表現のこだわりに共感できる"],
    ["しっかり","計画して推し活を進める安定感","締切や予定をきちんと押さえて楽しめる"]
  ];
  var COMPAT_Q=[
    ["休日はどう過ごしたい？",[["外で思いっきり遊ぶ",[3,0,1,2,0,0]],["家でまったり動画三昧",[0,3,0,1,2,0]],["予定を立ててカフェや聖地巡り",[1,1,0,1,1,3]]]],
    ["推しの曲、どんな気分で聴く？",[["爽やかで元気が出る曲",[3,1,0,2,0,0]],["夜にじっくり浸れる曲",[0,3,1,0,3,0]],["強くてかっこいい曲",[2,0,3,0,1,0]]]],
    ["推しのいちばん好きなところは？",[["笑顔と愛嬌",[2,2,0,3,0,0]],["ステージのカリスマ",[1,0,3,0,1,1]],["歌声・表現のセンス",[0,2,1,0,3,1]]]],
    ["現場に行くなら？",[["全力で叫んで盛り上がる",[3,0,2,1,0,0]],["静かに見守って浸る",[0,3,1,1,2,0]],["友達と計画して参戦",[2,1,0,1,0,3]]]],
    ["自分の性格に近いのは？",[["明るいムードメーカー",[3,0,1,2,0,0]],["穏やかな聞き役",[0,3,0,2,1,1]],["こだわり派の職人タイプ",[0,1,1,0,3,2]]]],
    ["グッズの買い方は？",[["可愛い系を集める",[1,1,0,3,1,0]],["クールなデザイン重視",[0,0,3,0,2,1]],["厳選して実用性も大事",[0,1,1,0,1,3]]]],
    ["推しにどう励まされたい？",[["笑わせて元気にしてほしい",[3,1,0,2,0,0]],["そっと寄り添ってほしい",[0,3,0,2,1,0]],["背中を押してほしい",[2,0,2,0,0,2]]]],
    ["理想の推し活は？",[["毎日ワイワイ楽しむ",[3,0,1,2,0,0]],["自分のペースで癒される",[0,3,0,1,2,0]],["記録・考察して深掘り",[0,0,1,0,3,3]]]]
  ];
  function compatHash(str){
    var h=2166136261;
    for(var i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); }
    return h>>>0;
  }
  var COMPAT_FIXED={bts:{"RM":[1,2,2,1,3,3],"JIN":[2,2,1,3,1,3],"SUGA":[0,2,2,1,3,2],"J-HOPE":[3,2,2,2,2,1],"JIMIN":[2,3,2,3,1,1],"V":[1,3,2,2,3,1],"JUNGKOOK":[3,1,3,2,2,1]}};
  function compatProfile(key,tk,mn){
    var fixed=tk&&mn&&COMPAT_FIXED[tk]&&COMPAT_FIXED[tk][mn];
    if(fixed){
      var fsum=fixed.reduce(function(a,v){return a+v;},0)||1;
      return fixed.map(function(v){ return v*12/fsum; });
    }
    var seed=compatHash(key)||1;
    var vals=[];
    for(var d=0;d<COMPAT_DIMS.length;d++){
      seed=(Math.imul(seed,1103515245)+12345)>>>0;
      vals.push(seed%4);
    }
    vals[seed%COMPAT_DIMS.length]+=2;
    vals[Math.floor(seed/7)%COMPAT_DIMS.length]+=1;
    var sum=vals.reduce(function(a,v){return a+v;},0)||1;
    return vals.map(function(v){ return v*12/sum; });
  }
  function compatScore(user,prof){
    var dot=0,sumU=0;
    for(var d=0;d<COMPAT_DIMS.length;d++){ dot+=user[d]*prof[d]; sumU+=user[d]; }
    var ratio=sumU?dot/(2*sumU):1;
    var pct=Math.round(82+(ratio-1)*70);
    return Math.max(64,Math.min(99,pct));
  }
  function compatTopDims(user,prof,n){
    return COMPAT_DIMS.map(function(dim,d){ return {d:d,name:dim[0],match:dim[1],desc:dim[2],v:user[d]*prof[d],p:prof[d]}; })
      .sort(function(a,b){ return b.v-a.v; }).slice(0,n);
  }
  function compatType(user,pct){
    var top=0;
    for(var d=1;d<user.length;d++){ if(user[d]>user[top]) top=d; }
    var types=["一緒に現場で輝くタイプ","推しに癒されるタイプ","カリスマに沼落ちタイプ","笑顔で沼落ちタイプ","世界観まで愛するタイプ","推し活職人タイプ"];
    return (pct>=92?"運命級 ✦ ":"")+types[top];
  }
  function lifeCompat(){
    var sel=selectedOshi();
    if(!sel){
      $("lifeBody").innerHTML=lifeTitle("推し相性診断","推しを登録すると、グループはメンバー別ランキング、ソロはその人との相性が出るよ")
        +"<button type='button' class='btn' id='compatRegister'>推しを登録する</button>";
      $("compatRegister").addEventListener("click",function(){ showHomeTab("oshi"); });
      return;
    }
    var tk=themeFor(sel.name);
    var solo=tk?soloMemberFor(sel.name,tk):"";
    var members=(tk&&MEMBERS[tk])||[];
    var isGroup=!solo&&members.length>1;
    var groupName=tk?(GROUP_SEARCH[tk]||sel.name):sel.name;
    var ans=[],i=0;
    function draw(){
      if(i>=COMPAT_Q.length){ result(); return; }
      var q=COMPAT_Q[i];
      var sub=isGroup?(groupName+"の誰と一番相性がいい？ 質問 "+(i+1)+" / "+COMPAT_Q.length)
        :(sel.name+"との相性は？ 質問 "+(i+1)+" / "+COMPAT_Q.length);
      $("lifeBody").innerHTML=lifeTitle("推し相性診断",sub)
        +"<div class='life-item'><b>"+esc(q[0])+"</b></div>"
        +q[1].map(function(c,j){return "<button type='button' class='btn btn-sub' data-ca='"+j+"' style='margin-top:8px'>"+esc(c[0])+"</button>";}).join("");
      Array.prototype.forEach.call(document.querySelectorAll("[data-ca]"),function(b){
        b.addEventListener("click",function(){ ans.push(+b.getAttribute("data-ca")); i++; draw(); });
      });
    }
    function bindResult(text){
      $("compatCopy").addEventListener("click",function(){
        if(navigator.clipboard) navigator.clipboard.writeText(text);
        $("compatCopy").textContent="コピーしたよ ✦";
      });
      $("compatAgain").addEventListener("click",lifeCompat);
    }
    function result(){
      var user=[0,0,0,0,0,0];
      ans.forEach(function(a,j){
        var w=COMPAT_Q[j][1][a][1];
        for(var d=0;d<user.length;d++) user[d]+=w[d];
      });
      var buttons="<button type='button' class='btn' id='compatCopy'>結果をコピー</button>"
        +"<a class='btn btn-sub' style='text-align:center;text-decoration:none' target='_blank' rel='noopener' href='https://twitter.com/intent/tweet?text=__TEXT__'>Xでシェア</a>"
        +"<button type='button' class='btn btn-sub' id='compatAgain'>もう一回</button>";
      if(isGroup){
        var ranked=members.map(function(mn){
          var prof=compatProfile(tk+":"+mn,tk,mn);
          var traitIdx=0;
          for(var pd=1;pd<prof.length;pd++){ if(prof[pd]>prof[traitIdx]) traitIdx=pd; }
          return {name:mn,prof:prof,pct:compatScore(user,prof),top:compatTopDims(user,prof,3),trait:COMPAT_DIMS[traitIdx][0]};
        }).sort(function(a,b){ return b.pct-a.pct || a.name.localeCompare(b.name); });
        var best=ranked[0];
        var type=compatType(user,best.pct);
        var text=groupName+"の中で私と一番相性がいいのは"+best.name+"（"+best.pct+"%）でした ✦ #Kポップ推し活診断";
        var reasons=best.top.map(function(t){
          return "<div class='life-item'>✦ <b>"+esc(t.name)+"</b>："+esc(t.match)+"が合うよ。"+esc(t.desc)+"。</div>";
        }).join("");
        var list=ranked.map(function(r,idx){
          var trait=r.trait||"";
          return "<div class='life-item' style='padding:10px 14px'>"
            +"<div style='display:flex;align-items:center;gap:8px'><b style='min-width:34px'>"+(idx+1)+"位</b>"
            +"<b style='flex:1'>"+esc(r.name)+"</b><span class='life-meta'>"+esc(trait)+"</span>"
            +"<b style='color:#db2777'>"+r.pct+"%</b></div>"
            +"<div style='height:8px;border-radius:999px;background:rgba(0,0,0,.08);margin-top:7px;overflow:hidden'>"
            +"<div style='height:100%;width:"+r.pct+"%;border-radius:999px;background:linear-gradient(90deg,#f472b6,#a855f7)'></div></div></div>";
        }).join("");
        $("lifeBody").innerHTML=lifeTitle("診断結果",groupName+"の中で一番相性がいいのは…")
          +"<div class='life-big'>"+esc(best.name)+" "+best.pct+"%</div>"
          +"<div style='text-align:center;font-weight:800;margin:6px 0'>"+esc(type)+"</div>"
          +reasons
          +"<div class='oshi-sec-title' style='margin-top:16px'>"+esc(groupName)+" 相性ランキング</div>"
          +list
          +buttons.replace("__TEXT__",encodeURIComponent(text));
        bindResult(text);
        return;
      }
      var personName=solo||sel.name;
      var prof2=compatProfile((tk||"solo")+":"+personName,tk,personName);
      var pct=compatScore(user,prof2);
      var type2=compatType(user,pct);
      var top2=compatTopDims(user,prof2,3);
      var reasons2=top2.map(function(t){
        return "<div class='life-item'>✦ <b>"+esc(t.name)+"</b>："+esc(t.match)+"が合うよ。"+esc(t.desc)+"。</div>";
      }).join("");
      var weak=COMPAT_DIMS.map(function(dim,d){ return {d:d,name:dim[0],desc:dim[2],v:user[d]*prof2[d]}; })
        .sort(function(a,b){ return a.v-b.v; })[0];
      var text2="私と"+personName+"の相性は"+pct+"%！「"+type2+"」でした ✦ #Kポップ推し活診断";
      $("lifeBody").innerHTML=lifeTitle("診断結果",personName+"との相性")
        +"<div class='life-big'>"+pct+"%</div>"
        +"<div style='text-align:center;font-weight:800;margin:6px 0'>"+esc(type2)+"</div>"
        +reasons2
        +"<div class='life-item'>♡ <b>相性アップのコツ</b>："+esc(weak.name)+"の面（"+esc(weak.desc)+"）も少し意識すると、もっと楽しめそうだよ。</div>"
        +buttons.replace("__TEXT__",encodeURIComponent(text2));
      bindResult(text2);
    }
    draw();
  }

  // 2. カウントダウン（誕生日・デビュー記念日）
  var BIRTHDAYS=[["BTS RM",9,12],["BTS JIN",12,4],["BTS SUGA",3,9],["BTS J-HOPE",2,18],["BTS JIMIN",10,13],["BTS V",12,30],["BTS JUNGKOOK",9,1],["BTS デビュー記念日",6,13],["SEVENTEEN S.COUPS",8,8],["SEVENTEEN JEONGHAN",10,4],["SEVENTEEN JOSHUA",12,30],["SEVENTEEN JUN",6,10],["SEVENTEEN HOSHI",6,15],["SEVENTEEN WONWOO",7,17],["SEVENTEEN WOOZI",11,22],["SEVENTEEN THE 8",11,7],["SEVENTEEN MINGYU",4,6],["SEVENTEEN DK",2,18],["SEVENTEEN SEUNGKWAN",1,16],["SEVENTEEN VERNON",2,18],["SEVENTEEN DINO",2,11],["Stray Kids Bang Chan",10,3],["Stray Kids Lee Know",10,25],["Stray Kids Changbin",8,11],["Stray Kids Hyunjin",3,20],["Stray Kids HAN",9,14],["Stray Kids Felix",9,15],["Stray Kids Seungmin",9,22],["Stray Kids I.N",2,8],["TWICE NAYEON",9,22],["TWICE JEONGYEON",11,1],["TWICE MOMO",11,9],["TWICE SANA",12,29],["TWICE JIHYO",2,1],["TWICE MINA",3,24],["TWICE DAHYUN",5,28],["TWICE CHAEYOUNG",4,23],["TWICE TZUYU",6,14],["BLACKPINK JISOO",1,3],["BLACKPINK JENNIE",1,16],["BLACKPINK ROSÉ",2,11],["BLACKPINK LISA",3,27],["aespa KARINA",4,11],["aespa GISELLE",10,30],["aespa WINTER",1,1],["aespa NINGNING",10,23],["IVE YUJIN",9,1],["IVE GAEUL",9,24],["IVE REI",2,3],["IVE WONYOUNG",8,31],["IVE LIZ",11,21],["IVE LEESEO",2,21],["ENHYPEN JUNGWON",2,9],["ENHYPEN HEESEUNG",10,15],["ENHYPEN JAY",4,20],["ENHYPEN JAKE",11,15],["ENHYPEN SUNGHOON",12,8],["ENHYPEN SUNOO",6,24],["ENHYPEN NI-KI",12,9],["TXT YEONJUN",9,13],["TXT SOOBIN",12,5],["TXT BEOMGYU",3,13],["TXT TAEHYUN",2,5],["TXT HUENINGKAI",8,14],["NewJeans MINJI",5,7],["NewJeans HANNI",10,6],["NewJeans DANIELLE",4,11],["NewJeans HAERIN",5,15],["NewJeans HYEIN",4,21],["LE SSERAFIM SAKURA",3,19],["LE SSERAFIM CHAEWON",8,1],["LE SSERAFIM YUNJIN",10,8],["LE SSERAFIM KAZUHA",8,9],["LE SSERAFIM EUNCHAE",11,10],["ILLIT YUNAH",1,15],["ILLIT MINJU",5,11],["ILLIT MOKA",10,8],["ILLIT WONHEE",6,26],["ILLIT IROHA",2,4],["RIIZE SHOTARO",11,25],["RIIZE EUNSEOK",3,19],["RIIZE SUNGCHAN",9,13],["RIIZE WONBIN",3,2],["RIIZE SOHEE",11,21],["RIIZE ANTON",3,21],["Red Velvet IRENE",3,29],["Red Velvet SEULGI",2,10],["Red Velvet WENDY",2,21],["Red Velvet JOY",9,3],["Red Velvet YERI",3,5],["ITZY YEJI",5,26],["ITZY LIA",7,21],["ITZY RYUJIN",4,17],["ITZY CHAERYEONG",6,5],["ITZY YUNA",12,9],["(G)I-DLE MIYEON",1,31],["(G)I-DLE MINNIE",10,23],["(G)I-DLE SOYEON",8,26],["(G)I-DLE YUQI",9,23],["(G)I-DLE SHUHUA",1,6],["ZEROBASEONE HANBIN",6,13],["ZEROBASEONE JIWOONG",12,14],["ZEROBASEONE ZHANG HAO",7,25],["ZEROBASEONE MATTHEW",5,28],["ZEROBASEONE TAERAE",7,14],["ZEROBASEONE RICKY",5,20],["ZEROBASEONE GYUVIN",8,30],["ZEROBASEONE GUNWOOK",1,10],["ZEROBASEONE YUJIN",3,20],["ATEEZ HONGJOONG",11,7],["ATEEZ SEONGHWA",4,3],["ATEEZ YUNHO",3,23],["ATEEZ YEOSANG",6,15],["ATEEZ SAN",7,10],["ATEEZ MINGI",8,9],["ATEEZ WOOYOUNG",11,26],["ATEEZ JONGHO",10,12],["NCT TAEYONG",7,1],["NCT JOHNNY",2,9],["NCT TAEIL",6,14],["NCT YUTA",10,26],["NCT DOYOUNG",2,1],["NCT JAEHYUN",2,14],["NCT JUNGWOO",2,19],["NCT MARK",8,2],["NCT HAECHAN",6,6],["EXO XIUMIN",3,26],["EXO SUHO",5,22],["EXO LAY",10,7],["EXO BAEKHYUN",5,6],["EXO CHEN",9,21],["EXO CHANYEOL",11,27],["EXO D.O.",1,12],["EXO KAI",1,14],["EXO SEHUN",4,12],["&TEAM K",10,21],["&TEAM FUMA",6,29],["&TEAM NICHOLAS",7,9],["&TEAM EJ",9,7],["&TEAM YUMA",2,7],["&TEAM JO",7,8],["&TEAM HARUA",5,1],["&TEAM TAKI",5,4],["&TEAM MAKI",2,17]];
  function daysUntil(m,d){ var now=new Date(); var t=new Date(now.getFullYear(),m-1,d); var today=new Date(now.getFullYear(),now.getMonth(),now.getDate()); if(t<today) t=new Date(now.getFullYear()+1,m-1,d); return Math.round((t-today)/86400000); }
  function lifeCount(){
    var src=oshiBirthdays();
    if(!src.length){ $("lifeBody").innerHTML=lifeTitle("誕生日・記念日カウントダウン","登録した推しの誕生日データはまだないよ"); return; }
    var list=src.map(function(b){return {name:b[0],m:b[1],d:b[2],left:daysUntil(b[1],b[2])};}).sort(function(a,b){return a.left-b.left;}).slice(0,20);
    $("lifeBody").innerHTML=lifeTitle("誕生日・記念日カウントダウン","近い順に表示しています")+list.map(function(b){
      return "<div class='life-item'><b>"+esc(b.name)+"</b> <span class='life-meta'>"+b.m+"/"+b.d+"</span><span style='float:right;font-weight:800;color:#db2777'>"+(b.left===0?"今日！ ✦":"あと"+b.left+"日")+"</span></div>";
    }).join("");
  }

  // 汎用掲示板描画
  function boardList(type,render){
    return boardGet(type).then(function(data){
      var items=data.items||[];
      var _m=mainOshi();
      if(_m && (type==="trade"||type==="checkin"||type==="ticket")){
        var n=_m.name.toLowerCase();
        items=items.filter(function(it){
          var hay=String(it.group||it.show||"").toLowerCase();
          return hay.indexOf(n)!==-1 || n.indexOf(hay)!==-1;
        });
      }
      if(!items.length) return "<div class='music-empty'>まだ投稿がないよ。最初の一人になろう ✦</div>";
      return items.map(function(it){
        var mine=it.mine?" <button type='button' class='life-del' data-del='"+it.id+"'>削除</button>":"";
        return "<div class='life-item'>"+render(it)+mine+"</div>";
      }).join("");
    });
  }
  function bindDel(reload){ Array.prototype.forEach.call(document.querySelectorAll("[data-del]"),function(b){ b.addEventListener("click",function(){ boardDel(b.getAttribute("data-del")).then(reload); }); }); }
  function postBtn(id,fn){ $(id).addEventListener("click",function(){ fn().then(function(r){ if(r&&r.error) alert(r.error); }); }); }

  // 3. トレカ交換（掲示板＋DM取引ルーム）
  function lifeTrade(){
    $("lifeBody").innerHTML=lifeTitle("トレカ交換掲示板","気になる募集から、2人だけの取引ルーム（DM）を開けるよ")
      +"<div class='trade-note'><b>取引ルームの注意</b><br>DM（取引ルーム）の中だけSNS ID交換OKだよ（LINE・インスタ・X・TikTokなど）。ただし住所・郵便番号・電話番号・本名・学校名・メールアドレスはDMでも書けないよ（自動でブロックされるよ）。掲示板などみんなが見える場所ではSNS IDも書けないよ。未成年の人は、取引やSNSでの連絡を進める前に必ず保護者に相談してね。相手をよく確認して、怪しいと感じたら「通報して終了」を押してね。トラブルが起きてもサイト側では対応できないよ。</div>"
      +"<input id='trGroup' type='text' maxlength='30' placeholder='グループ名'>"
      +"<div class='life-row'><input id='trGive' type='text' maxlength='40' placeholder='譲：メンバー名'><input id='trWant' type='text' maxlength='40' placeholder='求：メンバー名'></div>"
      +"<div class='life-row'><input id='trNote' type='text' maxlength='60' placeholder='一言（任意）'></div>"
      +"<button type='button' class='btn' id='trPost'>投稿する</button>"
      +"<div class='oshi-sec-title' style='margin-top:18px'>自分の取引ルーム</div><div id='trRooms'></div><div id='trRoom'></div>"
      +"<div class='oshi-sec-title' style='margin-top:18px'>交換の募集</div><div id='trList' style='margin-top:8px'></div>";
    var roomTimer=null, curRoom="";
    function roomApi(action,data){
      data=data||{}; data.action=action; data.token=lifeToken();
      return fetch("/api/trade-room",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})
        .then(function(r){ return r.json(); }).catch(function(){ return {error:"読み込めなかったよ。もう一回試してね"}; });
    }
    function fmtAt(at){ var d=new Date(at); return (d.getMonth()+1)+"/"+d.getDate()+" "+("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2); }
    function loadRooms(){
      roomApi("list").then(function(d){
        var box=$("trRooms"); if(!box) return;
        var rooms=d.rooms||[];
        if(!rooms.length){ box.innerHTML="<div class='music-empty'>まだ取引ルームがないよ。下の募集から開いてね ✦</div>"; return; }
        box.innerHTML=rooms.map(function(r){
          var t=r.trade||{};
          return "<div class='life-item'><b>"+esc(t.group)+"</b> 譲："+esc(t.give)+" ／ 求："+esc(t.want)
            +(r.unread?" <span style='background:#e5488c;color:#fff;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:800'>未読"+r.unread+"</span>":"")
            +(r.status!=="open"?" <span class='life-meta'>（終了）</span>":"")
            +(r.lastText?"<br><span class='life-meta'>"+esc(r.lastText)+"</span>":"")
            +"<br><button type='button' class='btn' data-room-open='"+esc(r.id)+"' style='margin-top:8px'>ルームを開く</button></div>";
        }).join("");
        Array.prototype.forEach.call(box.querySelectorAll("[data-room-open]"),function(b){
          b.addEventListener("click",function(){ openRoom(b.getAttribute("data-room-open")); });
        });
      });
    }
    function openRoom(id){
      curRoom=id;
      if(roomTimer) clearInterval(roomTimer);
      var lastSig="", firstRender=true;
      function render(){
        roomApi("get",{room:id}).then(function(d){
          var box=$("trRoom"); if(!box){ if(roomTimer) clearInterval(roomTimer); return; }
          if(d.error){ box.innerHTML="<div class='music-empty'>"+esc(d.error)+"</div>"; return; }
          var r=d.room||{}, t=r.trade||{}, closed=r.status!=="open";
          var sig=(d.messages||[]).length+":"+(d.messages&&d.messages.length?d.messages[d.messages.length-1].id:"")+":"+r.status;
          if(sig===lastSig&&box.innerHTML) return;
          lastSig=sig;
          var msgs=(d.messages||[]).map(function(m){
            if(m.system) return "<div class='life-meta' style='text-align:center;margin:8px 0'>"+esc(m.text)+"</div>";
            var side=m.mine?"text-align:right":"text-align:left";
            var bg=m.mine?"background:#111;color:#fff":"background:#f3f0f7;color:#222";
            return "<div style='"+side+";margin:6px 0'><span style='display:inline-block;max-width:82%;padding:8px 12px;border-radius:16px;"+bg+";word-break:break-word;text-align:left'>"+esc(m.text)+"</span><div class='life-meta' style='font-size:10px'>"+fmtAt(m.at)+"</div></div>";
          }).join("");
          var keep=$("trMsg")?$("trMsg").value:"";
          box.innerHTML="<div class='life-item' style='margin-top:10px'><b>取引ルーム</b> <span class='life-meta'>"+esc(t.group)+" 譲："+esc(t.give)+" ／ 求："+esc(t.want)+(closed?"（終了）":"")+"</span>"
            +"<div style='margin-top:8px'>"+(msgs||"<div class='music-empty'>まだメッセージがないよ</div>")+"</div>"
            +(closed?"":"<div class='life-row' style='margin-top:10px'><input id='trMsg' type='text' maxlength='300' placeholder='メッセージ（SNS ID交換OK／住所・電話はNG）'></div>"
              +"<button type='button' class='btn' id='trSend'>送信する</button>"
              +"<div class='life-row' style='margin-top:8px'><button type='button' class='life-del' id='trClose'>取引を終了</button><button type='button' class='life-del' id='trReport'>通報して終了</button></div>")
            +"</div>";
          if($("trMsg")) $("trMsg").value=keep;
          if(!closed){
            function send(){
              var v=$("trMsg").value.trim(); if(!v) return;
              roomApi("send",{room:id,text:v}).then(function(res){
                if(res.error){ alert(res.error); return; }
                if($("trMsg")) $("trMsg").value="";
                render(); loadRooms();
              });
            }
            $("trSend").addEventListener("click",send);
            $("trMsg").addEventListener("keydown",function(ev){ if(ev.key==="Enter"&&!ev.isComposing){ ev.preventDefault(); send(); } });
            $("trClose").addEventListener("click",function(){
              if(!confirm("この取引ルームを終了する？")) return;
              roomApi("close",{room:id}).then(function(){ render(); loadRooms(); });
            });
            $("trReport").addEventListener("click",function(){
              if(!confirm("相手を通報して、このルームを終了する？")) return;
              roomApi("report",{room:id}).then(function(){ render(); loadRooms(); });
            });
          }
          if(firstRender){ firstRender=false; box.scrollIntoView({behavior:"smooth",block:"nearest"}); }
        });
      }
      render();
      roomTimer=setInterval(function(){ if(!$("trRoom")||curRoom!==id){ clearInterval(roomTimer); return; } render(); },8000);
    }
    function load(){
      boardGet("trade").then(function(data){
        var items=data.items||[], m=mainOshi();
        if(m){
          var n=m.name.toLowerCase();
          items=items.filter(function(it){ var hay=String(it.group||"").toLowerCase(); return hay.indexOf(n)!==-1||n.indexOf(hay)!==-1; });
        }
        var box=$("trList"); if(!box) return;
        if(!items.length){ box.innerHTML="<div class='music-empty'>まだ投稿がないよ。最初の一人になろう ✦</div>"; return; }
        box.innerHTML=items.map(function(it){
          return "<div class='life-item'><b>"+esc(it.group)+"</b><br>譲："+esc(it.give)+" ／ 求："+esc(it.want)
            +(it.note?"<br><span class='life-meta'>"+esc(it.note)+"</span>":"")
            +(it.mine?" <button type='button' class='life-del' data-del='"+esc(it.id)+"'>削除</button>"
                     :"<br><button type='button' class='btn' data-trade-room='"+esc(it.id)+"' style='margin-top:8px'>取引ルームを開く</button>")
            +"</div>";
        }).join("");
        bindDel(load);
        Array.prototype.forEach.call(box.querySelectorAll("[data-trade-room]"),function(b){
          b.addEventListener("click",function(){
            roomApi("create",{tradeId:b.getAttribute("data-trade-room")}).then(function(d){
              if(d.error){ alert(d.error); return; }
              loadRooms(); openRoom(d.room.id);
            });
          });
        });
      });
    }
    postBtn("trPost",function(){ return boardPost("trade",{group:$("trGroup").value,give:$("trGive").value,want:$("trWant").value,note:$("trNote").value}).then(function(r){ if(!r.error) load(); return r; }); });
    loadRooms();
    load();
  }

  // 4. 今日の推し曲ガチャ（全アルバム収録曲すべてから）
  function lifeGacha(){
    var cur0=mainOshi();
    var todaySong=null; try{ todaySong=JSON.parse(storeGet("krt_today_song")||"null"); }catch(e){}
    var todayHtml="";
    if(todaySong&&todaySong.title){
      todayHtml="<div class='life-item' style='text-align:center'><div class='life-meta'>✦ 今日の推し曲（曲検索から設定）</div>"
        +(deezerCoverPic(todaySong.artworkUrl)?"<img src='"+esc(deezerCoverPic(todaySong.artworkUrl))+"' style='width:140px;height:140px;border-radius:20px;object-fit:cover;object-position:50% 20%;margin-top:8px'>":"")
        +"<div style='font-weight:800;margin-top:8px;font-size:17px'>"+esc(todaySong.title)+"</div>"
        +"<div class='life-meta'>"+esc(todaySong.artist||"")+"</div>"
        +(todaySong.previewUrl?"<audio controls src='"+esc(todaySong.previewUrl)+"' style='width:100%;margin-top:10px'></audio>":"")
        +"</div>";
    }
    $("lifeBody").innerHTML=lifeTitle("今日の推し曲ガチャ",cur0?esc(cur0.name)+"の全曲（全アルバム収録曲）からランダムで出るよ":"登録した推しの全曲から出るよ")
      +todayHtml
      +"<button type='button' class='btn' id='gachaBtn'>ガチャを回す ✦</button><div id='gachaOut' style='margin-top:14px'></div>";
    var lastId="";
    function spin(){
      var cur=mainOshi();
      if(!cur){ $("gachaOut").innerHTML="<div class='music-empty'>先に推しを登録してね</div>"; return; }
      var btn=$("gachaBtn"); btn.disabled=true;
      $("gachaOut").innerHTML="<div class='music-empty'>"+esc(cur.name)+"の全曲から選曲中…（初回は全アルバムを集めるので少し待ってね）</div>";
      fetch("/api/gacha?id="+encodeURIComponent(cur.id||"")+"&name="+encodeURIComponent(cur.name||"")+"&exclude="+encodeURIComponent(lastId))
      .then(function(r){return r.json();}).then(function(d){
        btn.disabled=false;
        var rs=d.results||[];
        if(!rs.length){ $("gachaOut").innerHTML="<div class='music-empty'>曲が見つからなかったよ。もう一回回してみて</div>"; return; }
        var t=rs[0]; lastId=String(t.trackId||"");
        $("gachaOut").innerHTML="<div class='life-item' style='text-align:center'>"
          +(deezerCoverPic(t.artworkUrl100)?"<img src='"+esc(deezerCoverPic(t.artworkUrl100))+"' style='width:160px;height:160px;border-radius:20px;object-fit:cover;object-position:50% 20%'>":"")
          +"<div style='font-weight:800;margin-top:10px;font-size:18px'>"+esc(t.trackName)+"</div>"
          +"<div class='life-meta'>"+esc(t.artistName)+(t.albumTitle?" ／ "+esc(t.albumTitle):"")+(t.albumDate?"（"+esc(String(t.albumDate).slice(0,4))+"）":"")+"</div>"
          +(d.total?"<div class='life-meta' style='margin-top:4px'>全"+d.total+"曲"+(d.albums?"（"+d.albums+"アルバム）":"")+"の中から選ばれた1曲 ✦</div>":"")
          +(t.previewUrl?"<audio controls autoplay src='"+esc(t.previewUrl)+"' style='width:100%;margin-top:12px'></audio>":"")
          +"<button type='button' class='btn' id='gachaAgain' style='margin-top:12px'>もう一回回す ✦</button></div>";
        $("gachaAgain").addEventListener("click",spin);
      }).catch(function(){ btn.disabled=false; $("gachaOut").innerHTML="<div class='music-empty'>読み込めなかったよ。もう一回回してみて</div>"; });
    }
    $("gachaBtn").addEventListener("click",spin);
  }

  // 5. 現場チェックイン
  function lifeCheckin(){
    $("lifeBody").innerHTML=lifeTitle("現場参戦チェックイン","同じ公演に行く人を探そう")
      +"<input id='ciShow' type='text' maxlength='50' placeholder='公演名'>"
      +"<div class='life-row'><input id='ciDate' type='text' maxlength='20' placeholder='日付（例：12/20）'><input id='ciPlace' type='text' maxlength='40' placeholder='会場'></div>"
      +"<button type='button' class='btn' id='ciPost'>チェックイン</button><div id='ciList' style='margin-top:14px'></div>";
    function load(){ boardList("checkin",function(it){ return "<b>"+esc(it.show)+"</b><br><span class='life-meta'>"+esc(it.date)+" ／ "+esc(it.place)+"</span>"; }).then(function(h){ $("ciList").innerHTML=h; bindDel(load); }); }
    postBtn("ciPost",function(){ return boardPost("checkin",{show:$("ciShow").value,date:$("ciDate").value,place:$("ciPlace").value}).then(function(r){ if(!r.error) load(); return r; }); });
    load();
  }


  // ===== 共有カレンダー（同じ推しのユーザー同士で予定を共有） =====
  function calShareGroup(){ var tk=""; try{ tk=curThemeKey(); }catch(e){} return tk||oshiName(); }
  function calDateOk(dt){
    dt=String(dt||"").trim();
    if(dt.length<10||dt.charAt(4)!=="-"||dt.charAt(7)!=="-") return false;
    var y=+dt.slice(0,4),m=+dt.slice(5,7),d=+dt.slice(8,10);
    return y>=2020&&y<=2100&&m>=1&&m<=12&&d>=1&&d<=31;
  }
  function postSharedCal(item){
    return fetch("/api/calendar",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({token:lifeToken(),group:calShareGroup(),artist:oshiName(),
        title:item.title,dt:item.dt,tag:item.tag||"予定",member:item.member||""})})
      .then(function(r){ return r.json(); })
      .then(function(r){ if(r&&r.error){ alert(r.error); return false; } return true; })
      .catch(function(){ alert("共有できなかった。もう一回試してね"); return false; });
  }
  function sharedCalHTML(prefix){
    return "<div class='oshi-sec-title' style='margin-top:18px'>みんなの共有カレンダー ✦</div>"
      +"<div class='life-meta' style='margin-bottom:10px'>同じ推しのファンが共有した予定だよ。気になる予定は自分のカレンダーに追加できるよ。個人情報は書かないでね</div>"
      +"<div id='"+prefix+"SharedCal'><div class='music-empty'>共有カレンダーを読み込んでるよ…</div></div>";
  }
  function bindSharedCal(prefix,addLocal,rerender){
    var box=$(prefix+"SharedCal"); if(!box) return;
    fetch("/api/calendar?group="+encodeURIComponent(calShareGroup())+"&token="+encodeURIComponent(lifeToken()))
      .then(function(r){ return r.ok?r.json():null; })
      .then(function(data){
        var items=(data&&data.items)||[];
        if(!document.body.contains(box)) return;
        if(!items.length){ box.innerHTML="<div class='music-empty'>まだ共有された予定はないよ。最初の予定を共有してみてね</div>"; return; }
        box.innerHTML=items.map(function(it,i){
          return "<div class='life-item'><span class='fx-tag'>共有</span><span class='fx-tag'>"+esc(it.tag||"予定")+"</span>"
            +(it.member?"<span class='fx-tag'>"+esc(it.member)+"</span>":"")
            +"<b>"+esc(it.title)+"</b><span class='fx-left'>"+leftLabel(daysLeft(it.dt))+"</span>"
            +"<br><span class='life-meta'>"+esc(it.dt)+" JST</span> "
            +"<button type='button' class='life-del' data-shared-add='"+i+"'>自分の予定に追加</button>"
            +(it.mine?" <button type='button' class='life-del' data-shared-del='"+i+"'>共有を削除</button>":"")
            +"</div>";
        }).join("");
        Array.prototype.forEach.call(box.querySelectorAll("[data-shared-add]"),function(b){
          b.addEventListener("click",function(){
            var it=items[+b.getAttribute("data-shared-add")];
            if(addLocal(it)) rerender(); else alert("もう自分の予定に入ってるよ");
          });
        });
        Array.prototype.forEach.call(box.querySelectorAll("[data-shared-del]"),function(b){
          b.addEventListener("click",function(){
            var it=items[+b.getAttribute("data-shared-del")];
            fetch("/api/calendar",{method:"POST",headers:{"Content-Type":"application/json"},
              body:JSON.stringify({del:it.id,token:lifeToken()})})
              .then(function(){ rerender(); }).catch(function(){ rerender(); });
          });
        });
      })
      .catch(function(){ if(document.body.contains(box)) box.innerHTML="<div class='music-empty'>共有カレンダーを読み込めなかったよ</div>"; });
  }

  // 6. カレンダー
  function lifeCal(){
    var mine=[]; try{ mine=JSON.parse(storeGet("krt_cal")||"[]"); }catch(e){}
    var soon=oshiBirthdays().map(function(b){return {name:b[0]+" 誕生日",left:daysUntil(b[1],b[2]),m:b[1],d:b[2]};}).filter(function(b){return b.left<=31;}).sort(function(a,b){return a.left-b.left;});
    $("lifeBody").innerHTML=lifeTitle("推し活カレンダー","今月〜来月の誕生日と、自分の予定。予定は同じ推しのファンと共有もできるよ")
      +soon.map(function(b){return "<div class='life-item'>✦ <b>"+esc(b.name)+"</b> <span class='life-meta'>"+b.m+"/"+b.d+"（あと"+b.left+"日）</span></div>";}).join("")
      +"<div class='oshi-sec-title'>自分の予定</div>"
      +(mine.length?mine.map(function(s,i){return "<div class='life-item'><b>"+esc(s.title)+"</b> <span class='life-meta'>"+esc(s.date)+"</span> <button type='button' class='life-del' data-calshare='"+i+"'>みんなに共有</button> <button type='button' class='life-del' data-caldel='"+i+"'>削除</button></div>";}).join(""):"<div class='music-empty'>まだ自分の予定はないよ</div>")
      +"<div class='life-row'><input id='calDate' type='date'><input id='calTitle' type='text' maxlength='50' placeholder='予定（例：カムバ日）'></div>"
      +"<button type='button' class='btn' id='calAdd'>予定を追加</button>"
      +"<button type='button' class='btn btn-sub' id='calAddShare' style='margin-top:8px'>追加して、みんなにも共有する</button>"
      +sharedCalHTML("cal");
    function addMine(date,title){
      if(mine.some(function(s){ return s.date===date&&s.title===title; })) return false;
      mine.push({date:date,title:title}); storeSet("krt_cal",JSON.stringify(mine)); return true;
    }
    $("calAdd").addEventListener("click",function(){
      if(!$("calTitle").value.trim())return;
      addMine($("calDate").value,$("calTitle").value.trim()); lifeCal();
    });
    $("calAddShare").addEventListener("click",function(){
      var title=$("calTitle").value.trim(),date=$("calDate").value;
      if(!title||!calDateOk(date)){ alert("予定名と日付を入れてね"); return; }
      postSharedCal({title:title,dt:date,tag:"予定"}).then(function(ok){ if(ok){ addMine(date,title); lifeCal(); } });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-calshare]"),function(b){ b.addEventListener("click",function(){
      var s=mine[+b.getAttribute("data-calshare")];
      if(!calDateOk(s.date)){ alert("共有するには日付を2026-12-25みたいな形にしてね"); return; }
      postSharedCal({title:s.title,dt:String(s.date).slice(0,16),tag:"予定"}).then(function(ok){ if(ok) lifeCal(); });
    }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-caldel]"),function(b){ b.addEventListener("click",function(){ mine.splice(+b.getAttribute("data-caldel"),1); storeSet("krt_cal",JSON.stringify(mine)); lifeCal(); }); });
    bindSharedCal("cal",function(it){ return addMine(it.dt,it.title); },lifeCal);
  }


  var PC_ALIAS={"グク":"BTS JUNGKOOK","ジョングク":"BTS JUNGKOOK","テテ":"BTS V","ジミン":"BTS JIMIN","ナムさん":"BTS RM","ナム":"BTS RM","ジン":"BTS JIN","ユンギ":"BTS SUGA","ホビ":"BTS J-HOPE","カリナ":"aespa KARINA","ジゼル":"aespa GISELLE","ウィンター":"aespa WINTER","ニンニン":"aespa NINGNING","ウォニョン":"IVE WONYOUNG","ジェニ":"BLACKPINK JENNIE","ジス":"BLACKPINK JISOO","ロゼ":"BLACKPINK ROSE","リサ":"BLACKPINK LISA","サナ":"TWICE SANA","モモ":"TWICE MOMO","ミナ":"TWICE MINA","ホシ":"SEVENTEEN HOSHI","ヒョンジン":"Stray Kids Hyunjin","ピリ":"Stray Kids Felix"};
  function pcQueryOf(raw){
    var q=String(raw||"").trim();
    if(PC_ALIAS[q]) return PC_ALIAS[q];
    var m=selectedOshi();
    if(m){ var tk=themeKeyOf(m); var mem=(tk&&MEMBERS[tk])||[];
      for(var i=0;i<mem.length;i++){ if(q.toUpperCase()===mem[i].toUpperCase()) return (GROUP_SEARCH[tk]||m.name)+" "+mem[i]; } }
    return q;
  }
  function pcSearchHTML(prefix,defQ){
    var m=selectedOshi(); var tk=m?themeKeyOf(m):""; var mem=(tk&&MEMBERS[tk])||[];
    var chips=mem.length?"<div class='fx-chips'>"+mem.map(function(n){
      return "<button type='button' class='fx-chip' data-pc-member='"+esc(n)+"' data-pc-prefix='"+prefix+"'>"+esc(n)+"</button>";
    }).join("")+"</div>":"";
    return "<div class='oshi-sec-title'>トレカ図鑑 ✦</div>"
      +"<div class='life-meta'>メンバー名で調べると、その人のトレカが1枚ずつカードで並ぶよ。シリーズ名つき。タップで所持・求め・譲りに追加</div>"
      +chips
      +"<div class='life-row'><input id='"+prefix+"Query' type='text' maxlength='60' placeholder='例：グク / JUNGKOOK / KARINA' value='"+esc(defQ)+"'></div>"
      +"<button type='button' class='btn' id='"+prefix+"Search'>トレカ図鑑で探す</button>"
      +"<div id='"+prefix+"Results'></div>";
  }
  function bindPcSearch(prefix,items,save,rerender){
    function run(){
      var raw=$(prefix+"Query").value.trim(); if(!raw) return;
      var q=pcQueryOf(raw);
      var box=$(prefix+"Results"); box.innerHTML="<div class='music-empty'>トレカ探してるよ…</div>";
      fetch("/api/imgsearch?kind=photocard&q="+encodeURIComponent(q),{headers:{"Accept":"application/json"}})
        .then(function(r){ return r.ok?r.json():null; })
        .then(function(data){
          var rs=(data&&data.results)||[];
          var seenPc={};
          rs=rs.filter(function(r){
            var keys=photoKeys(r.img||r.thumb).concat(photoKeys(r.thumb||""));
            if(keys.some(function(k){ return seenPc[k]; })) return false;
            keys.forEach(function(k){ seenPc[k]=1; });
            return true;
          });
          var single=rs.filter(function(r){ return !/template|wishlist|checklist|一覧|まとめ|コンプ|collection/i.test(r.title||""); });
          if(single.length>=9) rs=single;
          if(!rs.length){ box.innerHTML="<div class='music-empty'>見つからなかった。メンバー名を変えてみてね</div>"; return; }
          box.innerHTML="<div class='pc-grid'></div><div class='life-meta' style='margin-top:8px'>シリーズ名はタイトルから自動判定。1枚ずつのトレカ画像だよ</div>";
          var grid=box.querySelector(".pc-grid");
          rs.forEach(function(r){
            var card=document.createElement("div"); card.className="pc-hit";
            var im=document.createElement("img"); im.src=r.img||r.thumb; im.alt=""; im.loading="lazy";
            im.onerror=function(){ if(im.src!==r.thumb) im.src=r.thumb; };
            var ser=document.createElement("span"); ser.className="pc-series"; ser.textContent=r.series||"トレカ";
            var b=document.createElement("b"); b.textContent=r.title;
            var btns=document.createElement("div"); btns.className="pc-btns";
            [["have","所持","#22c55e"],["want","求め","#ec4899"],["give","譲り","#3b82f6"]].forEach(function(st){
              var btn=document.createElement("button"); btn.type="button"; btn.textContent=st[1]; btn.style.background=st[2];
              btn.addEventListener("click",function(){
                items.push({name:q+" トレカ（"+(r.series||"シリーズ不明")+"）",series:r.series||"",image:r.img||r.thumb,url:r.link,status:st[0],done:st[0]==="have"});
                save(); rerender();
              });
              btns.appendChild(btn);
            });
            card.appendChild(im); card.appendChild(ser); card.appendChild(b); card.appendChild(btns);
            grid.appendChild(card);
          });
        }).catch(function(){ box.innerHTML="<div class='music-empty'>検索できなかった。もう一回試してね</div>"; });
    }
    $(prefix+"Search").addEventListener("click",run);
    $(prefix+"Query").addEventListener("keydown",function(e){ if(e.key==="Enter") run(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pc-member][data-pc-prefix='"+prefix+"']"),function(c){
      c.addEventListener("click",function(){ $(prefix+"Query").value=c.getAttribute("data-pc-member"); run(); });
    });
  }

  // 自分のトレカ登録（撮影/写真選択→縮小してlocalStorage保存）
  function pcUploadHTML(prefix,items){
    var mine=items.map(function(g,i){ return {g:g,i:i}; }).filter(function(x){ return x.g.mine; });
    var states={have:["所持","#22c55e"],want:["求め","#ec4899"],give:["譲り","#3b82f6"]};
    function st(g){ return states[g.status]?g.status:(g.done?"have":"want"); }
    return "<div class='oshi-sec-title' style='margin-top:18px'>自分のトレカを登録 ✦</div>"
      +"<div class='life-meta'>自分のトレカを撮るか、写真を選んで登録できるよ。写真は縮小してこの端末だけに保存されます</div>"
      +"<div class='mypc-form'>"
      +"<img class='mypc-preview' id='"+prefix+"MyPreview' alt=''>"
      +"<div class='mypc-filebtns'>"
      +"<label class='mypc-filebtn' for='"+prefix+"MyCamera'>カメラで撮る</label>"
      +"<label class='mypc-filebtn' for='"+prefix+"MyPhoto'>写真を選ぶ</label>"
      +"</div>"
      +"<input type='file' id='"+prefix+"MyCamera' accept='image/*' capture='environment' hidden>"
      +"<input type='file' id='"+prefix+"MyPhoto' accept='image/*' multiple hidden>"
      +"<div class='life-meta' id='"+prefix+"MyNote' style='text-align:center'></div>"
      +"<input id='"+prefix+"MyName' type='text' maxlength='60' placeholder='名前（例：グク）'>"
      +"<input id='"+prefix+"MySeries' type='text' maxlength='40' placeholder='シリーズ（例：GOLDEN / シーグリ2026）'>"
      +"<div class='mypc-status' id='"+prefix+"MyStatus'>"
      +[["have","所持"],["want","求め"],["give","譲り"]].map(function(x){
          return "<button type='button' class='fx-chip"+(x[0]==="have"?" on":"")+"' data-mypc-status='"+x[0]+"'>"+x[1]+"</button>";
        }).join("")
      +"</div>"
      +"<button type='button' class='btn' id='"+prefix+"MyAdd' disabled>このトレカを登録する</button>"
      +"</div>"
      +(mine.length
        ? "<div class='oshi-sec-title' style='margin-top:18px'>マイ図鑑 ✦</div><div class='pc-grid'>"
          +mine.map(function(x){
              var g=x.g,cur=states[st(g)];
              return "<div class='pc-hit'>"
                +(g.image?"<img src='"+esc(g.image)+"' alt=''>":"")
                +(g.series?"<span class='pc-series'>"+esc(g.series)+"</span>":"")
                +"<b>"+esc(g.name)+"</b>"
                +"<span class='mypc-state' style='color:"+cur[1]+"'>"+cur[0]+"</span>"
                +"<button type='button' class='mypc-del' data-mypc-del='"+x.i+"'>削除</button></div>";
            }).join("")
          +"</div>"
        : "");
  }
  function shrinkPhoto(file){
    return new Promise(function(resolve,reject){
      function draw(src,w,h){
        var max=640,scale=Math.min(1,max/Math.max(w,h));
        var cw=Math.max(1,Math.round(w*scale)),ch=Math.max(1,Math.round(h*scale));
        var quality=0.82,data="";
        for(var t=0;t<4;t++){
          var cv=document.createElement("canvas"); cv.width=cw; cv.height=ch;
          cv.getContext("2d").drawImage(src,0,0,cw,ch);
          data=cv.toDataURL("image/jpeg",quality);
          if(data.length<=260000) break;
          quality-=0.14; cw=Math.round(cw*0.8); ch=Math.round(ch*0.8);
        }
        resolve(data);
      }
      if(window.createImageBitmap){
        createImageBitmap(file,{imageOrientation:"from-image"}).then(function(bmp){
          draw(bmp,bmp.width,bmp.height); if(bmp.close) bmp.close();
        }).catch(function(){ viaImg(); });
      } else viaImg();
      function viaImg(){
        var url=URL.createObjectURL(file),im=new Image();
        im.onload=function(){ draw(im,im.naturalWidth,im.naturalHeight); URL.revokeObjectURL(url); };
        im.onerror=function(){ URL.revokeObjectURL(url); reject(new Error("load")); };
        im.src=url;
      }
    });
  }
  function bindPcUpload(prefix,items,save,rerender){
    var pending=[],status="have";
    var addBtn=$(prefix+"MyAdd"),note=$(prefix+"MyNote"),preview=$(prefix+"MyPreview");
    Array.prototype.forEach.call(document.querySelectorAll("#"+prefix+"MyStatus [data-mypc-status]"),function(b){
      b.addEventListener("click",function(){
        status=b.getAttribute("data-mypc-status");
        Array.prototype.forEach.call(document.querySelectorAll("#"+prefix+"MyStatus [data-mypc-status]"),function(x){
          x.classList.toggle("on",x===b);
        });
      });
    });
    function onFiles(input){
      var files=Array.prototype.slice.call(input.files||[]).filter(function(f){ return f.type.indexOf("image/")===0; });
      input.value="";
      if(!files.length) return;
      note.textContent="写真を読み込んでるよ…"; addBtn.disabled=true;
      Promise.all(files.map(shrinkPhoto)).then(function(datas){
        pending=datas;
        preview.src=datas[0]; preview.classList.add("on");
        note.textContent=datas.length>1?datas.length+"枚選んだよ。まとめて登録できるよ":"この写真で登録するよ";
        addBtn.disabled=false;
      }).catch(function(){
        pending=[]; note.textContent="写真を読み込めなかったよ。別の写真で試してね";
      });
    }
    $(prefix+"MyCamera").addEventListener("change",function(){ onFiles(this); });
    $(prefix+"MyPhoto").addEventListener("change",function(){ onFiles(this); });
    addBtn.addEventListener("click",function(){
      if(!pending.length) return;
      var name=$(prefix+"MyName").value.trim()||(oshiName()+" トレカ");
      var series=$(prefix+"MySeries").value.trim();
      var before=items.length;
      pending.forEach(function(data,i){
        items.push({name:pending.length>1?name+" "+(i+1):name,series:series,image:data,
          status:status,done:status==="have",mine:true,createdAt:Date.now()});
      });
      if(save()===false){
        items.length=before;
        alert("保存できる容量がいっぱいみたい。マイ図鑑の古いトレカを削除してから、もう一回登録してね");
        return;
      }
      rerender();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-mypc-del]"),function(b){
      b.addEventListener("click",function(){
        items.splice(+b.getAttribute("data-mypc-del"),1); save(); rerender();
      });
    });
  }

  // 7. 欲しいものリスト
  function lifeGoods(){
    var items=[]; try{ items=JSON.parse(storeGet("krt_goods")||"[]"); }catch(e){}
    var main = selectedOshi();
    var defQ = main ? main.name : "";
    $("lifeBody").innerHTML=lifeTitle("グッズ欲しいものリスト","トレカ図鑑からタップで追加。この端末に保存されます")
      +pcSearchHTML("goods",defQ)
      +pcUploadHTML("goods",items)
      +"<div class='oshi-sec-title' style='margin-top:18px'>欲しいもの</div>"
      +(items.length ? items.map(function(g,i){
          var img = g.image ? "<img class='goods-thumb' src='"+esc(g.image)+"' alt=''>" : "";
          var link = g.url ? " <a href='"+esc(g.url)+"' target='_blank' rel='noopener' style='font-size:11px;font-weight:800'>元画像 ↗</a>" : "";
          return "<div class='life-item' style='display:flex;gap:10px;align-items:center'>"+img
            +"<label style='margin:0;display:flex;gap:8px;align-items:center;font-size:13px;color:var(--ink);flex:1;min-width:0'>"
            +"<input type='checkbox' data-gdone='"+i+"' "+(g.done?"checked":"")+" style='width:18px;height:18px;accent-color:#ec4899;flex:none'>"
            +"<span style='"+(g.done?"text-decoration:line-through;color:var(--muted)":"")+"'>"+esc(g.name)+link+"</span></label>"
            +" <button type='button' class='life-del' data-gdel='"+i+"'>削除</button></div>";
        }).join("") : "<div class='music-empty'>まだないよ。上の検索から追加してね</div>")
      +"<div class='life-row'><input id='goodsName' type='text' maxlength='60' placeholder='手入力でも追加できるよ'></div>"
      +"<button type='button' class='btn btn-sub' id='goodsAdd'>手入力で追加</button>";
    function save(){ return storeSet("krt_goods",JSON.stringify(items)); }
    $("goodsAdd").addEventListener("click",function(){ if(!$("goodsName").value.trim())return; items.push({name:$("goodsName").value.trim(),done:false}); save(); lifeGoods(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-gdone]"),function(c){ c.addEventListener("change",function(){ items[+c.getAttribute("data-gdone")].done=c.checked; save(); lifeGoods(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-gdel]"),function(b){ b.addEventListener("click",function(){ items.splice(+b.getAttribute("data-gdel"),1); save(); lifeGoods(); }); });
    bindPcSearch("goods",items,save,lifeGoods);
    bindPcUpload("goods",items,save,lifeGoods);
  }

  // 8. 投票ランキング
  function lifeVote(){
    $("lifeBody").innerHTML=lifeTitle("投票ランキング","今週のお題に投票しよう（1日1回）")+"<div id='voteOut'><div class='music-empty'>読み込み中…</div></div>";
    function load(){
      fetch("/api/vote").then(function(r){return r.json();}).then(function(d){
        var voted=storeGet("krt_vote_day")===new Date().toDateString();
        var total=d.choices.reduce(function(a,c){return a+(d.votes[c]||0);},0)||1;
        $("voteOut").innerHTML="<div class='life-item'><b>"+esc(d.question)+"</b></div>"+d.choices.map(function(c){
          var n=d.votes[c]||0, pct=Math.round(n/total*100);
          return "<div class='life-item'><b>"+esc(c)+"</b> <span class='life-meta'>"+n+"票（"+pct+"%）</span><div class='life-bar'><i style='width:"+pct+"%'></i></div>"+(voted?"":"<button type='button' class='chip' data-vote='"+esc(c)+"' style='margin-top:8px'>投票</button>")+"</div>";
        }).join("")+(voted?"<div class='note'>今日は投票済みだよ ✦</div>":"");
        Array.prototype.forEach.call(document.querySelectorAll("[data-vote]"),function(b){ b.addEventListener("click",function(){
          fetch("/api/vote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({choice:b.getAttribute("data-vote")})}).then(function(){ storeSet("krt_vote_day",new Date().toDateString()); load(); });
        }); });
      }).catch(function(){ $("voteOut").innerHTML="<div class='music-empty'>読み込めなかったよ</div>"; });
    }
    load();
  }

  // 9. 匿名質問箱
  function lifeQbox(){
    $("lifeBody").innerHTML=lifeTitle("匿名質問箱","同担に聞いてみたいことを投稿、みんなが回答できるよ")
      +"<input id='qText' type='text' maxlength='100' placeholder='質問（例：現場の持ち物おすすめは？）'>"
      +"<button type='button' class='btn' id='qPost'>質問する</button><div id='qList' style='margin-top:14px'></div>";
    function load(){
      boardGet("question").then(function(data){
        var items=data.items||[];
        $("qList").innerHTML=items.length?items.map(function(it){
          return "<div class='life-item'><b>Q. "+esc(it.q)+"</b>"+(it.mine?" <button type='button' class='life-del' data-del='"+it.id+"'>削除</button>":"")
            +(it.answers||[]).map(function(a){return "<div class='life-meta' style='margin-top:6px'>A. "+esc(a)+"</div>";}).join("")
            +"<div class='life-row'><input type='text' maxlength='100' placeholder='回答する' id='qa-"+it.id+"'><button type='button' class='chip' data-qa='"+it.id+"'>送信</button></div></div>";
        }).join(""):"<div class='music-empty'>まだ質問がないよ</div>";
        bindDel(load);
        Array.prototype.forEach.call(document.querySelectorAll("[data-qa]"),function(b){ b.addEventListener("click",function(){
          var id=b.getAttribute("data-qa");
          boardPost("question",{answerTo:id,answer:$("qa-"+id).value}).then(function(r){ if(r.error) alert(r.error); else load(); });
        }); });
      });
    }
    postBtn("qPost",function(){ return boardPost("question",{q:$("qText").value}).then(function(r){ if(!r.error) load(); return r; }); });
    load();
  }

  // 10. 韓国語フレーズ
  var KOREAN=[["こんにちは","안녕하세요","アンニョンハセヨ"],["ありがとうございます","감사합니다","カムサハムニダ"],["大好きです","사랑해요","サランへヨ"],["応援しています","응원해요","ウンウォンヘヨ"],["かわいい！","귀여워요!","クィヨウォヨ"],["かっこいい！","멋있어요!","モシッソヨ"],["最高！","최고예요!","チェゴエヨ"],["もう一度お願いします","한 번 더 해주세요","ハンボンド ヘジュセヨ"],["写真撮ってもいいですか？","사진 찍어도 돼요?","サジン チゴド トェヨ"],["名前を書いてください","이름 써주세요","イルム ッソジュセヨ"],["今日も幸せでした","오늘도 행복했어요","オヌルド ヘンボケッソヨ"],["また会いましょう","또 만나요","ット マンナヨ"],["気をつけて帰ってね","조심히 가세요","チョシミ カセヨ"],["ご飯食べましたか？","밥 먹었어요?","パプ モゴッソヨ"],["日本から来ました","일본에서 왔어요","イルボネソ ワッソヨ"]];
  function lifeKorean(){
    $("lifeBody").innerHTML=lifeTitle("韓国語フレーズ集","現場・サイン会で使える一言")+KOREAN.map(function(k){
      return "<div class='life-item'><b>"+esc(k[1])+"</b> <span class='life-meta'>"+esc(k[2])+"</span><br><span class='life-meta'>"+esc(k[0])+"</span></div>";
    }).join("");
  }

  // 11. 当落報告
  function lifeTicket(){
    $("lifeBody").innerHTML=lifeTitle("チケット当落報告","公演ごとに当選・落選を集計")
      +"<input id='tkShow' type='text' maxlength='50' placeholder='公演名'>"
      +"<div class='life-row'><button type='button' class='chip' id='tkWin' style='flex:1;padding:13px'>当選した ✦</button><button type='button' class='chip' id='tkLose' style='flex:1;padding:13px'>落選した</button></div>"
      +"<div id='tkList' style='margin-top:14px'></div>";
    function load(){
      boardGet("ticket").then(function(data){
        var agg={};
        (data.items||[]).forEach(function(it){ agg[it.show]=agg[it.show]||{win:0,lose:0}; agg[it.show][it.result]++; });
        var keys=Object.keys(agg);
        $("tkList").innerHTML=keys.length?keys.map(function(k){
          var a=agg[k],total=a.win+a.lose,pct=Math.round(a.win/total*100);
          return "<div class='life-item'><b>"+esc(k)+"</b><br><span class='life-meta'>当選 "+a.win+" ／ 落選 "+a.lose+"（当選率 "+pct+"%）</span><div class='life-bar'><i style='width:"+pct+"%'></i></div></div>";
        }).join(""):"<div class='music-empty'>まだ報告がないよ</div>";
      });
    }
    postBtn("tkWin",function(){ return boardPost("ticket",{show:$("tkShow").value,result:"win"}).then(function(r){ if(!r.error) load(); return r; }); });
    postBtn("tkLose",function(){ return boardPost("ticket",{show:$("tkShow").value,result:"lose"}).then(function(r){ if(!r.error) load(); return r; }); });
    load();
  }

  // ===== 新機能共通 =====
  function loadJSON(k,def){ try{ var v=JSON.parse(storeGet(k)||"null"); return v==null?def:v; }catch(e){ return def; } }
  function saveJSON(k,v){ return storeSet(k,JSON.stringify(v)); }
  function oshiName(){ var m=selectedOshi(); return m?m.name:"推し"; }
  function memberNames(){ var m=selectedOshi(); if(!m) return []; var tk=themeKeyOf(m); var solo=soloMemberFor(m.name,tk); return solo?[solo]:((tk&&MEMBERS[tk])||[]); }
  function themeKeyOf(m){ try{ return themeFor(m.name); }catch(e){ return ""; } }
  function copyText(t,btn){ if(navigator.clipboard) navigator.clipboard.writeText(t); if(btn) btn.textContent="コピーしたよ ✦"; }
  var TZ_OFF={JST:9,KST:9,EST:-5,EDT:-4,PST:-8,PDT:-7,UTC:0,GMT:0,CET:1,CEST:2};
  function toJST(y,mo,d,h,mi,tz){
    var off=TZ_OFF[tz]==null?9:TZ_OFF[tz];
    var j=new Date(Date.UTC(y,mo-1,d,h-off+9,mi));
    function p(n){ return (n<10?"0":"")+n; }
    return j.getUTCFullYear()+"-"+p(j.getUTCMonth()+1)+"-"+p(j.getUTCDate())+" "+p(j.getUTCHours())+":"+p(j.getUTCMinutes());
  }
  function daysLeft(dateStr){
    var t=new Date(String(dateStr).replace(" ","T"));
    if(isNaN(t)) return null;
    var today=new Date(); today=new Date(today.getFullYear(),today.getMonth(),today.getDate());
    return Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-today)/86400000);
  }
  function leftLabel(n){ if(n==null) return ""; if(n===0) return "今日！"; if(n>0) return "あと"+n+"日"; return (-n)+"日前"; }


  // 実データ内蔵（2026-12-22確認分）
  var BUILTIN_EVENTS=[
    {group:"bts",title:"BTS シンガポール公演",dt:"2026-12-17",tag:"ライブ",member:""},
    {group:"bts",title:"BTS シンガポール公演",dt:"2026-12-19",tag:"ライブ",member:""},
    {group:"bts",title:"BTS シンガポール公演",dt:"2026-12-20",tag:"ライブ",member:""},
    {group:"bts",title:"BTS シンガポール公演",dt:"2026-12-22",tag:"ライブ",member:""},
    {group:"bts",title:"BTS ジャカルタ公演",dt:"2026-12-26",tag:"ライブ",member:""},
    {group:"bts",title:"BTS ジャカルタ公演",dt:"2026-12-27",tag:"ライブ",member:""},
    {group:"bts",title:"BTS ジャカルタ公演",dt:"2026-12-29",tag:"ライブ",member:""},
    {group:"bts",title:"BTS CD購入者先行 受付開始",dt:"2027-01-07 13:00",tag:"締切",member:""},
    {group:"bts",title:"BTS CD購入者先行 受付締切",dt:"2027-01-14 23:59",tag:"締切",member:""},
    {group:"bts",title:"BTS FC先行 受付開始",dt:"2027-01-27 13:00",tag:"締切",member:""},
    {group:"bts",title:"BTS FC先行 受付締切",dt:"2027-02-01 23:59",tag:"締切",member:""},
    {group:"bts",title:"BTS メルボルン公演",dt:"2027-02-10",tag:"ライブ",member:""},
    {group:"bts",title:"BTS メルボルン公演",dt:"2027-02-12",tag:"ライブ",member:""},
    {group:"bts",title:"BTS メルボルン公演",dt:"2027-02-13",tag:"ライブ",member:""},
    {group:"bts",title:"BTS シドニー公演",dt:"2027-02-20",tag:"ライブ",member:""},
    {group:"bts",title:"BTS シドニー公演",dt:"2027-02-21",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 香港公演",dt:"2027-03-04",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 香港公演",dt:"2027-03-06",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 香港公演",dt:"2027-03-07",tag:"ライブ",member:""},
    {group:"bts",title:"BTS ブラカン公演",dt:"2027-03-13",tag:"ライブ",member:""},
    {group:"bts",title:"BTS ブラカン公演",dt:"2027-03-14",tag:"ライブ",member:""},
    {group:"bts",title:"BTS ブラカン公演",dt:"2027-03-16",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 札幌公演",dt:"2027-03-27",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 札幌公演",dt:"2027-03-28",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-08",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-10",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-11",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-24",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-25",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-27",tag:"ライブ",member:""},
    {group:"bts",title:"BTS 東京 MUFG公演",dt:"2027-04-28",tag:"ライブ",member:""},
    {group:"itzy",title:"ITZY ALL IN Pre-saveキャンペーン締切",dt:"2026-12-21 23:59",tag:"締切",member:""},
    {group:"itzy",title:"ITZY ALL IN リリース",dt:"2026-12-22 00:00",tag:"カムバ",member:""},
    {group:"itzy",title:"ITZY ALL IN Listening Party（Stationhead）",dt:"2026-12-22 21:00",tag:"バラエティ",member:""},
    {group:"all",title:"SBS歌謡大典 DAY1",dt:"2026-12-24 16:30",tag:"音楽",member:""},
    {group:"twice",title:"SBS歌謡大典 NAYEON出演",dt:"2026-12-24 16:30",tag:"音楽",member:"NAYEON"},
    {group:"nct",title:"SBS歌謡大典 NCT 127出演",dt:"2026-12-24 16:30",tag:"音楽",member:""},
    {group:"gidle",title:"SBS歌謡大典 MIYEON＆MINNIE出演",dt:"2026-12-24 16:30",tag:"音楽",member:""},
    {group:"txt",title:"SBS歌謡大典 出演・YEONJUN MC",dt:"2026-12-24 16:30",tag:"音楽",member:"YEONJUN"},
    {group:"enhypen",title:"SBS歌謡大典 出演",dt:"2026-12-24 16:30",tag:"音楽",member:""},
    {group:"ive",title:"SBS歌謡大典 出演・YUJIN MC",dt:"2026-12-24 16:30",tag:"音楽",member:"YUJIN"},
    {group:"andteam",title:"SBS歌謡大典 出演",dt:"2026-12-24 16:30",tag:"音楽",member:""},
    {group:"riize",title:"SBS歌謡大典 出演・SUNGCHAN MC",dt:"2026-12-24 16:30",tag:"音楽",member:"SUNGCHAN"},
    {group:"all",title:"SBS歌謡大典 DAY2",dt:"2026-12-25 17:30",tag:"音楽",member:""},
    {group:"blackpink",title:"SBS歌謡大典 JISOO MC・出演",dt:"2026-12-25 17:30",tag:"音楽",member:"JISOO"},
    {group:"straykids",title:"SBS歌謡大典 出演",dt:"2026-12-25 17:30",tag:"音楽",member:""},
    {group:"gidle",title:"SBS歌謡大典 SOYEON出演",dt:"2026-12-25 17:30",tag:"音楽",member:"SOYEON"},
    {group:"ateez",title:"SBS歌謡大典 出演",dt:"2026-12-25 17:30",tag:"音楽",member:""},
    {group:"itzy",title:"SBS歌謡大典 出演",dt:"2026-12-25 17:30",tag:"音楽",member:""},
    {group:"zerobaseone",title:"SBS歌謡大典 出演",dt:"2026-12-25 17:30",tag:"音楽",member:""},
    {group:"aespa",title:"aespa Mステ SUPER LIVE出演（KISS N TELL）",dt:"2026-12-25 16:30",tag:"音楽",member:""},
    {group:"aespa",title:"aespa 日本ドームツアー ticket board先行 当落発表",dt:"2026-12-25 20:00",tag:"締切",member:""},
    {group:"enhypen",title:"ENHYPEN 名古屋公演（バンテリンドーム）",dt:"2026-12-26 17:00",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN 名古屋公演（バンテリンドーム）",dt:"2026-12-27 16:00",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 札幌公演（hitaru）",dt:"2026-12-27",tag:"ライブ",member:""},
    {group:"twice",title:"TWICE JEONGYEON出演映画 韓国公開",dt:"2026-12-30",tag:"バラエティ",member:"JEONGYEON"},
    {group:"all",title:"MBC歌謡大祭典",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"aespa",title:"MBC歌謡大祭典 出演・KARINA MC",dt:"2026-12-31 20:50",tag:"音楽",member:"KARINA"},
    {group:"ateez",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"enhypen",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"itzy",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"ive",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"riize",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"straykids",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"gidle",title:"MBC歌謡大祭典 SOYEON出演",dt:"2026-12-31 20:50",tag:"音楽",member:"SOYEON"},
    {group:"txt",title:"MBC歌謡大祭典 出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"straykids",title:"Stray Kids ソウル公演（高尺スカイドーム）",dt:"2027-01-01 18:00",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids ソウル公演（高尺スカイドーム）",dt:"2027-01-02 17:00",tag:"ライブ",member:""},
    {group:"nct",title:"NCT 127 台北公演",dt:"2027-01-02",tag:"ライブ",member:""},
    {group:"seventeen",title:"SEVENTEEN JEONGHAN＆JOSHUA BABA抜き最弱王決定戦 出演",dt:"2027-01-03 19:00",tag:"バラエティ",member:""},
    {group:"all",title:"GDA 最愛ドル人気賞 投票締切",dt:"2027-01-03 23:30",tag:"締切",member:""},
    {group:"illit",title:"2027 SHOW! 音楽中心 in JAPAN 1次先行締切",dt:"2027-01-03 23:59",tag:"締切",member:""},
    {group:"twice",title:"2027 SHOW! 音楽中心 in JAPAN 1次先行締切（NAYEON出演）",dt:"2027-01-03 23:59",tag:"締切",member:"NAYEON"},
    {group:"nct",title:"2027 SHOW! 音楽中心 in JAPAN 1次先行締切（NCT JNJM出演）",dt:"2027-01-03 23:59",tag:"締切",member:""},
    {group:"andteam",title:"&TEAM 熊本公演",dt:"2027-01-05",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 熊本公演",dt:"2027-01-06",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 東京ドーム公演",dt:"2027-01-07 18:00",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 東京ドーム公演",dt:"2027-01-08 18:00",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 台北公演",dt:"2027-01-08",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 台北公演",dt:"2027-01-09",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 台北公演",dt:"2027-01-10",tag:"ライブ",member:""},
    {group:"all",title:"GDA（Golden Disc Awards）DAY1",dt:"2027-01-09 20:00",tag:"音楽",member:""},
    {group:"zerobaseone",title:"GDA（Golden Disc Awards）出演",dt:"2027-01-09 20:00",tag:"音楽",member:""},
    {group:"gidle",title:"GDA SOYEON出演",dt:"2027-01-09 20:00",tag:"音楽",member:"SOYEON"},
    {group:"exo",title:"EXO-KASE ソウル公演",dt:"2027-01-09",tag:"ライブ",member:""},
    {group:"all",title:"GDA（Golden Disc Awards）DAY2",dt:"2027-01-10 20:00",tag:"音楽",member:""},
    {group:"ive",title:"GDA（Golden Disc Awards）出演",dt:"2027-01-10 20:00",tag:"音楽",member:""},
    {group:"txt",title:"GDA YEONJUN出演",dt:"2027-01-10 20:00",tag:"音楽",member:"YEONJUN"},
    {group:"exo",title:"EXO-KASE ソウル公演",dt:"2027-01-10",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 仙台公演",dt:"2027-01-10",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 仙台公演",dt:"2027-01-11",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 横浜公演（Kアリーナ）",dt:"2027-01-13 17:00",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 横浜公演（Kアリーナ）",dt:"2027-01-14 17:00",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa マンチェスター公演",dt:"2027-01-14",tag:"ライブ",member:""},
    {group:"gidle",title:"D AWARDS 2027 SOYEON出演（パリ）",dt:"2027-01-15",tag:"音楽",member:"SOYEON"},
    {group:"ateez",title:"D AWARDS 2027 JONGHO出演（パリ）",dt:"2027-01-15",tag:"音楽",member:"JONGHO"},
    {group:"andteam",title:"&TEAM 新潟公演",dt:"2027-01-15",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 新潟公演",dt:"2027-01-16",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa ロンドン公演（The O2）",dt:"2027-01-16",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids バンコク公演",dt:"2027-01-16",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids バンコク公演",dt:"2027-01-17",tag:"ライブ",member:""},
    {group:"exo",title:"EXO-KASE クアラルンプール公演",dt:"2027-01-16",tag:"ライブ",member:""},
    {group:"nct",title:"NCT 127 マカオ公演",dt:"2027-01-16",tag:"ライブ",member:""},
    {group:"txt",title:"D AWARDS 2027 出演（パリ）",dt:"2027-01-16",tag:"音楽",member:""},
    {group:"twice",title:"D AWARDS 2027 JIHYO出演（パリ）",dt:"2027-01-16",tag:"音楽",member:"JIHYO"},
    {group:"seventeen",title:"SEVENTEEN JEONGHAN 真剣遊戯！THEバトルSHOW 出演",dt:"2027-01-18 19:00",tag:"バラエティ",member:"JEONGHAN"},
    {group:"zerobaseone",title:"ZEROBASEONE FINE CONTROL リリース",dt:"2027-01-18 18:00",tag:"カムバ",member:""},
    {group:"aespa",title:"aespa アムステルダム公演",dt:"2027-01-19",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 大阪公演（グランキューブ）",dt:"2027-01-19",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 大阪公演（グランキューブ）",dt:"2027-01-20",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa ストックホルム公演",dt:"2027-01-22",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 仁川公演（ZERO TO ALL）",dt:"2027-01-22 19:00",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 仁川公演（ZERO TO ALL）",dt:"2027-01-23 17:00",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 仁川公演（ZERO TO ALL）",dt:"2027-01-24 16:00",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 岡山公演（倉敷）",dt:"2027-01-22",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 岡山公演（倉敷）",dt:"2027-01-23",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN ジャカルタ公演",dt:"2027-01-23",tag:"ライブ",member:""},
    {group:"exo",title:"EXO-KASE マカオ公演",dt:"2027-01-23",tag:"ライブ",member:""},
    {group:"exo",title:"EXO-KASE マカオ公演",dt:"2027-01-24",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa コペンハーゲン公演",dt:"2027-01-24",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa ベルリン公演",dt:"2027-01-26",tag:"ライブ",member:""},
    {group:"andteam",title:"&TEAM 沖縄公演",dt:"2027-01-28",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa ミラノ公演",dt:"2027-01-29",tag:"ライブ",member:""},
    {group:"ive",title:"IVE ソウルアンコール公演（KSPO DOME）",dt:"2027-01-29 19:30",tag:"ライブ",member:""},
    {group:"ive",title:"IVE ソウルアンコール公演（KSPO DOME）",dt:"2027-01-30 18:00",tag:"ライブ",member:""},
    {group:"ive",title:"IVE ソウルアンコール公演（KSPO DOME）",dt:"2027-01-31 16:00",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 大阪公演（京セラドーム）",dt:"2027-01-30 17:00",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 大阪公演（京セラドーム）",dt:"2027-01-31 16:00",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 釜山公演",dt:"2027-01-30",tag:"ライブ",member:""},
    {group:"seventeen",title:"JEONGHAN X JOSHUA 釜山公演",dt:"2027-01-31",tag:"ライブ",member:""},
    {group:"exo",title:"EXO-KASE ジャカルタ公演",dt:"2027-01-30",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa バルセロナ公演",dt:"2027-01-31",tag:"ライブ",member:""},
    {group:"gidle",title:"i-dle MIYEON ファンコンサート（ソウル）",dt:"2027-01-31 18:00",tag:"ライブ",member:"MIYEON"},
    {group:"aespa",title:"aespa パリ公演",dt:"2027-02-02",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 東京公演（代々木第一体育館）",dt:"2027-02-02",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 東京公演（代々木第一体育館）",dt:"2027-02-03",tag:"ライブ",member:""},
    {group:"exo",title:"EXO-KASE 東京公演（東京ガーデンシアター）",dt:"2027-02-04",tag:"ライブ",member:""},
    {group:"exo",title:"EXO-KASE 東京公演（東京ガーデンシアター）",dt:"2027-02-05",tag:"ライブ",member:""},
    {group:"twice",title:"TWICE コンサートフィルム公開",dt:"2027-02-05",tag:"バラエティ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ソウル公演（INTO THE V）",dt:"2027-02-05",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ソウル公演（INTO THE V）",dt:"2027-02-06",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ソウル公演（INTO THE V）",dt:"2027-02-07",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN 福岡公演（みずほPayPayドーム）",dt:"2027-02-06 17:00",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN 福岡公演（みずほPayPayドーム）",dt:"2027-02-07 16:00",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 神戸公演（GLION ARENA）",dt:"2027-02-13",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ 神戸公演（GLION ARENA）",dt:"2027-02-14",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN 大阪公演（京セラドーム）",dt:"2027-02-19 18:00",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN 大阪公演（京セラドーム）",dt:"2027-02-20 16:00",tag:"ライブ",member:""},
    {group:"redvelvet",title:"IRENE ＆ SEULGI 幕張公演",dt:"2027-02-20",tag:"ライブ",member:""},
    {group:"redvelvet",title:"IRENE ＆ SEULGI 幕張公演",dt:"2027-02-21",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa 東京ドーム公演",dt:"2027-03-06 18:30",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa 東京ドーム公演",dt:"2027-03-07 16:00",tag:"ライブ",member:""},
    {group:"illit",title:"2027 SHOW! 音楽中心 in JAPAN（ベルーナドーム）",dt:"2027-03-13 17:30",tag:"ライブ",member:""},
    {group:"illit",title:"2027 SHOW! 音楽中心 in JAPAN（ベルーナドーム）",dt:"2027-03-14 17:30",tag:"ライブ",member:""},
    {group:"twice",title:"2027 SHOW! 音楽中心 in JAPAN NAYEON出演（ベルーナドーム）",dt:"2027-03-13 17:30",tag:"ライブ",member:"NAYEON"},
    {group:"twice",title:"2027 SHOW! 音楽中心 in JAPAN NAYEON出演（ベルーナドーム）",dt:"2027-03-14 17:30",tag:"ライブ",member:"NAYEON"},
    {group:"nct",title:"2027 SHOW! 音楽中心 in JAPAN NCT JNJM出演（ベルーナドーム）",dt:"2027-03-13 17:30",tag:"ライブ",member:""},
    {group:"nct",title:"2027 SHOW! 音楽中心 in JAPAN NCT JNJM出演（ベルーナドーム）",dt:"2027-03-14 17:30",tag:"ライブ",member:""},
    {group:"illit",title:"CDTVライブ！ライブ！春の大感謝祭 出演（Kアリーナ横浜）",dt:"2027-03-27",tag:"音楽",member:""},
    {group:"andteam",title:"CDTVライブ！ライブ！春の大感謝祭 出演（Kアリーナ横浜）",dt:"2027-03-28",tag:"音楽",member:""},
    {group:"aespa",title:"aespa 大阪公演（京セラドーム）",dt:"2027-04-03 18:30",tag:"ライブ",member:""},
    {group:"aespa",title:"aespa 大阪公演（京セラドーム）",dt:"2027-04-04 16:00",tag:"ライブ",member:""},
    {group:"nct",title:"SBS歌謡大典 NCT WISH出演",dt:"2026-12-24 16:30",tag:"音楽",member:""},
    {group:"nct",title:"MBC歌謡大祭典 NCT WISH出演",dt:"2026-12-31 20:50",tag:"音楽",member:""},
    {group:"bts",title:"BTS CD購入者先行 当落発表・入金開始",dt:"2027-01-29 18:00",tag:"締切",member:""},
    {group:"bts",title:"BTS FC先行 当落発表・入金開始",dt:"2027-02-12 18:00",tag:"締切",member:""},
    {group:"bts",title:"BTS MOBILE先行 受付開始",dt:"2027-02-10 13:00",tag:"締切",member:""},
    {group:"bts",title:"BTS MOBILE先行 受付締切",dt:"2027-02-15 23:59",tag:"締切",member:""},
    {group:"bts",title:"BTS ARMY MEMBERSHIP先行 エントリー開始（Weverse）",dt:"2027-02-15 13:00",tag:"締切",member:""},
    {group:"bts",title:"BTS ARMY MEMBERSHIP先行 エントリー締切（Weverse）",dt:"2027-02-18 23:59",tag:"締切",member:""},
    {group:"bts",title:"BTS ARMY MEMBERSHIP先行 抽選受付開始",dt:"2027-02-25 13:00",tag:"締切",member:""},
    {group:"bts",title:"BTS ARMY MEMBERSHIP先行 抽選受付締切",dt:"2027-02-28 23:59",tag:"締切",member:""},
    {group:"txt",title:"TXT 名古屋公演（バンテリンドーム）",dt:"2027-02-20 17:00",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 名古屋公演（バンテリンドーム）",dt:"2027-02-21 17:00",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 高雄公演",dt:"2027-03-05",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 高雄公演",dt:"2027-03-06",tag:"ライブ",member:""},
    {group:"txt",title:"TXT 高雄公演",dt:"2027-03-07",tag:"ライブ",member:""},
    {group:"txt",title:"TXT クアラルンプール公演",dt:"2027-03-13",tag:"ライブ",member:""},
    {group:"txt",title:"TXT ジャカルタ公演",dt:"2027-03-20",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN ミラノ公演",dt:"2027-02-24",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN パリ公演",dt:"2027-02-27",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN アムステルダム公演",dt:"2027-03-02",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN ベルリン公演",dt:"2027-03-05",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN ベルリン公演",dt:"2027-03-06",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN ロンドン公演（The O2）",dt:"2027-03-08",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN ロンドン公演（The O2）",dt:"2027-03-09",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE 高雄公演（INTO THE V）",dt:"2027-02-13",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE シンガポール公演（INTO THE V）",dt:"2027-02-27",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE 東京公演（有明アリーナ）",dt:"2027-03-12 19:00",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE 東京公演（有明アリーナ）",dt:"2027-03-13 18:00",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE 東京公演（有明アリーナ）",dt:"2027-03-14 16:00",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE シアトル公演（INTO THE V）",dt:"2027-03-31",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE サンフランシスコ公演（INTO THE V）",dt:"2027-04-02",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ロサンゼルス公演（INTO THE V）",dt:"2027-04-03",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ダラス公演（INTO THE V）",dt:"2027-04-06",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE シカゴ公演（INTO THE V）",dt:"2027-04-08",tag:"ライブ",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ニューヨーク公演（INTO THE V）",dt:"2027-04-11",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ ロンドン公演（The O2）",dt:"2027-03-31",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ ロンドン公演（The O2）",dt:"2027-04-01",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ リヨン公演",dt:"2027-04-04",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ リヨン公演",dt:"2027-04-05",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ ベルリン公演",dt:"2027-04-07",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ ベルリン公演",dt:"2027-04-08",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ クラクフ公演",dt:"2027-04-10",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ アムステルダム公演",dt:"2027-04-12",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ ケルン公演",dt:"2027-04-15",tag:"ライブ",member:""},
    {group:"ateez",title:"ATEEZ アントワープ公演",dt:"2027-04-17",tag:"ライブ",member:""},
    {group:"illit",title:"ILLIT PRESS START ENCORE 千葉公演（LaLa arena TOKYO-BAY）",dt:"2026-12-23 18:30",tag:"ライブ",member:""},
    {group:"illit",title:"ILLIT PRESS START ENCORE 千葉公演（LaLa arena TOKYO-BAY）",dt:"2026-12-24 18:30",tag:"ライブ",member:""},
    {group:"illit",title:"ILLIT PRESS START ENCORE 千葉公演（LaLa arena TOKYO-BAY）",dt:"2026-12-26 17:00",tag:"ライブ",member:""},
    {group:"illit",title:"ILLIT PRESS START ENCORE 千葉公演（LaLa arena TOKYO-BAY）",dt:"2026-12-27 17:00",tag:"ライブ",member:""},
    {group:"illit",title:"ILLIT 日テレ 年間ミュージックアワード2026出演",dt:"2026-12-28",tag:"音楽",member:""},
    {group:"illit",title:"ILLIT 第68回 日本レコード大賞出演（TBS）",dt:"2026-12-30 17:30",tag:"音楽",member:""},
    {group:"illit",title:"ILLIT NHK紅白歌合戦出演（It's Me）",dt:"2026-12-31 19:20",tag:"音楽",member:""},
    {group:"andteam",title:"&TEAM NHK紅白歌合戦出演（We on Fire）",dt:"2026-12-31 19:20",tag:"音楽",member:""},
    {group:"bts",title:"Run BTS 2.0 サンパウロ編 Part1 公開（BANGTANTV／Weverse）",dt:"2026-12-25 20:00",tag:"バラエティ",member:""},
    {group:"bts",title:"Run BTS 2.0 サンパウロ編 Part2 公開（BANGTANTV／Weverse）",dt:"2027-01-01 20:00",tag:"バラエティ",member:""},
    {group:"enhypen",title:"ENHYPEN COUNTDOWN JAPAN 26/27出演（幕張メッセ）",dt:"2026-12-30",tag:"音楽",member:""},
    {group:"enhypen",title:"ENHYPEN アブダビ公演（Etihad Arena）",dt:"2027-04-02",tag:"ライブ",member:""},
    {group:"enhypen",title:"ENHYPEN Mad Cool 2027出演（マドリード）",dt:"2027-07-09",tag:"音楽",member:""},
    {group:"straykids",title:"Stray Kids シンガポール公演",dt:"2027-03-06",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids シンガポール公演",dt:"2027-03-07",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids 横浜公演（日産スタジアム）",dt:"2027-04-24 17:30",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids 横浜公演（日産スタジアム）",dt:"2027-04-25 17:00",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids 大阪公演（ヤンマースタジアム長居）",dt:"2027-05-04 17:00",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids 大阪公演（ヤンマースタジアム長居）",dt:"2027-05-05 16:30",tag:"ライブ",member:""},
    {group:"straykids",title:"Stray Kids VR Season2 新宿LUMINE 0 開幕（〜2027/1/17）",dt:"2026-12-24 11:00",tag:"グッズ",member:""},
    {group:"straykids",title:"Stray Kids WINTER POPUP STORE 2027 FC抽選結果発表",dt:"2026-12-25 18:00",tag:"締切",member:""},
    {group:"straykids",title:"Stray Kids WINTER POPUP STORE 2027 一般先着予約開始",dt:"2026-12-29 13:00",tag:"締切",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ソウル公演 FC先行チケット販売開始（Melon Ticket）",dt:"2026-12-29 20:00",tag:"締切",member:""},
    {group:"zerobaseone",title:"ZEROBASEONE ソウル公演 一般チケット販売開始（Melon Ticket）",dt:"2026-12-30 20:00",tag:"締切",member:""},
    {group:"straykids",title:"Stray Kids WINTER POPUP STORE 2027 東京・大阪・愛知 開店",dt:"2027-01-02",tag:"グッズ",member:""},
    {group:"ive",title:"IVE MUFGスタジアム公演 DIVE JAPAN長期会員先行 締切",dt:"2027-01-07 23:59",tag:"締切",member:""},
    {group:"ive",title:"IVE MUFGスタジアム公演 DIVE JAPAN 2次先行 受付開始（全会員）",dt:"2027-01-08 18:00",tag:"締切",member:""},
    {group:"ive",title:"IVE MUFGスタジアム公演 長期会員先行 当落発表・入金開始",dt:"2027-01-15 15:00",tag:"締切",member:""},
    {group:"ive",title:"IVE MUFGスタジアム公演 長期会員先行 入金締切",dt:"2027-01-18 23:00",tag:"締切",member:""},
    {group:"straykids",title:"Lee Know ソロデビューアルバム KNOW リリース",dt:"2027-01-19 14:00",tag:"カムバ",member:"Lee Know"},
    {group:"ive",title:"IVE MUFGスタジアム公演 DIVE JAPAN 2次先行 締切",dt:"2027-01-19 23:59",tag:"締切",member:""},
    {group:"ive",title:"IVE MUFGスタジアム公演 DIVE JAPAN 3次先行 受付開始（全会員）",dt:"2027-01-20 12:00",tag:"締切",member:""},
    {group:"ive",title:"IVE MUFGスタジアム公演 DIVE JAPAN 3次先行 締切",dt:"2027-01-27 23:59",tag:"締切",member:""},
    {group:"ive",title:"IVE 東京公演（MUFGスタジアム）",dt:"2027-07-03 17:00",tag:"ライブ",member:""},
    {group:"ive",title:"IVE 東京公演（MUFGスタジアム）",dt:"2027-07-04 17:00",tag:"ライブ",member:""}
  ];
  var BUILTIN_DEADLINES=[
    {group:"itzy",show:"ITZY ALL IN Pre-saveキャンペーン",apply:"2026-12-21",note:"締切 2026/12/21 23:59"},
    {group:"illit",show:"2027 SHOW! 音楽中心 in JAPAN 1次先行",apply:"2027-01-03",note:"受付 2026/12/26 12:00〜2027/1/3 23:59"},
    {group:"twice",show:"2027 SHOW! 音楽中心 in JAPAN 1次先行（NAYEON出演）",apply:"2027-01-03",note:"受付 2026/12/26 12:00〜2027/1/3 23:59"},
    {group:"nct",show:"2027 SHOW! 音楽中心 in JAPAN 1次先行（NCT JNJM出演）",apply:"2027-01-03",note:"受付 2026/12/26 12:00〜2027/1/3 23:59"},
    {group:"bts",show:"BTS CD購入者先行",apply:"2027-01-14",note:"受付 2027/1/7 13:00〜1/14 23:59"},
    {group:"bts",show:"BTS FC先行",apply:"2027-02-01",note:"受付 2027/1/27 13:00〜2/1 23:59"},
    {group:"bts",show:"BTS MOBILE先行",apply:"2027-02-15",note:"受付 2027/2/10 13:00〜2/15 23:59"},
    {group:"bts",show:"BTS ARMY MEMBERSHIP先行",apply:"2027-02-28",note:"Weverseエントリー 2027/2/15 13:00〜2/18 23:59、抽選受付 2/25 13:00〜2/28 23:59"},
    {group:"ive",show:"IVE MUFGスタジアム DIVE JAPAN長期会員先行",apply:"2027-01-07",note:"受付 2026/12/23 18:00〜2027/1/7 23:59（3年以上継続会員）"},
    {group:"ive",show:"IVE MUFGスタジアム DIVE JAPAN 2次先行",apply:"2027-01-19",note:"受付 2027/1/8 18:00〜1/19 23:59（全会員）"},
    {group:"ive",show:"IVE MUFGスタジアム DIVE JAPAN 3次先行",apply:"2027-01-27",note:"受付 2027/1/20 12:00〜1/27 23:59（全会員）"}
  ];
  // 12. JST自動変換カムバカレンダー＋メンバー/活動フィルター
  function lifeComeback(){
    var events=loadJSON("krt_events",[]);
    var filter=storeGet("krt_ev_filter")||"すべて";
    var tags=["すべて","音楽","バラエティ","グッズ","ライブ","カムバ","締切","誕生日"].concat(memberNames());
    var bdays=oshiBirthdays().map(function(b){ return {title:b[0]+" 誕生日",dt:"",tag:"誕生日",member:"",left:daysUntil(b[1],b[2]),md:b[1]+"/"+b[2]}; });
    var tkEv=curThemeKey();
    var builtinEv=BUILTIN_EVENTS.filter(function(e){ return e.group==="all"||e.group===tkEv; })
      .map(function(e){ return {title:e.title,dt:e.dt,tag:e.tag,member:e.member,left:daysLeft(e.dt),builtin:true}; });
    var list=events.map(function(e,i){ return {title:e.title,dt:e.dt,tag:e.tag,member:e.member,left:daysLeft(e.dt),i:i}; })
      .concat(builtinEv).concat(bdays)
      .filter(function(e){ return filter==="すべて"||e.tag===filter||e.member===filter; })
      .sort(function(a,b){ var av=a.left==null?9999:(a.left<0?10000-a.left:a.left); var bv=b.left==null?9999:(b.left<0?10000-b.left:b.left); return av-bv; });
    $("lifeBody").innerHTML=lifeTitle(oshiName()+" カムバカレンダー","確認済みの予定は最初から入れてあるよ（2026-12-24確認）。海外時間の告知を貼るとJSTに直して追加もできるよ")
      +"<div class='fx-chips'>"+tags.map(function(t){ return "<button type='button' class='fx-chip"+(t===filter?" on":"")+"' data-evfilter='"+esc(t)+"'>"+esc(t)+"</button>"; }).join("")+"</div>"
      +(list.length?list.map(function(e){
          return "<div class='life-item'><span class='fx-tag'>"+esc(e.tag||"予定")+"</span>"+(e.member?"<span class='fx-tag'>"+esc(e.member)+"</span>":"")
            +"<b>"+esc(e.title)+"</b><span class='fx-left'>"+leftLabel(e.left)+"</span><br><span class='life-meta'>"+esc(e.dt?e.dt+" JST":(e.md||""))+"</span>"
            +(e.i!=null?" <button type='button' class='life-del' data-evshare='"+e.i+"'>みんなに共有</button> <button type='button' class='life-del' data-evdel='"+e.i+"'>削除</button>":"")+"</div>";
        }).join(""):"<div class='music-empty'>この絞り込みの予定はまだないよ</div>")
      +"<div class='oshi-sec-title'>告知を貼って追加</div>"
      +"<textarea class='fx-ta' id='evPaste' placeholder='例：2026-12-25 18:00 KST MV公開（海外の告知をそのまま貼ってね）'></textarea>"
      +"<button type='button' class='btn btn-sub' id='evParse'>貼った告知から読み取る</button>"
      +"<div class='fx-form'><input id='evTitle' type='text' maxlength='60' placeholder='予定名（例：MV解禁）'>"
      +"<div class='fx-row'><input id='evDate' type='date'><input id='evTime' type='time' value='18:00'></div>"
      +"<div class='fx-row'><select class='fx-sel' id='evTz'>"+Object.keys(TZ_OFF).map(function(z){ return "<option"+(z==="KST"?" selected":"")+">"+z+"</option>"; }).join("")+"</select>"
      +"<select class='fx-sel' id='evTag'>"+["カムバ","音楽","バラエティ","グッズ","ライブ","締切"].map(function(t){ return "<option>"+t+"</option>"; }).join("")+"</select>"
      +"<select class='fx-sel' id='evMember'><option value=''>全員</option>"+memberNames().map(function(m){ return "<option>"+esc(m)+"</option>"; }).join("")+"</select></div>"
      +"<div class='life-meta' id='evPreview'></div>"
      +"<button type='button' class='btn' id='evAdd'>JSTに変換して追加</button>"
      +"<button type='button' class='btn btn-sub' id='evAddShare' style='margin-top:8px'>追加して、みんなにも共有する</button></div>"
      +sharedCalHTML("ev");
    function preview(){
      var d=$("evDate").value,t=$("evTime").value||"00:00";
      if(!d){ $("evPreview").textContent=""; return; }
      var dp=d.split("-"),tp=t.split(":");
      $("evPreview").textContent="日本時間では "+toJST(+dp[0],+dp[1],+dp[2],+tp[0],+tp[1],$("evTz").value)+" JST だよ";
    }
    ["evDate","evTime","evTz"].forEach(function(id){ $(id).addEventListener("change",preview); });
    $("evParse").addEventListener("click",function(){
      var txt=$("evPaste").value;
      var m=txt.match(/([0-9]{4})[-/]([0-9]{1,2})[-/]([0-9]{1,2})[^0-9]{0,12}([0-9]{1,2}):([0-9]{2})[ ]*(KST|JST|EST|EDT|PST|PDT|UTC|GMT|CET|CEST)?/i)
        || txt.match(/([0-9]{1,2})[/]([0-9]{1,2})[^0-9]{0,12}([0-9]{1,2}):([0-9]{2})[ ]*(KST|JST|EST|EDT|PST|PDT|UTC|GMT|CET|CEST)?/i);
      if(!m){ alert("日時が読み取れなかったよ。下の欄に直接入れてね"); return; }
      var y,mo,d,h,mi,tz;
      if(m.length>=7){ y=+m[1];mo=+m[2];d=+m[3];h=+m[4];mi=+m[5];tz=(m[6]||"KST").toUpperCase(); }
      else { y=new Date().getFullYear();mo=+m[1];d=+m[2];h=+m[3];mi=+m[4];tz=(m[5]||"KST").toUpperCase(); }
      function p(n){ return (n<10?"0":"")+n; }
      $("evDate").value=y+"-"+p(mo)+"-"+p(d); $("evTime").value=p(h)+":"+p(mi); $("evTz").value=tz;
      if(!$("evTitle").value) $("evTitle").value=txt.replace(m[0],"").trim().slice(0,60)||"推しの予定";
      preview();
    });
    function readEvForm(){
      if(!$("evTitle").value.trim()||!$("evDate").value){ alert("予定名と日付を入れてね"); return null; }
      var dp=$("evDate").value.split("-"),tp=($("evTime").value||"00:00").split(":");
      return {title:$("evTitle").value.trim(),dt:toJST(+dp[0],+dp[1],+dp[2],+tp[0],+tp[1],$("evTz").value),tag:$("evTag").value,member:$("evMember").value};
    }
    function addEvent(ev){
      if(events.some(function(e){ return e.title===ev.title&&e.dt===ev.dt; })) return false;
      events.push(ev); saveJSON("krt_events",events); return true;
    }
    $("evAdd").addEventListener("click",function(){
      var ev=readEvForm(); if(!ev) return;
      addEvent(ev); lifeComeback();
    });
    $("evAddShare").addEventListener("click",function(){
      var ev=readEvForm(); if(!ev) return;
      postSharedCal(ev).then(function(ok){ if(ok){ addEvent(ev); lifeComeback(); } });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-evshare]"),function(b){ b.addEventListener("click",function(){
      var ev=events[+b.getAttribute("data-evshare")];
      if(!ev||!calDateOk(ev.dt)){ alert("この予定は共有できない形だよ"); return; }
      postSharedCal(ev).then(function(ok){ if(ok) lifeComeback(); });
    }); });
    bindSharedCal("ev",function(it){ return addEvent({title:it.title,dt:it.dt,tag:it.tag||"予定",member:it.member||""}); },lifeComeback);
    Array.prototype.forEach.call(document.querySelectorAll("[data-evfilter]"),function(b){ b.addEventListener("click",function(){ storeSet("krt_ev_filter",b.getAttribute("data-evfilter")); lifeComeback(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-evdel]"),function(b){ b.addEventListener("click",function(){ events.splice(+b.getAttribute("data-evdel"),1); saveJSON("krt_events",events); lifeComeback(); }); });
  }

  // 13. FC・チケッティング締切リマインダー
  function lifeDeadline(){
    var items=loadJSON("krt_deadlines",[]);
    var steps=[["apply","申込"],["result","当落発表"],["pay","入金"]];
    var tkDl=curThemeKey();
    var builtinDl=BUILTIN_DEADLINES.filter(function(x){ return x.group===tkDl; });
    var dlDone=loadJSON("krt_deadline_builtin_done",{});
    $("lifeBody").innerHTML=lifeTitle("FC・チケッティング締切リマインダー","確認済みの先行受付は最初から入れてあるよ。申込・当落・入金を分けてチェック！")
      +(builtinDl.length?builtinDl.map(function(it,i){
          return "<div class='life-item'><span class='fx-tag'>内蔵</span><b>"+esc(it.show)+"</b><span class='fx-left'>締切 "+leftLabel(daysLeft(it.apply))+"</span>"
            +"<br><span class='life-meta'>"+esc(it.note)+"</span>"
            +"<label class='fx-check'><input type='checkbox' data-bdl='"+i+"'"+(dlDone[it.show]?" checked":"")+"> 申込した</label></div>";
        }).join(""):"")
      +(items.length?items.map(function(it,i){
          var next=steps.filter(function(s){ return !it.done[s[0]]&&it[s[0]]; })[0];
          return "<div class='life-item'><b>"+esc(it.show)+"</b>"+(next?"<span class='fx-left'>"+next[1]+" "+leftLabel(daysLeft(it[next[0]]))+"</span>":"<span class='fx-left'>完了 ✦</span>")
            +steps.map(function(s){
              return "<label class='fx-check'><input type='checkbox' data-dl='"+i+":"+s[0]+"'"+(it.done[s[0]]?" checked":"")+"> "+s[1]+" <span class='life-meta'>"+esc(it[s[0]]||"未定")+(it[s[0]]?"（"+leftLabel(daysLeft(it[s[0]]))+"）":"")+"</span></label>";
            }).join("")
            +"<button type='button' class='life-del' data-dldel='"+i+"'>削除</button></div>";
        }).join(""):"<div class='music-empty'>まだ登録がないよ</div>")
      +"<div class='fx-form'><input id='dlShow' type='text' maxlength='60' placeholder='公演・FC名'>"
      +"<label class='life-meta'>申込締切</label><input id='dlApply' type='date'>"
      +"<label class='life-meta'>当落発表日</label><input id='dlResult' type='date'>"
      +"<label class='life-meta'>入金期限</label><input id='dlPay' type='date'>"
      +"<button type='button' class='btn' id='dlAdd'>リマインダーを追加</button></div>";
    Array.prototype.forEach.call(document.querySelectorAll("[data-bdl]"),function(c){ c.addEventListener("change",function(){
      var it=builtinDl[+c.getAttribute("data-bdl")]; dlDone[it.show]=c.checked; saveJSON("krt_deadline_builtin_done",dlDone); lifeDeadline();
    }); });
    $("dlAdd").addEventListener("click",function(){
      if(!$("dlShow").value.trim()){ alert("公演・FC名を入れてね"); return; }
      items.push({show:$("dlShow").value.trim(),apply:$("dlApply").value,result:$("dlResult").value,pay:$("dlPay").value,done:{}});
      saveJSON("krt_deadlines",items); lifeDeadline();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dl]"),function(c){ c.addEventListener("change",function(){
      var p=c.getAttribute("data-dl").split(":"); items[+p[0]].done[p[1]]=c.checked; saveJSON("krt_deadlines",items); lifeDeadline();
    }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dldel]"),function(b){ b.addEventListener("click",function(){ items.splice(+b.getAttribute("data-dldel"),1); saveJSON("krt_deadlines",items); lifeDeadline(); }); });
  }

  // 14. トレカ・グッズ所持チェックリスト（所持/求め/譲り）
  function lifeCollection(){
    var items=loadJSON("krt_goods",[]);
    var filter=storeGet("krt_col_filter")||"すべて";
    var states=[["have","所持","#22c55e"],["want","求め","#ec4899"],["give","譲り","#3b82f6"]];
    function st(g){ return g.status||(g.done?"have":"want"); }
    var counts={have:0,want:0,give:0};
    items.forEach(function(g){ counts[st(g)]++; });
    var shown=items.map(function(g,i){ return {g:g,i:i}; }).filter(function(x){ return filter==="すべて"||st(x.g)===filter; });
    $("lifeBody").innerHTML=lifeTitle(oshiName()+" 所持チェックリスト","タップで 所持→求め→譲り と切り替わるよ。交換の画像代わりにも")
      +"<div class='fx-chips'>"+[["すべて","すべて"],["have","所持 "+counts.have],["want","求め "+counts.want],["give","譲り "+counts.give]].map(function(f){
          return "<button type='button' class='fx-chip"+(filter===f[0]?" on":"")+"' data-colfilter='"+f[0]+"'>"+f[1]+"</button>";
        }).join("")+"</div>"
      +(shown.length?shown.map(function(x){
          var g=x.g,cur=states.filter(function(s){ return s[0]===st(g); })[0];
          return "<div class='life-item' style='display:flex;gap:10px;align-items:center'>"
            +(g.image?"<img class='goods-thumb' src='"+esc(g.image)+"' alt=''>":"")
            +"<span style='flex:1;min-width:0;font-size:13px'>"+esc(g.name)+(g.series?" <span class='fx-tag'>"+esc(g.series)+"</span>":"")+(g.url?" <a href='"+esc(g.url)+"' target='_blank' rel='noopener' style='font-size:11px;font-weight:800'>元画像 ↗</a>":"")+"</span>"
            +"<button type='button' class='fx-status' data-colst='"+x.i+"' style='background:"+cur[2]+"'>"+cur[1]+"</button>"
            +"<button type='button' class='life-del' data-coldel='"+x.i+"'>削除</button></div>";
        }).join(""):"<div class='music-empty'>ここはまだ空っぽ。下で画像検索して追加してね</div>")
      +pcSearchHTML("col",oshiName())
      +pcUploadHTML("col",items)
      +"<div class='fx-form'><div class='life-row'><input id='colName' type='text' maxlength='60' placeholder='手入力でも追加できるよ'></div>"
      +"<button type='button' class='btn btn-sub' id='colAdd'>手入力で追加</button></div>";
    function save(){ return saveJSON("krt_goods",items); }
    Array.prototype.forEach.call(document.querySelectorAll("[data-colfilter]"),function(b){ b.addEventListener("click",function(){ storeSet("krt_col_filter",b.getAttribute("data-colfilter")); lifeCollection(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-colst]"),function(b){ b.addEventListener("click",function(){
      var g=items[+b.getAttribute("data-colst")];
      var order=["have","want","give"];
      g.status=order[(order.indexOf(st(g))+1)%3]; g.done=g.status==="have";
      save(); lifeCollection();
    }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-coldel]"),function(b){ b.addEventListener("click",function(){ items.splice(+b.getAttribute("data-coldel"),1); save(); lifeCollection(); }); });
    $("colAdd").addEventListener("click",function(){ if(!$("colName").value.trim())return; items.push({name:$("colName").value.trim(),status:"want",done:false}); save(); lifeCollection(); });
    bindPcSearch("col",items,save,lifeCollection);
    bindPcUpload("col",items,save,lifeCollection);
  }

  // 15. 現場参戦ログ
  function lifeLog(){
    var logs=loadJSON("krt_logs",[]);
    $("lifeBody").innerHTML=lifeTitle(oshiName()+" 現場参戦ログ","日程・会場・座席・セトリ・感想を1枚のカードに")
      +(logs.length?logs.map(function(l,i){
          return "<div class='life-item' style='transform:rotate("+(i%2?".7":"-.7")+"deg)'><span class='fx-tag'>"+esc(l.date)+"</span><b>"+esc(l.show)+"</b>"
            +"<br><span class='life-meta'>"+esc(l.place)+(l.seat?" ／ 座席 "+esc(l.seat):"")+"</span>"
            +(l.setlist?"<br><span class='life-meta'>セトリ："+esc(l.setlist)+"</span>":"")
            +(l.memo?"<br>"+esc(l.memo):"")
            +"<br><button type='button' class='chip' data-logshare='"+i+"' style='margin-top:8px'>まとめをコピー</button> "
            +"<button type='button' class='life-del' data-logdel='"+i+"'>削除</button></div>";
        }).join(""):"<div class='music-empty'>まだ参戦ログがないよ。次の現場から残そう ✦</div>")
      +"<div class='fx-form'><input id='logShow' type='text' maxlength='60' placeholder='公演名'>"
      +"<div class='fx-row'><input id='logDate' type='date'><input id='logPlace' type='text' maxlength='40' placeholder='会場'></div>"
      +"<input id='logSeat' type='text' maxlength='40' placeholder='座席メモ（例：アリーナ A3 5列）'>"
      +"<textarea class='fx-ta' id='logSet' placeholder='セトリ（覚えてる範囲でOK）'></textarea>"
      +"<textarea class='fx-ta' id='logMemo' placeholder='感想・思い出'></textarea>"
      +"<button type='button' class='btn' id='logAdd'>参戦ログを追加</button></div>";
    $("logAdd").addEventListener("click",function(){
      if(!$("logShow").value.trim()){ alert("公演名を入れてね"); return; }
      logs.unshift({show:$("logShow").value.trim(),date:$("logDate").value,place:$("logPlace").value,seat:$("logSeat").value,setlist:$("logSet").value,memo:$("logMemo").value});
      saveJSON("krt_logs",logs); lifeLog();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-logdel]"),function(b){ b.addEventListener("click",function(){ logs.splice(+b.getAttribute("data-logdel"),1); saveJSON("krt_logs",logs); lifeLog(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-logshare]"),function(b){ b.addEventListener("click",function(){
      var l=logs[+b.getAttribute("data-logshare")];
      copyText("✦ 参戦まとめ ✦"+NL+l.date+" "+l.show+NL+l.place+(l.seat?" ／ "+l.seat:"")+NL+(l.memo||"")+NL+"#"+oshiName()+" #推し活",b);
    }); });
  }

  // 16. 推しを好きになった日カウンター＋年表
  function lifeSince(){
    var m=selectedOshi();
    var key="krt_since_"+(m?m.id:"none");
    var since=storeGet(key)||"";
    var tl=loadJSON("krt_timeline",[]);
    var days=since?Math.floor((new Date()-new Date(since+"T00:00:00"))/86400000):null;
    $("lifeBody").innerHTML=lifeTitle(oshiName()+"を好きになった日","推し始めた日から、今日まで何日？")
      +(days!=null&&days>=0?"<div class='fx-big'>"+(days+1)+"日目</div><div class='life-meta' style='text-align:center'>"+esc(since)+" から推してるよ ♡</div>"
        :"<div class='music-empty'>好きになった日を選んでね</div>")
      +"<div class='fx-form'><input id='sinceDate' type='date' value='"+esc(since)+"'>"
      +"<button type='button' class='btn' id='sinceSave'>この日に設定</button></div>"
      +"<div class='oshi-sec-title'>わたしの推し年表</div>"
      +(tl.length?"<div class='fx-tl'>"+tl.slice().sort(function(a,b){ return a.date<b.date?-1:1; }).map(function(t){
          return "<div class='life-item'><span class='fx-tag'>"+esc(t.date)+"</span><b>"+esc(t.title)+"</b>"+(t.memo?"<br><span class='life-meta'>"+esc(t.memo)+"</span>":"")+"</div>";
        }).join("")+"</div>":"<div class='music-empty'>ハマったカムバや思い出の動画を時系列で残そう</div>")
      +"<div class='fx-form'><div class='fx-row'><input id='tlDate' type='date'><input id='tlTitle' type='text' maxlength='60' placeholder='出来事（例：沼落ちしたMV）'></div>"
      +"<input id='tlMemo' type='text' maxlength='100' placeholder='メモ（任意）'>"
      +"<button type='button' class='btn btn-sub' id='tlAdd'>年表に追加</button></div>";
    $("sinceSave").addEventListener("click",function(){ if($("sinceDate").value){ storeSet(key,$("sinceDate").value); lifeSince(); } });
    $("tlAdd").addEventListener("click",function(){
      if(!$("tlTitle").value.trim()||!$("tlDate").value){ alert("日付と出来事を入れてね"); return; }
      tl.push({date:$("tlDate").value,title:$("tlTitle").value.trim(),memo:$("tlMemo").value});
      saveJSON("krt_timeline",tl); lifeSince();
    });
  }


  // 公式掛け声（応援法）内蔵データ：メンバーコール順中心。歌詞全文は載せず掛け声パートのみ。
  // 曲ごとに異なるため、確実なものだけ収録。不明な曲は載せない。
  var CHANTS={
    bts:{call:"김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!",kana:"キムナムジュン！キムソクジン！ミンユンギ！チョンホソク！パクジミン！キムテヒョン！チョンジョングク！BTS！",
      songs:[["DNA","イントロで名前コール×2 |  | 本名を年齢順に | 김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!" + NL + "サビのDNAのあと | ビーティーエス！×3 |  | BTS! BTS! BTS!" + NL + "ブリッジは一緒に | ラララララ |  | La la la la la"],
             ["MIC Drop","イントロで名前コール×2 |  | 本名を年齢順に | 김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!" + NL + "サビの合いの手 | バルバルジョシム | 足元注意 | 발 발 조심!" + NL + "続けて | ノネマルマルジョシム | 言葉に注意 | 너네 말 말 조심!"],
             ["IDOL","イントロで名前コール |  | 本名を年齢順に | 김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!" + NL + "サビで一緒に | オルッス！ | よっしゃ | 얼쑤!" + NL + "掛け声 | ジファジャ！ | 興（フン） | 지화자!"],
             ["Boy With Luv","イントロで名前コール |  | 本名を年齢順に | 김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!" + NL + "サビで一緒に | オーマイマイマイ |  | Oh my my my"],
             ["Fire (불타오르네)","イントロで名前コール |  | 本名を年齢順に | 김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!" + NL + "サビで叫ぶ | プルタオルネ！ | 燃え上がれ | 불타오르네!"],
             ["Body to Body","開始10秒ごろ名前コール |  | 公式応援法で指定 | 김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!"]]},
    aespa:{call:"카리나! 지젤! 윈터! 닝닝! 에스파!",kana:"カリナ！ジゼル！ウィンター！ニンニン！エスパ！",
      songs:[["Black Mamba","イントロで活動名コール |  | 年齢順 | 카리나! 지젤! 윈터! 닝닝! 에스파!" + NL + "サビで一緒に | マンバ！ |  | Mamba!"],
             ["Next Level","イントロで活動名コール |  | 年齢順 | 카리나! 지젤! 윈터! 닝닝! 에스파!" + NL + "合いの手 | ネクストレベル！ |  | Next Level!"],
             ["Spicy","イントロで活動名コール |  | 年齢順 | 카리나! 지젤! 윈터! 닝닝! 에스파!" + NL + "サビで一緒に | スパイシー！ |  | Spicy!"],
             ["Drama","冒頭で叫ぶ | エスパ！ |  | 에스파!" + NL + "サビの合いの手 | ヘイヘイ！ |  | hey hey!" + NL + "間奏でカウント | スリー・トゥー・ワン |  | 3, 2, 1"],
             ["Supernova","冒頭の追いかけコール | ルックアットミーゴー |  | Look at me go!" + NL + "合いの手 | ホットホットホットホット |  | hot hot hot hot!" + NL + "決めどころ | ドロップ！ |  | Drop!" + NL + "サビで一緒に | ススススーパーノヴァ ノヴァ！ |  | Su-su-su-Supernova, Nova!"],
             ["Whiplash","プレコーラスのあと | エスパ！ |  | 에스파!" + NL + "サビの追いかけコール | ウィップラッシュ！ |  | Whiplash!" + NL + "合いの手 | ビッグフラッシュ！シンクファスト！ |  | big flash! Think fast!" + NL + "合いの手 | ディッドザット！ビーンバッド！ |  | did that! been bad!"]]},
    seventeen:{call:"최승철! 윤정한! 홍지수! 문준휘! 권순영! 전원우! 이지훈! 서명호! 김민규! 이석민! 부승관! 최한솔! 이찬! 세븐틴!",kana:"チェスンチョル！ユンジョンハン！ホンジス！ムンジュンフィ！クォンスニョン！チョンウォヌ！イジフン！ソミョンホ！キムミンギュ！イソクミン！ブスングァン！チェハンソル！イチャン！セブンティーン！",
      songs:[["아주 NICE (VERY NICE)","イントロで名前コール |  | 本名を年齢順に | 최승철! 윤정한! 홍지수! 문준휘! 권순영! 전원우! 이지훈! 서명호! 김민규! 이석민! 부승관! 최한솔! 이찬! 세븐틴!" + NL + "サビで一緒に | アジュナイス！ | とてもナイス | 아주 NICE!"],
             ["Left & Right","サビの左右パートに合わせて | チャ／ウ | 左／右 | 좌! 우!"],
             ["HIT","終盤に名前コール→逆順コール |  | 年齢順のあと逆順 | 최승철! 윤정한! … 이찬! → 이찬! … 최승철!"],
             ["손오공 (Super)","イントロは名前だけコール | スンチョル！ジョンハン！…チャン！ | 姓なしで年齢順 | 승철! 정한! 지수! 준휘! 순영! 원우! 지훈! 명호! 민규! 석민! 승관! 한솔! 찬! 세븐틴 Right Here!" + NL + "サビで一緒に | ダルムダリムダ！ |  | DARUMDARIMDA!"],
             ["음악의 신 (God of Music)","冒頭の合いの手 | セブンティーン！ |  | 세븐틴!" + NL + "サビで一緒に | クンチパクチ クンクンチパクチ イェ！ |  | 쿵치팍치 쿵쿵치팍치 예!" + NL + "終盤に名前コール |  | 本名を年齢順に | 최승철! 윤정한! 홍지수! 문준휘! 권순영! 전원우! 이지훈! 서명호! 김민규! 이석민! 부승관! 최한솔! 이찬! 세븐틴!"],
             ["MAESTRO","冒頭の合いの手 | セブンティーン ライトヒア！ |  | SEVENTEEN Right here!"],
             ["HOT","サビで一緒に | ホットホットホット！ |  | HOT HOT HOT!"]]},
    blackpink:{call:"김지수! 김제니! 박채영! 라리사! 블랙핑크!",kana:"キムジス！キムジェニ！パクチェヨン！ラリサ！ブラックピンク！",
      songs:[["뚜두뚜두 (DDU-DU DDU-DU)","サビで一緒に | トゥドゥトゥドゥ！ |  | 뚜두뚜두!" + NL + "合いの手 | ブラックピンク！ |  | BLACKPINK!"],
             ["Kill This Love","サビで一緒に | キルディスラブ！ |  | Kill this love!" + NL + "合いの手 | ランパンパンパンパンパン |  | Rum pum pum pum pum pum pum"],
             ["How You Like That","冒頭で一緒に | ブラックピンク イン ユア エリア |  | BLACKPINK in your area" + NL + "サビの合いの手 | バラビンバラブンブンブン |  | 바라빔 바라붐 붐붐" + NL + "アウトロで叫ぶ | ブラックピンク！ |  | BLACKPINK!"],
             ["Pink Venom","サビで一緒に | ピンクヴェノム！ |  | Pink Venom!" + NL + "合いの手 | テイストザットピンクヴェノム |  | Taste that pink venom"],
             ["Shut Down","サビで一緒に | シャットダウン！ |  | Shut down!"]]},
    twice:{call:"임나연! 유정연! 모모짱! 사나짱! 박지효! 미나짱! 김다현! 손채영! 조쯔위! 원 인 어 밀리언! 세상에 단 하나뿐인 트.와.이.스!",kana:"イムナヨン！ユジョンヨン！モモチャン！サナチャン！パクジヒョ！ミナチャン！キムダヒョン！ソンチェヨン！チョツウィ！ワンインナミリオン！セサンエ ダン ハナップニン トゥワイス！",
      songs:[["TT","イントロでフルコール |  | 日本メンバーは「짱」付き | 임나연! 유정연! 모모짱! 사나짱! 박지효! 미나짱! 김다현! 손채영! 조쯔위! 원 인 어 밀리언! 세상에 단 하나뿐인 트.와.이.스!" + NL + "サビで一緒に | アイムライクティーティー |  | I'm like TT"],
             ["CHEER UP","サナのパートに合わせて | シャイシャイシャイ | 決めフレーズ | shy shy shy!"],
             ["FANCY","イントロで略称コール | ナジョンモ サジミ ダチェツ ワンインアミリオン ティーダブリューアイシーイー！ | 頭文字を3人ずつ | 나정모! 사지미! 다채쯔! One in a million! T.W.I.C.E!" + NL + "サビで一緒に | ファンシー！ |  | FANCY!"],
             ["Feel Special","イントロで略称コール | ナジョンモ サジミ ダチェツ ハムッケヨソ ヘンボッケ ワンス トゥワイス チャラジャ！ | 一緒だから幸せ、ONCE・TWICEがんばろう | 나정모! 사지미! 다채쯔! 함께여서 행복해! 원스! 트와이스! 잘하자!" + NL + "アウトロでフルネームコール | イムナヨン！ユジョンヨン！モモチャン！サナチャン！パクジヒョ！ミナチャン！キムダヒョン！ソンチェヨン！チョツウィ！ | 最後に眩しいほど愛してる TWICE | 임나연! 유정연! 모모짱! 사나짱! 박지효! 미나짱! 김다현! 손채영! 조쯔위! One in a million! 눈부시게 사랑해! 트와이스!"],
             ["What is Love?","サビで一緒に | ワットイズラブ？ |  | What is love?"],
             ["YES or YES","サビで一緒に | イエスオアイエス！ |  | YES or YES!"],
             ["Dance The Night Away","サビで一緒に | ダンスザナイトアウェイ |  | Dance the night away"]]},
    straykids:{call:"방찬! 이민호! 서창빈! 황현진! 한지성! 이용복! 김승민! 양정인! 스트레이키즈!",kana:"バンチャン！イミンホ！ソチャンビン！ファンヒョンジン！ハンジソン！イヨンボク！キムスンミン！ヤンジョンイン！ストレイキッズ！",
      songs:[["神메뉴 (God's Menu)","イントロで叫ぶ | ス・トゥ・レ・イ・キ・ジュ！ | グループ名を1音ずつ | 스.트.레.이.키.즈!" + NL + "サビで一緒に | ドゥドゥドゥドゥドゥドゥ |  | DU DU DU DU DU DU" + NL + "続けて | タンタッタンタン |  | 탕 탕 탕탕" + NL + "合いの手 | ホット！ |  | hot!" + NL + "合いの手 | ッタ！ラク！ | 開けて！解錠！ | 따! 락!"],
             ["소리꾼 (Thunderous)","サビで一緒に | ソリクン！ |  | 소리꾼!"],
             ["MANIAC","サビで一緒に | マニアック！ |  | MANIAC!"],
             ["CASE 143","サビで一緒に | ワンフォースリー！ |  | 143!"],
             ["특 (S-Class)","サビで一緒に | エスクラス！ |  | S-Class!"],
             ["락 (樂) (LALALALA)","サビで一緒に | ララララ！ |  | 락락락락!"],
             ["Chk Chk Boom","サビで一緒に | チクチクブーム！ |  | Chk Chk Boom!"]]},
    ive:{call:"안유진! 가을! 나오이 레이! 장원영! 김지원! 이현서! 아이브!",kana:"アンユジン！ガウル！ナオイレイ！チャンウォニョン！キムジウォン！イヒョンソ！アイブ！",
      songs:[["ELEVEN","イントロで名前コール |  | 本名を年齢順に | 안유진! 가을! 나오이 레이! 장원영! 김지원! 이현서! 아이브!"],
             ["LOVE DIVE","冒頭で叫ぶ | ッチョドゥルゲ！アイブ！ | 飛び込むよ！IVE！ | 뛰어들게! 아이브!" + NL + "ダンスブレイクで2人ずつ名前コール | ユジン！ガウル！スムチャムゴ LOVE DIVE！レイ！ウォニョン！スムチャムゴ LOVE DIVE！リズ！イソ！スムチャムゴ LOVE DIVE！アイブラン！スムチャムゴ LOVE DIVE！ | 息を止めてLOVE DIVE | 유진! 가을! 숨 참고 love dive! 레이! 원영! 숨 참고 love dive! 리즈! 이서! 숨 참고 love dive! 아이브랑! 숨 참고 love dive!" + NL + "合いの手 | オソワソ ラブダイブ！ | ようこそLOVE DIVE | 어서 와서 LOVE DIVE!"],
             ["After LIKE","サビで一緒に | アフターライク！ |  | After LIKE!"],
             ["I AM","サビで一緒に | アイアム！ |  | I AM!"],
             ["Baddie","サビで一緒に | バディバディ！ |  | Baddie baddie!"],
             ["해야 (HEYA)","サビで一緒に | ヘヤヘヤヘヤ！ |  | 해야해야해야!"]]},
    enhypen:{call:"양정원! 이희승! 박종성! 심재윤! 박성훈! 김선우! 니키! 엔하이픈!",kana:"ヤンジョンウォン！イヒスン！パクジョンソン！シムジェユン！パクソンフン！キムソヌ！ニキ！エンハイプン！",
      songs:[["Given-Taken","イントロで名前コール |  | 本名を年齢順に | 양정원! 이희승! 박종성! 심재윤! 박성훈! 김선우! 니키! 엔하이픈!"],
             ["Drunk-Dazed","サビで一緒に | ドランクデイズド！ |  | Drunk-Dazed!"],
             ["FEVER","サビで一緒に | フィーバー！ |  | FEVER!"],
             ["Tamed-Dashed","サビで一緒に | テイムドダッシュド！ |  | Tamed-Dashed!"],
             ["Blessed-Cursed","サビで一緒に | ブレスドカーズド！ |  | Blessed-Cursed!"],
             ["Bite Me","サビで一緒に | バイトミー！ |  | Bite Me!"],
             ["Sweet Venom","サビで一緒に | スウィートヴェノム！ |  | Sweet Venom!"]]},
    txt:{call:"최수빈! 최연준! 최범규! 강태현! 휴닝카이! 투모로우바이투게더!",kana:"チェスビン！チェヨンジュン！チェボムギュ！カンテヒョン！ヒュニンカイ！トゥモローバイトゥゲザー！",
      songs:[["Sugar Rush Ride","0:01で名前コール |  | 本名を年齢順に | 최수빈! 최연준! 최범규! 강태현! 휴닝카이! Let's Go!" + NL + "合いの手 | ユー！バック！ |  | you! back!" + NL + "サビで一緒に | シュガーラッシュラッシュ |  | Sugar rush-ush"],
             ["0X1=LOVESONG","サビで一緒に | アイノウアイラブユー |  | I know I love you"],
             ["Good Boy Gone Bad","イントロで名前コール |  | 本名を年齢順に | 최수빈! 최연준! 최범규! 강태현! 휴닝카이!"],
             ["LO$ER=LO♡ER","サビで一緒に | ルーザーラバー！ |  | LO$ER=LO♡ER!"],
             ["Chasing That Feeling","サビで一緒に | チェイシングザットフィーリング |  | Chasing that feeling"],
             ["Deja Vu","サビで一緒に | デジャヴ！ |  | Deja Vu!"]]},
    newjeans:{call:"김민지! 하니! 다니엘! 강해린! 이혜인! 뉴진스!",kana:"キムミンジ！ハニ！ダニエル！カンヘリン！イヘイン！ニュージーンズ！",
      songs:[["Attention","サビで一緒に | アテンション！ |  | Attention!"],
             ["Hype Boy","サビで一緒に | ハイプボーイ！ |  | Hype Boy!"],
             ["OMG","サビで一緒に | オーマイゴッド！ |  | Oh my God!"],
             ["Super Shy","サビで一緒に | スーパーシャイ！ |  | Super Shy!"],
             ["ETA","サビで一緒に | イーティーエー！ |  | ETA!"],
             ["How Sweet","サビで一緒に | ハウスウィート！ |  | How Sweet!"]]},
    lesserafim:{call:"김채원! 사쿠라! 허윤진! 카즈하! 홍은채! 르세라핌!",kana:"キムチェウォン！サクラ！ホユンジン！カズハ！ホンウンチェ！ルセラフィム！",
      songs:[["FEARLESS","イントロで名前コール |  | 活動名を年齢順に | 김채원! 사쿠라! 허윤진! 카즈하! 홍은채! 르세라핌!" + NL + "サビで一緒に | フィアレス！ |  | FEARLESS!"],
             ["ANTIFRAGILE","サビの合いの手 | ル・セ・ラ・ピム！ |  | 르.세.라.핌!" + NL + "一緒に | アンチティティティ フラジャイル |  | Anti-ti-ti-ti fragile"],
             ["UNFORGIVEN","サビで一緒に | アンフォーギヴン！ |  | UNFORGIVEN!"],
             ["Eve, Psyche & The Bluebeard's wife","サビで一緒に | アイムアメッスメッスメッス |  | I'm a mess mess mess"],
             ["Perfect Night","サビで一緒に | パーフェクトナイト！ |  | Perfect Night!"],
             ["EASY","サビで一緒に | イージー！ |  | EASY!"],
             ["CRAZY","サビで一緒に | クレイジー！ |  | CRAZY!"]]},
    illit:{call:"윤아! 민주! 모카! 원희! 이로하! 아일릿!",kana:"ユナ！ミンジュ！モカ！ウォンヒ！イロハ！アイリット！",
      songs:[["Magnetic","プレコーラスのあと叫ぶ | アイリッ！ | 韓国語発音はアイリッ | 아일릿!" + NL + "2番プレコーラスのあと叫ぶ | アイリッ！ |  | 아일릿!" + NL + "最後に叫ぶ | マ・グ・ネ・ティッ！ |  | 마.그.네.틱!"],
             ["Tick-Tack","イントロで1人ずつ名前コール | ユナ→ミンジュ→モカ→ウォンヒ→イロハ→ILLIT | 公式応援方法 | 윤아! 민주! 모카! 원희! 이로하! ILLIT!"],
             ["Cherish (My Love)","サビで一緒に | チェリッシュ！ |  | Cherish!"],
             ["빌려온 고양이 (Do the Dance)","サビで一緒に | ドゥザダンス！ |  | Do the Dance!"]]},
    riize:{call:"쇼타로! 송은석! 정성찬! 박원빈! 이소희! 이찬영! 라이즈!",kana:"ショウタロウ！ソンウンソク！チョンソンチャン！パクウォンビン！イソヒ！イチャニョン！ライズ！",
      songs:[["Get A Guitar","合いの手 | ゲットアギター！ |  | get a guitar!" + NL + "終盤に叫ぶ | ライズ！×6 |  | 라이즈! 라이즈! 라이즈! 라이즈! 라이즈! 라이즈!"],
             ["Love 119","サビで一緒に | ラブワンワンナイン！ |  | Love 119!"],
             ["Impossible","サビで一緒に | インポッシブル！ |  | Impossible!"],
             ["Boom Boom Bass","サビで一緒に | ブンブンベース！ |  | Boom Boom Bass!"],
             ["Fly Up","サビで一緒に | フライアップ！ |  | Fly Up!"]]},
    redvelvet:{call:"배주현! 강슬기! 손승완! 박수영! 김예림! 레드벨벳!",kana:"ペジュヒョン！カンスルギ！ソンスンワン！パクスヨン！キムイェリム！レッドベルベット！",
      songs:[["빨간 맛 (Red Flavor)","イントロで名前コール |  | 本名を年齢順に | 배주현! 강슬기! 손승완! 박수영! 김예림! 레드벨벳!" + NL + "サビで一緒に | パルガンマッ！ | 赤い味 | 빨간 맛!"],
             ["Bad Boy","サビで一緒に | バッドボーイ！ |  | Bad Boy!"],
             ["Psycho","イントロで名前コール |  | 本名を年齢順に | 배주현! 강슬기! 손승완! 박수영! 김예림! 레.드.벨.벳!" + NL + "サビで一緒に | サイコサイコ！ |  | Psycho psycho!"],
             ["Feel My Rhythm","サビで一緒に | フィールマイリズム！ |  | Feel My Rhythm!"],
             ["Chill Kill","サビで一緒に | チルキル！ |  | Chill Kill!"],
             ["Cosmic","サビで一緒に | コズミック！ |  | Cosmic!"]]},
    itzy:{call:"황예지! 최지수! 신류진! 이채령! 신유나! 있지!",kana:"ファンイェジ！チェジス！シンリュジン！イチェリョン！シンユナ！イッチ！",
      songs:[["달라달라 (DALLA DALLA)","イントロで活動名コール | イェジ！リア！リュジン！チェリョン！ユナ！ITZY！ | 活動名で年齢順 | 예지! 리아! 류진! 채령! 유나! 있지!" + NL + "サビで一緒に | タラタラ！ | 違う違う | 달라달라!"],
             ["WANNABE","0:10で活動名コール | イェジ！リア！リュジン！チェリョン！ユナ！ITZY！WANNABE！ |  | 예지! 리아! 류진! 채령! 유나! 있지! WANNABE!" + NL + "合いの手 | ウー！イェー！ |  | whoo! yeah!"],
             ["Not Shy","サビで一緒に | ノットシャイ！ |  | Not Shy!"],
             ["마.피.아. In the morning","サビで一緒に | マフィア！ |  | 마피아!"],
             ["LOCO","サビで一緒に | ロコ！ |  | LOCO!"],
             ["SNEAKERS","サビで一緒に | スニーカーズ！ |  | SNEAKERS!"],
             ["CAKE","サビで一緒に | ケーキケーキケーキ！ |  | CAKE CAKE CAKE!"]]},
    gidle:{call:"조미연! 민니! 전소연! 송우기! 예슈화! 아이들!",kana:"チョミヨン！ミンニ！チョンソヨン！ソンウギ！イェシュファ！アイドゥル！",
      songs:[["TOMBOY","サビの合いの手 | トムボーイ！ |  | TOMBOY!" + NL + "ブリッジで叫ぶ | アイドゥル！トムボーイ！ |  | 아이들! TOMBOY!" + NL + "最後に活動名コール | ミヨン！ミンニ！ソヨン！ウギ！シュファ！アイドゥル トムボーイ！ |  | 미연! 민니! 소연! 우기! 슈화! 아이들 TOMBOY!"],
             ["Nxde","サビで一緒に | ヌード！ |  | Nxde!"],
             ["Queencard","サビで一緒に | クイーンカード！ |  | Queencard!"],
             ["Super Lady","サビで一緒に | スーパーレディ！ |  | Super Lady!"],
             ["Klaxon","サビで一緒に | クラクション！ |  | Klaxon!"],
             ["LATATA","サビで一緒に | ラタタ！ |  | LATATA!"]]},
    zerobaseone:{call:"성한빈! 김지웅! 장하오! 석매튜! 김태래! 리키! 김규빈! 박건욱! 한유진! 제로베이스원!",kana:"ソンハンビン！キムジウン！チャンハオ！ソクメテュ！キムテレ！リッキー！キムギュビン！パクゴヌク！ハンユジン！ゼロベースワン！",
      songs:[["In Bloom","間奏で名前コール |  | 本名を年齢順に | 성한빈! 김지웅! 장하오! 석매튜! 김태래! 리키! 김규빈! 박건욱! 한유진! In Bloom! 내 모든! 사랑을!" + NL + "合いの手 | アイラブユー！ |  | I love you!"],
             ["CRUSH (가시)","サビで一緒に | クラッシュ！ |  | CRUSH!"],
             ["Feel the POP","サビで一緒に | フィールザポップ！ |  | Feel the POP!"],
             ["GOOD SO BAD","サビで一緒に | グッドソーバッド！ |  | GOOD SO BAD!"],
             ["Doctor! Doctor!","サビで一緒に | ドクタードクター！ |  | Doctor! Doctor!"]]},
    ateez:{call:"김홍중! 박성화! 정윤호! 강여상! 최산! 송민기! 정우영! 최종호! 에이티즈!",kana:"キムホンジュン！パクソンファ！チョンユンホ！カンヨサン！チェサン！ソンミンギ！チョンウヨン！チェジョンホ！エイティーズ！",
      songs:[["BOUNCY (K-HOT CHILLI PEPPERS)","合いの手 | フライ！ライトナウ！ |  | fly! right now!" + NL + "サビで一緒に | バウンスバウンス フライフライ |  | Bounce bounce Fly fly" + NL + "終盤に名前コール |  | 本名を年齢順に | 김홍중! 박성화! 정윤호! 강여상! 최산! 송민기! 정우영! 최종호!"],
             ["멋 (The Real)","サビで一緒に | オルッス！ | よっしゃ | 얼쑤!"],
             ["Guerrilla","サビで一緒に | ゲリラ！ |  | Guerrilla!"],
             ["미친 폼 (Crazy Form)","サビで一緒に | クレイジーフォーム！ |  | Crazy Form!"],
             ["WORK","サビで一緒に | ワーク！ |  | WORK!"],
             ["Ice On My Teeth","サビで一緒に | アイスオンマイティース |  | Ice On My Teeth"]]},
    nct:{call:"문태일! 서영호! 이태용! 유타! 김동영! 정재현! 김정우! 마크! 이해찬! 엔시티일이칠!",kana:"ムンテイル！ソヨンホ！イテヨン！ユウタ！キムドンヨン！チョンジェヒョン！キムジョンウ！マーク！イヘチャン！エヌシティイリチル！",
      songs:[["영웅 (Kick It)","イントロでカウントコール | ワン・トゥー・スリー・フォー・ファイブ・シックス エヌシティイリチル キックイット！ |  | 1, 2, 3, 4, 5, 6 N-C-T 일이칠 Kick It!" + NL + "合いの手 | ニュータンズ！ブルースリー！ |  | new thangs! Bruce Lee!" + NL + "間奏で叫ぶ | エヌシティイリチル！×3 |  | N-C-T 일이칠! N-C-T 일이칠! N-C-T 일이칠!"],
             ["질주 (2 Baddies)","サビで一緒に | トゥーバディーズ！ |  | 2 Baddies!"],
             ["Fact Check (불가사의; 不可思議)","サビで一緒に | ファクトチェック！ |  | Fact Check!"],
             ["Walk","サビで一緒に | ウォーク！ |  | Walk!"],
             ["Sticker","サビで一緒に | スティッカー！ |  | Sticker!"]]},
    exo:{call:"김민석! 김준면! 장이씽! 변백현! 김종대! 박찬열! 도경수! 김종인! 오세훈! 엑소!",kana:"キムミンソク！キムジュンミョン！チャンイシン！ビョンベッキョン！キムジョンデ！パクチャニョル！トギョンス！キムジョンイン！オセフン！エクソ！",
      songs:[["으르렁 (Growl)","合いの手 | セクシー！チャルドゥロ！ソーデンジャラス！ |  | Sexy! 잘 들어! So Dangerous!" + NL + "サビで一緒に | ウルロンウルロンウルロンデ | うなり声 | 으르렁 으르렁 으르렁 대"],
             ["Call Me Baby","サビで一緒に | コールミーベイビー！ |  | Call Me Baby!"],
             ["Love Shot","サビで一緒に | ラブショット！ |  | Love Shot!"],
             ["Monster","サビで一緒に | モンスター！ |  | Monster!"],
             ["Ko Ko Bop","サビで一緒に | ココバップ！ |  | Ko Ko Bop!"],
             ["Tempo","サビで一緒に | テンポ！ |  | Tempo!"],
             ["Cream Soda","サビで一緒に | クリームソーダ！ |  | Cream Soda!"]]}
  };
  // 追加収録：全20グループの代表曲をさらに追加（公式応援法の名前コール＋サビの合いの手中心、歌詞全文なし）
  var CHANT_EXTRA={"bts": [["Dynamite", "ライトイットアップ ライク ダイナマイト", "Light it up like dynamite!", "サビの合いの手", "ダイナナナ ナナ", "Dyn-nana-na, na-na!"], ["Butter", "スムース ライク バター", "Smooth like butter!", "合いの手", "ゲットイット レットイット ロール", "Get it, let it roll!"], ["Permission to Dance", "パーミッション トゥ ダンス", "Permission to dance!", "サビで一緒に", "ダダダダダ", "Da-na-na-na-na-na-na!"], ["Fake Love", "フェイクラヴ", "Fake love!", "サビの叫びどころ", "フェイクラヴ フェイクラヴ", "Fake love! Fake love!"], ["봄날 (Spring Day)", "ポゴシプタ", "보고 싶다!", "合いの手", "ポゴシプタ", "보고 싶다!"], ["Not Today", "ノット トゥデイ", "Not today!", "公式の合いの手", "チョン！チョジュン！バルサ！", "총! 조준! 발사!"]], "aespa": [["Savage", "サヴェージ", "Savage!", "合いの手", "オーマイゴッシュ", "Oh my gosh!"], ["Girls", "ガールズ", "Girls!", "サビで一緒に", "ウィーゼム ガールズ", "We them girls!"], ["도깨비불 (Illusion)", "イリュージョン", "Illusion!", "合いの手", "ヤミヤミ", "Yummy yummy!"], ["Armageddon", "アルマゲドン", "Armageddon!", "サビの叫びどころ", "バン！", "Bang!"], ["Dirty Work", "ダーティーワーク", "Dirty Work!", "合いの手", "リアル バッド ビジネス", "Real bad business!"]], "seventeen": [["만세 (MANSAE)", "マンセ", "만세!", "サビで一緒に", "マンセマンセマンセ イェー", "만세만세만세 예!"], ["예쁘다 (Pretty U)", "イェップダ", "예쁘다!", "合いの手", "イェップダ", "예쁘다!"], ["울고 싶지 않아 (Don't Wanna Cry)", "ウルゴ シプチ アナ", "울고 싶지 않아!", "サビで一緒に", "ウルゴ シプチ アナ", "울고 싶지 않아!"], ["박수 (Clap)", "パクス", "박수!", "手拍子に合わせて", "チャクチャクチャク", "짝짝짝!"], ["HOME;RUN", "ホームラン", "Home run!", "サビで一緒に", "ホームホームホームラン", "Home home home run!"]], "blackpink": [["붐바야 (BOOMBAYAH)", "ブンバヤ", "붐바야!", "サビで一緒に", "ブンバヤ ブンバヤ", "붐바야 붐바야!"], ["휘파람 (Whistle)", "フィパラム", "휘파람!", "合いの手", "フィーフィー", "휘-휘!"], ["마지막처럼 (As If It's Your Last)", "マジマクチョロム", "마지막처럼!", "サビで一緒に", "マジマクチョロム", "마지막처럼!"], ["Lovesick Girls", "ラヴシック ガールズ", "Lovesick Girls!", "合いの手", "ウィーアーザ ラヴシック ガールズ", "We are the lovesick girls!"], ["뛰어 (JUMP)", "トゥイオ", "뛰어!", "サビで一緒に", "ジャンプ ジャンプ", "Jump! Jump!"]], "twice": [["LIKEY", "ライキー", "LIKEY!", "合いの手", "ドゥグンドゥグン", "두근두근!"], ["Heart Shaker", "ハートシェイカー", "Heart Shaker!", "サビで一緒に", "ハート ハート シェイカー", "Heart heart shaker!"], ["I CAN'T STOP ME", "アイキャント ストップミー", "I can't stop me!", "合いの手", "ストップミー", "Stop me!"], ["Talk that Talk", "トークザットトーク", "Talk that Talk!", "サビで一緒に", "トークザットトーク", "Talk that Talk!"], ["ONE SPARK", "ワンスパーク", "ONE SPARK!", "合いの手", "ワンスパーク", "One spark!"]], "straykids": [["미로 (MIROH)", "ミロ", "미로!", "サビで一緒に", "ミロミロ", "미로 미로!"], ["Back Door", "バックドア", "Back Door!", "合いの手", "バックドア", "Back Door!"], ["거미줄 (VENOM)", "コミジュル", "거미줄!", "サビで一緒に", "ヴェノム", "Venom!"], ["JJAM", "ジャム", "JJAM!", "合いの手", "ジャムジャム", "JJAM JJAM!"], ["Walkin On Water", "ウォーキン オン ウォーター", "Walkin On Water!", "サビで一緒に", "ウォーキン オン ウォーター", "Walkin On Water!"]], "ive": [["Kitsch", "キッチュ", "Kitsch!", "合いの手", "キッチュキッチュ", "Kitsch kitsch!"], ["Accendio", "アセンディオ", "Accendio!", "サビで一緒に", "アセンディオ", "Accendio!"], ["REBEL HEART", "レベルハート", "REBEL HEART!", "合いの手", "レベルハート", "Rebel heart!"], ["ATTITUDE", "アティチュード", "ATTITUDE!", "サビで一緒に", "アティチュード", "Attitude!"], ["XOXZ", "エックスオーエックスゼット", "XOXZ!", "合いの手", "エックスオーエックスゼット", "X O X Z!"]], "enhypen": [["Future Perfect (Pass the MIC)", "フューチャーパーフェクト", "Future Perfect!", "合いの手", "パスザマイク", "Pass the MIC!"], ["Polaroid Love", "ポラロイドラヴ", "Polaroid Love!", "サビで一緒に", "ポラロイドラヴ", "Polaroid Love!"], ["XO (Only If You Say Yes)", "エックスオー", "XO!", "合いの手", "オンリーイフユーセイイエス", "Only if you say yes!"], ["No Doubt", "ノーダウト", "No Doubt!", "サビで一緒に", "ノーダウト", "No Doubt!"], ["Bad Desire (With or Without You)", "バッドデザイア", "Bad Desire!", "合いの手", "バッドデザイア", "Bad Desire!"]], "txt": [["어느 날 머리에서 뿔이 자랐다 (CROWN)", "クラウン", "CROWN!", "合いの手", "クラウン", "Crown!"], ["5시 53분의 하늘에서 발견한 너와 나 (Blue Hour)", "ブルーアワー", "Blue Hour!", "サビで一緒に", "ブルーアワー", "Blue Hour!"], ["Magic", "マジック", "Magic!", "合いの手", "マジック", "Magic!"], ["Over The Moon", "オーバーザムーン", "Over The Moon!", "サビで一緒に", "オーバーザムーン", "Over The Moon!"], ["Beautiful Strangers", "ビューティフルストレンジャーズ", "Beautiful Strangers!", "合いの手", "ビューティフルストレンジャーズ", "Beautiful Strangers!"]], "newjeans": [["Ditto", "ディット", "Ditto!", "合いの手", "ディットディット", "Ditto ditto!"], ["Cookie", "クッキー", "Cookie!", "サビで一緒に", "クッキークッキー", "Cookie cookie!"], ["Bubble Gum", "バブルガム", "Bubble Gum!", "合いの手", "バブルガム", "Bubble Gum!"], ["Right Now", "ライトナウ", "Right Now!", "サビで一緒に", "ライトナウ", "Right Now!"], ["Supernatural", "スーパーナチュラル", "Supernatural!", "合いの手", "スーパーナチュラル", "Supernatural!"]], "lesserafim": [["Impurities", "インピュリティーズ", "Impurities!", "合いの手", "インピュリティーズ", "Impurities!"], ["Smart", "スマート", "Smart!", "サビで一緒に", "スマートスマート", "Smart smart!"], ["HOT", "ホット", "HOT!", "合いの手", "ホットホット", "Hot hot!"], ["Different", "ディファレント", "Different!", "サビで一緒に", "ディファレント", "Different!"], ["Fire in the belly", "ファイアーインザベリー", "Fire in the belly!", "合いの手", "ファイアー", "Fire!"]], "illit": [["Lucky Girl Syndrome", "ラッキーガールシンドローム", "Lucky Girl Syndrome!", "合いの手", "ラッキーガール", "Lucky girl!"], ["I'll Like You", "アイルライクユー", "I'll Like You!", "サビで一緒に", "アイルライクユー", "I'll like you!"], ["Almond Chocolate", "アーモンドチョコレート", "Almond Chocolate!", "合いの手", "アーモンドチョコレート", "Almond Chocolate!"], ["jellyous", "ジェリアス", "jellyous!", "サビで一緒に", "ジェリアス", "jellyous!"], ["oops!", "ウープス", "oops!", "合いの手", "ウープス", "oops!"]], "riize": [["Siren", "サイレン", "Siren!", "合いの手", "サイレン", "Siren!"], ["Talk Saxy", "トークサクシー", "Talk Saxy!", "サビで一緒に", "トークサクシー", "Talk Saxy!"], ["Lucky", "ラッキー", "Lucky!", "合いの手", "ラッキーラッキー", "Lucky lucky!"], ["Bag Bad Back", "バッグバッドバック", "Bag Bad Back!", "サビで一緒に", "バッグバッドバック", "Bag Bad Back!"], ["Ember to Solar", "エンバートゥソーラー", "Ember to Solar!", "合いの手", "エンバートゥソーラー", "Ember to Solar!"]], "redvelvet": [["러시안 룰렛 (Russian Roulette)", "ロシアンルーレット", "러시안 룰렛!", "合いの手", "ロシアンルーレット", "Russian Roulette!"], ["피카부 (Peek-A-Boo)", "ピカブ", "피카부!", "サビで一緒に", "ピカブ", "Peek-A-Boo!"], ["Power Up", "パワーアップ", "Power Up!", "合いの手", "パワーアップ", "Power Up!"], ["Queendom", "クイーンダム", "Queendom!", "サビで一緒に", "クイーンダム", "Queendom!"], ["Birthday", "バースデー", "Birthday!", "合いの手", "バースデー", "Birthday!"]], "itzy": [["ICY", "アイシー", "ICY!", "合いの手", "アイシーアイシー", "Icy icy!"], ["Cheshire", "チェシャー", "Cheshire!", "サビで一緒に", "チェシャー", "Cheshire!"], ["UNTOUCHABLE", "アンタッチャブル", "UNTOUCHABLE!", "合いの手", "アンタッチャブル", "Untouchable!"], ["Imaginary Friend", "イマジナリーフレンド", "Imaginary Friend!", "サビで一緒に", "イマジナリーフレンド", "Imaginary Friend!"], ["Girls Will Be Girls", "ガールズウィルビーガールズ", "Girls Will Be Girls!", "合いの手", "ガールズウィルビーガールズ", "Girls Will Be Girls!"]], "gidle": [["LION", "ライオン", "LION!", "合いの手", "ライオン", "Lion!"], ["Oh My God", "オーマイゴッド", "Oh My God!", "サビで一緒に", "オーマイゴッド", "Oh my God!"], ["화 (HWAA)", "ファ", "화!", "合いの手", "ファファ", "화 화!"], ["MY BAG", "マイバッグ", "MY BAG!", "サビで一緒に", "マイバッグ", "My Bag!"], ["나는 아픈 건 딱 질색이니까 (Fate)", "フェイト", "Fate!", "合いの手", "フェイト", "Fate!"]], "zerobaseone": [["녹여줘 (Melting Point)", "メルティングポイント", "Melting Point!", "合いの手", "メルティングポイント", "Melting Point!"], ["SWEAT", "スウェット", "SWEAT!", "サビで一緒に", "スウェット", "Sweat!"], ["Sunday RIDE", "サンデーライド", "Sunday RIDE!", "合いの手", "サンデーライド", "Sunday Ride!"], ["BLUE", "ブルー", "BLUE!", "サビで一緒に", "ブルーブルー", "Blue blue!"], ["ICONIK", "アイコニック", "ICONIK!", "合いの手", "アイコニック", "ICONIK!"]], "ateez": [["Say My Name", "セイマイネーム", "Say My Name!", "合いの手", "セイマイネーム", "Say My Name!"], ["WONDERLAND", "ワンダーランド", "WONDERLAND!", "サビで一緒に", "ワンダーランド", "Wonderland!"], ["Answer", "アンサー", "Answer!", "合いの手", "アンサー", "Answer!"], ["HALAZIA", "ハラジア", "HALAZIA!", "サビで一緒に", "ハラジア", "Halazia!"], ["Lemon Drop", "レモンドロップ", "Lemon Drop!", "合いの手", "レモンドロップ", "Lemon Drop!"]], "nct": [["Cherry Bomb", "チェリーボム", "Cherry Bomb!", "合いの手", "チェリーボム", "Cherry Bomb!"], ["Regular", "レギュラー", "Regular!", "サビで一緒に", "レギュラー", "Regular!"], ["Simon Says", "サイモンセズ", "Simon Says!", "合いの手", "サイモンセズ", "Simon Says!"], ["Favorite (Vampire)", "フェイバリット", "Favorite!", "サビで一緒に", "フェイバリット", "Favorite!"], ["Ay-Yo", "エイヨー", "Ay-Yo!", "合いの手", "エイヨーエイヨー", "Ay-Yo Ay-Yo!"]], "exo": [["늑대와 미녀 (Wolf)", "ウルフ", "Wolf!", "合いの手", "ウルフ", "Wolf!"], ["중독 (Overdose)", "オーバードーズ", "Overdose!", "サビで一緒に", "オーバードーズ", "Overdose!"], ["LOVE ME RIGHT", "ラヴミーライト", "LOVE ME RIGHT!", "合いの手", "ラヴミーライト", "Love Me Right!"], ["Power", "パワー", "Power!", "サビで一緒に", "パワーパワー", "Power power!"], ["Obsession", "オブセッション", "Obsession!", "合いの手", "オブセッション", "Obsession!"]]};
  Object.keys(CHANT_EXTRA).forEach(function(k){
    var c=CHANTS[k]; if(!c) return;
    // 公式応援法に無い名前コールを全曲へ自動追加しない（曲ごとの合いの手だけ収録）
    CHANT_EXTRA[k].forEach(function(x){
      var body="サビの合いの手 | "+x[1]+" | タイトル／決めフレーズを一緒に | "+x[2]+NL
        +x[3]+" | "+x[4]+" |  | "+x[5];
      c.songs.push([x[0],body]);
    });
  });
  function builtinChants(){
    var m=selectedOshi(); if(!m) return [];
    var tk=themeKeyOf(m); var c=tk&&CHANTS[tk]; if(!c) return [];
    var list=[{title:"メンバーコール",builtin:true,body:"メンバー名コール（年齢順） | "+c.kana+" | イントロ・間奏などで叫ぶ基本コール | "+c.call}];
    (c.songs||[]).forEach(function(s){ list.push({title:s[0],builtin:true,body:s[1]}); });
    return list;
  }

  // 代表曲の詳細カード（公式応援法を調べて作成。時刻は音源の目安、歌詞は短い断片のみ）
  // [秒, 担当, 歌詞断片, カナルビ, 種別(shout/sing/clap), 掛け声, 掛け声カナルビ, 和訳]
  var CHANT_CARDS={
    bts:{
      "Dynamite":{dur:"3:19",cards:[
        [8,"JUNGKOOK","'Cause I, I, I'm in the stars tonight","コズ アイ アイ アイム イン ザ スターズ トゥナイト","shout","BTS!","ビーティーエス！","今夜、僕は星の中にいるから"],
        [14,"JUNGKOOK","So watch me bring the fire","ソー ウォッチ ミー ブリング ザ ファイア","shout","BTS!","ビーティーエス！","炎を連れてくる僕を見て"],
        [20,"JUNGKOOK","Shoes on, get up in the morn'","シューズ オン ゲット アップ イン ザ モーン","clap","（手拍子）","リズムに合わせて","靴を履いて朝起き上がる"],
        [26,"JUNGKOOK","Cup of milk, let's rock and roll","カップ オブ ミルク レッツ ロックンロール","sing","Let's rock and roll!","レッツ ロックンロール！","ミルクを飲んで、さあ行こう"],
        [38,"RM","King Kong, kick the drum","キングコング キック ザ ドラム","shout","King Kong! Sing song! Ding dong!","キングコング！シングソング！ディンドン！","キングコング、ドラムを蹴って"],
        [52,"J-HOPE","Disco overload, I'm into that","ディスコ オーバーロード アイム イントゥ ザット","shout","Disco overload!","ディスコ オーバーロード！","ディスコの熱気に夢中"],
        [58,"J-HOPE","I'm diamond, you know I glow up","アイム ダイヤモンド ユー ノウ アイ グロー アップ","shout","I'm diamond!","アイム ダイヤモンド！","僕はダイヤモンド、輝くんだ"],
        [64,"全員","'Cause I, I, I'm in the stars tonight","コズ アイ アイ アイム イン ザ スターズ トゥナイト","shout","BTS!","ビーティーエス！","今夜、僕は星の中にいるから"],
        [84,"JIMIN","So I'ma light it up like dynamite","ソー アイマ ライト イット アップ ライク ダイナマイト","sing","Like dynamite, woah!","ライク ダイナマイト ウォー！","ダイナマイトみたいに火をつける"],
        [104,"全員","Dyn-na-na-na, life is dynamite","ダイナナナ ライフ イズ ダイナマイト","sing","Dyn-na-na-na!","ダイナナナ！","人生はダイナマイト"],
        [150,"全員","Light it up like dynamite","ライト イット アップ ライク ダイナマイト","shout","BTS! BTS! Like dynamite!","ビーティーエス！ライク ダイナマイト！","ダイナマイトみたいに火をつけて"]]},
      "DNA":{dur:"3:43",cards:[
        [0,"全員","（イントロ）","名前コールを2回","shout","김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS! ×2","キムナムジュン！キムソクジン！ミンユンギ！チョンホソク！パクジミン！キムテヒョン！チョンジョングク！BTS！","本名を年齢順に2回"],
        [16,"V","우리 만남은 수학의 공식","ウリ マンナムン スハゲ コンシク","sing","우리 만남은! 수학의 공식!","ウリ マンナムン！スハゲ コンシク！","僕たちの出会いは数学の公式"],
        [24,"J-HOPE","종교의 율법 우주의 섭리","チョンギョエ ユルボプ ウジュエ ソプリ","sing","율법! 우주의 섭리!","ユルボプ！ウジュエ ソプリ！","宗教の律法、宇宙の摂理"],
        [32,"RM","Take it, take it","テイク イット テイク イット","sing","Take it! Take it!","テイク イット！","受け取って"],
        [72,"全員","DNA","ディーエヌエー","shout","BTS! BTS! BTS!","ビーティーエス！×3","DNAのあとに3回"],
        [150,"全員","La la la la la","ラララララ","sing","La la la la la!","ラララララ！","ブリッジを一緒に"]]},
      "Boy With Luv":{dur:"3:49",cards:[
        [8,"全員","（イントロ2周目）","前奏が1周してから入る","shout","김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!","キムナムジュン！キムソクジン！ミンユンギ！チョンホソク！パクジミン！キムテヒョン！チョンジョングク！BTS！","本名を年齢順に"],
        [52,"全員","Oh my my my","オー マイ マイ マイ","sing","Oh my my my!","オー マイ マイ マイ！","サビのフックを一緒に"],
        [70,"全員","널 알게 된 이후","ノル アルゲ ドゥェン イホゥ","sing","널 알게 된 이후!","ノル アルゲ ドゥェン イホゥ！","君を知ってから"],
        [120,"全員","Oh my my my","オー マイ マイ マイ","shout","BTS!","ビーティーエス！","合いの手にBTS！"]]}
    },
    aespa:{
      "Supernova":{dur:"2:58",cards:[
        [4,"全員","Look at me go","ルック アット ミー ゴー","sing","Look at me go!","ルック アット ミー ゴー！","私を見て（名前コールは無い曲）"],
        [18,"全員","So hot hot","ソー ホット ホット","shout","hot hot hot hot!","ホットホットホットホット！","熱い熱い"],
        [34,"全員","너 누구야","ノ ヌグヤ","shout","Drop!","ドロップ！","君は誰？のあとに"],
        [52,"全員","Su-su-su-Supernova","ススス スーパーノヴァ","sing","Su-su-su-Supernova! Nova!","ススス スーパーノヴァ！ノヴァ！","サビを会場全体で"]]},
      "Whiplash":{dur:"3:03",cards:[
        [30,"全員","Can you focus","キャン ユー フォーカス","shout","에스파!","エスパ！","プレコーラスのあとに"],
        [46,"全員","One look give 'em","ワン ルック ギヴ ゼム","shout","Whiplash!","ウィップラッシュ！","一目で魅了する"],
        [52,"全員","Beat drop with a big flash","ビート ドロップ ウィズ ア ビッグ フラッシュ","shout","big flash! Think fast!","ビッグフラッシュ！シンクファスト！","大きな閃光とともに"],
        [58,"全員","Know I did that","ノウ アイ ディッド ザット","shout","did that! been bad!","ディッドザット！ビーンバッド！","追いかけコール"]]}
    },
    seventeen:{
      "손오공 (Super)":{dur:"3:20",cards:[
        [7,"全員","（イントロ）","姓なしの名前コール","shout","승철! 정한! 지수! 준휘! 순영! 원우! 지훈! 명호! 민규! 석민! 승관! 한솔! 찬! 세븐틴 Right Here!","スンチョル！ジョンハン！ジス！ジュンフィ！スニョン！ウォヌ！ジフン！ミョンホ！ミンギュ！ソクミン！スングァン！ハンソル！チャン！セブンティーン ライトヒア！","冒頭は名前だけ"],
        [22,"S.COUPS","땅을 보고 계속 올랐지","ッタヌル ポゴ ケソク オルラッチ","shout","무대!","ムデ！（公演名を入れる）","地面を見て登り続けた"],
        [30,"全員","보란 듯이","ボラン ドゥシ","shout","세븐틴!","セブンティーン！","見せつけるように"],
        [52,"全員","DARUMDARIMDA","ダルムダリムダ","sing","DARUMDARIMDA! Ay!","ダルムダリムダ！エイ！","サビを一緒に"],
        [84,"全員","마치 된 것 같아 손오공","マチ ドゥェン ゴッ ガッタ ソノゴン","shout","세븐틴! 세븐틴! 세븐틴!","セブンティーン！×3","まるで孫悟空になったみたい"],
        [176,"全員","（アウトロ）","フルネームコール","shout","최승철! 윤정한! 홍지수! 문준휘! 권순영! 전원우! 이지훈! 서명호! 김민규! 이석민! 부승관! 최한솔! 이찬! 세븐틴! 손! 오! 공!","チェスンチョル！…イチャン！セブンティーン！ソン！オ！ゴン！","最後は本名＋孫・悟・空"]]}
    },
    twice:{
      "FANCY":{dur:"3:33",cards:[
        [6,"全員","（イントロ）","略称コール","shout","나정모! 사지미! 다채쯔! One in a million! T.W.I.C.E!","ナジョンモ！サジミ！ダチェツ！ワンインアミリオン！ティーダブリューアイシーイー！","頭文字を3人ずつ"],
        [58,"全員","FANCY","ファンシー","sing","FANCY!","ファンシー！","サビを一緒に"]]},
      "Feel Special":{dur:"3:26",cards:[
        [4,"全員","Feel so special","フィール ソー スペシャル","shout","나정모! 사지미! 다채쯔! 함께여서 행복해! 원스! 트와이스! 잘하자!","ナジョンモ！サジミ！ダチェツ！ハムッケヨソ ヘンボッケ！ワンス！トゥワイス！チャラジャ！","一緒だから幸せ、がんばろう"],
        [178,"全員","（アウトロ）","フルネームコール","shout","임나연! 유정연! 모모짱! 사나짱! 박지효! 미나짱! 김다현! 손채영! 조쯔위! One in a million! 눈부시게 사랑해! 트와이스!","イムナヨン！…チョツウィ！ワンインアミリオン！ヌンブシゲ サランヘ！トゥワイス！","眩しいほど愛してる"]]}
    },
    ive:{
      "LOVE DIVE":{dur:"2:57",cards:[
        [2,"全員","（冒頭）","最初に叫ぶ","shout","뛰어들게! 아이브!","トゥイオドゥルゲ！アイブ！","飛び込むよ！IVE！"],
        [30,"全員","이론 놀이","イロン ノリ","sing","이론 놀이!","イロン ノリ！","追いかけっこみたいな遊び"],
        [44,"全員","두고 보면 알겠지","ドゥゴ ボミョン アルゲッチ","sing","알겠지!","アルゲッチ！","見ていれば分かる"],
        [66,"全員","서로를 비춘 밤","ソロルル ピチュン バム","shout","아이브!","アイブ！","互いを照らした夜"],
        [74,"全員","넌 내게로 난 네게로","ノン ネゲロ ナン ネゲロ","sing","넌 내게로! 난 네게로!","ノン ネゲロ！ナン ネゲロ！","君は私へ、私は君へ"],
        [88,"全員","어서 와서 love dive","オソ ワソ ラブ ダイブ","sing","어서 와서 love dive!","オソ ワソ ラブ ダイブ！","ようこそLOVE DIVE"],
        [140,"全員","（ダンスブレイク）","2人ずつ名前コール","shout","유진! 가을! 숨 참고 love dive! 레이! 원영! 숨 참고 love dive! 리즈! 이서! 숨 참고 love dive! 아이브랑! 숨 참고 love dive!","ユジン！ガウル！スムチャムゴ ラブダイブ！レイ！ウォニョン！…アイブラン！スムチャムゴ ラブダイブ！","息を止めてLOVE DIVE"]]}
    },
    illit:{
      "Magnetic":{dur:"2:40",cards:[
        [34,"全員","We're magnetized 인정할게","ウィア マグネタイズ インジョンハルケ","shout","아일릿!","アイリッ！","惹かれ合ってる、認めるよ"],
        [48,"全員","You you you you like it's magnetic","ユ ユ ユ ユ ライク イッツ マグネティック","sing","Like it's magnetic!","ライク イッツ マグネティック！","磁石みたいに惹かれる"],
        [112,"全員","We're magnetized 인정할게","ウィア マグネタイズ インジョンハルケ","shout","아일릿!","アイリッ！","2番も同じタイミング"],
        [138,"全員","Never holding back 직진해","ネバー ホールディング バック チクチネ","shout","마.그.네.틱!","マ・グ・ネ・ティッ！","ためらわず直進する"]]}
    },
    straykids:{
      "神메뉴 (God's Menu)":{dur:"2:48",cards:[
        [2,"全員","（イントロ）","グループ名を1音ずつ","shout","스.트.레.이.키.즈!","ス・トゥ・レ・イ・キ・ジュ！","Stray Kids"],
        [8,"Felix","네 손님 어서 오십시오","ネ ソンニム オソ オシプシオ","sing","어서 오십시오!","オソ オシプシオ！","はいお客様、いらっしゃいませ"],
        [62,"全員","DU DU DU DU DU DU","ドゥドゥドゥドゥドゥドゥ","sing","DU DU DU DU DU DU!","ドゥドゥドゥ！","サビを一緒に"],
        [68,"全員","이게 우리 탕 탕 탕탕","イゲ ウリ タン タン タンタン","sing","탕 탕 탕탕!","タン タン タンタン！","これが俺たちの味"],
        [76,"全員","make it hot","メイク イット ホット","shout","hot!","ホット！","熱くして"],
        [102,"HAN","자물쇠 따 싹 다 unlock","チャムルソ ッタ ッサク タ アンロック","shout","따! 락!","ッタ！ラク！","鍵を開けて全部解錠"]]}
    },
    blackpink:{
      "뚜두뚜두 (DDU-DU DDU-DU)":{dur:"3:31",cards:[
        [58,"全員","뚜두뚜두","トゥドゥトゥドゥ","sing","뚜두뚜두!","トゥドゥトゥドゥ！","サビを一緒に"],
        [72,"全員","BLACKPINK","ブラックピンク","shout","BLACKPINK!","ブラックピンク！","合いの手"]]}
    },
    lesserafim:{
      "ANTIFRAGILE":{dur:"3:04",cards:[
        [50,"全員","Anti-ti-ti-ti fragile","アンチティティティ フラジャイル","sing","Anti-ti-ti-ti fragile!","アンチティティティ フラジャイル！","サビを一緒に"],
        [64,"全員","르세라핌","ルセラピム","shout","르.세.라.핌!","ル・セ・ラ・ピム！","1音ずつ叫ぶ"]]}
    },
    txt:{
      "Sugar Rush Ride":{dur:"3:06",cards:[
        [1,"全員","（イントロ）","名前コール","shout","최수빈! 최연준! 최범규! 강태현! 휴닝카이! Let's Go!","チェスビン！チェヨンジュン！チェボムギュ！カンテヒョン！ヒュニンカイ！レッツゴー！","本名を年齢順に"],
        [56,"全員","Sugar rush-ush","シュガー ラッシュラッシュ","sing","Sugar rush-ush!","シュガー ラッシュラッシュ！","サビを一緒に"]]}
    },
    enhypen:{
      "Bite Me":{dur:"2:37",cards:[
        [44,"全員","Bite Me","バイト ミー","sing","Bite Me!","バイト ミー！","サビを一緒に"]]}
    },
    newjeans:{
      "Super Shy":{dur:"2:34",cards:[
        [40,"全員","Super Shy","スーパー シャイ","sing","Super Shy!","スーパー シャイ！","サビを一緒に"]]}
    },
    itzy:{
      "WANNABE":{dur:"3:11",cards:[
        [10,"全員","（イントロ）","活動名コール","shout","예지! 리아! 류진! 채령! 유나! 있지! WANNABE!","イェジ！リア！リュジン！チェリョン！ユナ！イッチ！ワナビー！","活動名を年齢順に"],
        [58,"全員","I wanna be me","アイ ワナ ビー ミー","sing","WANNABE!","ワナビー！","私らしくなりたい"]]}
    },
    gidle:{
      "TOMBOY":{dur:"2:54",cards:[
        [52,"全員","TOMBOY","トムボーイ","shout","TOMBOY!","トムボーイ！","サビの合いの手"],
        [140,"全員","（アウトロ）","活動名コール","shout","미연! 민니! 소연! 우기! 슈화! 아이들 TOMBOY!","ミヨン！ミンニ！ソヨン！ウギ！シュファ！アイドゥル トムボーイ！","最後に全員コール"]]}
    },
    ateez:{
      "BOUNCY (K-HOT CHILLI PEPPERS)":{dur:"3:07",cards:[
        [48,"全員","Bounce bounce","バウンス バウンス","sing","Bounce bounce! Fly fly!","バウンスバウンス！フライフライ！","サビを一緒に"],
        [150,"全員","（終盤）","名前コール","shout","김홍중! 박성화! 정윤호! 강여상! 최산! 송민기! 정우영! 최종호!","キムホンジュン！…チェジョンホ！","本名を年齢順に"]]}
    },
    exo:{
      "으르렁 (Growl)":{dur:"3:27",cards:[
        [40,"全員","Sexy","セクシー","shout","Sexy! 잘 들어! So Dangerous!","セクシー！チャル トゥロ！ソー デンジャラス！","よく聞いて"],
        [58,"全員","으르렁 으르렁 으르렁 대","ウルロン ウルロン ウルロンデ","sing","으르렁! 으르렁! 으르렁 대!","ウルロン！ウルロン！ウルロンデ！","うなり声"]]}
    },
    nct:{
      "영웅 (Kick It)":{dur:"3:53",cards:[
        [4,"全員","（イントロ）","カウントコール","shout","1, 2, 3, 4, 5, 6! N-C-T 일이칠 Kick It!","ワン トゥー スリー フォー ファイブ シックス！エヌシティ イリチル キックイット！","NCT 127"],
        [70,"全員","new thangs","ニュータンズ","shout","new thangs! Bruce Lee!","ニュータンズ！ブルースリー！","合いの手"]]}
    },
    redvelvet:{
      "Psycho":{dur:"3:30",cards:[
        [4,"全員","（イントロ）","名前コール","shout","배주현! 강슬기! 손승완! 박수영! 김예림! 레.드.벨.벳!","ペジュヒョン！…キムイェリム！レ・ドゥ・ベル・ベット！","本名を年齢順に"],
        [58,"全員","Psycho psycho","サイコ サイコ","sing","Psycho psycho!","サイコ サイコ！","サビを一緒に"]]}
    },
    riize:{
      "Get A Guitar":{dur:"2:40",cards:[
        [44,"全員","get a guitar","ゲット ア ギター","sing","get a guitar!","ゲット ア ギター！","ギターを手に取って"],
        [140,"全員","（終盤）","グループ名コール","shout","라이즈! 라이즈! 라이즈! 라이즈! 라이즈! 라이즈!","ライズ！×6","RIIZEを6回"]]}
    },
    zerobaseone:{
      "In Bloom":{dur:"2:58",cards:[
        [92,"全員","（間奏）","名前コール","shout","성한빈! 김지웅! 장하오! 석매튜! 김태래! 리키! 김규빈! 박건욱! 한유진! In Bloom! 내 모든! 사랑을!","ソンハンビン！…ハンユジン！イン ブルーム！ネ モドゥン！サラウル！","私の全ての愛を"],
        [110,"全員","I love you","アイ ラブ ユー","sing","I love you!","アイ ラブ ユー！","合いの手"]]}
    }
  };


  // BTS公式応援法（Weverse）全ポイント：青=shout / 赤=sing。繰り返しも省略せず出現順に生成。
  (function(){
    var NAME="김남준! 김석진! 민윤기! 정호석! 박지민! 김태형! 전정국! BTS!";
    var NAMEK="キムナムジュン！キムソクジン！ミンユンギ！チョンホソク！パクジミン！キムテヒョン！チョンジョングク！BTS！";
    function C(sec,trig,type,call,kana,jp){return [sec,"全員",trig,"",type,call,kana,jp||""];}
    function rep(arr,n,fn){for(var i=0;i<n;i++)fn(i);}
    var D={};
    // ON
    (function(){var a=[C(10,"イントロ 00:10〜","shout",NAME,NAMEK,"公式指定の開始秒")];
      function pre(sec){rep(a,3,function(i){a.push(C(sec+i*7,"Hey na na na","sing","Hey na na na!","ヘイ ナナナ！","プレコーラスを一緒に歌う"));});}
      function cho(sec,n){for(var i=0;i<n;i++){a.push(C(sec+i*6,"live / bleed with ya・bring the pain","shout","Eh-oh!","エーオー！","サビの叫び"));a.push(C(sec+2+i*6,"bring the pain oh yeah","sing","bring the pain oh yeah!","ブリング ザ ペイン オー イェー！","赤：一緒に歌う"));}}
      pre(82);cho(104,3);
      a.push(C(126,"breathe","shout","Uh-huh!","アハー！","合いの手"));a.push(C(132,"빛","shout","Uh-huh!","アハー！","合いの手"));a.push(C(138,"scream","shout","scream!","スクリーム！","エコーを叫ぶ"));
      rep(a,3,function(i){a.push(C(152+i*4,"Win no matter what","sing","Win no matter what!","ウィン ノー マター ワット！","一緒に歌う"));});
      rep(a,3,function(i){a.push(C(166+i*4,"I don't give a uhh","sing","I don't give a uhh!","アイ ドント ギヴ ア アー！","一緒に歌う"));});
      pre(180);cho(202,3);cho(228,6);
      D["ON"]={dur:"4:06",cards:a};})();
    // Black Swan
    (function(){var a=[C(10,"イントロ","shout",NAME,NAMEK,"名前コール")];
      function hook(sec){["with me now","with me now","tell me now"].forEach(function(t,i){a.push(C(sec+i*7,t,"shout","BTS!","ビーティーエス！","フックのあとに叫ぶ"));});a.push(C(sec+21,"Yeah yeah yeah yeah","sing","Yeah yeah yeah yeah!","イェーイェーイェーイェー！","一緒に歌う"));}
      function cho(sec){a.push(C(sec,"bump bump bump","sing","bump bump bump!","バンプ バンプ バンプ！","心臓の音を一緒に"));a.push(C(sec+6,"jump jump jump","sing","jump jump jump!","ジャンプ ジャンプ ジャンプ！","一緒に歌う"));
        rep(a,3,function(i){a.push(C(sec+14+i*8,"yeah yeah yeah","sing","yeah yeah yeah!","イェーイェーイェー！","赤：一緒に歌う"));});
        a.push(C(sec+38,"Killin' me now","sing","Killin' me now! Killin' me now! Do you hear me yeah!","キリング ミー ナウ！ドゥー ユー ヒア ミー イェー！","一緒に歌う"));
        a.push(C(sec+46,"nah nah nah","sing","nah nah nah!","ナーナーナー！","一緒に歌う"));a.push(C(sec+52,"nah nah","sing","nah nah!","ナーナー！","一緒に歌う"));
        a.push(C(sec+58,"Film it now","sing","Film it now! Film it now! Do you hear me yeah!","フィルム イット ナウ！ドゥー ユー ヒア ミー イェー！","一緒に歌う"));}
      hook(14);cho(62);hook(104);cho(154);hook(196);
      a.push(C(222,"アウトロ","shout",NAME,NAMEK,"最後にもう一度名前コール"));
      D["Black Swan"]={dur:"3:18",cards:a};})();
    // Dynamite (公式: BTS! と赤の合唱のみ。非公式の合いの手は入れない)
    (function(){var a=[];
      function cho(sec){a.push(C(sec,"stars tonight","shout","BTS!","ビーティーエス！","青：大きく叫ぶ"));a.push(C(sec+7,"night alight","shout","BTS!","ビーティーエス！","青：大きく叫ぶ"));a.push(C(sec+21,"light it up like dynamite","sing","light it up like dynamite, woah!","ライト イット アップ ライク ダイナマイト ウォー！","赤：一緒に歌う"));}
      cho(4);a.push(C(46,"I'm ready","shout","Whoo-hoo!","ウーフー！","合いの手"));cho(62);
      a.push(C(96,"I'm ready","shout","Whoo-hoo!","ウーフー！","合いの手"));cho(112);
      rep(a,2,function(i){a.push(C(140+i*7,"Dynnnnnanana","sing","Dynnnnnanana, life is dynamite!","ダイナナナ ライフ イズ ダイナマイト！","ポストコーラスを一緒に"));});
      rep(a,6,function(i){a.push(C(156+i*4,"Dynnnnnanana eh","sing","Dynnnnnanana eh!","ダイナナナ エー！","ブリッジを一緒に"));if(i===2||i===5)a.push(C(158+i*4,"Light it up like dynamite","sing","Light it up like dynamite!","ライト イット アップ ライク ダイナマイト！","一緒に歌う"));});
      cho(182);cho(196);
      rep(a,2,function(i){a.push(C(224+i*7,"Dynnnnnanana","sing","Dynnnnnanana, life is dynamite!","ダイナナナ ライフ イズ ダイナマイト！","アウトロを一緒に"));});
      D["Dynamite"]={dur:"3:19",cards:a};})();
    // Life Goes On
    (function(){var a=[C(0,"イントロ","shout",NAME,NAMEK,"名前コール")];
      function cho(sec){a.push(C(sec,"Yeah life goes on","sing","Yeah life goes on!","イェー ライフ ゴーズ オン！","赤：一緒に歌う"));a.push(C(sec+14,"Yeah life goes on","sing","Yeah life goes on! Like this again!","イェー ライフ ゴーズ オン！ライク ディス アゲイン！","一緒に歌う"));}
      cho(72);a.push(C(104,"변했대","sing","Um Um Um Um!","ウムウムウムウム！","ハミングを一緒に"));a.push(C(116,"이어보자고","sing","Ooh Ooh Ooh Ooh!","ウーウーウーウー！","ハミングを一緒に"));cho(150);
      rep(a,4,function(i){a.push(C(186+i*5,"I remember","sing","I remember!","アイ リメンバー！","アウトロを一緒に"));});
      D["Life Goes On"]={dur:"3:27",cards:a};})();
    // Butter
    (function(){var a=[C(14,"heart like that","shout","BTS!","ビーティーエス！","青：叫ぶ")];
      function cho(sec){a.push(C(sec,"Side step right left to my beat","shout","BTS! BTS!","ビーティーエス！ビーティーエス！","heartbeatの位置で叫ぶ"));a.push(C(sec+14,"Get it, let it roll","sing","Get it, let it roll!","ゲット イット レット イット ロール！","一緒に歌う"));}
      cho(42);cho(84);
      var names=["김남준","김석진","민윤기","정호석","박지민","김태형","전정국"],kana=["キムナムジュン","キムソクジン","ミンユンギ","チョンホソク","パクジミン","キムテヒョン","チョンジョングク"];
      names.forEach(function(n,i){a.push(C(104+i*3,"名前リレー","shout","BTS! "+n+"!","ビーティーエス！"+kana[i]+"！","BTSと名前を交互に"));if(i===3)a.push(C(116,"Get it, let it roll","sing","Get it, let it roll!","ゲット イット レット イット ロール！","一緒に歌う"));});
      a.push(C(126,"名前リレー最後","shout","BTS! let it roll!","ビーティーエス！レット イット ロール！","締め"));a.push(C(140,"when we say so","shout","BTS!","ビーティーエス！","一拍置いて叫ぶ"));a.push(C(143,"Let's go","sing","Let's go!","レッツ ゴー！","一緒に"));
      cho(146);
      [["butter","バター"],["stunner","スタナー"],["summer","サマー"],["bummer","バマー"],["yeah","イェー"],["yeah","イェー"]].forEach(function(x,i){a.push(C(168+i*3,"Smooth like / Cool shade / Hot like / Ain't no / rock / bounce","sing",x[0]+"!","("+x[1]+"！)","括弧の合いの手を一緒に"));});
      a.push(C(186,"Hotter?","sing","Sweeter!","スウィーター！","答える"));a.push(C(188,"Cooler?","sing","Butter!","バター！","答える"));a.push(C(190,"Butter!","shout","BTS!","ビーティーエス！","青：叫ぶ"));a.push(C(192,"Get it, let it roll","sing","Get it, let it roll!","ゲット イット レット イット ロール！","最後に一緒に"));
      D["Butter"]={dur:"2:44",cards:a};})();
    // Permission to Dance
    (function(){var a=[];
      [["전정국","チョンジョングク",16],["김남준","キムナムジュン",28],["박지민","パクジミン",40]].forEach(function(x){a.push(C(x[2],"歌詞の切れ目","shout",x[0]+"!",""+x[1]+"！","メンバー名を叫ぶ"));});
      function cho(sec,member,mk,last){a.push(C(sec,"how we move","shout","BTS!","ビーティーエス！","青：叫ぶ"));a.push(C(sec+12,"dancing fools","shout",member+"!",""+mk+"！","メンバー名を叫ぶ"));a.push(C(sec+24,"walk the walk","shout",last,"","青：叫ぶ"));a.push(C(sec+28,"permission to dance","sing","'Cause we don't need permission to dance!","コーズ ウィ ドント ニード パーミッション トゥ ダンス！","赤：一緒に歌う"));}
      cho(58,"김태형","キムテヒョン","BTS! BTS!");
      a.push(C(92,"how to break","shout","정호석!","チョンホソク！","メンバー名を叫ぶ"));a.push(C(104,"on lock yeah","shout","민윤기!","ミンユンギ！","メンバー名を叫ぶ"));
      cho(122,"김석진","キムソクジン","BTS! ARMY와!");
      rep(a,6,function(i){a.push(C(152+i*4,"Da na na na na na na","sing","Da na na na na na na!","ダナナナナナナ！","アミボムを左右に振って一緒に歌う"));if(i===2)a.push(C(164,"permission to dance","sing","No, we don't need permission to dance!","ノー ウィ ドント ニード パーミッション トゥ ダンス！","一緒に歌う"));});
      a.push(C(180,"say it one more time","shout","하나! 둘! 셋!","ハナ！トゥル！セッ！","カウントを叫ぶ"));
      a.push(C(184,"I wanna dance（拍手）","clap","（拍子に合わせて拍手しながら一緒に歌う）","パクス","公式指示：拍手＋合唱"));
      a.push(C(208,"walk the walk","shout","ARMY와 영원히!","アーミーワ ヨンウォニ！","ARMYと永遠に"));
      D["Permission to Dance"]={dur:"3:07",cards:a};})();
    // Yet To Come
    (function(){var a=[];
      a.push(C(44,"best moment is yet to come","shout","김남준! 김석진! 민윤기! 정호석!","キムナムジュン！キムソクジン！ミンユンギ！チョンホソク！","名前コール前半"));
      a.push(C(52,"Moment is yet to come","shout","박지민! 김태형! 전정국! BTS!","パクジミン！キムテヒョン！チョンジョングク！BTS！","名前コール後半"));
      function cho(sec){[["당신은 꿈꾸는가, 그 길의 끝은 무엇일까","タンシヌン クムクヌンガ ク ギレ クッスン ムオシルッカ"],["모두가 숨죽인 밤, 우린 발을 멈추지 않아","モドゥガ スムジュギン バム ウリン バルル モムチュジ アナ"],["We gonna touch the sky, 'fore the day we die","ウィ ゴナ タッチ ザ スカイ フォー ザ デイ ウィ ダイ"],["자 이제 시작이야, the best yet to come","チャ イジェ シジャギヤ ザ ベスト イェット トゥ カム"]].forEach(function(x,i){a.push(C(sec+i*8,"Yet to come / Moment is yet to come","sing",x[0]+"!",""+x[1]+"！","赤：括弧内を歌うように"));});}
      cho(66);
      rep(a,3,function(i){a.push(C(126+i*6,"We ain't about it","sing","We ain't about it!","ウィ エイント アバウト イット！","一緒に歌う"));});
      a.push(C(144,"goin' forward","sing","We so about it!","ウィ ソー アバウト イット！","一緒に歌う"));
      cho(162);
      a.push(C(198,"アウトロ","clap","（👏表示に合わせて拍手）","パクス","公式指示：拍子に合わせて拍手"));
      D["Yet To Come"]={dur:"3:13",cards:a};})();
    // For Youth
    (function(){var a=[C(16,"16秒から〜","shout",NAME,NAMEK,"公式指定の開始秒")];
      function cho(sec){a.push(C(sec,"If I never met you","shout","B! T! S!","ビー！ティー！エス！","青：叫ぶ"));a.push(C(sec+10,"Every time I miss you","shout","B! T! S!","ビー！ティー！エス！","青：叫ぶ"));a.push(C(sec+16,"그 말","sing","It's so true!","イッツ ソー トゥルー！","赤：一緒に歌う"));}
      cho(28);a.push(C(86,"바랬던 밤","shout","wake up!","ウェイク アップ！","合いの手"));cho(104);
      a.push(C(124,"하나 둘 셋","sing","하나 둘 셋!","ハナ トゥル セッ！","一緒に数える"));cho(178);
      a.push(C(198,"rest of my life","shout","（함성）","歓声","公式指示：歓声を上げる"));
      D["For Youth"]={dur:"4:47",cards:a};})();
    // Take Two
    (function(){var a=[C(17,"〜17秒から","shout","사! 랑! 한! 다! B! T! S!","サ！ラン！ハン！ダ！ビー！ティー！エス！","愛してるBTS")];
      function cho(sec){a.push(C(sec,"Yeah we never felt so young","sing","Yeah we never felt so young!","イェー ウィ ネバー フェルト ソー ヤング！","赤：一緒に歌う"));a.push(C(sec+16,"Yeah we never felt so right","sing","Yeah we never felt so right!","イェー ウィ ネバー フェルト ソー ライト！","一緒に歌う"));a.push(C(sec+28,"Oh we young forever","sing","Oh we young forever!","オー ウィ ヤング フォーエバー！","一緒に歌う"));}
      cho(62);cho(122);cho(182);
      rep(a,4,function(i){a.push(C(206+i*8,"young / hand / tonight / forever","shout","BTS! BTS!","ビーティーエス！ビーティーエス！","青：叫ぶ"));});
      a.push(C(240,"Never felt so young","shout","김남준! 김석진! 민윤기! 정호석!","キムナムジュン！キムソクジン！ミンユンギ！チョンホソク！","名前コール前半"));
      a.push(C(246,"Yeah","shout","박지민! 김태형! 전정국! BTS!","パクジミン！キムテヒョン！チョンジョングク！BTS！","名前コール後半"));
      a.push(C(252,"Never felt so young","shout",NAME,NAMEK,"名前コールもう一度"));
      D["Take Two"]={dur:"4:38",cards:a};})();
    // Body to Body (ARIRANG)
    (function(){var a=[C(10,"From 10 seconds","shout",NAME,NAMEK,"公式指定の開始秒")];
      a.push(C(34,"let the building","shout","Hey!","ヘイ！","青：叫ぶ"));
      function post(sec,n){for(var i=0;i<n;i++)a.push(C(sec+i*5,"Somebody like you","sing","Somebody like you!","サムバディ ライク ユー！","赤：エコーを一緒に歌う"));}
      post(72,3);post(132,6);
      a.push(C(166,"Arirang","sing","아리랑（Arirangを一緒に歌う）","アリラン","アミボムを左右に振って合唱"));
      a.push(C(178,"stadium to jump","shout","BTS!","ビーティーエス！","青：叫ぶ"));a.push(C(184,"all the fun","shout","BTS!","ビーティーエス！","青：叫ぶ"));
      a.push(C(192,"アウトロ","shout","（歓声）","歓声","アミボムを振って大きく歓声"));
      D["Body to Body"]={dur:"3:10",cards:a};})();
    // ARIRANG残り13曲（Weverse公式応援法 34592配下の各曲案内）。
    // 青=shout: 名前/BTSコール・括弧の叫び・歓声指示。赤=sing: フック/サビの合唱・エコー。
    // 公式開始秒がある曲はその秒数、無い曲の時刻は音源の目安。名前コールが無い曲には入れない。
    var CHEER="（歓声）",CHEERK="アミボムを振って大きく歓声";
    // Hooligan (公式: 7秒から名前コール)
    (function(){var a=[C(7,"From 7 seconds","shout",NAME,NAMEK,"公式指定の開始秒")];
      function ref(sec){a.push(C(sec,"Watch this","sing","Watch this, watch this beat goin' hooligan!","ウォッチ ディス ウォッチ ディス ビート ゴーイン フーリガン！","赤：一緒に歌う"));
        a.push(C(sec+5,"fool again","shout","Ha-ha-ha-ha-ha-ha-ha-ha-ha-ha! Hooligan!","ハハハハハハハハハハ！フーリガン！","青：笑い声を叫ぶ"));
        a.push(C(sec+9,"Watch this","sing","Watch this, watch this beat goin' hooligan!","ウォッチ ディス ウォッチ ディス ビート ゴーイン フーリガン！","赤：一緒に歌う"));}
      function cho(sec){a.push(C(sec,"bassline","sing","Why this bassline slappin' so rude!","ワイ ディス ベースライン スラッピン ソー ルード！","赤：一緒に歌う"));
        a.push(C(sec+4,"chopped and screwed","sing","Drop it lower than chopped and screwed!","ドロップ イット ローワー ザン チョップト アンド スクリュード！","赤：一緒に歌う"));
        a.push(C(sec+8,"screwed","shout","Ha-ha-ha-ha-ha-ha-ha-ha-ha-ha! Hooligan!","ハハハハハハハハハハ！フーリガン！","青：笑い声を叫ぶ"));
        a.push(C(sec+12,"Watch this","sing","Watch this, watch this beat goin' hooligan!","ウォッチ ディス ウォッチ ディス ビート ゴーイン フーリガン！","赤：一緒に歌う"));}
      ref(14);cho(28);
      a.push(C(46,"Me everywhere","shout","얼쑤!","オルッス！","青：叫ぶ"));
      a.push(C(50,"Somebody move","sing","Somebody move! Somebody move!","サムバディ ムーヴ！サムバディ ムーヴ！","赤：一緒に歌う"));
      a.push(C(56,"Beat drop","sing","Beat drop, 우린 dancin'!","ビート ドロップ ウリン ダンシン！","赤：一緒に歌う"));
      ref(62);cho(76);
      a.push(C(94,"cuckoo crazy loco","sing","Hooligan, like hooligan!","フーリガン ライク フーリガン！","赤：一緒に歌う"));
      a.push(C(100,"때려 부숴","sing","like hooligan!","ライク フーリガン！","赤：一緒に歌う"));
      a.push(C(106,"All clear","sing","Take you out! Take you out!","テイク ユー アウト！テイク ユー アウト！","赤：一緒に歌う"));
      a.push(C(112,"international","sing","This is international! Make it unforgettable!","ディス イズ インターナショナル！メイク イット アンフォゲッタブル！","赤：一緒に歌う"));
      ref(118);
      a.push(C(132,"mop here","shout","mop here!","モップ ヒア！","青：エコーを叫ぶ"));
      a.push(C(136,"pop here","shout","pop here!","ポップ ヒア！","青：エコーを叫ぶ"));
      a.push(C(140,"round the clock","sing","Round the clock, clock, clock, clock!","ラウンド ザ クロック クロック クロック クロック！","赤：一緒に歌う"));
      cho(146);cho(162);
      a.push(C(178,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["Hooligan"]={dur:"3:02",cards:a};})();
    // Aliens (公式: 名前コールなし。最後にB! T! S!)
    (function(){var a=[];
      a.push(C(6,"jam of the year","sing","seven aliens!","セブン エイリアンズ！","赤：一緒に歌う"));
      a.push(C(12,"stadium","sing","stadium으로 집합!","スタジアムロ チパプ！","赤：一緒に歌う"));
      a.push(C(16,"고민해?","sing","도대체 뭘 더 고민해?","トデチェ ムォル ト コミネ？","赤：一緒に歌う"));
      function pre(sec){a.push(C(sec,"Hello this your","sing","Hello this your, hello this your new honey!","ハロー ディス ヨー ハロー ディス ヨー ニューハニー！","赤：一緒に歌う"));
        a.push(C(sec+5,"박수쳐","clap","박수쳐, 흔들어, 중모리!","パクスチョ フンドゥロ チュンモリ！","拍手して揺れて"));
        a.push(C(sec+10,"funny?","sing","just move for me! Yeah, move for me!","ジャスト ムーヴ フォー ミー！イェー ムーヴ フォー ミー！","赤：一緒に歌う"));}
      function cho(sec){a.push(C(sec,"가나 to the 하","sing","Yeah we aliens!","イェー ウィ エイリアンズ！","赤：一緒に歌う"));
        a.push(C(sec+5,"hit my house","sing","신발은 벗어놔!","シンバルン ボソノァ！","靴は脱いで"));
        a.push(C(sec+9,"벗어놔","sing","Yeah we aliens!","イェー ウィ エイリアンズ！","赤：一緒に歌う"));
        a.push(C(sec+13,"shameless","sing","예의를 차려, we aliens!","イェイルル チャリョ ウィ エイリアンズ！","礼儀をわきまえて"));
        a.push(C(sec+17,"risin'","sing","Aliens, aliens!","エイリアンズ エイリアンズ！","赤：一緒に歌う"));}
      function post(sec){rep(a,2,function(i){a.push(C(sec+i*10,"Aliens, aliens","sing","Every night, every day!","エブリ ナイト エブリ デイ！","赤：一緒に歌う"));
          a.push(C(sec+5+i*10,"빠르게","sing","Yeah we livin' that!","イェー ウィ リヴィン ザット！","赤：一緒に歌う"));});
        a.push(C(sec+20,"livin' that","sing","Aliens, aliens!","エイリアンズ エイリアンズ！","赤：一緒に歌う"));}
      pre(20);cho(36);post(56);
      a.push(C(82,"for real?","sing","Are they for real? For real?","アー ゼイ フォー リアル？フォー リアル？","赤：一緒に歌う"));
      pre(88);cho(104);post(124);
      rep(a,2,function(i){var s=146+i*9;
        a.push(C(s,"land on it","shout","헛 둘!","ホッ トゥル！","青：掛け声を叫ぶ"));
        a.push(C(s+2,"stand on it","shout","헛 둘!","ホッ トゥル！","青：掛け声を叫ぶ"));
        a.push(C(s+4,"stamp on it","shout","헛 둘! 찍어!","ホッ トゥル！チゴ！","青：掛け声を叫ぶ"));
        a.push(C(s+6,"Put that stamp","sing","Stamp on it, stamp on it!","スタンプ オン イット スタンプ オン イット！","赤：一緒に歌う"));});
      a.push(C(164,"アウトロ","shout","B! T! S!","ビー！ティー！エス！","青：叫ぶ"));
      a.push(C(166,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["Aliens"]={dur:"2:47",cards:a};})();
    // FYA (公式: 7秒から名前コール)
    (function(){var a=[C(7,"From 7 seconds","shout",NAME,NAMEK,"公式指定の開始秒")];
      function cho(sec,dont){["lit","big","lit","big","dance on","gas"].forEach(function(t,i){
          a.push(C(sec+i*3,"it's fire","shout","fire!","ファイア！","青：エコーを叫ぶ"));});
        if(dont)a.push(C(sec+18,"too close","sing","Don't stand too close, too close to fire!","ドント スタンド トゥー クロース トゥー クロース トゥ ファイア！","赤：一緒に歌う"));}
      cho(14,false);cho(32,true);
      rep(a,3,function(i){a.push(C(54+i*3,"Gimmie that","sing","Gimmie that!","ギミ ザット！","赤：一緒に歌う"));});
      a.push(C(64,"Club go psycho","sing","Club go psycho! Might take you viral!","クラブ ゴー サイコ！マイト テイク ユー バイラル！","赤：一緒に歌う"));
      a.push(C(70,"Club go crazy","sing","Club go crazy! Like Britney, baby!","クラブ ゴー クレイジー！ライク ブリトニー ベイビー！","赤：一緒に歌う"));
      cho(76,true);
      a.push(C(98,"뜨거워","sing","뜨거워 뜨거워!","トゥゴウォ トゥゴウォ！","熱い熱い"));
      a.push(C(106,"뛰어들어","shout","We go right now!","ウィ ゴー ライト ナウ！","青：叫ぶ"));
      a.push(C(110,"Club go psycho","sing","Club go psycho! Might take you viral!","クラブ ゴー サイコ！マイト テイク ユー バイラル！","赤：一緒に歌う"));
      a.push(C(116,"Club go crazy","sing","Club go crazy! Like Britney, baby!","クラブ ゴー クレイジー！ライク ブリトニー ベイビー！","赤：一緒に歌う"));
      cho(122,true);cho(144,true);
      a.push(C(176,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["FYA"]={dur:"3:00",cards:a};})();
    // 2.0 (公式: 名前コールなし。最後にBTS! BTS! BTS!)
    (function(){var a=[];
      function pre(sec){a.push(C(sec,"Stop","shout","Stop, ride!","ストップ ライド！","青：叫ぶ"));
        a.push(C(sec+6,"knock knock","sing","knock knock knock knock, yeah!","ノック ノック ノック ノック イェー！","赤：一緒に歌う"));
        a.push(C(sec+11,"fun, fella?","sing","Pop pop pop pop, yeah!","ポップ ポップ ポップ ポップ イェー！","赤：一緒に歌う"));
        a.push(C(sec+15,"don't","shout","Stop, ride!","ストップ ライド！","青：叫ぶ"));}
      function cho(sec,bts){a.push(C(sec,"You know how I do","sing","You know how I do do do do do do!","ユー ノウ ハウ アイ ドゥ ドゥ ドゥ ドゥ ドゥ ドゥ！","赤：一緒に歌う"));
        if(bts)a.push(C(sec+3,"do do do","shout","BTS! BTS! BTS!","ビーティーエス！ビーティーエス！ビーティーエス！","青：叫ぶ"));
        a.push(C(sec+5,"You know how I do","sing","You know how I do do do do do!","ユー ノウ ハウ アイ ドゥ ドゥ ドゥ ドゥ ドゥ！","赤：一緒に歌う"));
        if(bts)a.push(C(sec+8,"do do do","shout","BTS! BTS! BTS!","ビーティーエス！ビーティーエス！ビーティーエス！","青：叫ぶ"));
        a.push(C(sec+10,"brand new","sing","불을 붙여 brand new!","ブルル プチョ ブランド ニュー！","火をつけて"));
        a.push(C(sec+13,"brand new","sing","붙여 brand new!","プチョ ブランド ニュー！","赤：一緒に歌う"));
        a.push(C(sec+16,"on that brand new","sing","Yeah we on that brand new!","イェー ウィ オン ザット ブランド ニュー！","赤：一緒に歌う"));
        a.push(C(sec+19,"You know how we do","sing","You know how we do!","ユー ノウ ハウ ウィ ドゥ！","赤：一緒に歌う"));}
      pre(12);cho(29,false);
      a.push(C(50,"brand new","shout","Ay ay ay!","エイ エイ エイ！","青：叫ぶ"));
      a.push(C(60,"10 out of 10","sing","10 out of 10, 10!","テン アウト オブ テン テン！","赤：一緒に歌う"));
      pre(68);cho(84,false);
      a.push(C(104,"Pop pop","sing","Pop pop pop pop pop pop!","ポップ ポップ ポップ ポップ ポップ ポップ！","赤：一緒に歌う"));
      a.push(C(108,"too lit","sing","rah rah rah rah rah rah!","ラー ラー ラー ラー ラー ラー！","赤：一緒に歌う"));
      a.push(C(112,"like pop","shout","pop!","ポップ！","青：エコーを叫ぶ"));
      a.push(C(115,"like rah","shout","rah!","ラー！","青：エコーを叫ぶ"));
      a.push(C(118,"in a split","shout","Stop, ride!","ストップ ライド！","青：叫ぶ"));
      pre(122);cho(140,true);
      a.push(C(165,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["2.0"]={dur:"2:49",cards:a};})();
    // No. 29 (公式: 3秒から名前を1音ずつ。これ以外の掛け声・歓声指示なし)
    (function(){var a=[
      C(3,"From 3 seconds","shout","김! 남! 준! 김! 석! 진! 민! 윤! 기! 정! 호! 석!","キム！ナム！ジュン！キム！ソク！ジン！ミン！ユン！ギ！チョン！ホ！ソク！","公式指定の開始秒・1音ずつ"),
      C(12,"名前コール後半","shout","박! 지! 민! 김! 태! 형! 전! 정! 국! B! T! S!","パク！ジ！ミン！キム！テ！ヒョン！チョン！ジョン！グク！ビー！ティー！エス！","1音ずつ")];
      D["No. 29"]={dur:"1:38",cards:a};})();
    // SWIM (公式: 名前コールなし。イントロにB! T! S!)
    (function(){var a=[];
      function cho(sec,bts,begin){rep(a,4,function(i){a.push(C(sec+i*4,"Swim, swim","sing","Swim, swim!","スイム スイム！","赤：一緒に歌う"));});
        if(bts)a.push(C(sec+15,"Swim, swim","shout","B! T! S!","ビー！ティー！エス！","青：叫ぶ"));
        a.push(C(sec+17,begin||"all begins","sing","I just wanna dive!","アイ ジャスト ワナ ダイブ！","赤：一緒に歌う"));
        a.push(C(sec+20,"dive","sing","I just wanna dive!","アイ ジャスト ワナ ダイブ！","赤：一緒に歌う"));}
      cho(2,true);
      a.push(C(24,"Bad world","sing","Bad world!","バッド ワールド！","赤：一緒に歌う"));
      a.push(C(38,"So easy","sing","So easy! Don't make it so hard!","ソー イージー！ドント メイク イット ソー ハード！","赤：一緒に歌う"));
      cho(48,false);
      a.push(C(70,"Water so deep","sing","Water water so deep! Water so deep!","ウォーター ウォーター ソー ディープ！ウォーター ソー ディープ！","赤：一緒に歌う"));
      a.push(C(78,"you know me","sing","Yeah, you know me! Yeah, you know me!","イェー ユー ノウ ミー！イェー ユー ノウ ミー！","赤：一緒に歌う"));
      a.push(C(84,"waves comin'","sing","comin'!","カミン！","赤：エコーを一緒に歌う"));
      a.push(C(88,"run in","sing","run in!","ラン イン！","赤：エコーを一緒に歌う"));
      cho(94,false);
      a.push(C(116,"Splash, drift","shout","Splash! drift!","スプラッシュ！ドリフト！","青：エコーを叫ぶ"));
      a.push(C(121,"Splash, drip","shout","Splash! drip!","スプラッシュ！ドリップ！","青：エコーを叫ぶ"));
      a.push(C(128,"dive","sing","I just wanna dive! I just wanna dive!","アイ ジャスト ワナ ダイブ！アイ ジャスト ワナ ダイブ！","赤：一緒に歌う"));
      cho(132,false,"Let it all begin");
      a.push(C(156,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["SWIM"]={dur:"2:39",cards:a};})();
    // Merry Go Round (公式: 名前コールなし)
    (function(){var a=[];
      function cho(sec){a.push(C(sec,"tell you","sing","I wish that I could tell you that it's over!","アイ ウィッシュ ザット アイ クッド テル ユー ザット イッツ オーバー！","赤：一緒に歌う"));
        a.push(C(sec+6,"walk away","sing","I wish that I could walk away from pain!","アイ ウィッシュ ザット アイ クッド ウォーク アウェイ フロム ペイン！","赤：一緒に歌う"));
        a.push(C(sec+12,"roller coaster","sing","My life is like a broken roller coaster!","マイ ライフ イズ ライク ア ブロークン ローラーコースター！","赤：一緒に歌う"));
        a.push(C(sec+18,"merry go round","sing","I can't get off, this merry go round!","アイ キャント ゲット オフ ディス メリーゴーラウンド！","赤：一緒に歌う"));
        a.push(C(sec+24,"spins me around","sing","It spins me around!","イット スピンズ ミー アラウンド！","赤：一緒に歌う"));
        a.push(C(sec+28,"can't slow down","sing","I do my best, but I can't slow down!","アイ ドゥ マイ ベスト バット アイ キャント スロー ダウン！","赤：一緒に歌う"));
        a.push(C(sec+34,"merry go round","sing","This merry go round!","ディス メリーゴーラウンド！","赤：一緒に歌う"));
        rep(a,3,function(i){a.push(C(sec+38+i*5,"this ride","sing","I can't get off of this ride!","アイ キャント ゲット オフ オブ ディス ライド！","赤：一緒に歌う"));});}
      cho(4);cho(86);
      a.push(C(142,"Spinnin'","sing","Spinnin' up down! Just round 'n' round!","スピニン アップ ダウン！ジャスト ラウンドン ラウンド！","赤：一緒に歌う"));
      a.push(C(150,"fallin' apart","sing","I'm fallin' apart! Still bound to ground!","アイム フォーリン アパート！スティル バウンド トゥ グラウンド！","赤：一緒に歌う"));
      a.push(C(166,"take me out","sing","Please take me out, ma!","プリーズ テイク ミー アウト マー！","赤：一緒に歌う"));
      a.push(C(200,"빙글","sing","빙글 또 빙글!","ピングル ット ピングル！","くるくるまたくるくる"));
      a.push(C(214,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["Merry Go Round"]={dur:"3:50",cards:a};})();
    // NORMAL (公式: 1秒から名前コール)
    (function(){var a=[C(1,"From 1 seconds","shout",NAME,NAMEK,"公式指定の開始秒")];
      function cho(sec){a.push(C(sec,"Kerosene","sing","Kerosene, dopamine, chemical induced!","ケロシン ドーパミン ケミカル インデュースド！","赤：一緒に歌う"));
        a.push(C(sec+5,"Fantasy and fame","sing","Fantasy and fame, yeah the things we choose!","ファンタジー アンド フェイム イェー ザ シングス ウィ チューズ！","赤：一緒に歌う"));
        a.push(C(sec+10,"Show me hate","sing","Show me hate, show me love, make me bulletproof!","ショー ミー ヘイト ショー ミー ラブ メイク ミー ブレットプルーフ！","赤：一緒に歌う"));
        a.push(C(sec+15,"call this","sing","Yeah, we call this shit normal!","イェー ウィ コール ディス シット ノーマル！","赤：一緒に歌う"));
        a.push(C(sec+20,"Run away","sing","Run away, out of sight, don't know what I want!","ラン アウェイ アウト オブ サイト ドント ノウ ワット アイ ウォント！","赤：一緒に歌う"));
        a.push(C(sec+25,"turn me off","sing","Wish I had a minute just to turn me off!","ウィッシュ アイ ハド ア ミニット ジャスト トゥ ターン ミー オフ！","赤：一緒に歌う"));
        a.push(C(sec+30,"Kerosene","sing","Kerosene, dopamine, what I gotta do?","ケロシン ドーパミン ワット アイ ガッタ ドゥ？","赤：一緒に歌う"));
        a.push(C(sec+35,"call this","sing","Yeah, we call this shit normal!","イェー ウィ コール ディス シット ノーマル！","赤：一緒に歌う"));}
      cho(8);
      a.push(C(50,"color me red?","sing","Will you color me red?","ウィル ユー カラー ミー レッド？","赤：一緒に歌う"));
      a.push(C(54,"color me blue?","sing","Will you color me blue?","ウィル ユー カラー ミー ブルー？","赤：一緒に歌う"));
      a.push(C(60,"different for me?","sing","Is it different for me? Is it different for you?","イズ イット ディファレント フォー ミー？イズ イット ディファレント フォー ユー？","赤：一緒に歌う"));
      cho(68);
      a.push(C(112,"unusual","sing","Got me feelin' things unusual!","ガット ミー フィーリン シングス アンユージュアル！","赤：一緒に歌う"));
      a.push(C(118,"on this wall","sing","Got me and my feelings up on this wall!","ガット ミー アンド マイ フィーリングス アップ オン ディス ウォール！","赤：一緒に歌う"));
      cho(126);
      rep(a,3,function(i){a.push(C(168+i*4,"No we","sing","No we, no we, no we call this shit normal!","ノー ウィ ノー ウィ ノー ウィ コール ディス シット ノーマル！","赤：一緒に歌う"));});
      a.push(C(180,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["NORMAL"]={dur:"3:02",cards:a};})();
    // Like Animals (公式: 名前コールなし)
    (function(){var a=[];
      function pre(sec){rep(a,3,function(i){a.push(C(sec+i*4,"all night","sing","We can go all night!","ウィ キャン ゴー オール ナイト！","赤：一緒に歌う"));});
        a.push(C(sec+12,"All night","sing","All night!","オール ナイト！","赤：一緒に歌う"));}
      function cho(sec,echo){a.push(C(sec,"be animals","sing","If you wanna be animals!","イフ ユー ワナ ビー アニマルズ！","赤：一緒に歌う"));
        a.push(C(sec+5,"be animals","sing","Baby we can be animals!","ベイビー ウィ キャン ビー アニマルズ！","赤：一緒に歌う"));
        a.push(C(sec+10,"heart is full","sing","Eat this life 'til your heart is full!","イート ディス ライフ ティル ヨー ハート イズ フル！","赤：一緒に歌う"));
        if(echo)a.push(C(sec+14,"heart is full","shout","Heart untameable!","ハート アンテイマブル！","青：エコーを叫ぶ"));
        a.push(C(sec+16,"have it all","sing","If you want, you can have it all!","イフ ユー ウォント ユー キャン ハヴ イット オール！","赤：一緒に歌う"));
        if(echo)a.push(C(sec+20,"have it all","shout","Go and take it all!","ゴー アンド テイク イット オール！","青：エコーを叫ぶ"));}
      pre(20);cho(38,false);pre(70);cho(88,false);
      a.push(C(120,"tameable","sing","None of us are tameable!","ナン オブ アス アー テイマブル！","赤：一緒に歌う"));
      a.push(C(126,"tameable","sing","None of us are tameable!","ナン オブ アス アー テイマブル！","赤：一緒に歌う"));
      a.push(C(132,"untameable","sing","Heart untameable!","ハート アンテイマブル！","赤：一緒に歌う"));
      a.push(C(136,"take it all","sing","Go and take it all!","ゴー アンド テイク イット オール！","赤：一緒に歌う"));
      cho(142,true);
      a.push(C(182,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["Like Animals"]={dur:"3:09",cards:a};})();
    // they don't know 'bout us (公式: 名前コールなし)
    (function(){var a=[];
      a.push(C(2,"show you love","sing","I can show you love, I can show you!","アイ キャン ショー ユー ラブ アイ キャン ショー ユー！","赤：一緒に歌う"));
      a.push(C(22,"기세지","shout","just shut up, just shut up!","ジャスト シャット アップ ジャスト シャット アップ！","青：叫ぶ"));
      function title(sec,n){rep(a,n,function(i){a.push(C(sec+i*3,"They don't know","sing","They don't know 'bout us!","ゼイ ドント ノウ バウト アス！","赤：一緒に歌う"));});}
      function damn(sec,n){rep(a,n,function(i){a.push(C(sec+i*3,"damn right","sing","Yeah damn ooo damn right ooo damn right!","イェー ダム ウー ダム ライト ウー ダム ライト！","赤：一緒に歌う"));});}
      title(38,8);damn(62,8);
      a.push(C(88,"show you love","sing","I can show you love, I can show you!","アイ キャン ショー ユー ラブ アイ キャン ショー ユー！","赤：一緒に歌う"));
      a.push(C(112,"changed?","sing","We feel the same!","ウィ フィール ザ セイム！","赤：一緒に歌う"));
      title(118,8);
      a.push(C(142,"'bout us","shout","Even we don't know 'bout us!","イーブン ウィ ドント ノウ バウト アス！","青：エコーを叫ぶ"));
      rep(a,4,function(i){a.push(C(145+i*4,"damn right","sing","Yeah damn ooo damn right ooo damn right!","イェー ダム ウー ダム ライト ウー ダム ライト！","赤：一緒に歌う"));
        a.push(C(147+i*4,"damn right","shout","They don't know about us!","ゼイ ドント ノウ アバウト アス！","青：エコーを叫ぶ"));});
      a.push(C(162,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["they don't know 'bout us"]={dur:"2:44",cards:a};})();
    // One More Night (公式: 名前コールなし)
    (function(){var a=[];
      function cho(sec){a.push(C(sec,"24 hours","sing","24 hours in the tub!","トゥエンティフォー アワーズ イン ザ タブ！","赤：一緒に歌う"));
        a.push(C(sec+4,"24 hours","sing","24 hours of your thought!","トゥエンティフォー アワーズ オブ ヨー ソート！","赤：一緒に歌う"));
        a.push(C(sec+8,"don't wake me up","sing","Z Z Z don't wake me up!","ゼット ゼット ゼット ドント ウェイク ミー アップ！","赤：一緒に歌う"));
        rep(a,4,function(i){a.push(C(sec+13+i*4,"Fantasy","sing","Fantasy!","ファンタジー！","赤：エコーを一緒に歌う"));});
        a.push(C(sec+29,"repeat it","sing","One more night!","ワン モア ナイト！","赤：一緒に歌う"));
        a.push(C(sec+33,"One more night","sing","Give me one more night!","ギヴ ミー ワン モア ナイト！","赤：一緒に歌う"));
        a.push(C(sec+37,"one more night","sing","Give me one more!","ギヴ ミー ワン モア！","赤：一緒に歌う"));
        a.push(C(sec+40,"Fantasy, fantasy","sing","Fantasy, fantasy!","ファンタジー ファンタジー！","赤：一緒に歌う"));}
      cho(10);cho(52);
      a.push(C(94,"Fallin'","shout","One more night!","ワン モア ナイト！","青：エコーを叫ぶ"));
      a.push(C(100,"Rollin'","shout","One more night!","ワン モア ナイト！","青：エコーを叫ぶ"));
      a.push(C(108,"Hit it","shout","Hit it!","ヒット イット！","青：叫ぶ"));
      a.push(C(110,"Get it","shout","Get it!","ゲット イット！","青：叫ぶ"));
      a.push(C(112,"Do it again","shout","Do it again!","ドゥ イット アゲイン！","青：叫ぶ"));
      cho(114);
      a.push(C(156,"Baby I","sing","Baby I, baby I!","ベイビー アイ ベイビー アイ！","赤：一緒に歌う"));
      a.push(C(160,"fantasy","sing","Every night is our fantasy!","エブリ ナイト イズ アワー ファンタジー！","赤：一緒に歌う"));
      a.push(C(165,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["One More Night"]={dur:"2:48",cards:a};})();
    // Please (公式: 名前コールなし)
    (function(){var a=[];
      function wanna(sec,n){rep(a,n,function(i){a.push(C(sec+i*4,"If you wanna","sing","If you wanna, if you wanna!","イフ ユー ワナ イフ ユー ワナ！","赤：一緒に歌う"));});}
      function cho(sec){a.push(C(sec,"Baby, oh please","sing","Baby, oh please!","ベイビー オー プリーズ！","赤：一緒に歌う"));
        a.push(C(sec+6,"Baby, oh please","sing","Baby, oh please!","ベイビー オー プリーズ！","赤：一緒に歌う"));
        a.push(C(sec+12,"on my knees","sing","I'm on my knees!","アイム オン マイ ニーズ！","赤：一緒に歌う"));
        a.push(C(sec+16,"worst day","sing","함께해줘 나의 worst day!","ハムッケヘジョ ナエ ワースト デイ！","一緒にいて"));
        a.push(C(sec+18,"Even hell","sing","Even hell, I'm down! All I want is you!","イーブン ヘル アイム ダウン！オール アイ ウォント イズ ユー！","赤：一緒に歌う"));}
      function pre(sec){a.push(C(sec,"all day, all night","sing","You and me just all day, all night!","ユー アンド ミー ジャスト オール デイ オール ナイト！","赤：一緒に歌う"));
        a.push(C(sec+5,"left, right","sing","Hug me from the front, back, left, right!","ハグ ミー フロム ザ フロント バック レフト ライト！","赤：一緒に歌う"));
        a.push(C(sec+10,"oh me, oh my","sing","I need you like oh me, oh my!","アイ ニード ユー ライク オー ミー オー マイ！","赤：一緒に歌う"));
        a.push(C(sec+15,"got me like","sing","Oh you got me! Oh you got me like!","オー ユー ガット ミー！オー ユー ガット ミー ライク！","赤：一緒に歌う"));}
      wanna(1,2);cho(8);pre(30);cho(46);wanna(66,4);
      a.push(C(84,"Baby, baby, please","sing","Baby, baby, please!","ベイビー ベイビー プリーズ！","赤：一緒に歌う"));
      pre(88);cho(104);wanna(124,3);cho(136);
      a.push(C(166,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["Please"]={dur:"2:53",cards:a};})();
    // Into the Sun (公式: 名前コールなし)
    (function(){var a=[];
      function pre(sec){[["You call","ユー コール"],["I run","アイ ラン"],["Dark days","ダーク デイズ"],["find the sun","ファインド ザ サン"],["I don't care","アイ ドント ケア"],["How far","ハウ ファー"],["Just wait","ジャスト ウェイト"],["Dawn","ドーン"]].forEach(function(x,i){
          a.push(C(sec+i*3,x[0],"sing",x[0]+"!",""+x[1]+"！","赤：一緒に歌う"));});}
      a.push(C(6,"someone like you","sing","I want someone like you!","アイ ウォント サムワン ライク ユー！","赤：一緒に歌う"));
      a.push(C(14,"someone like you","sing","I want someone like you!","アイ ウォント サムワン ライク ユー！","赤：一緒に歌う"));
      a.push(C(22,"No one like you","sing","No one like you!","ノー ワン ライク ユー！","赤：一緒に歌う"));
      pre(30);
      a.push(C(62,"what you want","sing","Baby, what you want! Baby, what you need!","ベイビー ワット ユー ウォント！ベイビー ワット ユー ニード！","赤：一緒に歌う"));
      a.push(C(82,"into the sun","sing","into the sun!","イントゥ ザ サン！","赤：一緒に歌う"));
      a.push(C(90,"24/7","sing","24, 24/7 feel like 24!","トゥエンティフォー トゥエンティフォーセブン フィール ライク トゥエンティフォー！","赤：一緒に歌う"));
      a.push(C(100,"Don't be afraid","sing","Don't be afraid!","ドント ビー アフレイド！","赤：一緒に歌う"));
      a.push(C(112,"into the sun","sing","into the sun!","イントゥ ザ サン！","赤：一緒に歌う"));
      pre(118);
      a.push(C(150,"run out of time","sing","And if we run out of time!","アンド イフ ウィ ラン アウト オブ タイム！","赤：一緒に歌う"));
      a.push(C(155,"chase the feeling","sing","I'll chase the feeling!","アイル チェイス ザ フィーリング！","赤：一緒に歌う"));
      [["You call","ユー コール"],["I run","アイ ラン"],["Dark days","ダーク デイズ"],["find the sun","ファインド ザ サン"],["How far","ハウ ファー"]].forEach(function(x,i){
        a.push(C(162+i*4,x[0],"sing",x[0]+"!",""+x[1]+"！","赤：一緒に歌う"));
        if(i>=1&&i<=3)a.push(C(164+i*4,x[0],"sing","Never behind!","ネバー ビハインド！","赤：エコーを一緒に歌う"));});
      rep(a,3,function(i){var s=184+i*12;
        a.push(C(s,"follow you","sing","I'll follow you!","アイル フォロー ユー！","赤：一緒に歌う"));
        rep(a,3,function(j){a.push(C(s+3+j*3,"Into the sun","sing","Into the sun!","イントゥ ザ サン！","赤：一緒に歌う"));});});
      a.push(C(220,"アウトロ","shout",CHEER,CHEERK,"公式指示：歓声"));
      D["Into the Sun"]={dur:"3:48",cards:a};})();
    CHANT_CARDS.bts=Object.assign({},CHANT_CARDS.bts,D);
    // 曲チップに無い公式曲を追加（詳細カードと対応させる）
    if(CHANTS.bts){Object.keys(D).forEach(function(t){if(!CHANTS.bts.songs.some(function(s){return s[0]===t;}))CHANTS.bts.songs.push([t,"公式応援法カード |  | 青は叫ぶ・赤は一緒に歌う | "+t]);});}
  })();

  var fcTimer=null, fcSeq=0;
  function fcTime(sec){ sec=Math.max(0,Math.floor(sec||0)); var m=Math.floor(sec/60),s=sec%60; return m+":"+(s<10?"0":"")+s; }
  function fcCardsFor(song,tk){
    var det=tk&&CHANT_CARDS[tk]&&CHANT_CARDS[tk][song.title];
    if(det) return {dur:det.dur,cards:det.cards.map(function(c){
      return {sec:c[0],member:c[1],frag:c[2],kana:c[3],type:c[4],call:c[5],callKana:c[6],jp:c[7]}; })};
    var colors=["shout","sing","clap"];
    var cards=song.body.split(NL).filter(function(l){ return l.trim(); }).map(function(l,i){
      var p=l.split("|").map(function(x){ return x.trim(); });
      var sec=null; var tp=(p[0]||"").split(":");
      if(tp.length>1&&!isNaN(parseInt(tp[0],10))&&!isNaN(parseInt(tp[1],10))) sec=parseInt(tp[0],10)*60+parseInt(tp[1],10);
      var type=/手拍子|クラップ|박수/.test(l)?"clap":(/一緒に|サビ|合いの手/.test(p[0]||"")?"sing":"shout");
      return {sec:sec,label:p[0]||"",member:"全員",frag:p[0]||"",kana:p[1]||"",type:type,
        call:p[3]||"",callKana:"",jp:p[2]||""};
    });
    return {dur:"",cards:cards};
  }
  // 17. 掛け声練習（カード型・試聴プレイヤー付き）
  function lifeChant(){
    if(fcTimer){ clearInterval(fcTimer); fcTimer=null; }
    var userSongs=loadJSON("krt_chant",[]);
    var songs=builtinChants().concat(userSongs);
    var builtinCount=songs.length-userSongs.length;
    var cur=+storeGet("krt_chant_cur")||0;
    if(cur>=songs.length) cur=0;
    var song=songs[cur];
    var tk=themeKeyOf(selectedOshi()||{name:""});
    var show=loadJSON("krt_fc_show",{kana:true,kr:true,jp:true});
    var callOnly=storeGet("krt_fc_callonly")==="1";
    var weakOnly=storeGet("krt_fc_weakonly")==="1";
    var stars=loadJSON("krt_chant_star",{});
    var data=song?fcCardsFor(song,tk):{dur:"",cards:[]};
    var palette=["#a855f7","#14b8a6","#f59e0b","#ec4899","#38bdf8","#f472b6"];
    var badge={shout:"叫ぶ！",sing:"一緒に歌う",clap:"クラップ"};
    function starKey(i){ return oshiName()+"|"+(song?song.title:"")+"|"+i; }
    var visible=data.cards.map(function(c,i){ return {c:c,i:i}; })
      .filter(function(x){ return !weakOnly||stars[starKey(x.i)]; });
    $ ("lifeBody").innerHTML=lifeTitle(oshiName()+" 掛け声練習","公式応援法のカード練習。時刻は音源の目安だよ")
      +"<div class='fc-wrap'>"
      +"<div class='fc-head'><span class='fc-back'>‹</span><span>"+esc(oshiName())+" - "+esc(song?song.title:"")+" 掛け声練習</span></div>"
      +(songs.length?"<div class='fc-songs'>"+songs.map(function(s,i){
          return "<button type='button' class='fc-song"+(i===cur?" on":"")+"' data-chantsong='"+i+"'>"+esc(s.title)+"</button>";
        }).join("")+"</div>":"")
      +(song&&song.title!=="メンバーコール"
        ?"<div class='fc-player'><img id='fcArt' alt=''><div class='fc-pmeta'><div class='fc-ptitle'>"+esc(oshiName())+" - "+esc(song.title)+"</div>"
          +"<div class='fc-ptime'><span id='fcCur'>0:00</span> / <span id='fcDur'>"+esc(data.dur||"試聴30秒")+"</span>（試聴）</div>"
          +"<div class='fc-bar'><i id='fcProg'></i></div></div>"
          +"<button type='button' class='fc-play' id='fcPlay' disabled>▶</button></div>"
          +"<audio id='fcAudio' preload='none'></audio>"
        :"")
      +"<div class='fc-toggles'>"
      +"<button type='button' class='fc-tgl"+(show.kana?" on":"")+"' data-fctgl='kana'><span class='dot'></span>カナルビ</button>"
      +"<button type='button' class='fc-tgl"+(show.kr?" on":"")+"' data-fctgl='kr'><span class='dot'></span>韓国語</button>"
      +"<button type='button' class='fc-tgl"+(show.jp?" on":"")+"' data-fctgl='jp'><span class='dot'></span>和訳</button>"
      +(song&&song.title!=="メンバーコール"?"<button type='button' class='fc-tgl' id='fcPlay2'>♪ 音声再生</button>":"")
      +"</div>"
      +(visible.length?visible.map(function(x){
          var c=x.c,i=x.i;
          return "<div class='fc-card' data-fccard='"+i+"' style='--fc-c:"+palette[i%palette.length]+"'>"
            +"<div class='fc-top'><span class='fc-member'>"+esc(c.member)+" / "+esc(oshiName())+"</span>"
            +"<button type='button' class='fc-star"+(stars[starKey(i)]?" on":"")+"' data-fcstar='"+i+"' aria-label='苦手マーク'>"+(stars[starKey(i)]?"★":"☆")+"</button>"
            +"<span class='fc-time'>"+(c.sec!=null?fcTime(c.sec):esc(c.label||"サビ"))+"</span></div>"
            +(!callOnly&&show.kr&&c.frag?"<div class='fc-frag'>"+esc(c.frag)+"</div>":"")
            +(!callOnly&&show.kana&&c.kana?"<div class='fc-kana'>"+esc(c.kana)+"</div>":"")
            +(c.call?"<div class='fc-callrow'><span class='fc-badge "+c.type+"'>"+badge[c.type]+"</span><div>"
              +"<div class='fc-call'>"+esc(c.call)+"</div>"
              +(show.kana&&c.callKana?"<div class='fc-callkana'>"+esc(c.callKana)+"</div>":"")
              +"</div></div>":"")
            +(!callOnly&&show.jp&&c.jp?"<div class='fc-jp'>"+esc(c.jp)+"</div>":"")
            +"</div>";
        }).join("")
        :"<div class='fc-empty'>"+(weakOnly?"苦手マーク（★）を付けたカードがまだ無いよ":"練習したい曲を追加してね")+"</div>")
      +"<div class='fc-note'>✦ 公式応援法をもとに作成（名前コールが無い曲には入れていません）。時刻は音源の目安で、公演・番組によって前後します。最新は公式の応援法案内も確認してね。</div>"
      +"<div class='fc-bottom'>"
      +"<button type='button' class='fc-bbtn"+(callOnly?" on":"")+"' id='fcCallOnly'>♪<br>掛け声だけ</button>"
      +"<button type='button' class='fc-bbtn' id='fcAuto'>↕<br>自動スクロール</button>"
      +"<button type='button' class='fc-bbtn"+(weakOnly?" on":"")+"' id='fcWeak'>★<br>苦手のみ</button>"
      +"</div></div>"
      +(song&&!song.builtin?"<button type='button' class='btn btn-sub' id='chantDel'>この曲を削除</button>":"")
      +"<div class='fx-form'><input id='chantTitle' type='text' maxlength='60' placeholder='曲名（自分の練習用に追加）'>"
      +"<textarea class='fx-ta' id='chantBody' style='min-height:120px' placeholder='タイミング | カナルビ | 日本語訳 | 掛け声（1行ずつ）'></textarea>"
      +"<button type='button' class='btn' id='chantAdd'>曲を追加して保存</button>"
      +"<button type='button' class='btn btn-sub' id='chantShare'>みんなに共有して投稿</button>"
      +"<div class='life-meta'>共有投稿は同じ推しのページでみんなが見れるよ。連絡先・SNS IDなどの個人情報は書けないよ。</div></div>"
      +"<div class='oshi-sec-title'>みんなの掛け声投稿</div>"
      +"<div id='chantShared'><div class='life-meta'>読み込み中…</div></div>";
    Array.prototype.forEach.call(document.querySelectorAll("[data-chantsong]"),function(b){
      b.addEventListener("click",function(){ storeSet("krt_chant_cur",b.getAttribute("data-chantsong")); lifeChant(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-fctgl]"),function(b){
      b.addEventListener("click",function(){ var k=b.getAttribute("data-fctgl"); show[k]=!show[k]; saveJSON("krt_fc_show",show); lifeChant(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-fcstar]"),function(b){
      b.addEventListener("click",function(){ var k=starKey(+b.getAttribute("data-fcstar"));
        if(stars[k]) delete stars[k]; else stars[k]=1; saveJSON("krt_chant_star",stars); lifeChant(); }); });
    $("fcCallOnly").addEventListener("click",function(){ storeSet("krt_fc_callonly",callOnly?"0":"1"); lifeChant(); });
    $("fcWeak").addEventListener("click",function(){ storeSet("krt_fc_weakonly",weakOnly?"0":"1"); lifeChant(); });
    $("fcAuto").addEventListener("click",function(){
      var btn=this;
      if(fcTimer){ clearInterval(fcTimer); fcTimer=null; btn.classList.remove("on");
        Array.prototype.forEach.call(document.querySelectorAll(".fc-card.now"),function(e){ e.classList.remove("now"); }); return; }
      var cards=Array.prototype.slice.call(document.querySelectorAll(".fc-card"));
      if(!cards.length) return;
      btn.classList.add("on");
      var idx=0;
      function step(){
        if(!document.body.contains(cards[0])){ clearInterval(fcTimer); fcTimer=null; return; }
        cards.forEach(function(e){ e.classList.remove("now"); });
        if(idx>=cards.length){ clearInterval(fcTimer); fcTimer=null; btn.classList.remove("on"); return; }
        cards[idx].classList.add("now");
        cards[idx].scrollIntoView({behavior:"smooth",block:"center"});
        idx++;
      }
      step(); fcTimer=setInterval(step,3600);
    });
    var delBtn=$("chantDel");
    if(delBtn) delBtn.addEventListener("click",function(){ userSongs.splice(cur-builtinCount,1); saveJSON("krt_chant",userSongs); storeSet("krt_chant_cur","0"); lifeChant(); });
    $("chantAdd").addEventListener("click",function(){
      if(!$("chantTitle").value.trim()||!$("chantBody").value.trim()){ alert("曲名と掛け声を入れてね"); return; }
      userSongs.push({title:$("chantTitle").value.trim(),body:$("chantBody").value});
      saveJSON("krt_chant",userSongs); storeSet("krt_chant_cur",String(builtinCount+userSongs.length-1)); lifeChant();
    });
    // 掛け声の共有投稿（サーバー保存・みんなが見れる）
    function chantSharedLoad(){
      var box=$("chantShared"); if(!box) return;
      fetch("/api/chant?group="+encodeURIComponent(tk||"")+"&token="+encodeURIComponent(lifeToken()))
        .then(function(r){ return r.json(); })
        .then(function(d){
          var el=$("chantShared"); if(!el) return;
          var items=(d&&d.items)||[];
          if(!items.length){ el.innerHTML="<div class='life-meta'>まだ共有投稿が無いよ。最初の1曲を投稿してみてね✦</div>"; return; }
          el.innerHTML=items.map(function(it,i){
            var lines=String(it.body||"").split(NL).filter(function(l){ return l.trim(); });
            var when=new Date(it.at||Date.now());
            var dateStr=(when.getMonth()+1)+"/"+when.getDate();
            return "<div class='life-item'><b>"+esc(it.title)+"</b> <span class='life-meta'>"+esc(it.artist||"")+"・"+dateStr+"・"+lines.length+"行</span>"
              +"<div class='life-meta' style='white-space:pre-wrap;margin-top:4px'>"+esc(lines.slice(0,3).join(NL))+(lines.length>3?NL+"…":"")+"</div>"
              +"<div style='margin-top:6px;display:flex;gap:8px;flex-wrap:wrap'>"
              +"<button type='button' class='btn btn-sub' data-chantimport='"+i+"'>練習に追加</button>"
              +(it.mine?"<button type='button' class='life-del' data-chantdel='"+esc(it.id)+"'>自分の投稿を削除</button>":"")
              +"</div></div>";
          }).join("");
          Array.prototype.forEach.call(el.querySelectorAll("[data-chantimport]"),function(b){
            b.addEventListener("click",function(){
              var it=items[+b.getAttribute("data-chantimport")]; if(!it) return;
              userSongs.push({title:it.title,body:it.body});
              saveJSON("krt_chant",userSongs);
              storeSet("krt_chant_cur",String(builtinCount+userSongs.length-1));
              lifeChant();
            });
          });
          Array.prototype.forEach.call(el.querySelectorAll("[data-chantdel]"),function(b){
            b.addEventListener("click",function(){
              fetch("/api/chant",{method:"POST",headers:{"Content-Type":"application/json"},
                body:JSON.stringify({del:b.getAttribute("data-chantdel"),token:lifeToken()})})
                .then(function(){ chantSharedLoad(); }).catch(function(){});
            });
          });
        })
        .catch(function(){ var el=$("chantShared"); if(el) el.innerHTML="<div class='life-meta'>共有投稿を読み込めなかったよ。少し待って開き直してね。</div>"; });
    }
    chantSharedLoad();
    $("chantShare").addEventListener("click",function(){
      var title=$("chantTitle").value.trim(), body=$("chantBody").value.trim();
      if(!title||!body){ alert("曲名と掛け声を入れてね"); return; }
      if(!tk){ alert("先に推しを登録してね"); return; }
      var btn=this; btn.disabled=true;
      fetch("/api/chant",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({token:lifeToken(),group:tk||"",artist:oshiName(),title:title,body:body})})
        .then(function(r){ return r.json().then(function(d){ return {ok:r.ok,d:d}; }); })
        .then(function(res){
          btn.disabled=false;
          if(!res.ok||res.d.error){ alert((res.d&&res.d.error)||"投稿できなかったよ"); return; }
          alert("みんなに共有したよ✦");
          chantSharedLoad();
        })
        .catch(function(){ btn.disabled=false; alert("投稿できなかったよ。少し待って試してね"); });
    });
    // 試聴プレイヤー（公式音源の30秒プレビュー）
    var playBtn=$("fcPlay"), audioEl=$("fcAudio");
    if(playBtn&&audioEl&&song){
      var seq=++fcSeq;
      var q=((GROUP_SEARCH[tk]||oshiName())+" "+song.title.split("(")[0]).trim();
      fetch("/api/music?term="+encodeURIComponent(q),{headers:{"Accept":"application/json"}})
        .then(function(r){ return r.ok?r.json():null; })
        .then(function(d){
          if(seq!==fcSeq||!document.body.contains(playBtn)) return;
          var rs=(d&&d.results?d.results:[]).filter(function(r){ return r.previewUrl; });
          if(!rs.length){ playBtn.disabled=true; var pd=$("fcDur"); if(pd) pd.textContent="試聴なし"; return; }
          var want=song.title.split("(")[0].trim().toLowerCase();
          var best=rs.filter(function(r){ return String(r.trackName||"").trim().toLowerCase()===want; })[0]||rs[0];
          audioEl.src=best.previewUrl;
          if(deezerCoverPic(best.artworkUrl100)&&$("fcArt")) $("fcArt").src=deezerCoverPic(best.artworkUrl100);
          playBtn.disabled=false;
        }).catch(function(){});
      function toggle(){
        if(audioEl.paused){ var pr=audioEl.play(); if(pr&&pr.catch) pr.catch(function(){}); }
        else audioEl.pause();
      }
      playBtn.addEventListener("click",toggle);
      var p2=$("fcPlay2"); if(p2) p2.addEventListener("click",toggle);
      audioEl.addEventListener("play",function(){ playBtn.textContent="❚❚"; });
      audioEl.addEventListener("pause",function(){ playBtn.textContent="▶"; });
      audioEl.addEventListener("timeupdate",function(){
        var curEl=$("fcCur"),prog=$("fcProg");
        if(curEl) curEl.textContent=fcTime(audioEl.currentTime);
        if(prog&&audioEl.duration) prog.style.width=Math.min(100,audioEl.currentTime/audioEl.duration*100)+"%";
      });
    }
  }

  // 18. SNSシェア画像ジェネレーター
  function lifeShare(){
    var ratio=storeGet("krt_share_ratio")||"9:16";
    $("lifeBody").innerHTML=lifeTitle("SNSシェア画像ジェネレーター","推し・お気に入りの曲・参戦予定を画像にして書き出せるよ")
      +"<div class='fx-chips'>"+["9:16","16:9"].map(function(r){ return "<button type='button' class='fx-chip"+(r===ratio?" on":"")+"' data-ratio='"+r+"'>"+r+(r==="9:16"?"（ストーリーズ）":"（X）")+"</button>"; }).join("")+"</div>"
      +"<div class='fx-form'><input id='shareTitle' type='text' maxlength='40' value='"+esc(oshiName())+"'>"
      +"<input id='shareSub' type='text' maxlength='60' placeholder='ひとこと（例：今日も推しが最高）'>"
      +"<input id='shareLine' type='text' maxlength='60' placeholder='お気に入りの曲・参戦予定など'>"
      +"<button type='button' class='btn' id='shareDraw'>画像を作る</button></div>"
      +"<canvas id='shareCanvas'></canvas>"
      +"<a class='btn btn-sub' id='shareDl' style='text-align:center;text-decoration:none;display:none' download='oshi-share.png'>PNGを保存</a>";
    function draw(){
      var cv=$("shareCanvas"),ctx=cv.getContext("2d");
      var W=ratio==="9:16"?1080:1920,H=ratio==="9:16"?1920:1080;
      cv.width=W; cv.height=H;
      var cs=getComputedStyle(document.body);
      var a1=(cs.getPropertyValue("--t-accent")||"#ec4899").trim()||"#ec4899";
      var a2=(cs.getPropertyValue("--t-accent2")||"#a855f7").trim()||"#a855f7";
      var grad=ctx.createLinearGradient(0,0,W,H);
      grad.addColorStop(0,a2); grad.addColorStop(1,a1);
      ctx.fillStyle=grad; ctx.fillRect(0,0,W,H);
      ctx.fillStyle="rgba(255,255,255,.16)";
      for(var i=0;i<70;i++){ ctx.beginPath(); ctx.arc(Math.random()*W,Math.random()*H,3+Math.random()*9,0,7); ctx.fill(); }
      ctx.save(); ctx.translate(W/2,H/2); ctx.rotate(-0.03);
      ctx.fillStyle="rgba(255,255,255,.94)";
      var cw=W*0.84,ch=H*0.52;
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(-cw/2,-ch/2,cw,ch,56); else ctx.rect(-cw/2,-ch/2,cw,ch);
      ctx.fill(); ctx.restore();
      ctx.textAlign="center"; ctx.fillStyle=a1;
      ctx.font="700 "+Math.round(W*0.045)+"px Georgia,serif";
      ctx.fillText("✦ OSHI LIFE ✦",W/2,H/2-ch*0.32);
      ctx.fillStyle="#2b2430";
      ctx.font="900 "+Math.round(W*0.11)+"px sans-serif";
      ctx.fillText($("shareTitle").value||oshiName(),W/2,H/2-ch*0.08,W*0.8);
      ctx.font="700 "+Math.round(W*0.05)+"px sans-serif"; ctx.fillStyle=a2;
      ctx.fillText($("shareSub").value||"今日も推しが最高 ♡",W/2,H/2+ch*0.1,W*0.8);
      ctx.font="400 "+Math.round(W*0.042)+"px sans-serif"; ctx.fillStyle="#6b5f7a";
      ctx.fillText($("shareLine").value||"",W/2,H/2+ch*0.26,W*0.8);
      ctx.font="700 "+Math.round(W*0.04)+"px Georgia,serif"; ctx.fillStyle="#fff";
      ctx.fillText("kpop-oshilife.onrender.com",W/2,H*0.94);
      var dl=$("shareDl");
      dl.href=cv.toDataURL("image/png"); dl.style.display="block";
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-ratio]"),function(b){ b.addEventListener("click",function(){ storeSet("krt_share_ratio",b.getAttribute("data-ratio")); lifeShare(); }); });
    $("shareDraw").addEventListener("click",draw);
    draw();
  }

  // 19. 韓国語フレーズ・ファンレター下書き帳
  var LETTER_PHRASES=[
    ["こんにちは","안녕하세요","안녕"],
    ["ありがとう","감사합니다","고마워"],
    ["大好きです","사랑해요","사랑해"],
    ["応援しています","응원하고 있어요","응원해"],
    ["今日もお疲れさま","오늘도 수고하셨어요","오늘도 수고했어"],
    ["歌声が大好きです","노래 목소리가 정말 좋아요","노래 목소리 진짜 좋아"],
    ["日本から応援しています","일본에서 응원하고 있어요","일본에서 응원해"],
    ["また会いたいです","또 만나고 싶어요","또 만나고 싶어"],
    ["健康でいてください","건강하세요","건강해"],
    ["幸せをありがとう","행복을 줘서 감사해요","행복하게 해줘서 고마워"]
  ];
  function lifeLetter(){
    var mode=storeGet("krt_letter_mode")||"polite";
    var draft=storeGet("krt_letter_draft")||"";
    $("lifeBody").innerHTML=lifeTitle("韓国語フレーズ・ファンレター下書き帳","敬語／タメ口を切り替えて、タップで下書きに入るよ")
      +"<div class='fx-chips'><button type='button' class='fx-chip"+(mode==="polite"?" on":"")+"' data-lettermode='polite'>敬語</button>"
      +"<button type='button' class='fx-chip"+(mode==="casual"?" on":"")+"' data-lettermode='casual'>タメ口</button></div>"
      +LETTER_PHRASES.map(function(p,i){
          var kr=mode==="polite"?p[1]:p[2];
          return "<div class='life-item'><b>"+esc(kr)+"</b> <span class='life-meta'>"+esc(p[0])+"</span>"
            +"<span style='float:right'><button type='button' class='chip' data-letteradd='"+i+"'>下書きへ</button> "
            +"<button type='button' class='chip' data-lettercopy='"+i+"'>コピー</button></span></div>";
        }).join("")
      +"<div class='oshi-sec-title'>ファンレター下書き</div>"
      +"<textarea class='fx-ta' id='letterDraft' style='min-height:170px' placeholder='ここに下書きを書いてね（自動保存）'>"+esc(draft)+"</textarea>"
      +"<div class='life-meta' id='letterCount'></div>"
      +"<button type='button' class='btn' id='letterCopy'>下書きをコピー</button>";
    function count(){ $("letterCount").textContent=$("letterDraft").value.length+" 文字"; }
    count();
    $("letterDraft").addEventListener("input",function(){ storeSet("krt_letter_draft",$("letterDraft").value); count(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-lettermode]"),function(b){ b.addEventListener("click",function(){ storeSet("krt_letter_mode",b.getAttribute("data-lettermode")); lifeLetter(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-letteradd]"),function(b){ b.addEventListener("click",function(){
      var p=LETTER_PHRASES[+b.getAttribute("data-letteradd")];
      var ta=$("letterDraft");
      ta.value=(ta.value?ta.value+NL:"")+(mode==="polite"?p[1]:p[2]);
      storeSet("krt_letter_draft",ta.value); count();
    }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-lettercopy]"),function(b){ b.addEventListener("click",function(){
      var p=LETTER_PHRASES[+b.getAttribute("data-lettercopy")];
      copyText(mode==="polite"?p[1]:p[2],b);
    }); });
    $("letterCopy").addEventListener("click",function(){ copyText($("letterDraft").value,$("letterCopy")); });
  }

  // ===== 神パート・バージョン・世界観・家計簿・持ち物・会場（事前データ入り） =====
  function curThemeKey(){ var m=selectedOshi(); return m?themeKeyOf(m):""; }
  function groupLabel(k){ return GROUP_SEARCH[k]||oshiName(); }
  var GODPARTS={
    bts:[["Dynamite",18,"0:18ごろ","MV","ジョングクの歌い出しから一気に明るくなる導入"],["Fake Love",128,"2:08ごろ","ダンス","サビ後半のフォーメーションと表情の切り替え"],["IDOL",152,"2:32ごろ","掛け合い","終盤の掛け合いと全員の熱量が跳ね上がる場面"]],
    aespa:[["Black Mamba",52,"0:52ごろ","ダンス","サビのヘビを思わせる手の動きが象徴的"],["Next Level",96,"1:36ごろ","転調","曲調が切り替わりKWANGYAへ進む感覚が強い場面"],["Whiplash",74,"1:14ごろ","サビ","反復フレーズと鋭い振り付けが刺さるサビ"]],
    seventeen:[["손오공 (Super)",58,"0:58ごろ","ダンス","大人数の迫力が最大化するサビの群舞"],["아주 NICE (VERY NICE)",66,"1:06ごろ","サビ","全員で跳ねる多幸感のあるサビ"],["Left & Right",82,"1:22ごろ","掛け合い","左右に揺れる振り付けと掛け声が楽しい場面"]],
    blackpink:[["뚜두뚜두 (DDU-DU DDU-DU)",62,"1:02ごろ","サビ","手で銃を撃つポーズが決まる代表サビ"],["How You Like That",88,"1:28ごろ","ダンス","サビの力強い振り付けと表情"],["Pink Venom",104,"1:44ごろ","ラップ","中盤のラップパートの存在感"]],
    twice:[["TT",64,"1:04ごろ","サビ","TTポーズが一目で分かる代表サビ"],["CHEER UP",118,"1:58ごろ","決め台詞","サナの shy shy shy が生まれた場面"],["FANCY",72,"1:12ごろ","サビ","大人っぽさへ切り替わるサビの空気"]],
    straykids:[["神메뉴 (God's Menu)",56,"0:56ごろ","ダンス","料理を切るような振り付けが印象的なサビ"],["소리꾼 (Thunderous)",70,"1:10ごろ","サビ","韓国的な音と強い群舞が合わさる場面"],["Chk Chk Boom",64,"1:04ごろ","サビ","タイトルフレーズの反復が耳に残るサビ"]],
    ive:[["LOVE DIVE",58,"0:58ごろ","サビ","鏡をのぞくような振り付けが象徴的なサビ"],["After LIKE",92,"1:32ごろ","ダンスブレイク","終盤へ向けて高揚するダンスパート"],["I AM",76,"1:16ごろ","高音","サビの伸びやかな歌声と自信のある表情"]],
    enhypen:[["Drunk-Dazed",54,"0:54ごろ","サビ","カーニバルの高揚と酔いが混ざるサビ"],["Bite Me",66,"1:06ごろ","ダンス","ヴァンパイアの世界観が濃く出るサビ"],["FEVER",84,"1:24ごろ","雰囲気","熱っぽく妖しい空気が続くパート"]],
    txt:[["Sugar Rush Ride",62,"1:02ごろ","サビ","甘さと危うさが同居するサビ"],["0X1=LOVESONG",78,"1:18ごろ","感情","切なさが爆発するサビの歌唱"],["어느 날 머리에서 뿔이 자랐다 (CROWN)",58,"0:58ごろ","ダンス","角を表す振り付けが物語の入口になるサビ"]],
    newjeans:[["Attention",46,"0:46ごろ","サビ","自然体なのに一瞬で耳に残るサビ"],["Hype Boy",52,"0:52ごろ","ダンス","軽やかなステップが真似しやすいサビ"],["Ditto",70,"1:10ごろ","雰囲気","冬のノスタルジーが濃くなるパート"]],
    lesserafim:[["ANTIFRAGILE",60,"1:00ごろ","サビ","強さの宣言が振り付けでも伝わるサビ"],["Eve, Psyche & The Bluebeard's wife",82,"1:22ごろ","ダンス","反復フレーズと大胆な振り付け"],["Perfect Night",56,"0:56ごろ","雰囲気","夜のドライブ感が心地よいサビ"]],
    illit:[["Magnetic",48,"0:48ごろ","サビ","引き寄せられるような手の動きが象徴的"],["Tick-Tack",58,"0:58ごろ","サビ","時計の針のような反復が可愛いサビ"],["Cherish (My Love)",66,"1:06ごろ","サビ","甘い告白の空気が広がるサビ"]],
    riize:[["Get A Guitar",44,"0:44ごろ","サビ","ギターを弾く振り付けが爽やかなサビ"],["Love 119",72,"1:12ごろ","感情","切ないピアノと歌声が重なる場面"],["Boom Boom Bass",60,"1:00ごろ","ダンス","ベースラインに合わせた力強いサビ"]],
    redvelvet:[["빨간 맛 (Red Flavor)",58,"0:58ごろ","サビ","夏の果実みたいに弾ける代表サビ"],["Psycho",76,"1:16ごろ","雰囲気","優雅で少し不穏な世界観が深まるサビ"],["Feel My Rhythm",84,"1:24ごろ","高音","クラシックの引用と歌声が重なる場面"]],
    itzy:[["WANNABE",62,"1:02ごろ","ダンス","肩を動かす振り付けが世界中で真似されたサビ"],["달라달라 (DALLA DALLA)",54,"0:54ごろ","サビ","自信の宣言がまっすぐ届くサビ"],["LOCO",68,"1:08ごろ","サビ","中毒性のある反復フレーズ"]],
    gidle:[["TOMBOY",72,"1:12ごろ","サビ","ロックな反抗心が爆発するサビ"],["Queencard",58,"0:58ごろ","サビ","自信満々な表情と振り付け"],["Nxde",80,"1:20ごろ","演出","芸術と視線への問いかけが強くなる場面"]],
    zerobaseone:[["In Bloom",56,"0:56ごろ","サビ","花が開くような爽やかさのサビ"],["CRUSH (가시)",64,"1:04ごろ","ダンス","鋭さが増すサビの群舞"],["Feel the POP",52,"0:52ごろ","サビ","軽快に跳ねるポップなサビ"]],
    ateez:[["BOUNCY (K-HOT CHILLI PEPPERS)",66,"1:06ごろ","サビ","辛さと勢いが全開になるサビ"],["멋 (The Real)",78,"1:18ごろ","演出","韓国的な要素と遊び心が合わさる場面"],["Guerrilla",70,"1:10ごろ","ダンス","終盤へ向けて熱が上がる群舞"]],
    nct:[["영웅 (Kick It)",64,"1:04ごろ","ダンス","武術を思わせる振り付けが決まるサビ"],["질주 (2 Baddies)",58,"0:58ごろ","サビ","スピード感のある反復フレーズ"],["Fact Check (불가사의; 不可思議)",66,"1:06ごろ","サビ","自信に満ちたパフォーマンス"]],
    exo:[["으르렁 (Growl)",60,"1:00ごろ","ダンス","ワンテイク風の移動と群舞が伝説的なサビ"],["Love Shot",72,"1:12ごろ","ダンス","色気のある振り付けが印象的なサビ"],["Call Me Baby",56,"0:56ごろ","サビ","爽やかでキャッチーな代表サビ"]]
  };

  // 神パート追加分（各グループ計6件に増量）
  var GODPARTS_EXTRA={
    bts:[["작은 것들을 위한 시 (Boy With Luv)",58,"0:58ごろ","サビ","明るく弾けるサビとHalseyとの掛け合い"],["봄날 (Spring Day)",84,"1:24ごろ","感情","切なさが深まるサビの歌唱"],["MIC Drop",96,"1:36ごろ","ダンス","自信に満ちた振り付けと表情の切り替え"]],
    aespa:[["Supernova",54,"0:54ごろ","サビ","爆発するような反復フレーズが耳に残るサビ"],["Drama",62,"1:02ごろ","ダンス","ドラマチックに展開するサビの群舞"],["Armageddon",70,"1:10ごろ","演出","強い自我を宣言するようなサビ"]],
    seventeen:[["HOT",60,"1:00ごろ","サビ","太陽のような熱量が全開になるサビ"],["MAESTRO",72,"1:12ごろ","ダンス","指揮者のように音を操る振り付け"],["음악의 신 (God of Music)",58,"0:58ごろ","掛け合い","音楽への愛を全員で歌う多幸感"]],
    blackpink:[["Kill This Love",66,"1:06ごろ","サビ","行進のような力強さで進むサビ"],["Shut Down",58,"0:58ごろ","ラップ","クラシックの引用と余裕のあるラップ"],["Lovesick Girls",74,"1:14ごろ","感情","恋に傷つきながらも進むサビの歌唱"]],
    twice:[["What is Love?",62,"1:02ごろ","サビ","映画の場面みたいに可愛いサビ"],["YES or YES",58,"0:58ごろ","サビ","選択肢はYESだけ、という勢いのサビ"],["Dance The Night Away",66,"1:06ごろ","雰囲気","夏の夜の解放感が広がるサビ"]],
    straykids:[["MANIAC",60,"1:00ごろ","ダンス","奇妙で中毒性のある振り付け"],["특 (S-Class)",68,"1:08ごろ","演出","曲調が次々に切り替わる構成の妙"],["락 (樂) (LALALALA)",72,"1:12ごろ","サビ","祭りのように盛り上がるサビ"]],
    ive:[["ELEVEN",56,"0:56ごろ","サビ","神秘的な雰囲気で引き込むデビューサビ"],["Baddie",52,"0:52ごろ","ダンス","自信に満ちた表情と振り付け"],["해야 (HEYA)",64,"1:04ごろ","演出","太陽を呼ぶような力強いサビ"]],
    enhypen:[["Given-Taken",58,"0:58ごろ","サビ","選ばれることへの問いが刺さるサビ"],["Tamed-Dashed",60,"1:00ごろ","ダンス","夏の疾走感があるサビの群舞"],["Sweet Venom",54,"0:54ごろ","雰囲気","甘い毒のようなグルーヴ"]],
    txt:[["LO$ER=LO♡ER",66,"1:06ごろ","感情","負け犬の叫びが爆発するサビ"],["Good Boy Gone Bad",62,"1:02ごろ","ダンス","ダークに変わる表情と振り付け"],["Deja Vu",70,"1:10ごろ","感情","約束と再会を歌う切ないサビ"]],
    newjeans:[["Super Shy",44,"0:44ごろ","ダンス","軽やかなステップが真似しやすいサビ"],["ETA",50,"0:50ごろ","サビ","疾走感のある反復フレーズ"],["How Sweet",56,"0:56ごろ","雰囲気","爽やかで自信のあるサビ"]],
    lesserafim:[["FEARLESS",54,"0:54ごろ","サビ","恐れない姿勢がまっすぐ届くサビ"],["UNFORGIVEN",62,"1:02ごろ","ダンス","許されなくても進む宣言のサビ"],["CRAZY",56,"0:56ごろ","ダンス","大胆で自由な振り付け"]],
    illit:[["Lucky Girl Syndrome",48,"0:48ごろ","サビ","幸運を信じる明るさが弾けるサビ"],["빌려온 고양이 (Do the Dance)",54,"0:54ごろ","ダンス","猫のような変身と可愛い振り付け"],["Almond Chocolate",58,"0:58ごろ","雰囲気","甘く切ない告白の空気"]],
    riize:[["Impossible",56,"0:56ごろ","ダンス","限界に挑むような疾走感のサビ"],["Talk Saxy",52,"0:52ごろ","サビ","サックスの音色が印象的なサビ"],["Siren",48,"0:48ごろ","ダンス","鋭い群舞で引き込むパート"]],
    redvelvet:[["Bad Boy",62,"1:02ごろ","雰囲気","大人っぽく余裕のあるサビ"],["Chill Kill",70,"1:10ごろ","演出","冬の緊張感が深まる場面"],["Cosmic",66,"1:06ごろ","高音","星空みたいに広がるサビの歌声"]],
    itzy:[["Not Shy",56,"0:56ごろ","サビ","遠慮なしの自信がまっすぐ届くサビ"],["SNEAKERS",58,"0:58ごろ","ダンス","自分の道を走る軽快なサビ"],["CAKE",52,"0:52ごろ","サビ","可愛くて中毒性のある反復"]],
    gidle:[["LATATA",58,"0:58ごろ","サビ","鮮烈なデビューのサビ"],["Super Lady",64,"1:04ごろ","演出","強い女性像を全開で見せるサビ"],["클락션 (Klaxon)",56,"0:56ごろ","サビ","夏の疾走感があるサビ"]],
    zerobaseone:[["GOOD SO BAD",54,"0:54ごろ","サビ","甘くて危うい魅力のサビ"],["Doctor! Doctor!",58,"0:58ごろ","雰囲気","恋の病を歌う甘いサビ"],["BLUE",60,"1:00ごろ","感情","青い青春の切なさが広がるサビ"]],
    ateez:[["미친 폼 (Crazy Form)",62,"1:02ごろ","ダンス","自由で勢いのあるサビの群舞"],["WORK",58,"0:58ごろ","サビ","働くことへのユーモアと勢い"],["Ice On My Teeth",64,"1:04ごろ","演出","冷たく鋭い雰囲気のサビ"]],
    nct:[["Sticker",66,"1:06ごろ","ダンス","中毒性のある実験的なサビ"],["Walk",58,"0:58ごろ","ダンス","余裕のある歩き方の振り付け"],["Baggy Jeans",60,"1:00ごろ","サビ","NCT Uの自由なグルーヴ"]],
    exo:[["Monster",64,"1:04ごろ","ダンス","ダークで力強いサビの群舞"],["Ko Ko Bop",58,"0:58ごろ","ダンス","レゲエ風のグルーヴと振り付け"],["Tempo",70,"1:10ごろ","高音","アカペラ風パートの歌声が際立つ場面"]]
  };
  Object.keys(GODPARTS_EXTRA).forEach(function(k){ GODPARTS[k]=(GODPARTS[k]||[]).concat(GODPARTS_EXTRA[k]); });
  // ソロ曲の神パート（ソロ選択時はグループ曲ではなくこちらを表示）
  var SOLO_GODPARTS={
    bts:{
      "JUNGKOOK":[["Standing Next to You",62,"1:02ごろ","サビ","マイケル・ジャクソンを思わせるダンスと歌唱のサビ"],["Seven",48,"0:48ごろ","サビ","軽やかなグルーヴで一気に掴むサビ"],["3D",54,"0:54ごろ","ダンス","2000年代R&Bの空気と余裕のある振り付け"],["Euphoria",72,"1:12ごろ","高音","透明感のある高音が広がるサビ"]],
      "JIMIN":[["Like Crazy",58,"0:58ごろ","サビ","儚く酔うような雰囲気のサビ"],["Who",52,"0:52ごろ","サビ","探し続ける気持ちが反復するサビ"],["Filter",66,"1:06ごろ","演出","衣装と雰囲気が切り替わるステージ演出"],["Lie",70,"1:10ごろ","ダンス","現代舞踊の要素が濃いパフォーマンス"]],
      "V":[["Slow Dancing",56,"0:56ごろ","雰囲気","ゆったりしたグルーヴと低音の歌声"],["Love Me Again",50,"0:50ごろ","感情","切ない願いがまっすぐ届くサビ"],["Singularity",64,"1:04ごろ","ダンス","仮面を使った妖艶なパフォーマンス"],["FRI(END)S",54,"0:54ごろ","サビ","友達以上への気持ちが弾けるサビ"]],
      "RM":[["Wild Flower",74,"1:14ごろ","感情","野の花のように生きる宣言のサビ"],["Come Back To Me",68,"1:08ごろ","雰囲気","静かに深まる内省のパート"],["LOST!",56,"0:56ごろ","演出","迷いながらも進む姿のMV演出"],["Trivia 承: Love",62,"1:02ごろ","言葉","愛の言葉遊びが心に残るパート"]],
      "JIN":[["The Astronaut",66,"1:06ごろ","感情","ARMYへの愛を宇宙に例えたサビ"],["Running Wild",54,"0:54ごろ","サビ","疾走感のある明るいサビ"],["Epiphany",78,"1:18ごろ","高音","自分を愛することへの気づきのサビ"],["Awake",72,"1:12ごろ","高音","切なく伸びる歌声"]],
      "SUGA":[["Haegeum",58,"0:58ごろ","ラップ","伝統楽器の音と鋭いラップ"],["Daechwita",64,"1:04ごろ","演出","王と反逆者の二役が印象的なMV"],["People Pt.2",60,"1:00ごろ","感情","IUとの掛け合いが染みるサビ"],["First Love",70,"1:10ごろ","感情","ピアノへの愛を語るパート"]],
      "J-HOPE":[["MORE",56,"0:56ごろ","ラップ","渇望が爆発するサビ"],["Arson",62,"1:02ごろ","演出","燃え上がる情熱のMV演出"],["Chicken Noodle Soup",58,"0:58ごろ","ダンス","世界中で真似されたダンスチャレンジの振り付け"],["on the street",66,"1:06ごろ","雰囲気","J. Coleとの共演が温かいパート"]]
    },
    blackpink:{
      "JENNIE":[["SOLO",56,"0:56ごろ","サビ","一人で輝く宣言のサビ"],["Mantra",48,"0:48ごろ","サビ","自信に満ちた反復フレーズ"],["like JENNIE",52,"0:52ごろ","ダンス","自分らしくあることの宣言"]],
      "ROSÉ":[["On The Ground",58,"0:58ごろ","サビ","すべてを持っても探し続ける気持ちのサビ"],["APT.",44,"0:44ごろ","掛け合い","Bruno Marsとの掛け合いが楽しいサビ"],["toxic till the end",54,"0:54ごろ","感情","切ない関係を歌うサビ"]],
      "LISA":[["LALISA",54,"0:54ごろ","ダンス","名前を刻むような力強いサビ"],["MONEY",58,"0:58ごろ","ダンス","自信に満ちた振り付け"],["Rockstar",50,"0:50ごろ","サビ","ロックスターの自信が全開のサビ"]],
      "JISOO":[["꽃 (FLOWER)",56,"0:56ごろ","ダンス","花の手の動きが象徴的なサビ"],["earthquake",52,"0:52ごろ","サビ","恋の衝撃を歌うサビ"]]
    },
    aespa:{
      "KARINA":[["UP",50,"0:50ごろ","ダンス","ソロステージで披露された自信のサビ"]],
      "WINTER":[["Spark",52,"0:52ごろ","サビ","火花のように弾けるソロ曲"]],
      "GISELLE":[["Dopamine",50,"0:50ごろ","ラップ","中毒性のあるソロパート"]],
      "NINGNING":[["Bored!",52,"0:52ごろ","高音","伸びやかな歌声が際立つソロ曲"]]
    },
    seventeen:{
      "HOSHI":[["Spider",56,"0:56ごろ","ダンス","蜘蛛の糸のような振り付け"],["STAY",54,"0:54ごろ","感情","CARATへの気持ちを歌うサビ"]],
      "WOOZI":[["Ruby",58,"0:58ごろ","高音","ロックな歌唱が爆発するサビ"],["어떤 미래 (What Kind of Future)",66,"1:06ごろ","感情","切ない未来への問い"]],
      "VERNON":[["Black Eye",54,"0:54ごろ","ラップ","ロックな勢いのソロ曲"]],
      "DINO":[["Wait",52,"0:52ごろ","ダンス","ダンスの実力が際立つソロ曲"]],
      "JUN":[["LIMBO",56,"0:56ごろ","演出","夢と現実のあいだのMV演出"]],
      "THE 8":[["海城 (Hai Cheng)",60,"1:00ごろ","雰囲気","静かで美しい世界観"]],
      "DK":[["Happy Virus",54,"0:54ごろ","サビ","明るさが伝染するソロ曲"]],
      "SEUNGKWAN":[["Dandelion",60,"1:00ごろ","感情","たんぽぽのように優しい歌声"]]
    },
    twice:{
      "NAYEON":[["POP!",48,"0:48ごろ","サビ","弾けるような手の振り付け"],["ABCD",52,"0:52ごろ","ダンス","大人っぽい自信のサビ"]],
      "JIHYO":[["Killin' Me Good",54,"0:54ごろ","サビ","力強い歌唱とダンス"]],
      "TZUYU":[["Run Away",56,"0:56ごろ","サビ","疾走感のあるソロデビュー曲"]]
    },
    straykids:{
      "HAN":[["Alien",58,"0:58ごろ","感情","孤独を歌う切ないサビ"],["Hold my hand",54,"0:54ごろ","サビ","まっすぐな気持ちのソロ曲"]],
      "Felix":[["Unfair",56,"0:56ごろ","雰囲気","低音ボイスが際立つソロ曲"]],
      "Hyunjin":[["Play With Fire",54,"0:54ごろ","ダンス","妖艶なダンスパフォーマンス"],["Long For You",58,"0:58ごろ","感情","切ない気持ちのソロ曲"]],
      "Changbin":[["Ultra",52,"0:52ごろ","ラップ","高速ラップが全開のソロ曲"]],
      "Lee Know":[["Youth",54,"0:54ごろ","サビ","青春の爽やかさがあるソロ曲"]],
      "Seungmin":[["그렇게, 천천히, 우리 (As we are)",62,"1:02ごろ","高音","伸びやかな歌声のソロ曲"]],
      "I.N":[["Hallucination",54,"0:54ごろ","雰囲気","幻想的な空気のソロ曲"]],
      "Bang Chan":[["Railway",56,"0:56ごろ","演出","ダークな世界観のソロ曲"]]
    },
    txt:{
      "YEONJUN":[["GGUM",50,"0:50ごろ","ダンス","ガムのように伸びる振り付けのソロ曲"]]
    },
    lesserafim:{
      "YUNJIN":[["Raise y_our glass",58,"0:58ごろ","感情","自作曲の温かさが伝わるサビ"],["I ≠ DOLL",54,"0:54ごろ","演出","アイドルの現実を描くアニメMV"]]
    },
    redvelvet:{
      "IRENE":[["Like A Flower",54,"0:54ごろ","サビ","花のように咲くソロデビュー曲"]],
      "SEULGI":[["28 Reasons",56,"0:56ごろ","ダンス","善と悪の二面性を描くサビ"]],
      "WENDY":[["Wish You Hell",54,"0:54ごろ","サビ","過去の自分への決別のサビ"],["Like Water",62,"1:02ごろ","高音","水のように優しい歌声"]],
      "JOY":[["안녕 (Hello)",56,"0:56ごろ","サビ","爽やかなリメイク曲のサビ"]],
      "YERI":[["Dear Diary",58,"0:58ごろ","感情","日記のような自作曲"]]
    },
    itzy:{
      "YEJI":[["Air",52,"0:52ごろ","ダンス","空気のように自由なソロ曲"]],
      "RYUJIN":[["Run Away",54,"0:54ごろ","サビ","疾走感のあるソロ曲"]],
      "YUNA":[["Yet, but",52,"0:52ごろ","サビ","可愛く自信のあるソロ曲"]],
      "CHAERYEONG":[["Mine",54,"0:54ごろ","感情","自分のものにしたい気持ち"]],
      "LIA":[["Blossom",58,"0:58ごろ","感情","花が咲くような優しい歌声"]]
    },
    gidle:{
      "MIYEON":[["Drive",56,"0:56ごろ","サビ","爽やかに走り出すソロ曲"]],
      "MINNIE":[["HER",52,"0:52ごろ","雰囲気","ミンニらしい世界観のソロ曲"]],
      "SOYEON":[["BEAM BEAM",52,"0:52ごろ","ラップ","夏の勢いが全開のソロ曲"]],
      "YUQI":[["Radio (Dum-Dum)",54,"0:54ごろ","サビ","低音ボイスが魅力のソロ曲"],["Could It Be",56,"0:56ごろ","感情","切ない気持ちのソロ曲"]]
    },
    exo:{
      "BAEKHYUN":[["Candy",54,"0:54ごろ","サビ","甘いR&Bの代表ソロ曲"],["UN Village",58,"0:58ごろ","雰囲気","夜のドライブ感があるサビ"]],
      "KAI":[["Rover",52,"0:52ごろ","ダンス","放浪者のような自由な振り付け"],["Mmmh",56,"0:56ごろ","ダンス","色気のあるソロデビュー曲"]],
      "CHANYEOL":[["Black Out",56,"0:56ごろ","感情","ロックな歌唱のソロ曲"]],
      "D.O.":[["Rose",54,"0:54ごろ","サビ","温かいアコースティックのサビ"],["Somebody",56,"0:56ごろ","雰囲気","優しい歌声のソロ曲"]],
      "SUHO":[["Hurdle",54,"0:54ごろ","サビ","爽やかに跳ぶようなサビ"]],
      "CHEN":[["Hello",60,"1:00ごろ","高音","伸びやかな歌声のバラード"]],
      "XIUMIN":[["Brand New",52,"0:52ごろ","ダンス","レトロで爽やかなソロ曲"]],
      "LAY":[["莲 (Lit)",56,"0:56ごろ","演出","中国的な演出が壮大なMV"]],
      "SEHUN":[["On Me",54,"0:54ごろ","ラップ","余裕のあるソロパート"]]
    },
    nct:{
      "TAEYONG":[["TAP",52,"0:52ごろ","ダンス","軽やかなステップのソロ曲"],["SHALALA",54,"0:54ごろ","演出","カラフルな世界観のソロデビュー曲"]],
      "MARK":[["1999",52,"0:52ごろ","サビ","ソロアルバムの代表曲"],["Golden Hour",56,"0:56ごろ","ラップ","目玉焼きの比喩が話題になった曲"]],
      "DOYOUNG":[["Little Light",58,"0:58ごろ","高音","小さな光のような優しい歌声"]],
      "JAEHYUN":[["Smoke",56,"0:56ごろ","雰囲気","煙のように色気のあるR&B"]],
      "YUTA":[["Off The Mask",54,"0:54ごろ","演出","ロックなソロデビュー曲"]]
    },
    ateez:{
      "HONGJOONG":[["NO1",54,"0:54ごろ","ラップ","自信に満ちたソロパート"]],
      "SAN":[["Creep",54,"0:54ごろ","ダンス","妖しい魅力のソロ曲"]],
      "WOOYOUNG":[["Sagittarius",54,"0:54ごろ","サビ","自由な射手座のソロ曲"]],
      "JONGHO":[["Everything",62,"1:02ごろ","高音","圧倒的な歌唱力のバラード"]]
    }
  };
  function openOfficialMv(group,song,sec,btn){
    var win=window.open("about:blank","_blank");
    var q=group+" "+song+" Official MV";
    function fallback(){ var u="https://www.youtube.com/results?search_query="+encodeURIComponent(q); if(win) win.location.href=u; else window.open(u,"_blank"); }
    if(btn) btn.textContent="公式MVを探してる…";
    fetch("/api/ytsearch?sort=relevance&q="+encodeURIComponent(q),{headers:{"Accept":"application/json"}})
      .then(function(r){ return r.json(); })
      .then(function(d){
        var rs=(d&&d.results)||[];
        var hit=rs.filter(function(x){ var t=String(x.title||"").toLowerCase(); return t.indexOf("official mv")!==-1||t.indexOf("official m/v")!==-1||t.indexOf("official music video")!==-1; })[0]||rs[0];
        if(hit&&hit.id){ var u="https://www.youtube.com/watch?v="+encodeURIComponent(hit.id)+"&t="+sec+"s"; if(win) win.location.href=u; else window.open(u,"_blank"); }
        else fallback();
      }).catch(fallback);
  }
  var SOLO_DYNAMIC={};
  function fetchSoloDynamic(cb){
    var a=selectedOshi(); if(!a){ cb(null); return; }
    var id=String(a.id);
    if(SOLO_DYNAMIC[id]){ cb(SOLO_DYNAMIC[id]); return; }
    if(SOLO_DYNAMIC[id+"__loading"]) return;
    SOLO_DYNAMIC[id+"__loading"]=1;
    fetch("/api/artist?id="+encodeURIComponent(id),{headers:{"Accept":"application/json"}})
      .then(function(r){ return r.ok?r.json():null; })
      .then(function(d){
        var tracks=(d&&d.tracks)||[];
        var god=tracks.slice(0,6).map(function(t){ return [t.trackName,0,"冒頭","ソロ曲",a.name+"のソロ曲。公式MVの入口から神パートを探してみて"]; });
        var vers=tracks.slice(0,6).map(function(t){
          var v=[["通常版",a.name+"のソロ曲"]];
          if(/remix/i.test(t.trackName)) v.push(["Remix","編曲違いのリミックス版"]);
          if(/instrumental/i.test(t.trackName)) v.push(["Instrumental","歌なし版"]);
          if(/japanese|日本語/i.test(t.trackName)) v.push(["Japanese Ver.","日本語歌詞版"]);
          if(/english/i.test(t.trackName)) v.push(["English Ver.","英語歌詞版"]);
          if(v.length===1) v.push(["配信表記を確認","Instrumentalやリミックスがある場合は曲名の後ろに表記されるよ"]);
          return [t.trackName,v];
        });
        SOLO_DYNAMIC[id]={god:god,versions:vers};
        delete SOLO_DYNAMIC[id+"__loading"];
        cb(SOLO_DYNAMIC[id]);
      }).catch(function(){ delete SOLO_DYNAMIC[id+"__loading"]; SOLO_DYNAMIC[id]={god:[],versions:[]}; cb(SOLO_DYNAMIC[id]); });
  }
  function lifeGodpart(){
    var tk=curThemeKey();
    var soloG=soloMemberFor(oshiName(),tk);
    var builtin=soloG?(((SOLO_GODPARTS[tk]||{})[soloG])||[]):((tk&&GODPARTS[tk])||[]);
    if(soloG&&!builtin.length){
      var dynA=selectedOshi();
      var dyn=dynA&&SOLO_DYNAMIC[String(dynA.id)];
      if(dyn) builtin=dyn.god||[];
      else fetchSoloDynamic(function(){ lifeGodpart(); });
    }
    var key=soloG?("krt_godpart_solo_"+tk+"_"+normArtistName(soloG)):("krt_godpart_"+(tk||oshiName()));
    var mine=loadJSON(key,[]);
    var tags=["すべて","MV","ダンス","サビ","掛け合い","雰囲気","演出"];
    var filter=storeGet("krt_god_filter")||"すべて";
    var shown=builtin.filter(function(g){ return filter==="すべて"||g[3]===filter; });
    $ ("lifeBody").innerHTML=lifeTitle(oshiName()+" 神パートブックマーク帳",soloG?("ソロ曲の神パートを最初から入れてあるよ。時刻は公式MVの目安だよ"):"代表MVの神パートを最初から入れてあるよ。時刻は公式MVの目安だよ")
      +"<div class='fx-chips'>"+tags.map(function(t){ return "<button type='button' class='fx-chip"+(t===filter?" on":"")+"' data-godfilter='"+t+"'>"+t+"</button>"; }).join("")+"</div>"
      +(shown.length?shown.map(function(g,i){
          return "<div class='life-item'><span class='fx-tag'>"+esc(g[2])+"</span><span class='fx-tag'>"+esc(g[3])+"</span><b>"+esc(g[0])+"</b><br><span class='life-meta'>"+esc(g[4])+"</span>"
            +"<br><button type='button' class='chip' data-godmv='"+i+"' style='margin-top:8px'>公式MVのこの場面へ ▶</button> "
            +"<button type='button' class='chip' data-godcopy='"+i+"' style='margin-top:8px'>布教文をコピー</button></div>";
        }).join(""):"<div class='music-empty'>この推しの内蔵神パートはまだないよ。下から自分のブックマークを追加してね</div>")
      +(mine.length?"<div class='oshi-sec-title'>わたしのブックマーク</div>"+mine.map(function(g,i){
          return "<div class='life-item'><span class='fx-tag'>"+esc(g.time)+"</span><b>"+esc(g.title)+"</b><br><span class='life-meta'>"+esc(g.memo)+"</span>"
            +(g.url?"<br><a href='"+esc(g.url)+"' target='_blank' rel='noopener' style='font-size:12px;font-weight:800'>リンクを開く ↗</a>":"")
            +" <button type='button' class='life-del' data-goddel='"+i+"'>削除</button></div>";
        }).join(""):"")
      +"<div class='oshi-sec-title'>自分の神パートも追加</div>"
      +"<div class='fx-form'><input id='godTitle' type='text' maxlength='60' placeholder='曲名・動画名'>"
      +"<div class='fx-row'><input id='godTime' type='text' maxlength='10' placeholder='時刻 例 2:14'><input id='godMemo' type='text' maxlength='80' placeholder='一言メモ'></div>"
      +"<input id='godUrl' type='url' maxlength='300' placeholder='URL（任意）'>"
      +"<button type='button' class='btn btn-sub' id='godAdd'>ブックマークを追加</button>"
      +"<button type='button' class='btn' id='godShare'>みんなに共有して投稿</button>"
      +"<div class='life-meta'>共有投稿は同じ推しのページでみんなが見れるよ。連絡先・SNS IDなどの個人情報は書けないよ。URLはYouTube／Weverseだけだよ。</div></div>"
      +"<div class='oshi-sec-title'>みんなの神パート投稿</div>"
      +"<div id='godShared'><div class='life-meta'>読み込み中…</div></div>";
    Array.prototype.forEach.call(document.querySelectorAll("[data-godfilter]"),function(b){ b.addEventListener("click",function(){ storeSet("krt_god_filter",b.getAttribute("data-godfilter")); lifeGodpart(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-godmv]"),function(b){ b.addEventListener("click",function(){ var g=shown[+b.getAttribute("data-godmv")]; openOfficialMv(soloG?oshiName():groupLabel(tk),g[0],g[1],b); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-godcopy]"),function(b){ b.addEventListener("click",function(){ var g=shown[+b.getAttribute("data-godcopy")]; copyText(oshiName()+"「"+g[0]+"」の"+g[2]+"、"+g[4]+"。ここ見てほしい ✦",b); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-goddel]"),function(b){ b.addEventListener("click",function(){ mine.splice(+b.getAttribute("data-goddel"),1); saveJSON(key,mine); lifeGodpart(); }); });
    $("godAdd").addEventListener("click",function(){
      if(!$("godTitle").value.trim()){ alert("曲名・動画名を入れてね"); return; }
      mine.unshift({title:$("godTitle").value.trim(),time:$("godTime").value.trim()||"0:00",memo:$("godMemo").value.trim(),url:$("godUrl").value.trim()});
      saveJSON(key,mine); lifeGodpart();
    });
    function godSharedLoad(){
      var box=$("godShared"); if(!box) return;
      fetch("/api/godpart?group="+encodeURIComponent(tk||"")+"&token="+encodeURIComponent(lifeToken()))
        .then(function(r){ return r.json(); })
        .then(function(d){
          var el=$("godShared"); if(!el) return;
          var items=(d&&d.items)||[];
          if(!items.length){ el.innerHTML="<div class='life-meta'>まだ共有投稿が無いよ。最初の神パートを投稿してみてね✦</div>"; return; }
          el.innerHTML=items.map(function(it,i){
            var when=new Date(it.at||Date.now());
            var dateStr=(when.getMonth()+1)+"/"+when.getDate();
            return "<div class='life-item'><span class='fx-tag'>"+esc(it.time||"0:00")+"</span><b>"+esc(it.title)+"</b> <span class='life-meta'>"+esc(it.artist||"")+"・"+dateStr+"</span>"
              +(it.memo?"<br><span class='life-meta'>"+esc(it.memo)+"</span>":"")
              +(it.url?"<br><a href='"+esc(it.url)+"' target='_blank' rel='noopener' style='font-size:12px;font-weight:800'>リンクを開く ↗</a>":"")
              +"<div style='margin-top:6px;display:flex;gap:8px;flex-wrap:wrap'>"
              +"<button type='button' class='btn btn-sub' data-godimport='"+i+"'>ブックマークに追加</button>"
              +(it.mine?"<button type='button' class='life-del' data-godshareddel='"+esc(it.id)+"'>自分の投稿を削除</button>":"")
              +"</div></div>";
          }).join("");
          Array.prototype.forEach.call(el.querySelectorAll("[data-godimport]"),function(b){
            b.addEventListener("click",function(){
              var it=items[+b.getAttribute("data-godimport")]; if(!it) return;
              mine.unshift({title:it.title,time:it.time||"0:00",memo:it.memo||"",url:it.url||""});
              saveJSON(key,mine); lifeGodpart();
            });
          });
          Array.prototype.forEach.call(el.querySelectorAll("[data-godshareddel]"),function(b){
            b.addEventListener("click",function(){
              fetch("/api/godpart",{method:"POST",headers:{"Content-Type":"application/json"},
                body:JSON.stringify({del:b.getAttribute("data-godshareddel"),token:lifeToken()})})
                .then(function(){ godSharedLoad(); }).catch(function(){});
            });
          });
        })
        .catch(function(){ var el=$("godShared"); if(el) el.innerHTML="<div class='life-meta'>共有投稿を読み込めなかったよ。少し待って開き直してね。</div>"; });
    }
    godSharedLoad();
    $("godShare").addEventListener("click",function(){
      var title=$("godTitle").value.trim();
      if(!title){ alert("曲名・動画名を入れてね"); return; }
      if(!tk){ alert("先に推しを登録してね"); return; }
      var btn=this; btn.disabled=true;
      fetch("/api/godpart",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({token:lifeToken(),group:tk||"",artist:oshiName(),title:title,time:$("godTime").value.trim()||"0:00",memo:$("godMemo").value.trim(),url:$("godUrl").value.trim()})})
        .then(function(r){ return r.json().then(function(d){ return {ok:r.ok,d:d}; }); })
        .then(function(res){
          btn.disabled=false;
          if(!res.ok||res.d.error){ alert((res.d&&res.d.error)||"投稿できなかったよ"); return; }
          alert("みんなに共有したよ✦");
          godSharedLoad();
        })
        .catch(function(){ btn.disabled=false; alert("投稿できなかったよ。少し待って試してね"); });
    });
  }
  var VERSIONS={
    bts:[["Dynamite",[["通常版","英語歌詞のオリジナル"],["Instrumental","歌なし。掛け声練習や歌ってみたの伴奏確認に"],["EDM Remix / Holiday Remix","編曲違い。尺と雰囲気が変わる公式リミックス"]]],["Butter",[["通常版","英語歌詞のオリジナル"],["Instrumental","歌なし版"],["Hotter / Sweeter / Cooler Remix","編曲違いの公式リミックス3種"]]]],
    aespa:[["Next Level",[["通常版","韓国語オリジナル"],["Instrumental","歌なし版が配信される場合あり。配信サービスで確認"]]],["Black Mamba",[["通常版","デビュー曲オリジナル"],["Instrumental","歌なし版。ダンス練習向け"]]]],
    seventeen:[["Left & Right",[["韓国語版","オリジナル"],["日本語版","日本語歌詞版。掛け声の左右は共通で楽しめる"]]],["아주 NICE (VERY NICE)",[["通常版","オリジナル"],["ライブ音源","公演盤では掛け声と熱量が加わる"]]]],
    blackpink:[["How You Like That",[["韓国語版","オリジナル"],["日本語版","日本語歌詞版"]]],["뚜두뚜두 (DDU-DU DDU-DU)",[["韓国語版","オリジナル"],["日本語版","日本語歌詞版"]]]],
    twice:[["TT",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Feel Special",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    straykids:[["神메뉴 (God's Menu)",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["소리꾼 (Thunderous)",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    ive:[["ELEVEN",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["LOVE DIVE",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    enhypen:[["Given-Taken",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Drunk-Dazed",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    txt:[["0X1=LOVESONG",[["韓国語版","オリジナル"],["Japanese Ver. feat. 幾田りら","日本語版は幾田りら参加で歌唱パートが変わる"]]],["Sugar Rush Ride",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    newjeans:[["Ditto",[["通常版","オリジナル"],["250 Remix","編曲違いのリミックス版"]]],["Attention",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    lesserafim:[["FEARLESS",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["ANTIFRAGILE",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    illit:[["Magnetic",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Cherish (My Love)",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    riize:[["Get A Guitar",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Love 119",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    redvelvet:[["빨간 맛 (Red Flavor)",[["通常版","オリジナル"],["ライブ音源","公演盤では掛け声が加わる"]]],["Psycho",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    itzy:[["WANNABE",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["LOCO",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    gidle:[["TOMBOY",[["韓国語版","オリジナル"],["Explicit / Clean表記","配信サービスで表記が分かれる場合があるため再生前に確認"]]],["Queencard",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    zerobaseone:[["In Bloom",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Feel the POP",[["通常版","オリジナル"],["Sped Up / Slowed Down","速度違い版が配信される場合あり"]]]],
    ateez:[["BOUNCY (K-HOT CHILLI PEPPERS)",[["通常版","オリジナル"],["ライブ音源","公演盤では掛け声とアレンジが加わる"]]],["멋 (The Real)",[["通常版","オリジナル"],["흥 : 興 Ver.","編曲違いとして知られるバージョン"]]]],
    nct:[["영웅 (Kick It)",[["通常版","NCT 127オリジナル"],["ライブ音源","公演盤では掛け声が加わる"]]],["질주 (2 Baddies)",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    exo:[["으르렁 (Growl)",[["韓国語版","オリジナル"],["中国語版","中国語歌詞版も発表されている"]]],["Love Shot",[["韓国語版","オリジナル"],["中国語版","中国語歌詞版"]]]]
  };

  // バージョン比較追加分（各グループ計4曲に増量）
  var VERSIONS_EXTRA={
    bts:[["작은 것들을 위한 시 (Boy With Luv)",[["通常版 feat. Halsey","Halsey参加のオリジナル"],["Instrumental","歌なし版"]]],["Permission to Dance",[["通常版","英語歌詞のオリジナル"],["R&B Remix","編曲違いの公式リミックス"],["Instrumental","歌なし版"]]]],
    aespa:[["Drama",[["通常版","韓国語オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["Supernova",[["通常版","韓国語オリジナル"],["Instrumental","歌なし版。ダンス練習向け"]]]],
    seventeen:[["손오공 (Super)",[["韓国語版","オリジナル"],["日本語版","日本語歌詞版が収録される場合あり。配信表記を確認"]]],["HOT",[["韓国語版","オリジナル"],["ライブ音源","公演盤では掛け声が加わる"]]]],
    blackpink:[["Kill This Love",[["韓国語版","オリジナル"],["日本語版","日本語歌詞版"]]],["Pink Venom",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    twice:[["I CAN'T STOP ME",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"]]],["Alcohol-Free",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    straykids:[["MANIAC",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["CASE 143",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    ive:[["After LIKE",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["I AM",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版が収録される場合あり"]]]],
    enhypen:[["Bite Me",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Sweet Venom",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"]]]],
    txt:[["어느 날 머리에서 뿔이 자랐다 (CROWN)",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Magic",[["English Ver.","英語歌詞のオリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    newjeans:[["Super Shy",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["OMG",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
    lesserafim:[["UNFORGIVEN",[["韓国語版 feat. Nile Rodgers","Nile Rodgers参加のオリジナル"],["Japanese Ver. feat. Ado","日本語版はAdo参加でパートが変わる"]]],["Perfect Night",[["English Ver.","英語歌詞のオリジナル"],["Sped Up / Slowed Down","速度違い版が配信される場合あり"]]]],
    illit:[["Magnetic",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"],["Starlight / City Night Remix","編曲違いのリミックス"]]],["Tick-Tack",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版が収録される場合あり"]]]],
    riize:[["Talk Saxy",[["韓国語版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["Impossible",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版が配信される場合あり"]]]],
    redvelvet:[["Bad Boy",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"]]],["Feel My Rhythm",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    itzy:[["Not Shy",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"]]],["달라달라 (DALLA DALLA)",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"]]]],
    gidle:[["LATATA",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]],["Nxde",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    zerobaseone:[["CRUSH (가시)",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版が収録される場合あり"]]],["GOOD SO BAD",[["韓国語版","オリジナル"],["Japanese Ver.","日本語歌詞版"]]]],
    ateez:[["Guerrilla",[["通常版","オリジナル"],["Flag Ver.","編曲違いとして知られるバージョン"]]],["미친 폼 (Crazy Form)",[["通常版","オリジナル"],["ライブ音源","公演盤では掛け声が加わる"]]]],
    nct:[["Cherry Bomb",[["通常版","NCT 127オリジナル"],["ライブ音源","公演盤では掛け声が加わる"]]],["Simon Says",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
    exo:[["Monster",[["韓国語版","オリジナル"],["中国語版","中国語歌詞版"]]],["Tempo",[["韓国語版","オリジナル"],["中国語版","中国語歌詞版"]]]]
  };
  Object.keys(VERSIONS_EXTRA).forEach(function(k){ VERSIONS[k]=(VERSIONS[k]||[]).concat(VERSIONS_EXTRA[k]); });
  // ソロ曲のバージョン比較（ソロ選択時はグループ曲ではなくこちらを表示）
  var SOLO_VERSIONS={
    bts:{
      "JUNGKOOK":[["Seven",[["Clean Ver. feat. Latto","歌詞が穏やかなクリーン版"],["Explicit Ver. feat. Latto","元の歌詞の版。配信表記を確認"],["Instrumental","歌なし版"]]],["Standing Next to You",[["通常版","オリジナル"],["Usher Remix","Usher参加のリミックス版"],["Instrumental","歌なし版"]]],["3D",[["通常版 feat. Jack Harlow","Jack Harlow参加のオリジナル"],["Justin Timberlake Remix","編曲・参加者が変わるリミックス"]]]],
      "JIMIN":[["Like Crazy",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"],["Deep House Remix","編曲違いのリミックス"]]],["Who",[["通常版","オリジナル"],["Instrumental","歌なし版"],["Remix","編曲違い版が配信される場合あり"]]],["Set Me Free Pt.2",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "V":[["Slow Dancing",[["通常版","オリジナル"],["Piano Ver.","ピアノ中心の編曲版"],["FRNK Remix","編曲違いのリミックス"]]],["FRI(END)S",[["通常版","オリジナル"],["Instrumental","歌なし版"],["Sped Up / Slowed Down","速度違い版"]]]],
      "RM":[["Wild Flower",[["通常版 feat. youjeen","youjeen参加のオリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["Come Back To Me",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "JIN":[["The Astronaut",[["通常版","Coldplayと共作のオリジナル"],["Instrumental","歌なし版"]]],["Running Wild",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "SUGA":[["Haegeum",[["通常版","Agust D名義のオリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["Daechwita",[["通常版","Agust D名義のオリジナル"],["Instrumental","歌なし版"]]]],
      "J-HOPE":[["on the street",[["通常版 with J. Cole","J. Cole参加のオリジナル"],["solo version","j-hopeだけの版が収録される場合あり"]]],["MORE",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]]
    },
    blackpink:{
      "JENNIE":[["Mantra",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["like JENNIE",[["通常版","オリジナル"],["Peggy Gou Remix","編曲違いのリミックス"]]]],
      "ROSÉ":[["APT.",[["通常版 with Bruno Mars","Bruno Marsとの共演版"],["Instrumental","歌なし版が配信される場合あり"]]],["On The Ground",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "LISA":[["Rockstar",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["MONEY",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "JISOO":[["꽃 (FLOWER)",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]]
    },
    twice:{
      "NAYEON":[["POP!",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["ABCD",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "JIHYO":[["Killin' Me Good",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "TZUYU":[["Run Away",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]]
    },
    redvelvet:{
      "SEULGI":[["28 Reasons",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "WENDY":[["Wish You Hell",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "IRENE":[["Like A Flower",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]]
    },
    exo:{
      "BAEKHYUN":[["Candy",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]],["Pineapple Slice",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "KAI":[["Rover",[["通常版","オリジナル"],["Instrumental","歌なし版"]]],["Mmmh",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "D.O.":[["Rose",[["韓国語版","オリジナル"],["English Ver.","英語歌詞版"]]]]
    },
    nct:{
      "TAEYONG":[["TAP",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "MARK":[["1999",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "DOYOUNG":[["Little Light",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "JAEHYUN":[["Smoke",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]]
    },
    gidle:{
      "MIYEON":[["Drive",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "MINNIE":[["HER",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]],
      "YUQI":[["Radio (Dum-Dum)",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]]
    },
    itzy:{
      "YEJI":[["Air",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]]
    },
    seventeen:{
      "HOSHI":[["Spider",[["通常版","オリジナル"],["Instrumental","歌なし版が配信される場合あり"]]]],
      "WOOZI":[["Ruby",[["通常版","オリジナル"],["Instrumental","歌なし版"]]]]
    }
  };
  function lifeVersions(){
    var tk=curThemeKey();
    var soloV=soloMemberFor(oshiName(),tk);
    var rows=soloV?(((SOLO_VERSIONS[tk]||{})[soloV])||[]):((tk&&VERSIONS[tk])||[]);
    if(soloV&&!rows.length){
      var dynA2=selectedOshi();
      var dyn2=dynA2&&SOLO_DYNAMIC[String(dynA2.id)];
      if(dyn2) rows=dyn2.versions||[];
      else fetchSoloDynamic(function(){ lifeVersions(); });
    }
    $ ("lifeBody").innerHTML=lifeTitle(oshiName()+" バージョン違い比較表",soloV?"ソロ曲の通常版・リミックス・Instrumentalの違いを最初から入れてあるよ":"通常版・日本語版・リミックス・Instrumentalの違いを最初から入れてあるよ")
      +(rows.length?rows.map(function(r){
          return "<div class='life-item'><b>"+esc(r[0])+"</b>"+r[1].map(function(v){
            return "<div style='display:flex;gap:8px;margin-top:8px'><span class='fx-tag' style='flex:none'>"+esc(v[0])+"</span><span class='life-meta'>"+esc(v[1])+"</span></div>";
          }).join("")+"</div>";
        }).join(""):"<div class='music-empty'>この推しの内蔵比較表はまだないよ</div>")
      +"<div class='note'>配信サービスによって収録・表記が違うことがあるよ。聴く前に曲名の後ろの表記を確認してね</div>";
  }
  var LORE={
    bts:{title:"花様年華からLOVE YOURSELFへ",intro:"青春の痛みと友情を描く物語が、自己愛のテーマへつながっていく。公式映像と短編で追う年表だよ",items:[["2015","I NEED U / Run","花様年華の中心。7人の青春と危うさが描かれる"],["2016","Epilogue: Young Forever","青春の終わりと、それでも進む気持ち"],["2016","WINGS Short Film","各メンバーに焦点を当てた短編で物語が広がる"],["2017","LOVE YOURSELF Highlight Reel","新しい出会いと自己愛の物語へ接続"],["2018","Euphoria / Fake Love","幸福の記憶と、偽りの愛への気づき"],["2019","MAP OF THE SOUL: Persona","自分の中のペルソナと向き合う段階へ"]]},
    aespa:{title:"KWANGYAとæ-aespa",intro:"現実世界と仮想世界KWANGYA、もう一人の自分æ-aespa、助け手Naevisをめぐる物語だよ",items:[["2020","Black Mamba","SYNKが妨害され、æ-aespaとの接続が揺らぐ"],["2021","Next Level","KWANGYAへ向かい、Black Mambaの手がかりを追う"],["2021","Savage","æ-aespaと力を合わせる段階へ"],["2022","Girls","Black Mambaとの対決が大きく進む"],["2023","MY World / Drama","現実世界での活動と新しい敵の気配"],["2024","Armageddon / Whiplash","多元的な世界観と強い自我の表現へ"]]},
    seventeen:{title:"青春とチームの物語",intro:"13人が自分たちで作る音楽と、青春から大人への成長が軸だよ",items:[["2015","아낀다 (Adore U)","爽やかなデビューと自己制作の始まり"],["2017","울고 싶지 않아","青春の切なさが濃くなる転機"],["2020","Left & Right","前向きに進むエネルギーの象徴"],["2022","HOT / _WORLD","太陽のような熱量と新しい世界"],["2023","손오공 (Super)","チームの結束を神話的に描く"],["2024","MAESTRO","指揮者のように自分たちの音楽を率いる姿"]]},
    blackpink:{title:"強さと華やかさの物語",intro:"自信、恋、別れを経て、自分たちの領域を広げていく流れだよ",items:[["2016","붐바야 / 휘파람","鮮烈なデビュー"],["2018","뚜두뚜두","世界的な代表曲へ"],["2020","How You Like That / THE ALBUM","逆境からの反撃と本格アルバム"],["2022","Pink Venom / BORN PINK","毒と華やかさを併せ持つ姿"],["2025","뛰어 (JUMP)","再び集まって跳ねるエネルギー"]]},
    twice:{title:"恋と自信の成長物語",intro:"ときめきから、自分を大切にする自信へ広がっていくよ",items:[["2015","Like OOH-AHH","元気なデビュー"],["2016","CHEER UP / TT","国民的ヒットで存在感が爆発"],["2019","FANCY / Feel Special","大人っぽさと互いを支える物語"],["2020","I CAN'T STOP ME","止められない感情をレトロに描く"],["2023","SET ME FREE","自由と自信の宣言"]]},
    straykids:{title:"迷路から自分の道へ",intro:"不安や迷いを自分たちの言葉で突破していく物語だよ",items:[["2018","District 9","既存の枠を出る宣言"],["2019","미로 (MIROH)","迷路の中でも進む姿"],["2020","神메뉴","自分たちの音楽を料理に例えた転機"],["2021","소리꾼","韓国的な音で世界へ叫ぶ"],["2023","특 (S-Class)","特別な存在としての自信"]]},
    ive:{title:"自己愛と自信の物語",intro:"自分を愛し、堂々と立つ姿が一貫したテーマだよ",items:[["2021","ELEVEN","神秘的で自信のあるデビュー"],["2022","LOVE DIVE","自分への愛に飛び込む"],["2022","After LIKE","好きのその先を描く"],["2023","I AM","自分の人生を生きる宣言"],["2024","해야 (HEYA)","太陽を呼ぶような強さ"]]},
    enhypen:{title:"DARK MOONとヴァンパイア",intro:"人間とヴァンパイアの境界、渇望と絆を描く物語だよ",items:[["2020","Given-Taken","選ばれることへの問いから始まる"],["2021","Drunk-Dazed","カーニバルの陶酔と混乱"],["2021","FEVER / Tamed-Dashed","熱と渇望、夏の疾走"],["2023","Bite Me","ヴァンパイアの本能が濃く出る"],["2023","Sweet Venom / Orange Blood","甘い毒と温かい絆"],["2024","ROMANCE: UNTOLD","ロマンスの物語が本格化"]]},
    txt:{title:"魔法の島と成長の痛み",intro:"角が生えた少年、魔法の島、友情と現実の痛みがつながる物語だよ",items:[["2019","어느 날 머리에서 뿔이 자랐다 (CROWN)","角という違いを受け入れる始まり"],["2019","9와 4분의 3 승강장 / Run Away","魔法の島への逃避と友情"],["2020","Blue Hour","夕暮れの境界で揺れる気持ち"],["2021","0X1=LOVESONG","愛と絶望が混ざる転機"],["2023","Sugar Rush Ride","甘い誘惑と危うさ"],["2024","Deja Vu","約束と再会の物語"]]},
    newjeans:{title:"日常のときめき",intro:"大きな設定より、日常の空気と青春の瞬間を切り取る世界だよ",items:[["2022","Attention / Hype Boy","自然体なデビュー"],["2023","Ditto / OMG","冬の記憶と不思議な距離感"],["2023","Super Shy / ETA","夏の軽やかさ"],["2024","Bubble Gum / How Sweet","爽やかさと自信の広がり"]]},
    lesserafim:{title:"恐れず進む物語",intro:"傷や批判を恐れず、強くなっていく姿が軸だよ",items:[["2022","FEARLESS","恐れないデビュー"],["2022","ANTIFRAGILE","試練で強くなる宣言"],["2023","UNFORGIVEN","許されなくても進む姿"],["2024","EASY / CRAZY","余裕と大胆さの表現"],["2025","HOT","燃えるような情熱"]]},
    illit:{title:"夢と現実のあいだ",intro:"夢みたいに可愛くて、少し不思議な少女たちの世界だよ",items:[["2024","Magnetic","引き寄せられる恋の始まり"],["2024","Lucky Girl Syndrome","幸運を信じる明るさ"],["2024","Cherish (My Love)","大切にしたい気持ち"],["2024","Tick-Tack","時間とときめきの反復"],["2025","빌려온 고양이 (Do the Dance)","借りてきた猫のような変身とダンス"]]},
    riize:{title:"成長して登っていく物語",intro:"夢に向かって一緒に成長し、登っていく姿がテーマだよ",items:[["2023","Get A Guitar","爽やかな始まり"],["2024","Love 119","切ない初恋"],["2024","Impossible","限界への挑戦"],["2024","Boom Boom Bass","音楽への情熱"],["2025","Fly Up","さらに高く飛ぶ姿"]]},
    redvelvet:{title:"RedとVelvetの二面性",intro:"明るく弾けるRedと、優雅で大人なVelvetを行き来する世界だよ",items:[["2014","행복 (Happiness)","カラフルなデビュー"],["2015","Dumb Dumb / Ice Cream Cake","Redの弾ける魅力"],["2017","빨간 맛 / 피카부","夏の爽快さと不穏な可愛さ"],["2019","Psycho","Velvetの優雅さが極まる"],["2023","Chill Kill","冬の物語と緊張感"]]},
    itzy:{title:"ありのままの自信",intro:"他人と違っても自分らしく、という宣言が一貫しているよ",items:[["2019","달라달라","違うからこそ私、というデビュー"],["2020","WANNABE","自分らしくいたい宣言"],["2021","마.피.아. In the morning","大胆な自信"],["2022","SNEAKERS","自分の道を走る姿"],["2024","UNTOUCHABLE","揺るがない強さ"]]},
    gidle:{title:"自分で作る強い女性像",intro:"ソヨンを中心に、女性の強さと自由を描き続ける物語だよ",items:[["2018","LATATA","鮮烈なデビュー"],["2020","LION / Oh My God","王者の気迫と内面の葛藤"],["2022","TOMBOY / Nxde","型にはまらない女性像"],["2023","Queencard","自信満々な自己肯定"],["2024","Super Lady / Klaxon","強い女性像と夏の疾走"]]},
    zerobaseone:{title:"花が咲く青春",intro:"出会いから開花、そして輝きへ進む青春の物語だよ",items:[["2023","In Bloom","花が開くデビュー"],["2023","CRUSH (가시)","棘のような鋭さ"],["2024","Feel the POP","軽快なポップの輝き"],["2024","GOOD SO BAD","甘くて危うい魅力"],["2025","BLUE","青い青春の色"]]},
    ateez:{title:"海賊と次元の物語",intro:"宝物を探す海賊、もう一つの次元、革命の物語がつながるよ",items:[["2018","해적왕 (Pirate King)","海賊としての出発"],["2019","WONDERLAND","冒険の高揚"],["2020","INCEPTION / Answer","夢と答えを探す旅"],["2022","Guerrilla","抑圧への反抗"],["2023","BOUNCY","勢いと遊び心の爆発"]]},
    nct:{title:"無限拡張と夢",intro:"メンバーとユニットが広がり続ける、無限の可能性の世界だよ",items:[["2016","일곱 번째 감각 (The 7th Sense)","夢の中へ入る始まり"],["2018","Boss / Black on Black","大人数の迫力"],["2020","영웅 (Kick It)","NCT 127の代表的な強さ"],["2021","Sticker","中毒性のある実験"],["2023","Fact Check","自信と余裕の表現"]]},
    exo:{title:"超能力とX-EXO",intro:"12の超能力を持つメンバーと、もう一人の自分X-EXOの物語だよ",items:[["2012","MAMA","超能力の世界観でデビュー"],["2013","으르렁 (Growl)","狼の群れのような群舞"],["2015","Call Me Baby","爽やかな代表曲"],["2018","Tempo / Love Shot","大人の色気と完成度"],["2019","Obsession","X-EXOとの対決"]]}
  };
  function lifeLore(){
    var tk=curThemeKey();
    var lore=tk&&LORE[tk];
    $ ("lifeBody").innerHTML=lifeTitle(oshiName()+" 世界観・ストーリー時系列マップ",lore?lore.title:"")
      +(lore?"<div class='life-item'><b>"+esc(lore.title)+"</b><br><span class='life-meta'>"+esc(lore.intro)+"</span></div>"
        +"<div class='fx-tl'>"+lore.items.map(function(it){
          return "<div class='life-item'><span class='fx-tag'>"+esc(it[0])+"</span><b>"+esc(it[1])+"</b><br><span class='life-meta'>"+esc(it[2])+"</span></div>";
        }).join("")+"</div>"
        +"<div class='note'>公式映像・アルバムの流れをもとにした入門マップだよ。細かい考察は人によって違うから、公式の短編やMVも一緒に見てね</div>"
        :"<div class='music-empty'>この推しの世界観マップはまだないよ</div>");
  }
  var MONEY_CATS=["チケット","FC・会員","アルバム・CD","トレカ・グッズ","遠征・交通","ホテル","現場ごはん","その他"];
  // 公式価格（2026-12-20確認・税込）。[FC名,入会金,年会費,モバイル月額,モバイル12か月]
  var MONEY_FC={
    bts:["ARMY MEMBERSHIP (JP)",0,6500,0,0],
    aespa:["MY-J MEMBERSHIP (JP)",0,6700,0,0],
    seventeen:["CARAT Japan official fanclub",0,6500,0,0],
    blackpink:["BLINK MEMBERSHIP (JP)",0,6600,0,0],
    twice:["ONCE JAPAN",1100,5500,550,6050],
    straykids:["STAY JAPAN",1100,5500,550,6050],
    ive:["DIVE JAPAN",1100,5500,0,0],
    enhypen:["ENGENE Membership (JP)",0,6500,0,0],
    txt:["MOA MEMBERSHIP (JP)",0,6500,0,0],
    newjeans:["Bunnies MEMBERSHIP (JP)",0,6500,0,0],
    lesserafim:["FEARNOT MEMBERSHIP (JP)",0,6500,0,0],
    illit:["GLLIT MEMBERSHIP (JP)",0,6500,0,0],
    riize:["BRIIZE JAPAN MEMBERSHIP (JP)",0,6700,0,0],
    redvelvet:["ReVeluv MEMBERSHIP (GLOBAL)",0,3136,0,0],
    itzy:["MIDZY JAPAN",880,5280,440,5280],
    gidle:["NEVERLAND JAPAN",1100,5500,0,0],
    zerobaseone:["ZEROSE JAPAN 年額コース",880,6600,550,6600],
    ateez:["ATINY (JP) 年間コース",0,6600,550,6600],
    nct:["NCTzen 127-JAPAN MEMBERSHIP (JP)",0,6700,0,0],
    exo:["EXO-L-JAPAN MEMBERSHIP (JP)",0,6700,0,0],
    andteam:["LUNÉ MEMBERSHIP (JP)",0,6500,0,0]
  };
  function moneyPresets(){
    var tk=curThemeKey(), name=oshiName(), list=[], fc=tk&&MONEY_FC[tk];
    if(fc){
      if(fc[1]) list.push([name+" FC初年度（入会金＋年会費）","FC・会員",fc[1]+fc[2],fc[0]+" 公式価格"]);
      list.push([name+" FC年会費","FC・会員",fc[2],fc[0]+" 公式価格・税込"]);
      if(fc[3]) list.push([name+" FCモバイル月額","FC・会員",fc[3],"公式価格・税込／月"]);
      if(fc[4]) list.push([name+" FCモバイル12か月","FC・会員",fc[4],"公式価格・税込"]);
    }
    if(tk==="bts"){
      list.push(["BTS ARIRANG 東京・札幌 VVIP席","チケット",65000,"公式価格・税込（手数料別）"]);
      list.push(["BTS ARIRANG 東京・札幌 VIP席","チケット",45000,"公式価格・税込（手数料別）"]);
      list.push(["BTS ARIRANG 東京・札幌 SS席","チケット",35000,"公式価格・税込（手数料別）"]);
      list.push(["BTS ARIRANG 東京・札幌 S席","チケット",25000,"公式価格・税込（手数料別）"]);
      list.push(["BTS ARIRANG 東京 A席","チケット",20000,"公式価格・税込・東京のみ（手数料別）"]);
      list.push(["BTS ARIRANG CD（Rooted in Korea/Music Ver.）","アルバム・CD",3410,"CD購入者先行対象・公式価格"]);
      list.push(["BTS ARIRANG CD（Living Legend Ver.）","アルバム・CD",4180,"CD購入者先行対象・公式価格"]);
      list.push(["BTS ARIRANG CD 2形態セット","アルバム・CD",6820,"CD購入者先行対象・公式価格"]);
      list.push(["BTS ARIRANG CD 3形態セット","アルバム・CD",11000,"CD購入者先行対象・公式価格"]);
      list.push(["BTS OFFICIAL LIGHT STICK VER.4","トレカ・グッズ",6500,"Weverse Shop公式価格・税込"]);
    }else{
      list.push([name+" 日本公演チケット（指定席）","チケット",15500,"近年の日本公演の目安・公演で変わるよ"]);
      list.push([name+" アップグレード追加分","チケット",11000,"近年の追加抽選の目安"]);
    }
    list.push([name+" 日本シングル通常盤","アルバム・CD",1870,"近年の日本盤の目安"]);
    list.push([name+" 日本シングル初回限定盤","アルバム・CD",3080,"近年の日本盤の目安"]);
    list.push([name+" 韓国アルバム（Photobook Ver.）","アルバム・CD",3190,"Weverse Shop日本価格の目安"]);
    list.push([name+" 公式ペンライト","トレカ・グッズ",6500,"公式ストア価格の目安"]);
    list.push(["遠征の交通費（新幹線・往復）","遠征・交通",20000,"目安・区間で変わるよ"]);
    list.push(["ホテル1泊","ホテル",12000,"目安・時期で変わるよ"]);
    return list;
  }
  function yen(n){ return "¥"+Number(n||0).toLocaleString("ja-JP"); }
  function lifeMoney(){
    var data=loadJSON("krt_money",{goal:50000,saved:0,blur:false,items:[]});
    if(!data.items) data.items=[];
    var presets=moneyPresets();
    var total=data.items.reduce(function(s,x){ return s+(+x.amount||0); },0);
    var pct=data.goal?Math.min(100,Math.round((+data.saved||0)/data.goal*100)):0;
    function amt(n){ return data.blur?"¥●●●●":yen(n); }
    var byCat=MONEY_CATS.map(function(c){ return [c,data.items.filter(function(x){ return x.cat===c; }).reduce(function(s,x){ return s+(+x.amount||0); },0)]; });
    var maxCat=Math.max.apply(null,byCat.map(function(x){ return x[1]; }).concat([1]));
    $ ("lifeBody").innerHTML=lifeTitle(oshiName()+" 推し活家計簿・積立メーター","FC年会費やチケットの公式価格を最初から入れてあるよ。ワンタップで追加できて、金額はぼかせるよ（2026-12-20確認）")
      +"<div class='life-item'><b>積立メーター</b><span class='fx-left'>"+pct+"%</span>"
      +"<div class='life-bar' style='margin:10px 0'><i style='width:"+pct+"%'></i></div>"
      +"<span class='life-meta'>積立 "+amt(data.saved)+" ／ 目標 "+amt(data.goal)+"</span>"
      +"<div class='fx-row' style='margin-top:10px'><input id='moneyGoal' type='number' inputmode='numeric' value='"+(+data.goal||0)+"' placeholder='目標金額'><input id='moneySaved' type='number' inputmode='numeric' value='"+(+data.saved||0)+"' placeholder='積立済み'></div>"
      +"<button type='button' class='btn btn-sub' id='moneySaveGoal'>目標を保存</button> "
      +"<button type='button' class='chip' id='moneyBlur'>金額を"+(data.blur?"表示する":"ぼかす")+"</button></div>"
      +"<div class='life-item'><b>使った合計 "+amt(total)+"</b>"
      +byCat.map(function(c){ return "<div style='margin-top:8px'><span class='fx-tag'>"+c[0]+"</span><span class='life-meta'>"+amt(c[1])+"</span><div class='life-bar'><i style='width:"+Math.round(c[1]/maxCat*100)+"%'></i></div></div>"; }).join("")+"</div>"
      +"<div class='oshi-sec-title'>公式価格からワンタップ追加 ✦</div>"
      +presets.map(function(t,i){ return "<div class='life-item'><span class='fx-tag'>"+esc(t[1])+"</span><b>"+esc(t[0])+"</b><span class='fx-left'>"+amt(t[2])+"</span><br><span class='life-meta'>"+esc(t[3])+"</span> <button type='button' class='chip' data-moneypreset='"+i+"'>＋追加</button> <button type='button' class='life-del' data-moneyfill='"+i+"'>金額を直して追加</button></div>"; }).join("")
      +"<div class='note'>FC・BTSチケット等は公式価格（税込・手数料別）。「目安」は公演・形態で変わるから、申込・購入前に公式案内で確認してね</div>"
      +(data.items.length?"<div class='oshi-sec-title'>記録</div>"+data.items.map(function(x,i){ return "<div class='life-item'><span class='fx-tag'>"+esc(x.cat)+"</span><b>"+esc(x.title)+"</b><span class='fx-left'>"+amt(x.amount)+"</span><br><span class='life-meta'>"+esc(x.date||"")+"</span> <button type='button' class='life-del' data-moneydel='"+i+"'>削除</button></div>"; }).join(""):"<div class='music-empty'>まだ記録がないよ。上の公式価格からワンタップで追加してね</div>")
      +"<div class='oshi-sec-title'>自分で入力して追加</div>"
      +"<div class='fx-form'><input id='moneyTitle' type='text' maxlength='60' placeholder='内容（例：FC年会費）'>"
      +"<div class='fx-row'><select class='fx-sel' id='moneyCat'>"+MONEY_CATS.map(function(c){ return "<option>"+c+"</option>"; }).join("")+"</select>"
      +"<input id='moneyAmount' type='number' inputmode='numeric' placeholder='金額'></div>"
      +"<input id='moneyDate' type='date'>"
      +"<button type='button' class='btn' id='moneyAdd'>家計簿に追加</button></div>";
    function save(){ saveJSON("krt_money",data); }
    function today(){ var d=new Date(); return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
    $("moneySaveGoal").addEventListener("click",function(){ data.goal=+$("moneyGoal").value||0; data.saved=+$("moneySaved").value||0; save(); lifeMoney(); });
    $("moneyBlur").addEventListener("click",function(){ data.blur=!data.blur; save(); lifeMoney(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-moneydel]"),function(b){ b.addEventListener("click",function(){ data.items.splice(+b.getAttribute("data-moneydel"),1); save(); lifeMoney(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-moneypreset]"),function(b){ b.addEventListener("click",function(){ var t=presets[+b.getAttribute("data-moneypreset")]; data.items.unshift({title:t[0],cat:t[1],amount:t[2],date:today()}); save(); lifeMoney(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-moneyfill]"),function(b){ b.addEventListener("click",function(){ var t=presets[+b.getAttribute("data-moneyfill")]; $("moneyTitle").value=t[0]; $("moneyCat").value=t[1]; $("moneyAmount").value=t[2]; $("moneyDate").value=today(); $("moneyAmount").focus(); $("moneyAmount").scrollIntoView({behavior:"smooth",block:"center"}); }); });
    $("moneyAdd").addEventListener("click",function(){
      if(!$("moneyTitle").value.trim()||!$("moneyAmount").value){ alert("内容と金額を入れてね"); return; }
      data.items.unshift({title:$("moneyTitle").value.trim(),cat:$("moneyCat").value,amount:+$("moneyAmount").value||0,date:$("moneyDate").value});
      save(); lifeMoney();
    });
  }
  var PACK_TEMPLATES={
    dome:{label:"ドーム",items:["チケット（電子チケットの画面・充電）","身分証","ペンライト","ペンライト用電池・モバイルバッテリー","双眼鏡","うちわ・ボード（規定サイズ確認）","トレカ・ぬいぐるみ","現金・交通系IC","飲み物・のど飴","薄手の上着（空調対策）","ゴミ袋・ウェットティッシュ","帰りの交通手段の確認"]},
    arena:{label:"アリーナ",items:["チケット（電子チケットの画面・充電）","身分証","ペンライト","予備電池・モバイルバッテリー","双眼鏡","うちわ・ボード（規定サイズ確認）","トレカ・ぬいぐるみ","現金・交通系IC","飲み物","歩きやすい靴","ウェットティッシュ"]},
    hall:{label:"ホール・ライブハウス",items:["チケット・身分証","ペンライト","モバイルバッテリー","小さめバッグ（ロッカー確認）","現金・交通系IC","飲み物","歩きやすい靴","耳栓（音が大きい場合）"]},
    festival:{label:"野外・フェス",items:["チケット・身分証","日焼け止め・帽子","雨具（ポンチョ）","飲み物・塩分タブレット","モバイルバッテリー","タオル","歩きやすい靴・替え靴下","現金・交通系IC","虫よけ","ゴミ袋"]},
    expedition:{label:"遠征（宿泊あり）",items:["チケット・身分証","新幹線・飛行機の予約確認","ホテル予約確認","ペンライト・予備電池","双眼鏡","うちわ・トレカ・ぬいぐるみ","充電器・モバイルバッテリー","着替え・パジャマ","スキンケア・メイク道具","常備薬","現金・交通系IC","帰りのお土産用エコバッグ"]}
  };
  function lifePacking(){
    var cur=storeGet("krt_pack_cur")||"dome";
    var tpl=PACK_TEMPLATES[cur]||PACK_TEMPLATES.dome;
    var state=loadJSON("krt_pack_state",{});
    var custom=loadJSON("krt_pack_custom",[]);
    var all=tpl.items.concat(custom);
    var done=all.filter(function(x){ return state[cur+":"+x]; }).length;
    var pct=all.length?Math.round(done/all.length*100):0;
    $ ("lifeBody").innerHTML=lifeTitle("現場持ち物・遠征チェックリスト","会場規模別のテンプレを最初から入れてあるよ")
      +"<div class='fx-chips'>"+Object.keys(PACK_TEMPLATES).map(function(k){ return "<button type='button' class='fx-chip"+(k===cur?" on":"")+"' data-pack='"+k+"'>"+PACK_TEMPLATES[k].label+"</button>"; }).join("")+"</div>"
      +"<div class='life-item'><b>準備 "+done+" / "+all.length+"</b><span class='fx-left'>"+pct+"%</span><div class='life-bar' style='margin-top:10px'><i style='width:"+pct+"%'></i></div></div>"
      +all.map(function(x,i){ return "<div class='life-item'><label class='fx-check'><input type='checkbox' data-packcheck='"+i+"'"+(state[cur+":"+x]?" checked":"")+"> "+esc(x)+"</label></div>"; }).join("")
      +"<div class='fx-form'><input id='packAddText' type='text' maxlength='60' placeholder='自分の持ち物を追加'>"
      +"<button type='button' class='btn btn-sub' id='packAdd'>追加</button> "
      +"<button type='button' class='btn btn-sub' id='packReset'>チェックをリセット</button></div>";
    Array.prototype.forEach.call(document.querySelectorAll("[data-pack]"),function(b){ b.addEventListener("click",function(){ storeSet("krt_pack_cur",b.getAttribute("data-pack")); lifePacking(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-packcheck]"),function(c){ c.addEventListener("change",function(){ state[cur+":"+all[+c.getAttribute("data-packcheck")]]=c.checked; saveJSON("krt_pack_state",state); lifePacking(); }); });
    $("packAdd").addEventListener("click",function(){ if(!$("packAddText").value.trim())return; custom.push($("packAddText").value.trim()); saveJSON("krt_pack_custom",custom); lifePacking(); });
    $("packReset").addEventListener("click",function(){ all.forEach(function(x){ delete state[cur+":"+x]; }); saveJSON("krt_pack_state",state); lifePacking(); });
  }
  var VENUES=[
    ["東京ドーム","ドーム","水道橋駅・後楽園駅・春日駅から徒歩圏","約5.5万人規模。スタンド上段は双眼鏡があると表情まで見やすい。退場時は水道橋駅が混むので、後楽園・春日方面へ分散すると動きやすい"],
    ["京セラドーム大阪","ドーム","ドーム前駅・ドーム前千代崎駅すぐ","約5.5万人規模。アリーナ後方・スタンド上段は双眼鏡推奨。終演後は大正駅方面も含めて分散を"],
    ["バンテリンドーム ナゴヤ","ドーム","ナゴヤドーム前矢田駅すぐ","約5万人規模。駅から近いが終演後は改札が混雑。時間に余裕を持って"],
    ["みずほPayPayドーム福岡","ドーム","唐人町駅から徒歩約15分","約5万人規模。駅まで歩くので歩きやすい靴で。バスは混雑しやすい"],
    ["大和ハウス プレミストドーム（札幌ドーム）","ドーム","福住駅から徒歩約10分","約5万人規模。冬は雪と寒さ対策必須。福住駅は終演後かなり混む"],
    ["ベルーナドーム","ドーム","西武球場前駅すぐ","約3万人規模。半屋外で夏は暑く冬は寒い。気温対策が最重要"],
    ["さいたまスーパーアリーナ","アリーナ","さいたま新都心駅すぐ","最大約3.7万人規模。スタジアムモードは広いので双眼鏡推奨。駅直結でアクセスは楽"],
    ["横浜アリーナ","アリーナ","新横浜駅から徒歩約5分","約1.7万人規模。センター・アリーナ・スタンドで見え方が変わる。新幹線利用にも便利"],
    ["Kアリーナ横浜","アリーナ","横浜駅・新高島駅から徒歩圏","約2万人規模。音響に定評あり。上層レベルは傾斜があるので双眼鏡があると安心"],
    ["有明アリーナ","アリーナ","新豊洲駅・有明駅・有明テニスの森駅から徒歩圏","約1.5万人規模。駅から少し歩くので時間に余裕を。周辺は風が強い日も"],
    ["ぴあアリーナMM","アリーナ","みなとみらい駅・桜木町駅から徒歩圏","約1.2万人規模。見やすさに定評あり。横浜観光と合わせやすい"],
    ["大阪城ホール","アリーナ","大阪城公園駅・森ノ宮駅・京橋駅から徒歩圏","約1.6万人規模。スタンドでも比較的見やすい。公園内を歩くので歩きやすい靴で"],
    ["幕張メッセ","展示場・アリーナ","海浜幕張駅から徒歩約5分","平らなフロア形式が多い。後方は見えにくい場合があるので、厚底や双眼鏡の検討を。規定は公演ごとに確認"],
    ["Aichi Sky Expo","展示場","中部国際空港駅すぐ","平らなフロア形式。空港直結で遠征は楽だが、後方は双眼鏡推奨"],
    ["マリンメッセ福岡","アリーナ","呉服町駅・中洲川端駅から徒歩圏、バスも利用可","約1.5万人規模。博多駅からはバスや徒歩移動の計画を"],
    ["ワールド記念ホール","アリーナ","市民広場駅すぐ","約8千人規模。比較的コンパクトで見やすい。ポートライナーは終演後混雑"]
  ];
  function lifeVenue(){
    var q=storeGet("krt_venue_q")||"";
    var rows=VENUES.filter(function(v){ return !q||v.join(" ").indexOf(q)!==-1; });
    $ ("lifeBody").innerHTML=lifeTitle("会場ごとの見え方・アクセスメモ","主要ドーム・アリーナの実用メモを最初から入れてあるよ")
      +"<div class='fx-form'><input id='venueQ' type='text' maxlength='40' placeholder='会場名で検索（例：東京ドーム）' value='"+esc(q)+"'></div>"
      +(rows.length?rows.map(function(v){
          return "<div class='life-item'><span class='fx-tag'>"+esc(v[1])+"</span><b>"+esc(v[0])+"</b><br><span class='life-meta'>アクセス："+esc(v[2])+"</span><br>"+esc(v[3])+"</div>";
        }).join(""):"<div class='music-empty'>見つからなかったよ。会場名を短くして検索してね</div>")
      +"<div class='note'>見え方はステージ構成・座席位置で変わるよ。最終確認は公演の公式案内でしてね</div>";
    $("venueQ").addEventListener("input",function(){ storeSet("krt_venue_q",$("venueQ").value.trim()); var pos=$("venueQ").selectionStart; lifeVenue(); var el=$("venueQ"); el.focus(); try{ el.setSelectionRange(pos,pos); }catch(e){} });
  }

  // ===== 統合カテゴリ（絞り込み＋似た機能タブ）・ピン留め／曲検索連携／引き継ぎ／空画像 =====
  // 固定写真の選択・配置・キャッシュには一切触らない（表示の絞り込みと補助UIのみ）。
  var ARCH_CATS={
    "oshi":"daily","life:compat":"play","life:trade":"genba record","life:gacha":"daily play",
    "life:count":"daily","life:checkin":"genba","life:cal":"daily record","life:goods":"record",
    "life:vote":"play","life:qbox":"play","life:korean":"genba","life:ticket":"genba record",
    "life:comeback":"daily","life:deadline":"daily genba","life:collection":"record",
    "life:log":"record genba","life:since":"record","life:chant":"daily play genba",
    "life:share":"play","life:letter":"record genba","life:godpart":"play daily",
    "life:versions":"play","life:lore":"play","life:money":"record",
    "life:packing":"genba","life:venue":"genba"
  };
  // 統合カテゴリ体系: 大カテゴリ（絞り込み）と似た機能グループ（旧・画面内タブ）は
  // この1つの定義から、アーカイブの絞り込みと各機能画面のタブの両方を作る。
  var CAT_LABELS={"all":"すべて","daily":"毎日使う","genba":"現場","record":"記録","play":"遊ぶ"};
  var CAT_SUBS=[
    {"id":"schedule","label":"予定系","cat":"daily","keys":["cal","comeback","deadline"]},
    {"id":"goods","label":"グッズ・トレカ系","cat":"record","keys":["goods","collection","trade"]},
    {"id":"korean","label":"韓国語系","cat":"genba","keys":["korean","letter"]},
    {"id":"music","label":"曲・掛け声系","cat":"play","keys":["chant","godpart","versions"]}
  ];
  function archSubDef(){
    var id=storeGet("krt_arch_sub")||"";
    var found=null;
    CAT_SUBS.forEach(function(g){ if(g.id===id) found=g; });
    return found;
  }
  function archPins(){ try{ var a=JSON.parse(storeGet("krt_arch_pins")||"[]"); return Array.isArray(a)?a.slice(0,3):[]; }catch(e){ return []; } }
  function archLabel(go){
    var card=document.querySelector('.arch[data-go="'+go+'"]');
    var b=card?card.querySelector("b"):null;
    return b?b.textContent:go;
  }
  function renderArchTools(){
    var cat=storeGet("krt_arch_cat")||"all";
    var sub=archSubDef();
    Array.prototype.forEach.call(document.querySelectorAll("[data-arch-cat]"),function(b){
      b.classList.toggle("on",b.getAttribute("data-arch-cat")===cat);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-arch-sub]"),function(b){
      b.classList.toggle("on",!!sub&&b.getAttribute("data-arch-sub")===sub.id);
    });
    Array.prototype.forEach.call(document.querySelectorAll("#archGrid .arch"),function(card){
      var go=card.getAttribute("data-go")||"";
      var cats=(ARCH_CATS[go]||"").split(" ");
      var hide=sub?(sub.keys.indexOf(go.slice(5))===-1||go.indexOf("life:")!==0)
                  :(cat!=="all"&&cats.indexOf(cat)===-1);
      card.classList.toggle("hide-cat",hide);
    });
    var pins=archPins();
    Array.prototype.forEach.call(document.querySelectorAll("#archGrid .arch"),function(card){
      var heart=card.querySelector(".heart");
      if(heart) heart.classList.toggle("pinned",pins.indexOf(card.getAttribute("data-go"))!==-1);
    });
    var bar=$("archPinbar");
    if(!bar) return;
    Array.prototype.forEach.call(bar.querySelectorAll(".arch-pin"),function(x){ x.remove(); });
    bar.classList.toggle("show",pins.length>0);
    pins.forEach(function(go){
      var b=document.createElement("button");
      b.type="button"; b.className="arch-pin"; b.textContent="✦ "+archLabel(go);
      b.addEventListener("click",function(){
        if(go==="oshi"){ showHomeTab("oshi"); return; }
        showHomeTab("life"); openLife(go.slice(5));
      });
      bar.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-arch-cat]"),function(b){
    b.addEventListener("click",function(){
      storeSet("krt_arch_cat",b.getAttribute("data-arch-cat"));
      storeSet("krt_arch_sub","");
      renderArchTools();
    });
  });
  var archSubcatsEl=$("archSubcats");
  if(archSubcatsEl){
    CAT_SUBS.forEach(function(g){
      var b=document.createElement("button");
      b.type="button";
      b.className="arch-cat sub";
      b.setAttribute("data-arch-sub",g.id);
      b.textContent=g.label;
      b.addEventListener("click",function(){
        var cur=archSubDef();
        if(cur&&cur.id===g.id){ storeSet("krt_arch_sub",""); }
        else{ storeSet("krt_arch_sub",g.id); storeSet("krt_arch_cat",g.cat); }
        renderArchTools();
      });
      archSubcatsEl.appendChild(b);
    });
  }
  var archGridEl=$("archGrid");
  if(archGridEl){
    archGridEl.addEventListener("click",function(ev){
      var heart=ev.target&&ev.target.closest?ev.target.closest(".heart"):null;
      if(!heart) return;
      var card=heart.closest(".arch");
      if(!card) return;
      ev.preventDefault(); ev.stopPropagation();
      var go=card.getAttribute("data-go");
      var pins=archPins();
      var i=pins.indexOf(go);
      if(i!==-1) pins.splice(i,1);
      else{
        if(pins.length>=3){ alert("ピン留めは3つまでだよ。どれかの♡をもう一度押して外してね"); return; }
        pins.push(go);
      }
      storeSet("krt_arch_pins",JSON.stringify(pins));
      renderArchTools();
    },true);
  }
  renderArchTools();

  // 各機能画面のカテゴリタブ（アーカイブ絞り込みと同じ体系・同じ見た目）。
  // 大カテゴリを押すとホームのアーカイブがそのカテゴリで絞り込まれた状態で開き、
  // 似た機能のタブでそのまま行き来できる。
  var LIFE_LABELS={};
  LIFE_MENU.forEach(function(m){ LIFE_LABELS[m[0]]=m[2]; });
  function renderLifeCatTabs(key){
    if(typeof CAT_SUBS==="undefined") return;
    var sub=null;
    CAT_SUBS.forEach(function(g){ if(g.keys.indexOf(key)!==-1) sub=g; });
    if(!sub) return;
    var body=$("lifeBody");
    if(!body||body.querySelector(".life-cattabs")) return;
    var bar=document.createElement("div");
    bar.className="arch-cats life-cattabs";
    var catBtn=document.createElement("button");
    catBtn.type="button";
    catBtn.className="arch-cat on";
    catBtn.textContent=CAT_LABELS[sub.cat];
    catBtn.addEventListener("click",function(){
      storeSet("krt_arch_cat",sub.cat);
      storeSet("krt_arch_sub","");
      renderArchTools();
      showHomeTab("home");
      var sheet=$("archSheet");
      if(sheet&&sheet.scrollIntoView) sheet.scrollIntoView({behavior:"smooth",block:"start"});
    });
    bar.appendChild(catBtn);
    sub.keys.forEach(function(k){
      var b=document.createElement("button");
      b.type="button";
      b.className="arch-cat sub"+(k===key?" on":"");
      b.textContent=LIFE_LABELS[k]||k;
      b.addEventListener("click",function(){ if(k!==lifeCur) openLife(k); });
      bar.appendChild(b);
    });
    body.insertBefore(bar,body.firstChild);
  }

  // 曲検索モーダルからの連携
  function godpartKeyForCurrent(){
    var tk=curThemeKey();
    var soloG=soloMemberFor(oshiName(),tk);
    return soloG?("krt_godpart_solo_"+tk+"_"+normArtistName(soloG)):("krt_godpart_"+(tk||oshiName()));
  }
  function addGodpartFromTrack(track){
    var key=godpartKeyForCurrent();
    var mine=[]; try{ mine=JSON.parse(storeGet(key)||"[]"); }catch(e){}
    if(!Array.isArray(mine)) mine=[];
    var exists=mine.some(function(g){ return g&&g.title===track.title; });
    if(!exists){
      mine.unshift({title:track.title,time:"0:00",memo:(track.artist?track.artist+" ／ ":"")+"曲検索から追加（時刻は神パート帳で直せるよ）",url:""});
      if(!storeSet(key,JSON.stringify(mine))){ alert("保存できなかったよ。端末の空き容量を確認してね"); return; }
    }
    $("musicModal").classList.add("hidden");
    showHomeTab("life"); openLife("godpart");
  }
  function normSongTitle(x){ return String(x||"").toLowerCase().replace(/[\\s　・:：'’"“”()（）\[\]-]/g,""); }
  function openChantForTrack(track){
    var songs=[];
    try{ songs=builtinChants(); }catch(e){ songs=[]; }
    var want=normSongTitle(track.title);
    var idx=-1;
    songs.forEach(function(sg,i){ if(idx===-1&&normSongTitle(sg.title)===want) idx=i; });
    if(idx===-1){
      songs.forEach(function(sg,i){
        if(idx===-1&&want&&normSongTitle(sg.title).indexOf(want)!==-1) idx=i;
      });
    }
    if(idx===-1){
      var userSongs=[]; try{ userSongs=JSON.parse(storeGet("krt_chant")||"[]"); }catch(e){}
      if(!Array.isArray(userSongs)) userSongs=[];
      userSongs.push({title:track.title,body:"サビ |  |  | （ここに掛け声を書いてね）"});
      storeSet("krt_chant",JSON.stringify(userSongs));
      idx=songs.length+userSongs.length-1;
    }
    storeSet("krt_chant_cur",String(idx));
    $("musicModal").classList.add("hidden");
    showHomeTab("life"); openLife("chant");
  }
  function setTodaySong(track){
    var d=new Date();
    var ok=storeSet("krt_today_song",JSON.stringify({
      date:d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(),
      title:track.title,artist:track.artist,
      artworkUrl:track.artworkUrl||"",previewUrl:track.previewUrl||""
    }));
    if(!ok){ alert("保存できなかったよ。端末の空き容量を確認してね"); return; }
    $("musicModal").classList.add("hidden");
    showHomeTab("life"); openLife("gacha");
  }

  // データ引き継ぎ（書き出し／読み込み）。投稿者トークンは含めない。
  function backupMsg(t){ var el=$("backupMsg"); if(el) el.textContent=t; }
  var backupExportBtn=$("backupExport");
  if(backupExportBtn){
    backupExportBtn.addEventListener("click",function(){
      var data={};
      try{
        for(var i=0;i<localStorage.length;i++){
          var k=localStorage.key(i);
          if(k&&k.indexOf("krt_")===0&&k!=="krt_life_token") data[k]=localStorage.getItem(k);
        }
      }catch(e){}
      var payload={app:"kpop-oshilife",version:1,exportedAt:new Date().toISOString(),data:data};
      var blob=new Blob([JSON.stringify(payload)],{type:"application/json"});
      var url=URL.createObjectURL(blob);
      var a=document.createElement("a");
      var d=new Date();
      a.href=url;
      a.download="kpop-oshilife-backup-"+d.getFullYear()+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+".json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); },4000);
      backupMsg("書き出したよ（"+Object.keys(data).length+"件）。ファイルは大事に保管してね✦");
    });
  }
  var backupImportBtn=$("backupImportBtn"), backupFile=$("backupFile");
  if(backupImportBtn&&backupFile){
    backupImportBtn.addEventListener("click",function(){ backupFile.click(); });
    backupFile.addEventListener("change",function(){
      var f=backupFile.files&&backupFile.files[0];
      backupFile.value="";
      if(!f) return;
      if(f.size>20*1024*1024){ backupMsg("ファイルが大きすぎるよ（20MBまで）"); return; }
      var reader=new FileReader();
      reader.onload=function(){
        var payload=null;
        try{ payload=JSON.parse(String(reader.result||"")); }catch(e){}
        if(!payload||payload.app!=="kpop-oshilife"||!payload.data||typeof payload.data!=="object"){
          backupMsg("このファイルは読み込めなかったよ。書き出したバックアップファイルを選んでね"); return;
        }
        var keys=Object.keys(payload.data).filter(function(k){
          return k.indexOf("krt_")===0&&k!=="krt_life_token"&&typeof payload.data[k]==="string";
        });
        if(!keys.length){ backupMsg("読み込めるデータが入っていなかったよ"); return; }
        if(!confirm("今の端末の推し活データを、バックアップの内容（"+keys.length+"件）で上書きするよ。いい？")) return;
        var done=0;
        keys.forEach(function(k){ if(storeSet(k,payload.data[k])) done++; });
        backupMsg(done+"件読み込んだよ。画面を更新するね✦");
        setTimeout(function(){ location.reload(); },700);
      };
      reader.onerror=function(){ backupMsg("ファイルを読み込めなかったよ"); };
      reader.readAsText(f);
    });
  }

  // 公開前リセット：自分の共有投稿（サーバー）と、この端末の登録データを消す。
  // 固定写真・写真キャッシュ・検索キャッシュは残す（写真が変わらないように）。
  var resetMineBtn=$("resetMineBtn");
  if(resetMineBtn){
    resetMineBtn.addEventListener("click",function(){
      if(!confirm("この端末の登録（推し・グッズ・参戦ログ・家計簿・予定など）と、みんなに共有した自分の投稿を全部消すよ。固定した写真は残るよ。本当にいい？")) return;
      if(!confirm("消したら元に戻せないよ。バックアップは書き出した？ それでもリセットする？")) return;
      resetMineBtn.disabled=true;
      backupMsg("リセットしてるよ…");
      fetch("/api/reset-mine",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:lifeToken()})})
        .then(function(r){ return r.json(); })
        .then(function(res){
          if(!res||!res.ok) throw new Error("reset failed");
          var keep=function(k){
            return k.indexOf("krt_photo_")===0
              || k.indexOf("krt_imgsearch_v2")===0
              || k==="krt_jungkook_member_banned_keys";
          };
          var keys=[];
          try{
            for(var i=0;i<localStorage.length;i++){
              var k=localStorage.key(i);
              if(k&&k.indexOf("krt_")===0&&!keep(k)) keys.push(k);
            }
          }catch(e){}
          keys.forEach(function(k){ try{ localStorage.removeItem(k); }catch(e){} });
          backupMsg("リセットしたよ（共有投稿"+(res.removed||0)+"件・この端末"+keys.length+"件）。画面を更新するね✦");
          setTimeout(function(){ location.reload(); },900);
        })
        .catch(function(){
          resetMineBtn.disabled=false;
          backupMsg("リセットできなかったよ。通信を確認してもう一度押してね（データは消してないよ）");
        });
    });
  }

  // 空・壊れた画像は文字/記号プレースホルダーにせず、推しの写真で埋める
  // （人物枠は写真割り当て・救済検索側で処理する）
  function isFixedPhotoImg(img){
    return img.hasAttribute("data-arch-img") || img.hasAttribute("data-strip-img")
      || img.id === "profAvatar" || img.id === "oshiImg"
      || img.id === "collageImg" || img.id === "idImg"
      ||!!img.closest(".member,.photo-strip,.idcard,.collage,.cover,.cover-wrap,#oshiSwitch,.oshi-hero,.artist-result");
  }
  function applyPlaceholder(img){
    if(!img||img.tagName!=="IMG"||isFixedPhotoImg(img)) return;
    var src=img.getAttribute("src");
    if(src&&src.indexOf("data:image/svg")!==0&&img.complete&&img.naturalWidth>0) return;
    var cur=(typeof currentOshi==="function")?currentOshi():null;
    var fb="";
    if(cur&&hiRes(cur.picture)&&!photoInUse(cur.picture,img)) fb=hiRes(cur.picture);
    if(!fb){
      var tkP=cur?themeFor(cur.name):"";
      var soloP=(cur&&typeof soloMemberFor==="function")?soloMemberFor(cur.name,tkP):"";
      fb=fallbackPhotoFor(tkP,[src||""],img,soloP);
    }
    if(!fb||src===fb||!paintPhotoDirect(img,fb)){
      if(src&&src.indexOf("data:image/svg")===0){ releasePhoto(img); img.removeAttribute("src"); }
      return;
    }
    img.classList.remove("img-placeholder");
  }
  function scanPlaceholders(root){
    Array.prototype.forEach.call((root||document).querySelectorAll("img"),function(img){
      var src=img.getAttribute("src");
      if(!src||src.indexOf("data:image/svg")===0) applyPlaceholder(img);
    });
  }
  document.addEventListener("error",function(ev){
    if(ev.target&&ev.target.tagName==="IMG") applyPlaceholder(ev.target);
  },true);
  if(window.MutationObserver){
    new MutationObserver(function(muts){
      muts.forEach(function(m){
        if(m.type==="attributes"&&m.target.tagName==="IMG"){
          var src=m.target.getAttribute("src");
          if(!src||src.indexOf("data:image/svg")===0) applyPlaceholder(m.target);
        }else if(m.addedNodes){
          Array.prototype.forEach.call(m.addedNodes,function(n){
            if(n.nodeType!==1) return;
            if(n.tagName==="IMG"&&!n.getAttribute("src")) applyPlaceholder(n);
            else if(n.querySelectorAll) scanPlaceholders(n);
          });
        }
      });
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
  }
  scanPlaceholders(document);

  // 空枠ウォッチドッグ: 検索待ち・読込失敗・救済の詰まりで写真が出ていない
  // 固定枠を定期的に拾い、救済検索で必ず写真にする（固定写真・重複禁止は維持）。
  setInterval(function(){
    try {
      var cur = (typeof currentOshi === "function") ? currentOshi() : null;
      if(!cur) return;
      var coverEl = $("coverImg");
      if(coverEl){
        var coverBg = coverEl.style.backgroundImage || "";
        // BTS固定背景が消えていたら同じ固定写真を出し直すだけ（差し替えなし）
        if(!coverBg && btsFrozenUrlOf(coverEl)){
          setCoverWhenReady(btsFrozenUrlOf(coverEl), homePhotoSeq,
            coverEl.__personName || cur.name, coverEl.__personTheme || themeFor(cur.name),
            null, null);
        } else if(!btsFrozenUrlOf(coverEl)){
        var coverOk = coverBg && coverEl.__coverOkUrl
          && coverBg.indexOf(coverEl.__coverOkUrl) !== -1;
        if(!coverBg || !coverOk){
          // 背景が設定されていても読込が止まっていれば空に見える。
          // 同じ背景のまま一定時間たったら救済し直す（連打はしない）。
          if(coverEl.__coverWatchBg !== coverBg){
            coverEl.__coverWatchBg = coverBg;
            coverEl.__coverWatchAt = Date.now();
          } else if(Date.now() - (coverEl.__coverWatchAt || 0)
              > (coverBg ? 18000 : 6000)){
            coverEl.__coverWatchAt = Date.now();
            var pic = coverEl.__artistPicUrl || hiRes(cur.picture);
            setCoverWhenReady(pic || "", homePhotoSeq,
              coverEl.__personName || cur.name, coverEl.__personTheme || themeFor(cur.name),
              null, null);
          }
        }
        }
      }
      var imgs = document.querySelectorAll(
        "[data-arch-img],[data-strip-img],#collageImg,#idImg,#profAvatar,#oshiImg,.member img,#oshiSwitch img,.album-item img");
      Array.prototype.forEach.call(imgs, function(img){
        if(!img.isConnected || (!img.__personTheme && !img.__personName)) return;
        if(btsFrozenUrlOf(img)){
          // BTS固定は別写真に変えない。空なら同じ固定写真を出し直すだけ
          if(!img.getAttribute("src")) paintPhotoDirect(img, btsFrozenUrlOf(img));
          return;
        }
        // 推しページ写真・アルバムは表示中・今の推しの時だけ救済する
        // （ホーム表示中に写真を掴んで固定枠を弾かない）。
        if(img.id === "oshiImg" || (img.closest && img.closest(".album-item"))){
          var oshiScreen = $("oshiScreen");
          if(!oshiScreen || oshiScreen.classList.contains("hidden")) return;
          if(img.__personName && img.__personName !== cur.name) return;
        }
        var src = img.getAttribute("src");
        var broken = src && img.complete && !img.naturalWidth;
        if(src && !broken && img.complete){ img.__watchSrc = ""; return; }
        if(src && !broken){
          // 読込中のまま止まった画像も空枠。同じsrcで長く待ったら救済する
          // （アーカイブ下部は低優先読込なので長めに待つ）。
          if(img.__watchSrc !== src){
            img.__watchSrc = src;
            img.__watchAt = Date.now();
            return;
          }
          var waitLimit = img.hasAttribute("data-arch-img") ? 30000 : 18000;
          if(Date.now() - (img.__watchAt || 0) < waitLimit) return;
          broken = true;
        }
        if(img.__rescuing && Date.now() - (img.__rescueStartedAt || 0) < 20000) return;
        // 再試行を使い切った枠も、間隔を空ければ救済を再開する（空枠で終わらせない）
        if((img.__rescueAttempts || 0) >= 4
          && Date.now() - (img.__rescueStartedAt || 0) < 60000) return;
        img.__rescueAttempts = 0;
        rescuePhotoImg(img, homePhotoSeq, img.__personName || img.alt || "",
          img.__personTheme, src ? [src] : []);
      });
    } catch(e){}
  }, 6000);

  saveOshi();
  preloadOshiPhotos();
  showHomeTab("home");
})();
</script>
</body>
</html>
`;
