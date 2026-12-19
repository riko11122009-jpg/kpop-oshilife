// K-POP OSHI LIFE フロントエンド（単一ページ、推し活特化）
export const PAGE_HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>K-POP OSHI LIFE | 推し活ぜんぶ入り</title>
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
  .cover-img{height:210px;border-radius:28px 28px 0 0;overflow:hidden;transform:scale(1.03) rotate(.4deg);background:linear-gradient(130deg,#fde7f1,#e8e4f5 55%,#d8f3fb);background-size:cover;background-position:center 28%;position:relative}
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

</style>
</head>
<body>
<div class="wrap">
  <div class="topbar"><span>☰&nbsp; OSHI SOCIETY</span><span class="tb-icons">♡ 🔔</span></div>
  <div class="gradbar"><span class="datepill" id="todayPill">TODAY</span><span class="gb-title">HELLO OSHI, I'M HERE</span></div>

  <div class="cover">
    <div class="cover-img" id="coverImg">
      <span class="cover-sticker cs1">cherish oshi ♡</span>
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
          <div class="prof-flowers">✿ ✿ ✿ ✿ ✿</div>
        </div>
      </div>
      <div class="prof-actions">
        <button type="button" class="pa-main" id="heroOshiBtn">＋ 推しを登録</button>
        <button type="button" class="pa-sub" data-go="life:compat">✎ 相性診断</button>
      </div>
    </div>
  </div>

  <div class="poster-title"><span class="pt-star">★</span>OSHI LIFE!<span class="pt-star">♡</span></div>
  <div class="poster-sub">you're beary special ♡ 推しとの毎日を、もっと楽しく</div>

  <div class="home-tabs" id="homeTabs">
    <button type="button" class="home-tab on" id="tabHome">ホーム</button>
    <button type="button" class="home-tab" id="tabOshi">✦ 推しページ</button>
    <button type="button" class="home-tab" id="tabLife">✦ 推し活</button>
  </div>

  <section id="homeScreen">
    <div class="sheet">
      <span class="deco" style="right:2px;top:-26px;font-size:34px;color:#ff8fb8;transform:rotate(14deg)">🎀</span><div class="sheet-head"><span class="dots">●●</span><span>INTRO</span><span class="sp"></span><span class="hearts">♡ ✿</span></div>
      <div class="intro-grid">
        <div class="intro-card">
          <span class="star">★</span>
          <h3>Intro</h3>
          <div class="intro-line" id="introBody">推しを登録すると、ここにあなたの推し情報が表示されるよ ♡</div>
          <button type="button" class="archive-pill" data-go="oshi">layout's archives ♡</button>
        </div>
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

    <div class="sheet">
      <span class="deco" style="left:-4px;top:-24px;font-size:30px;color:#ffe08a;text-shadow:2px 2px 0 #2b2430;transform:rotate(-14deg)">★</span><span class="bubble" style="position:absolute;right:10px;top:-14px;z-index:6;transform:rotate(4deg)">archive ♡</span><div class="sheet-head"><span class="dots">●●</span><span>OSHI ARCHIVE</span><span class="sp"></span><span class="hearts">♡ 💬 🔖</span></div>
      <div class="arch-grid" id="archGrid">
        <button type="button" class="arch wide" data-go="oshi"><span class="ph"><img data-arch-img alt=""><span class="tag">PROFILE</span><span class="heart">♡</span></span><b>推しページ</b><small>人気曲・アルバム・MV・スケジュール</small></button>
        <button type="button" class="arch" data-go="life:compat"><span class="ph"><img data-arch-img alt=""><span class="tag">DIAGNOSIS</span><span class="heart">♡</span></span><b>推し相性診断</b><small>結果はシェアできるよ</small></button>
        <button type="button" class="arch" data-go="life:trade"><span class="ph"><img data-arch-img alt=""><span class="tag">TRADE</span><span class="heart">♡</span></span><b>トレカ交換</b><small>譲・求を掲示板で</small></button>
        <button type="button" class="arch" data-go="life:gacha"><span class="ph"><img data-arch-img alt=""><span class="tag">SONG</span><span class="heart">♡</span></span><b>今日の推し曲</b><small>曲ガチャで運命の1曲</small></button>
        <button type="button" class="arch" data-go="life:count"><span class="ph"><img data-arch-img alt=""><span class="tag">BIRTHDAY</span><span class="heart">♡</span></span><b>カウントダウン</b><small>誕生日まであと何日</small></button>
        <button type="button" class="arch" data-go="life:checkin"><span class="ph"><img data-arch-img alt=""><span class="tag">LIVE</span><span class="heart">♡</span></span><b>現場チェックイン</b><small>同じ公演の人を探そう</small></button>
        <button type="button" class="arch" data-go="life:cal"><span class="ph"><img data-arch-img alt=""><span class="tag">CALENDAR</span><span class="heart">♡</span></span><b>推し活カレンダー</b><small>誕生日と自分の予定</small></button>
        <button type="button" class="arch" data-go="life:goods"><span class="ph"><img data-arch-img alt=""><span class="tag">GOODS</span><span class="heart">♡</span></span><b>欲しいもの</b><small>グッズリスト管理</small></button>
        <button type="button" class="arch" data-go="life:vote"><span class="ph"><img data-arch-img alt=""><span class="tag">VOTE</span><span class="heart">♡</span></span><b>投票ランキング</b><small>今週のお題に投票</small></button>
        <button type="button" class="arch" data-go="life:qbox"><span class="ph"><img data-arch-img alt=""><span class="tag">QUESTION</span><span class="heart">♡</span></span><b>匿名質問箱</b><small>同担に聞いてみよう</small></button>
        <button type="button" class="arch" data-go="life:korean"><span class="ph"><img data-arch-img alt=""><span class="tag">KOREAN</span><span class="heart">♡</span></span><b>韓国語フレーズ</b><small>現場・サイン会の一言</small></button>
        <button type="button" class="arch" data-go="life:ticket"><span class="ph"><img data-arch-img alt=""><span class="tag">TICKET</span><span class="heart">♡</span></span><b>当落報告</b><small>公演ごとの当選率</small></button>
      </div>
    </div>
    <div class="note" style="margin-top:18px">投稿は16歳以上のみ。個人情報（連絡先・SNS ID等）の交換は禁止です。</div>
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
          <input id="mvQuery" type="text" maxlength="40" placeholder="MVを検索（例：Dynamite）" autocomplete="off" style="flex:1">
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
      <input id="artistQuery" type="text" maxlength="40" placeholder="例：BTS / ジョングク / aespa" autocomplete="off" style="flex:1">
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
    <div class="note">投稿は16歳以上のみ。個人情報（連絡先・SNS ID等）の交換は禁止です。連絡はサイト内で完結させてください。</div>
  </section>

  <footer>
    ファンメイドの非公式サイトです。各アーティスト・所属事務所とは関係ありません。<br>
    公式ロゴ・公式画像は使用していません。
  </footer>
</div>

<!-- 音楽検索モーダル -->
<div id="musicModal" class="modal-back hidden">
  <div class="modal">
    <h2>♪ 曲を検索</h2>
    <p>曲名やアーティスト名で探して、30秒プレビューを聴けます。</p>
    <div class="music-search-row">
      <input id="musicQuery" type="text" maxlength="80" placeholder="例：Dynamite / aespa" autocomplete="off">
      <button id="musicSearchBtn" type="button">検索</button>
    </div>
    <div class="music-results" id="musicResults"></div>
    <div class="music-note">「前半」はプレビューの先頭から、「後半」は15秒地点から再生します。<br>プレビュー音源：Deezer の30秒試聴</div>
    <div class="music-note">MVや未配信の曲はYouTubeで検索できます</div>
    <div class="yt-row">
      <input id="ytQuery" type="text" maxlength="80" placeholder="例：aespa Whiplash MV" autocomplete="off">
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
  function storeSet(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
  var audio = new Audio();
  audio.preload = "none";
  var playingKey = "";
  var playingBtn = null;
  function $(id){ return document.getElementById(id); }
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
  var oshiCurrentId = oshiMainId || (oshiList[0] ? String(oshiList[0].id) : "");
  function saveOshi(){
    storeSet("krt_oshi_list", JSON.stringify(oshiList));
    storeSet("krt_oshi_main", oshiMainId);
  }
  function currentOshi(){
    for(var i=0;i<oshiList.length;i++) if(String(oshiList[i].id)===String(oshiCurrentId)) return oshiList[i];
    return oshiList[0] || null;
  }
  function renderOshiSwitch(){
    var box = $("oshiSwitch"); box.innerHTML = "";
    var sorted = oshiList.slice().sort(function(a,b){
      return (String(b.id)===String(oshiMainId)?1:0) - (String(a.id)===String(oshiMainId)?1:0);
    });
    sorted.forEach(function(a){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "oshi-sw" + (String(a.id)===String(oshiMainId) ? " main" : "");
      var img = document.createElement("img"); img.src = a.picture || ""; img.alt = "";
      btn.appendChild(img);
      btn.appendChild(document.createTextNode(a.name));
      if(String(a.id)===String(oshiMainId)){
        var sm = document.createElement("small"); sm.textContent = "メイン推し"; btn.appendChild(sm);
      }
      btn.addEventListener("click", function(){ oshiCurrentId = String(a.id); renderOshi(); });
      box.appendChild(btn);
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
    $("oshiImg").src = a.picture || "";
    $("oshiName").textContent = a.name;
    $("oshiMeta").textContent = String(a.id)===String(oshiMainId) ? "メイン推し" : "登録中の推し";
    $("oshiMainBtn").style.display = String(a.id)===String(oshiMainId) ? "none" : "";
    ["oshiSecTracks","oshiSecAlbums","oshiSecMvs","oshiSecSchedule","oshiSecLinks","oshiSecPoll"].forEach(function(id){ $(id).classList.add("hidden"); });
    var seq = ++oshiSeq;
    $("oshiTracks").innerHTML = ""; $("oshiAlbums").innerHTML = ""; $("oshiMvs").innerHTML = "";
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
          var img = document.createElement("img"); img.src = al.cover || ""; img.alt = "";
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
        ["2026-12-19・20・22", "シンガポール・ナショナル・スタジアム"],
        ["2026-12-26・27・29", "ジャカルタ・ゲロラ・ブン・カルノ主競技場"],
        ["2027-02-12・13", "メルボルン・マーベル・スタジアム"],
        ["2027-02-20・21", "シドニー・アコー・スタジアム"],
        ["2027-03-04・06・07", "香港・カイタック・スタジアム"],
        ["2027-03-13・14", "ブラカン・フィリピン・スポーツ・スタジアム"]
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
    var box = $("artistResults"); box.innerHTML = "検索中…";
    fetch("/api/artistsearch?q=" + encodeURIComponent(q), { headers: { "Accept": "application/json" } })
      .then(function(res){ return res.ok ? res.json() : fetch("/api/artistsearch?q=" + encodeURIComponent(q)).then(function(r2){ return r2.ok ? r2.json() : null; }); })
      .then(function(data){
        box.innerHTML = "";
        var results = data && data.results ? data.results : [];
        if(!results.length){ box.textContent = "見つかりませんでした。英語名でも試してみてね。"; return; }
        results.forEach(function(r){
          var btn = document.createElement("button"); btn.type = "button"; btn.className = "artist-result";
          var img = document.createElement("img"); img.src = r.picture || ""; img.alt = "";
          btn.appendChild(img); btn.appendChild(document.createTextNode(r.name));
          btn.addEventListener("click", function(){
            var exists = oshiList.some(function(x){ return String(x.id)===String(r.id); });
            if(!exists) oshiList.push({ id:r.id, name:r.name, picture:r.picture });
            if(!oshiMainId) oshiMainId = String(r.id);
            oshiCurrentId = String(r.id);
            saveOshi(); box.innerHTML = ""; $("artistQuery").value = "";
            renderOshi();
          });
          box.appendChild(btn);
        });
      }).catch(function(){ box.textContent = "検索できませんでした。"; });
  }
  $("artistSearchBtn").addEventListener("click", searchArtist);
  $("artistQuery").addEventListener("keydown", function(e){ if(e.key === "Enter") searchArtist(); });
  $("oshiMainBtn").addEventListener("click", function(){
    var a = currentOshi(); if(!a) return;
    oshiMainId = String(a.id); saveOshi(); renderOshi();
  });
  $("oshiRemoveBtn").addEventListener("click", function(){
    var a = currentOshi(); if(!a) return;
    oshiList = oshiList.filter(function(x){ return String(x.id)!==String(a.id); });
    if(String(oshiMainId)===String(a.id)) oshiMainId = oshiList[0] ? String(oshiList[0].id) : "";
    oshiCurrentId = oshiMainId;
    saveOshi(); renderOshi();
  });

  function renderHome(){
    var now = new Date();
    var months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
    $("todayPill").textContent = months[now.getMonth()] + ", " + now.getDate() + "TH";
    var main = null;
    for(var i=0;i<oshiList.length;i++) if(String(oshiList[i].id)===String(oshiMainId)) main = oshiList[i];
    if(!main) main = oshiList[0] || null;
    if(main){
      $("profName").textContent = main.name + " .";
      $("profHandle").textContent = "(my oshi)";
      $("profSub").textContent = "メイン推し ♡ 登録中 " + oshiList.length + "組";
      if(main.picture){
        $("profAvatar").src = main.picture;
        $("idImg").src = main.picture;
        $("coverImg").style.backgroundImage = "url(" + main.picture + ")";
      }
      $("idName").textContent = main.name;
      $("idSub").textContent = "OSHI LIFE 会員証 ✦";
      $("introBody").innerHTML = "メイン推しは <b></b> ♡<br>登録中の推し " + oshiList.length + "組<br>推しページで人気曲・MVをチェック";
      $("introBody").querySelector("b").textContent = main.name;
    }
    if(typeof BIRTHDAYS !== "undefined" && typeof daysUntil === "function"){
      var soon = BIRTHDAYS.map(function(b){ return {name:b[0],left:daysUntil(b[1],b[2]),m:b[1],d:b[2]}; })
        .sort(function(a,b){ return a.left-b.left; }).slice(0,3);
      $("noteBody").innerHTML = soon.map(function(b){
        return "♡ " + b.name + "（" + b.m + "/" + b.d + "）まで <b>あと" + b.left + "日</b>";
      }).join("<br>");
    }
    var imgs = document.querySelectorAll("[data-arch-img]");
    var pool = oshiList.map(function(a){ return a.picture; }).filter(Boolean);
    function fill(list){
      if(!list.length) return;
      for(var j=0;j<imgs.length;j++) imgs[j].src = list[j % list.length];
    }
    fill(pool);
    if(main){
      fetch("/api/artist?id=" + encodeURIComponent(main.id), { headers: { "Accept": "application/json" } })
        .then(function(res){ return res.ok ? res.json() : null; })
        .then(function(data){
          if(!data) return;
          var covers = (data.albums || []).map(function(al){ return al.cover; }).filter(Boolean);
          var jackets = (data.tracks || []).map(function(t){ return t.artworkUrl100; }).filter(Boolean);
          fill(covers.concat(jackets).concat(pool));
        }).catch(function(){});
    }
  }
  function showHomeTab(tab){
    $("tabHome").classList.toggle("on", tab==="home");
    $("tabOshi").classList.toggle("on", tab==="oshi");
    $("tabLife").classList.toggle("on", tab==="life");
    $("homeScreen").classList.toggle("hidden", tab!=="home");
    $("oshiScreen").classList.toggle("hidden", tab!=="oshi");
    $("lifeScreen").classList.toggle("hidden", tab!=="life");
    if(tab==="home") renderHome();
    else if(tab==="oshi") renderOshi();
    else if(tab==="life" && !lifeCur) openLife("compat");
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
  var LIFE_MENU=[["compat","✦","推し相性診断"],["count","✦","カウントダウン"],["trade","✦","トレカ交換"],["gacha","♪","今日の推し曲"],["checkin","✦","現場チェックイン"],["cal","✦","推し活カレンダー"],["goods","✦","欲しいもの"],["vote","✦","投票ランキング"],["qbox","✦","匿名質問箱"],["korean","✦","韓国語フレーズ"],["ticket","✦","当落報告"]];
  var lifeCur="";
  LIFE_MENU.forEach(function(m){
    var b=document.createElement("button"); b.type="button"; b.className="life-btn"; b.setAttribute("data-life",m[0]);
    b.innerHTML="<span class='ic'>"+m[1]+"</span>"+m[2];
    b.addEventListener("click",function(){ openLife(m[0]); });
    $("lifeMenu").appendChild(b);
  });
  function openLife(key){
    lifeCur=key;
    Array.prototype.forEach.call(document.querySelectorAll("[data-life]"),function(b){ b.classList.toggle("on",b.getAttribute("data-life")===key); });
    ({compat:lifeCompat,count:lifeCount,trade:lifeTrade,gacha:lifeGacha,checkin:lifeCheckin,cal:lifeCal,goods:lifeGoods,vote:lifeVote,qbox:lifeQbox,korean:lifeKorean,ticket:lifeTicket}[key]||function(){})();
  }
  function lifeTitle(t,sub){ return "<div class='oshi-sec-title'>"+t+"</div>"+(sub?"<div class='life-meta' style='margin-bottom:10px'>"+sub+"</div>":""); }

  // 1. 相性診断
  var COMPAT_Q=[["推しの曲、聴くのは？",["朝の支度中","夜にじっくり","移動中ずっと"]],["現場に行くなら？",["全力で叫ぶ","静かに見守る","友達と参戦"]],["グッズの買い方は？",["推しだけ厳選","メンバー全員","ランダム勝負"]],["推しの好きなところは？",["歌声・パフォーマンス","笑顔・性格","ビジュアル"]],["休日の過ごし方は？",["推しの動画三昧","カフェ巡り","家でゴロゴロ"]]];
  function lifeCompat(){
    var ans=[],i=0;
    function draw(){
      if(i>=COMPAT_Q.length){ result(); return; }
      var q=COMPAT_Q[i];
      $("lifeBody").innerHTML=lifeTitle("推し相性診断","質問 "+(i+1)+" / "+COMPAT_Q.length)+"<div class='life-item'><b>"+esc(q[0])+"</b></div>"+q[1].map(function(c,j){return "<button type='button' class='btn btn-sub' data-ca='"+j+"' style='margin-top:8px'>"+esc(c)+"</button>";}).join("");
      Array.prototype.forEach.call(document.querySelectorAll("[data-ca]"),function(b){ b.addEventListener("click",function(){ ans.push(+b.getAttribute("data-ca")); i++; draw(); }); });
    }
    function result(){
      var seed=ans.reduce(function(a,v,j){return a+v*(j+3)*17;},0);
      var pct=72+(seed%28);
      var types=["運命の同担タイプ","沼落ち確定タイプ","推しと以心伝心タイプ","現場で輝くタイプ","推し活職人タイプ"];
      var type=types[seed%types.length];
      var oshiName=($("oshi").value||"推し").trim()||"推し";
      var text="私と"+oshiName+"の相性は"+pct+"%！「"+type+"」でした ✦ #Kポップ推し活診断";
      $("lifeBody").innerHTML=lifeTitle("診断結果","")+"<div class='life-big'>"+pct+"%</div><div style='text-align:center;font-weight:800;margin:6px 0'>"+esc(type)+"</div><div class='life-meta' style='text-align:center'>"+esc(oshiName)+"との相性</div><button type='button' class='btn' id='compatCopy'>結果をコピー</button><a class='btn btn-sub' style='text-align:center;text-decoration:none' target='_blank' rel='noopener' href='https://twitter.com/intent/tweet?text="+encodeURIComponent(text)+"'>Xでシェア</a><button type='button' class='btn btn-sub' id='compatAgain'>もう一回</button>";
      $("compatCopy").addEventListener("click",function(){ if(navigator.clipboard) navigator.clipboard.writeText(text); $("compatCopy").textContent="コピーしたよ ✦"; });
      $("compatAgain").addEventListener("click",lifeCompat);
    }
    draw();
  }

  // 2. カウントダウン（誕生日・デビュー記念日）
  var BIRTHDAYS=[["BTS RM",9,12],["BTS JIN",12,4],["BTS SUGA",3,9],["BTS J-HOPE",2,18],["BTS JIMIN",10,13],["BTS V",12,30],["BTS JUNGKOOK",9,1],["BTS デビュー記念日",6,13],["SEVENTEEN S.COUPS",8,8],["SEVENTEEN JEONGHAN",10,4],["SEVENTEEN JOSHUA",12,30],["SEVENTEEN JUN",6,10],["SEVENTEEN HOSHI",6,15],["SEVENTEEN WONWOO",7,17],["SEVENTEEN WOOZI",11,22],["SEVENTEEN THE 8",11,7],["SEVENTEEN MINGYU",4,6],["SEVENTEEN DK",2,18],["SEVENTEEN SEUNGKWAN",1,16],["SEVENTEEN VERNON",2,18],["SEVENTEEN DINO",2,11],["Stray Kids Bang Chan",10,3],["Stray Kids Lee Know",10,25],["Stray Kids Changbin",8,11],["Stray Kids Hyunjin",3,20],["Stray Kids HAN",9,14],["Stray Kids Felix",9,15],["Stray Kids Seungmin",9,22],["Stray Kids I.N",2,8],["TWICE NAYEON",9,22],["TWICE JEONGYEON",11,1],["TWICE MOMO",11,9],["TWICE SANA",12,29],["TWICE JIHYO",2,1],["TWICE MINA",3,24],["TWICE DAHYUN",5,28],["TWICE CHAEYOUNG",4,23],["TWICE TZUYU",6,14],["BLACKPINK JISOO",1,3],["BLACKPINK JENNIE",1,16],["BLACKPINK ROSÉ",2,11],["BLACKPINK LISA",3,27],["aespa KARINA",4,11],["aespa GISELLE",10,30],["aespa WINTER",1,1],["aespa NINGNING",10,23],["IVE YUJIN",9,1],["IVE GAEUL",9,24],["IVE REI",2,3],["IVE WONYOUNG",8,31],["IVE LIZ",11,21],["IVE LEESEO",2,21],["ENHYPEN JUNGWON",2,9],["ENHYPEN HEESEUNG",10,15],["ENHYPEN JAY",4,20],["ENHYPEN JAKE",11,15],["ENHYPEN SUNGHOON",12,8],["ENHYPEN SUNOO",6,24],["ENHYPEN NI-KI",12,9],["TXT YEONJUN",9,13],["TXT SOOBIN",12,5],["TXT BEOMGYU",3,13],["TXT TAEHYUN",2,5],["TXT HUENINGKAI",8,14]];
  function daysUntil(m,d){ var now=new Date(); var t=new Date(now.getFullYear(),m-1,d); var today=new Date(now.getFullYear(),now.getMonth(),now.getDate()); if(t<today) t=new Date(now.getFullYear()+1,m-1,d); return Math.round((t-today)/86400000); }
  function lifeCount(){
    var list=BIRTHDAYS.map(function(b){return {name:b[0],m:b[1],d:b[2],left:daysUntil(b[1],b[2])};}).sort(function(a,b){return a.left-b.left;}).slice(0,20);
    $("lifeBody").innerHTML=lifeTitle("誕生日・記念日カウントダウン","近い順に表示しています")+list.map(function(b){
      return "<div class='life-item'><b>"+esc(b.name)+"</b> <span class='life-meta'>"+b.m+"/"+b.d+"</span><span style='float:right;font-weight:800;color:#db2777'>"+(b.left===0?"今日！ ✦":"あと"+b.left+"日")+"</span></div>";
    }).join("");
  }

  // 汎用掲示板描画
  function boardList(type,render){
    return boardGet(type).then(function(data){
      var items=data.items||[];
      if(!items.length) return "<div class='music-empty'>まだ投稿がないよ。最初の一人になろう ✦</div>";
      return items.map(function(it){
        var mine=it.mine?" <button type='button' class='life-del' data-del='"+it.id+"'>削除</button>":"";
        return "<div class='life-item'>"+render(it)+mine+"</div>";
      }).join("");
    });
  }
  function bindDel(reload){ Array.prototype.forEach.call(document.querySelectorAll("[data-del]"),function(b){ b.addEventListener("click",function(){ boardDel(b.getAttribute("data-del")).then(reload); }); }); }
  function postBtn(id,fn){ $(id).addEventListener("click",function(){ fn().then(function(r){ if(r&&r.error) alert(r.error); }); }); }

  // 3. トレカ交換
  function lifeTrade(){
    $("lifeBody").innerHTML=lifeTitle("トレカ交換掲示板","連絡先の交換は禁止。掲示板内の一言だけで完結させてね")
      +"<input id='trGroup' type='text' maxlength='30' placeholder='グループ（例：BTS）'>"
      +"<div class='life-row'><input id='trGive' type='text' maxlength='40' placeholder='譲：メンバー名'><input id='trWant' type='text' maxlength='40' placeholder='求：メンバー名'></div>"
      +"<div class='life-row'><input id='trNote' type='text' maxlength='60' placeholder='一言（任意）'></div>"
      +"<button type='button' class='btn' id='trPost'>投稿する</button><div id='trList' style='margin-top:14px'></div>";
    function load(){ boardList("trade",function(it){ return "<b>"+esc(it.group)+"</b><br>譲："+esc(it.give)+" ／ 求："+esc(it.want)+(it.note?"<br><span class='life-meta'>"+esc(it.note)+"</span>":""); }).then(function(h){ $("trList").innerHTML=h; bindDel(load); }); }
    postBtn("trPost",function(){ return boardPost("trade",{group:$("trGroup").value,give:$("trGive").value,want:$("trWant").value,note:$("trNote").value}).then(function(r){ if(!r.error) load(); return r; }); });
    load();
  }

  // 4. 今日の推し曲ガチャ
  function lifeGacha(){
    $("lifeBody").innerHTML=lifeTitle("今日の推し曲ガチャ","登録中の推し、またはランダムなグループの曲が出るよ")
      +"<button type='button' class='btn' id='gachaBtn'>ガチャを回す ✦</button><div id='gachaOut' style='margin-top:14px'></div>";
    $("gachaBtn").addEventListener("click",function(){
      var groups=["BTS","SEVENTEEN","Stray Kids","TWICE","BLACKPINK","aespa","IVE","ENHYPEN","TXT","NewJeans","LE SSERAFIM","(G)I-DLE","ITZY","ATEEZ","NCT 127","EXO"];
      var cur=currentOshi(); var term=(cur?cur.name:"")||groups[Math.floor(Math.random()*groups.length)];
      $("gachaOut").innerHTML="<div class='music-empty'>選曲中…</div>";
      fetch("/api/music?term="+encodeURIComponent(term)).then(function(r){return r.json();}).then(function(d){
        var rs=(d.results||[]).filter(function(x){return x.previewUrl;});
        if(!rs.length){ $("gachaOut").innerHTML="<div class='music-empty'>曲が見つからなかったよ。もう一回回してみて</div>"; return; }
        var t=rs[Math.floor(Math.random()*Math.min(rs.length,15))];
        $("gachaOut").innerHTML="<div class='life-item' style='text-align:center'>"+(t.artworkUrl100?"<img src='"+esc(t.artworkUrl100)+"' style='width:120px;height:120px;border-radius:18px;object-fit:cover'>":"")+"<div style='font-weight:800;margin-top:8px'>"+esc(t.trackName)+"</div><div class='life-meta'>"+esc(t.artistName)+"</div><audio controls src='"+esc(t.previewUrl)+"' style='width:100%;margin-top:10px'></audio></div>";
      }).catch(function(){ $("gachaOut").innerHTML="<div class='music-empty'>読み込めなかったよ</div>"; });
    });
  }

  // 5. 現場チェックイン
  function lifeCheckin(){
    $("lifeBody").innerHTML=lifeTitle("現場参戦チェックイン","同じ公演に行く人を探そう")
      +"<input id='ciShow' type='text' maxlength='50' placeholder='公演名（例：BTS WORLD TOUR 東京）'>"
      +"<div class='life-row'><input id='ciDate' type='text' maxlength='20' placeholder='日付（例：12/20）'><input id='ciPlace' type='text' maxlength='40' placeholder='会場'></div>"
      +"<button type='button' class='btn' id='ciPost'>チェックイン</button><div id='ciList' style='margin-top:14px'></div>";
    function load(){ boardList("checkin",function(it){ return "<b>"+esc(it.show)+"</b><br><span class='life-meta'>"+esc(it.date)+" ／ "+esc(it.place)+"</span>"; }).then(function(h){ $("ciList").innerHTML=h; bindDel(load); }); }
    postBtn("ciPost",function(){ return boardPost("checkin",{show:$("ciShow").value,date:$("ciDate").value,place:$("ciPlace").value}).then(function(r){ if(!r.error) load(); return r; }); });
    load();
  }

  // 6. カレンダー
  function lifeCal(){
    var mine=[]; try{ mine=JSON.parse(storeGet("krt_cal")||"[]"); }catch(e){}
    var soon=BIRTHDAYS.map(function(b){return {name:b[0]+" 誕生日",left:daysUntil(b[1],b[2]),m:b[1],d:b[2]};}).filter(function(b){return b.left<=31;}).sort(function(a,b){return a.left-b.left;});
    $("lifeBody").innerHTML=lifeTitle("推し活カレンダー","今月〜来月の誕生日と、自分の予定")
      +soon.map(function(b){return "<div class='life-item'>✦ <b>"+esc(b.name)+"</b> <span class='life-meta'>"+b.m+"/"+b.d+"（あと"+b.left+"日）</span></div>";}).join("")
      +"<div class='oshi-sec-title'>自分の予定</div>"
      +mine.map(function(s,i){return "<div class='life-item'><b>"+esc(s.title)+"</b> <span class='life-meta'>"+esc(s.date)+"</span> <button type='button' class='life-del' data-caldel='"+i+"'>削除</button></div>";}).join("")
      +"<div class='life-row'><input id='calDate' type='text' maxlength='20' placeholder='日付'><input id='calTitle' type='text' maxlength='50' placeholder='予定（例：カムバ日）'></div>"
      +"<button type='button' class='btn' id='calAdd'>予定を追加</button>";
    $("calAdd").addEventListener("click",function(){ if(!$("calTitle").value.trim())return; mine.push({date:$("calDate").value,title:$("calTitle").value}); storeSet("krt_cal",JSON.stringify(mine)); lifeCal(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-caldel]"),function(b){ b.addEventListener("click",function(){ mine.splice(+b.getAttribute("data-caldel"),1); storeSet("krt_cal",JSON.stringify(mine)); lifeCal(); }); });
  }

  // 7. 欲しいものリスト
  function lifeGoods(){
    var items=[]; try{ items=JSON.parse(storeGet("krt_goods")||"[]"); }catch(e){}
    $("lifeBody").innerHTML=lifeTitle("グッズ欲しいものリスト","この端末に保存されます")
      +items.map(function(g,i){return "<div class='life-item'><label style='margin:0;display:flex;gap:8px;align-items:center;font-size:14px;color:var(--ink)'><input type='checkbox' data-gdone='"+i+"' "+(g.done?"checked":"")+" style='width:18px;height:18px;accent-color:#ec4899'><span style='"+(g.done?"text-decoration:line-through;color:var(--muted)":"")+"'>"+esc(g.name)+"</span></label> <button type='button' class='life-del' data-gdel='"+i+"'>削除</button></div>";}).join("")
      +"<div class='life-row'><input id='goodsName' type='text' maxlength='60' placeholder='例：推しのトレカ（○○ver）'></div>"
      +"<button type='button' class='btn' id='goodsAdd'>追加</button>";
    $("goodsAdd").addEventListener("click",function(){ if(!$("goodsName").value.trim())return; items.push({name:$("goodsName").value,done:false}); storeSet("krt_goods",JSON.stringify(items)); lifeGoods(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-gdone]"),function(c){ c.addEventListener("change",function(){ items[+c.getAttribute("data-gdone")].done=c.checked; storeSet("krt_goods",JSON.stringify(items)); lifeGoods(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-gdel]"),function(b){ b.addEventListener("click",function(){ items.splice(+b.getAttribute("data-gdel"),1); storeSet("krt_goods",JSON.stringify(items)); lifeGoods(); }); });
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

  showHomeTab("home");
})();
</script>
</body>
</html>
`;
