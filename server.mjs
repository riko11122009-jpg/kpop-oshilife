// K-POP OSHI LIFE - 推し活特化（単一プロセス・メモリ内状態）
import http from "node:http";
import { PAGE_HTML } from "./page.js";

const PORT = process.env.PORT || 3000;

const GROUP_ALIASES = [
  ["bts", ["bts", "バンタン", "防弾少年団", "방탄소년단", "bangtan"]],
  ["seventeen", ["seventeen", "セブチ", "세븐틴", "svt"]],
  ["straykids", ["straykids", "スキズ", "스트레이키즈", "skz"]],
  ["txt", ["txt", "トゥバ", "tomorrowxtogether", "투모로우바이투게더"]],
  ["enhypen", ["enhypen", "エナプ", "엔하이픈"]],
  ["ateez", ["ateez", "アチズ", "에이티즈"]],
  ["nct", ["nct", "엔시티", "イリチル", "nct127", "nctdream", "ドリム", "wayv", "威神v"]],
  ["exo", ["exo", "엑소"]],
  ["shinee", ["shinee", "シャイニー", "샤이니"]],
  ["superjunior", ["superjunior", "スジュ", "슈퍼주니어", "sj"]],
  ["twice", ["twice", "トゥワイス", "트와이스"]],
  ["blackpink", ["blackpink", "ブルピン", "블랙핑크"]],
  ["aespa", ["aespa", "エスパ", "에스파"]],
  ["ive", ["ive", "アイヴ", "아이브"]],
  ["newjeans", ["newjeans", "ニュジ", "뉴진스", "njz"]],
  ["lesserafim", ["lesserafim", "ルセラ", "르세라핌"]],
  ["gidle", ["gidle", "アイドゥル", "여자아이들", "idle"]],
  ["itzy", ["itzy", "イッチ", "있지"]],
  ["redvelvet", ["redvelvet", "レドベル", "레드벨벳"]],
  ["nmixx", ["nmixx", "エンミックス", "엔믹스"]],
  ["babymonster", ["babymonster", "ベビモン", "베이비몬스터"]],
  ["illit", ["illit", "アイリット", "아일릿"]],
  ["treasure", ["treasure", "トレジャー", "트레저"]],
  ["theboyz", ["theboyz", "ドボイズ", "더보이즈"]],
  ["riize", ["riize", "ライズ", "라이즈"]],
  ["zerobaseone", ["zerobaseone", "ゼベワン", "zb1", "제로베이스원"]],
  ["tws", ["tws", "トゥアス", "투어스"]],
  ["boynextdoor", ["boynextdoor", "ボネクド", "보이넥스트도어", "bnd"]],
  ["astro", ["astro", "アストロ", "아스트로"]],
  ["got7", ["got7", "ガッセ", "갓세븐"]],
  ["monstax", ["monstax", "モネク", "몬스타엑스"]],
  ["day6", ["day6", "デイシックス", "데이식스"]],
  ["winner", ["winner", "ウィナー", "위너"]],
  ["ikon", ["ikon", "アイコン", "아이콘"]],
  ["bigbang", ["bigbang", "ビッベン", "빅뱅"]],
  ["girlsgen", ["少女時代", "ソシ", "소녀시대", "girlsgeneration", "snsd"]],
  ["mamamoo", ["mamamoo", "ママム", "마마무"]],
  ["stayc", ["stayc", "ステイシー", "스테이씨"]],
  ["kep1er", ["kep1er", "ケプラー", "케플러"]],
  ["fromis9", ["fromis9", "プロミ", "프로미스나인"]],
  ["p1harmony", ["p1harmony", "ピーワン", "피원하모니"]],
  ["xikers", ["xikers", "サイカース", "싸이커스"]],
  ["evnne", ["evnne", "イブン", "이븐"]],
  ["nssign", ["nssign", "エンサイン", "엔싸인"]],
  ["andteam", ["&team", "andteam", "エンティーム", "앤팀"]],
  ["nexz", ["nexz", "ネクスジ", "넥스지"]],
  ["kissoflife", ["kissoflife", "キオプ", "키스오브라이프"]],
  ["triples", ["triples", "トリプルエス", "트리플에스"]],
  ["qwer", ["qwer", "キューダブルイーアール"]],
  ["plave", ["plave", "プレイブ", "플레이브"]],
];
function canonicalGroup(oshi) {
  const norm = String(oshi || "").toLowerCase().replace(/[\s　・/]/g, "");
  if (!norm) return "";
  for (const [canonical, aliases] of GROUP_ALIASES) {
    for (const a of aliases) {
      if (norm.includes(a)) return canonical;
    }
  }
  return norm;
}

const polls = new Map(); // artist -> {votes, custom}
function containsPersonalInfo(text) {
  const t = text.replace(/[\s　]/g, "");
  if (/https?:\/\//i.test(t) || /www\./i.test(t)) return true;
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(t)) return true;
  if (/(?:\+?81|0)\d{9,10}/.test(t.replace(/-/g, ""))) return true;
  if (/(line|ライン)(id|アイディー|交換|教えて)/i.test(t)) return true;
  if (/(インスタ|instagram|twitter|x\.com|tiktok|カカオ|kakao)(id|アカウント|交換|教えて)/i.test(t)) return true;
  return false;
}
// DM取引ルーム専用フィルタ: SNS ID交換（LINE・インスタ・X・TikTok等、@ハンドル、SNSプロフィールURL）はOK。
// 住所・郵便番号・電話番号・本名・学校名・メールアドレス・SNS以外のURLは引き続きブロック。
// 公開掲示板・共有投稿などは従来どおり containsPersonalInfo でSNS IDも禁止のまま。
function containsBlockedTradeInfo(text) {
  const normalized = String(text).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/－/g, "-");
  const compact = normalized.replace(/[\s　]/g, "");
  if (/\d{3}-\d{4}/.test(normalized)) return true;
  if (/(住所|郵便番号|電話番号|携帯番号|本名|学校名|メールアドレス)/.test(compact)) return true;
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(compact)) return true;
  if (/(?:\+?81|0)\d{9,10}/.test(compact.replace(/-/g, ""))) return true;
  const snsHost = "(?:instagram\\.com|x\\.com|twitter\\.com|tiktok\\.com|line\\.me|discord\\.com|discord\\.gg|open\\.kakao\\.com)";
  const urls = normalized.match(/https?:\/\/[^\s]+|www\.[^\s]+/gi) || [];
  for (const u of urls) {
    if (!new RegExp("^https?:\/\/(?:www\\.)?" + snsHost + "(?:\/|$)", "i").test(u)
      && !new RegExp("^www\\." + snsHost + "(?:\/|$)", "i").test(u)) return true;
  }
  return false;
}
const boardRateMap = new Map();
const imgSearchCache = new Map();
const gachaCache = new Map(); // artistId -> {at, pool, albums}
function boardRate(ip, limit = 10){
  const now=Date.now();
  const arr=(boardRateMap.get(ip)||[]).filter((t)=>now-t<60000);
  if(arr.length>=limit) return false;
  arr.push(now); boardRateMap.set(ip,arr); return true;
}
// ---------- HTTP ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const json = (obj, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(obj));
  };
  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    res.end(PAGE_HTML);
    return;
  }
  // 推し活掲示板・投票（メモリ保持）
  if (url.pathname === "/api/board" || url.pathname === "/api/vote") {
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "?").split(",")[0];
    if (url.pathname === "/api/vote") {
      const topics = [
        { question: "今週の推し曲、聴くなら？", choices: ["タイトル曲", "カップリング", "ソロ曲", "昔の名曲"] },
        { question: "現場に持っていく必須アイテムは？", choices: ["ペンライト", "うちわ", "トレカ", "双眼鏡"] },
        { question: "推し活で一番お金かけるのは？", choices: ["チケット", "グッズ", "CD・アルバム", "遠征"] },
        { question: "カムバで一番楽しみなのは？", choices: ["MV", "音楽番組", "ビジュアル", "コンセプト"] },
      ];
      const week = Math.floor(Date.now() / (7 * 86400000));
      const topic = topics[week % topics.length];
      if (!globalThis.__vote || globalThis.__vote.week !== week) globalThis.__vote = { week, votes: {} };
      if (req.method === "POST") {
        if (!boardRate(ip)) { json({ error: "少し待ってから投稿してね" }, 429); return; }
        let body = {};
        try { let raw = ""; for await (const ch of req) { raw += ch; if (raw.length > 5000) break; } body = JSON.parse(raw || "{}"); } catch {}
        const choice = String(body.choice || "");
        if (topic.choices.includes(choice)) globalThis.__vote.votes[choice] = (globalThis.__vote.votes[choice] || 0) + 1;
      }
      json({ question: topic.question, choices: topic.choices, votes: globalThis.__vote.votes });
      return;
    }
    const TYPES = {
      trade: ["group", "give", "want", "note"],
      checkin: ["show", "date", "place"],
      question: ["q"],
      ticket: ["show", "result"],
    };
    if (!globalThis.__boards) globalThis.__boards = { trade: [], checkin: [], question: [], ticket: [] };
    const boards = globalThis.__boards;
    if (req.method === "GET") {
      const type = url.searchParams.get("type") || "";
      if (!TYPES[type]) { json({ error: "bad type" }, 400); return; }
      const token = url.searchParams.get("token") || "";
      json({ items: boards[type].slice(0, 100).map((it) => ({ ...it, token: undefined, mine: !!token && it.token === token })) });
      return;
    }
    if (req.method === "POST") {
      if (!boardRate(ip)) { json({ error: "投稿が速すぎるよ。少し待ってね" }, 429); return; }
      let body = {};
      try { let raw = ""; for await (const ch of req) { raw += ch; if (raw.length > 5000) break; } body = JSON.parse(raw || "{}"); } catch {}
      const token = String(body.token || "").slice(0, 60);
      if (body.del) {
        for (const t of Object.keys(boards)) boards[t] = boards[t].filter((it) => !(it.id === String(body.del) && it.token === token));
        json({ ok: true }); return;
      }
      const type = String(body.type || "");
      if (!TYPES[type] || !token) { json({ error: "入力を確認してね" }, 400); return; }
      if (type === "question" && body.answerTo) {
        const target = boards.question.find((it) => it.id === String(body.answerTo));
        const answer = String(body.answer || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 100);
        if (!target || !answer) { json({ error: "回答を入力してね" }, 400); return; }
        if (containsPersonalInfo(answer)) { json({ error: "個人情報は書けないよ" }, 400); return; }
        target.answers = target.answers || [];
        if (target.answers.length < 30) target.answers.push(answer);
        json({ ok: true }); return;
      }
      const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), token, at: Date.now() };
      for (const f of TYPES[type]) item[f] = String(body[f] || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 60);
      const required = { trade: ["group", "give", "want"], checkin: ["show"], question: ["q"], ticket: ["show", "result"] }[type];
      if (required.some((f) => !item[f])) { json({ error: "必須項目を入力してね" }, 400); return; }
      if (type === "ticket" && !["win", "lose"].includes(item.result)) { json({ error: "当選か落選を選んでね" }, 400); return; }
      if (containsPersonalInfo(Object.values(item).join(" "))) { json({ error: "個人情報（連絡先・SNS ID等）は書けないよ" }, 400); return; }
      if (type === "question") item.answers = [];
      boards[type].unshift(item);
      boards[type] = boards[type].slice(0, 200);
      json({ ok: true });
      return;
    }
  }

  // トレカ交換DM・取引ルーム（メモリ保持・参加者だけが見れる）
  if (url.pathname === "/api/trade-room") {
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "?").split(",")[0];
    if (!globalThis.__tradeRooms) globalThis.__tradeRooms = [];
    if (!globalThis.__boards) globalThis.__boards = { trade: [], checkin: [], question: [], ticket: [] };
    // 7日より古いルームは消す（メモリ保持のため再起動でも消える）
    const cutoff = Date.now() - 7 * 86400000;
    globalThis.__tradeRooms = globalThis.__tradeRooms.filter((r) => r.updatedAt > cutoff).slice(0, 500);
    const rooms = globalThis.__tradeRooms;
    if (req.method !== "POST") { json({ error: "bad method" }, 405); return; }
    let body = {};
    try { let raw = ""; for await (const ch of req) { raw += ch; if (raw.length > 5000) break; } body = JSON.parse(raw || "{}"); } catch {}
    const token = String(body.token || "").slice(0, 60);
    if (!token || token.length < 8) { json({ error: "入力を確認してね" }, 400); return; }
    const clean = (v, n) => String(v || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, n);
    const summary = (r) => {
      const last = r.messages[r.messages.length - 1];
      return {
        id: r.id, trade: r.trade, status: r.status, reported: !!r.reported,
        createdAt: r.createdAt, updatedAt: r.updatedAt,
        unread: r.messages.filter((m) => m.from !== token && m.at > (r.readAt[token] || 0)).length,
        lastText: last ? last.text.slice(0, 60) : "",
        lastAt: last ? last.at : r.createdAt,
      };
    };
    const action = String(body.action || "");
    if (action === "list") {
      const mine = rooms.filter((r) => r.members.includes(token))
        .sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 50).map(summary);
      json({ rooms: mine });
      return;
    }
    if (action === "create") {
      if (!boardRate("room-create:" + ip, 5)) { json({ error: "少し待ってから開いてね" }, 429); return; }
      const tradeId = String(body.tradeId || "");
      const post = (globalThis.__boards.trade || []).find((it) => it.id === tradeId);
      if (!post) { json({ error: "その募集はもうないよ" }, 404); return; }
      if (post.token === token) { json({ error: "自分の募集には開けないよ" }, 400); return; }
      let room = rooms.find((r) => r.tradeId === tradeId && r.members.includes(token) && r.members.includes(post.token) && r.status === "open");
      if (!room) {
        room = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 9),
          tradeId,
          members: [token, post.token],
          trade: { group: post.group || "", give: post.give || "", want: post.want || "", note: post.note || "" },
          status: "open", reported: false,
          createdAt: Date.now(), updatedAt: Date.now(),
          readAt: { [token]: Date.now() },
          messages: [{ id: "sys" + Date.now().toString(36), from: "", at: Date.now(), text: "取引ルームが開いたよ。ここ（DMの中）だけSNS ID交換OKだよ。住所・電話番号・本名・学校名・メールアドレスは書かないでね。未成年の人は保護者に相談してから取引してね。" }],
        };
        rooms.unshift(room);
        globalThis.__tradeRooms = rooms.slice(0, 500);
      }
      json({ ok: true, room: summary(room) });
      return;
    }
    const room = rooms.find((r) => r.id === String(body.room || ""));
    if (!room || !room.members.includes(token)) { json({ error: "このルームは見れないよ" }, 403); return; }
    if (action === "get") {
      room.readAt[token] = Date.now();
      json({
        room: summary(room),
        messages: room.messages.slice(-100).map((m) => ({ id: m.id, at: m.at, text: m.text, mine: m.from === token, system: !m.from })),
      });
      return;
    }
    if (action === "send") {
      if (room.status !== "open") { json({ error: "このルームは終了しているよ" }, 400); return; }
      if (!boardRate("room-send:" + ip, 20)) { json({ error: "送信が速すぎるよ。少し待ってね" }, 429); return; }
      const text = clean(body.text, 300);
      if (!text) { json({ error: "メッセージを入れてね" }, 400); return; }
      if (containsBlockedTradeInfo(text)) {
        json({ error: "住所・電話番号・本名・学校名・メールアドレスなどの個人情報は書けないよ（SNS ID交換はOK）" }, 400); return;
      }
      room.messages.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), from: token, at: Date.now(), text });
      room.messages = room.messages.slice(-200);
      room.updatedAt = Date.now();
      room.readAt[token] = Date.now();
      json({ ok: true });
      return;
    }
    if (action === "close" || action === "report") {
      if (!boardRate("room-mod:" + ip, 10)) { json({ error: "少し待ってね" }, 429); return; }
      if (action === "report") room.reported = true;
      room.status = "closed";
      room.updatedAt = Date.now();
      room.messages.push({ id: "sys" + Date.now().toString(36), from: "", at: Date.now(), text: action === "report" ? "通報を受けてこのルームを終了したよ。" : "このルームは終了したよ。" });
      json({ ok: true });
      return;
    }
    json({ error: "bad action" }, 400);
    return;
  }

  // 掛け声の共有投稿（メモリ保持・みんなが見れる）
  if (url.pathname === "/api/chant") {
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "?").split(",")[0];
    if (!globalThis.__chants) globalThis.__chants = [];
    const chants = globalThis.__chants;
    if (req.method === "GET") {
      const group = String(url.searchParams.get("group") || "").slice(0, 40);
      const token = url.searchParams.get("token") || "";
      const items = chants.filter((it) => !group || it.group === group).slice(0, 100)
        .map((it) => ({ id: it.id, group: it.group, artist: it.artist, title: it.title, body: it.body, at: it.at, mine: !!token && it.token === token }));
      json({ items });
      return;
    }
    if (req.method === "POST") {
      if (!boardRate("chant:" + ip, 5)) { json({ error: "投稿が速すぎるよ。少し待ってね" }, 429); return; }
      let body = {};
      try { let raw = ""; for await (const ch of req) { raw += ch; if (raw.length > 20000) break; } body = JSON.parse(raw || "{}"); } catch {}
      const token = String(body.token || "").slice(0, 60);
      if (!token) { json({ error: "入力を確認してね" }, 400); return; }
      if (body.del) {
        globalThis.__chants = chants.filter((it) => !(it.id === String(body.del) && it.token === token));
        json({ ok: true }); return;
      }
      const clean = (v, n) => String(v || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, n);
      const item = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        token, at: Date.now(),
        group: clean(body.group, 40),
        artist: clean(body.artist, 40),
        title: clean(body.title, 60),
        body: clean(body.body, 4000).split("\n").slice(0, 100).join("\n"),
      };
      if (!item.group || !item.title || !item.body) { json({ error: "曲名と掛け声を入れてね" }, 400); return; }
      if (containsPersonalInfo(item.artist + " " + item.title + " " + item.body)) {
        json({ error: "個人情報（連絡先・SNS ID等）は書けないよ" }, 400); return;
      }
      chants.unshift(item);
      globalThis.__chants = chants.slice(0, 500);
      json({ ok: true, id: item.id });
      return;
    }
    json({ error: "bad method" }, 405);
    return;
  }


  // 神パートの共有投稿（メモリ保持・みんなが見れる）
  if (url.pathname === "/api/godpart") {
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "?").split(",")[0];
    if (!globalThis.__godparts) globalThis.__godparts = [];
    const godparts = globalThis.__godparts;
    if (req.method === "GET") {
      const group = String(url.searchParams.get("group") || "").slice(0, 40);
      const token = url.searchParams.get("token") || "";
      const items = godparts.filter((it) => !group || it.group === group).slice(0, 100)
        .map((it) => ({ id: it.id, group: it.group, artist: it.artist, title: it.title, time: it.time, memo: it.memo, url: it.url, at: it.at, mine: !!token && it.token === token }));
      json({ items });
      return;
    }
    if (req.method === "POST") {
      if (!boardRate("godpart:" + ip, 5)) { json({ error: "投稿が速すぎるよ。少し待ってね" }, 429); return; }
      let body = {};
      try { let raw = ""; for await (const ch of req) { raw += ch; if (raw.length > 5000) break; } body = JSON.parse(raw || "{}"); } catch {}
      const token = String(body.token || "").slice(0, 60);
      if (!token) { json({ error: "入力を確認してね" }, 400); return; }
      if (body.del) {
        globalThis.__godparts = godparts.filter((it) => !(it.id === String(body.del) && it.token === token));
        json({ ok: true }); return;
      }
      const clean = (v, n) => String(v || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, n);
      let safeUrl = "";
      const rawUrl = clean(body.url, 300);
      if (rawUrl) {
        try {
          const u = new URL(rawUrl);
          const hosts = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "music.youtube.com", "weverse.io", "www.weverse.io"];
          if (u.protocol !== "https:" || !hosts.includes(u.hostname.toLowerCase())) {
            json({ error: "共有URLはYouTube／Weverseの公式リンクだけにしてね" }, 400); return;
          }
          safeUrl = u.toString().slice(0, 300);
        } catch { json({ error: "URLを確認してね" }, 400); return; }
      }
      const item = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        token, at: Date.now(),
        group: clean(body.group, 40),
        artist: clean(body.artist, 40),
        title: clean(body.title, 60),
        time: clean(body.time, 10) || "0:00",
        memo: clean(body.memo, 120),
        url: safeUrl,
      };
      if (!item.group || !item.title) { json({ error: "曲名・動画名を入れてね" }, 400); return; }
      if (containsPersonalInfo(item.artist + " " + item.title + " " + item.time + " " + item.memo)) {
        json({ error: "個人情報（連絡先・SNS ID等）は書けないよ" }, 400); return;
      }
      godparts.unshift(item);
      globalThis.__godparts = godparts.slice(0, 500);
      json({ ok: true, id: item.id });
      return;
    }
    json({ error: "bad method" }, 405);
    return;
  }

  const DZ = { headers: { "Accept": "application/json", "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15" } };
  const dzFetch = (u) => fetch(u, { ...DZ, signal: AbortSignal.timeout(8000) });
  // ===== アーティスト/メンバー画像の厳格ルール =====
  // 画像はDeezer APIのアーティストオブジェクトの picture_xl / picture_big のみ。
  // 名前を正規化して完全一致した候補だけを採用し、検索結果の先頭は無条件に使わない。
  // 完全一致なし・同名で特定不能・メンバー単体がAPIに無い場合は picture:""（プレースホルダー）。
  const normExactName = (x) => String(x || "")
    .replace(/æ/g, "ae").replace(/Æ/g, "AE").replace(/ø/g, "o").replace(/Ø/g, "O")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]/g, "");
  const deezerArtistPicture = (a) => {
    const u = (a && (a.picture_xl || a.picture_big)) || "";
    // small/mediumサイズ は使わない。URLの推測書き換えもしない。
    if (!/^https:\/\/cdn-images\.dzcdn\.net\/images\/artist\/[a-f0-9]+\/(1000x1000|500x500)-/.test(u)) return "";
    return u;
  };
  const deezerCoverPicture = (u) => /^https:\/\/cdn-images\.dzcdn\.net\/images\/cover\/[a-f0-9]+\/(1000x1000|500x500)-/.test(String(u || "")) ? String(u) : "";
  // 同名の別人が多い短い/一般的な名前は、所属グループとの関連がAPIで確認できた候補だけ採用する
  const GENERIC_MEMBER_NAMES = new Set(["v","rm","dk","jun","han","san","joy","lia","rei","liz","jay","kai","lay","mark","yuna","yujin","winter","rose","lisa","mina","sana","momo","k","ej","jo","taki","maki","yuma","jin","iu","sol","ren","leo","ken","n","q","iu","mina","sana"]);
  const artistImageCache = new Map();
  async function deezerRelatedHasGroup(id, groupName) {
    if (!id || !groupName) return false;
    try {
      const r = await dzFetch("https://api.deezer.com/artist/" + id + "/related?limit=25");
      if (!r.ok) return false;
      const d = await r.json();
      const g = normExactName(groupName);
      return (d.data || []).some((a) => normExactName(a.name) === g);
    } catch { return false; }
  }
  async function resolveExactDeezerArtist(names, groupName) {
    const cleanNames = [...new Set((names || []).map((x) => String(x || "").trim()).filter(Boolean))].slice(0, 6);
    if (!cleanNames.length) return null;
    const cacheKey = cleanNames.map(normExactName).join("|") + "@" + normExactName(groupName || "");
    const cached = artistImageCache.get(cacheKey);
    if (cached && Date.now() - cached.at < (cached.value ? 3600000 : 60000)) return cached.value;
    let value = null;
    for (const name of cleanNames) {
      let data = { data: [] };
      try {
        const r = await dzFetch("https://api.deezer.com/search/artist?q=" + encodeURIComponent(name) + "&limit=25");
        if (r.ok) data = await r.json();
      } catch {}
      const target = normExactName(name);
      const exact = (data.data || []).filter((a) => normExactName(a.name) === target && deezerArtistPicture(a));
      if (!exact.length) continue;
      exact.sort((a, b) => (b.nb_fan || 0) - (a.nb_fan || 0));
      let chosen = null;
      const isGroupItself = groupName && normExactName(groupName) === target;
      if (groupName && !isGroupItself) {
        // 所属グループと関連する完全一致候補が1人だけならそれを採用（同名の別人防止）
        const tied = [];
        for (const cand of exact.slice(0, 8)) {
          if (await deezerRelatedHasGroup(cand.id, groupName)) tied.push(cand);
        }
        if (tied.length === 1) chosen = tied[0];
        else if (tied.length > 1) chosen = null;
        else if (!GENERIC_MEMBER_NAMES.has(target) && target.length >= 4) {
          // 関連で確認できなくても、完全一致が1人だけ、または人気が圧倒的なら同一人物とみなす。
          // 一般名・短い名前は関連確認なしでは採用しない（プレースホルダー）。
          if (exact.length === 1) chosen = exact[0];
          else if ((exact[0].nb_fan || 0) >= 50000 && (exact[0].nb_fan || 0) >= (exact[1].nb_fan || 0) * 5) chosen = exact[0];
        }
      } else {
        // グループ/ソロアーティスト本人: 完全一致のみ。複数いる場合は人気が圧倒的な候補だけ。
        if (exact.length === 1) chosen = exact[0];
        else if ((exact[0].nb_fan || 0) >= 10000 && (exact[0].nb_fan || 0) >= (exact[1].nb_fan || 0) * 3) chosen = exact[0];
      }
      if (chosen) {
        value = { id: chosen.id, name: chosen.name || name, picture: deezerArtistPicture(chosen) };
        break;
      }
      // この表記では特定できなかったら、別表記（英語名・別名）でも試す。推測では選ばない。
    }
    artistImageCache.set(cacheKey, { at: Date.now(), value });
    if (artistImageCache.size > 300) artistImageCache.delete(artistImageCache.keys().next().value);
    return value;
  }
  if (url.pathname === "/api/artistimage") {
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "?").split(",")[0];
    if (!boardRate("artistimage:" + ip, 180)) { json({ artist: null, error: "rate" }, 429); return; }
    const names = String(url.searchParams.get("names") || "").split("|").map((x) => x.trim().slice(0, 60)).filter(Boolean).slice(0, 6);
    const group = String(url.searchParams.get("group") || "").trim().slice(0, 60);
    if (!names.length || names.some((n) => containsPersonalInfo(n))) { json({ artist: null }); return; }
    try { json({ artist: await resolveExactDeezerArtist(names, group) }); }
    catch { json({ artist: null }, 502); }
    return;
  }
  if (url.pathname === "/healthz") { json({ ok: true }); return; }
  if (url.pathname === "/api/poll") {
    const artist = (url.searchParams.get("artist") || "").slice(0, 40);
    if (!artist) { json({ error: "bad artist" }, 400); return; }
    let poll = polls.get(artist) || { votes: {}, custom: [] };
    if (!poll.custom) poll.custom = [];
    polls.set(artist, poll);
    if (req.method === "POST") {
      let body = {};
      try { let raw = ""; for await (const ch of req) { raw += ch; if (raw.length > 10000) break; } body = JSON.parse(raw || "{}"); } catch {}
      if (body.create && body.create.question) {
        const q = String(body.create.question).slice(0, 60);
        const choices = (Array.isArray(body.create.choices) ? body.create.choices : []).map((c) => String(c).slice(0, 40)).filter(Boolean).slice(0, 4);
        if (q && choices.length >= 2 && !containsPersonalInfo(q + choices.join(" "))) {
          poll.custom.unshift({ id: Date.now().toString(36), question: q, choices, votes: {} });
          poll.custom = poll.custom.slice(0, 10);
        }
        json(poll); return;
      }
      if (body.customId && body.choice) {
        const target = poll.custom.find((c) => c.id === String(body.customId));
        const choice = String(body.choice).slice(0, 40);
        if (target && target.choices.includes(choice)) target.votes[choice] = (target.votes[choice] || 0) + 1;
        json(poll); return;
      }
      const choice = String(body.choice || "").slice(0, 60);
      if (choice) poll.votes[choice] = (poll.votes[choice] || 0) + 1;
    }
    json(poll); return;
  }

  if (url.pathname === "/api/gacha") {
    // 推し曲ガチャ: 登録アーティストの全アルバム（シングル/EP含む）収録曲すべてからランダム
    let id = url.searchParams.get("id") || "";
    const name = (url.searchParams.get("name") || "").trim().slice(0, 80);
    const exclude = url.searchParams.get("exclude") || "";
    try {
      if (!/^\d+$/.test(id)) {
        if (!name) { json({ error: "bad id" }, 400); return; }
        const ares = await dzFetch("https://api.deezer.com/search/artist?q=" + encodeURIComponent(name) + "&limit=5");
        const adata = ares.ok ? await ares.json() : { data: [] };
        const exactList = (adata.data || []).filter((a) => normExactName(a.name) === normExactName(name))
          .sort((a, b) => (b.nb_fan || 0) - (a.nb_fan || 0));
        const exact = exactList.length === 1 ? exactList[0]
          : (exactList.length > 1 && (exactList[0].nb_fan || 0) >= (exactList[1].nb_fan || 0) * 3 ? exactList[0] : null);
        if (!exact) { json({ results: [], total: 0 }); return; }
        id = String(exact.id);
      }
      let entry = gachaCache.get(id);
      if (!entry || Date.now() - entry.at > 3600000) {
        // 全アルバムをページングで取得
        const albums = [];
        for (let index = 0; index < 500; index += 100) {
          const r = await dzFetch("https://api.deezer.com/artist/" + id + "/albums?limit=100&index=" + index);
          if (!r.ok) break;
          const d = await r.json();
          const batch = d.data || [];
          albums.push(...batch);
          if (batch.length < 100 || albums.length >= (d.total || 0)) break;
        }
        // 各アルバムの全収録曲を並列取得（16並列）
        const pool = [];
        const seenTitle = new Set();
        for (let i = 0; i < albums.length; i += 16) {
          const chunk = albums.slice(i, i + 16);
          const lists = await Promise.all(chunk.map(async (al) => {
            try {
              const r = await dzFetch("https://api.deezer.com/album/" + al.id + "/tracks?limit=100");
              if (!r.ok) return [];
              const d = await r.json();
              return (d.data || []).map((t) => ({ t, al }));
            } catch { return []; }
          }));
          for (const list of lists) for (const { t, al } of list) {
            if (!t.preview) continue;
            // 同じ曲がベスト盤等に重複収録されていても1回だけ（別バージョンはタイトルが違うので残る）
            const key = String(t.title || "").toLowerCase().replace(/[\s　]/g, "");
            if (!key || seenTitle.has(key)) continue;
            seenTitle.add(key);
            pool.push({
              trackId: t.id,
              trackName: t.title || "",
              artistName: (t.artist && t.artist.name) || name,
              previewUrl: t.preview,
              albumTitle: al.title || "",
              albumDate: al.release_date || "",
              artworkUrl100: deezerCoverPicture(al.cover_xl) || deezerCoverPicture(al.cover_big)
            });
          }
        }
        entry = { at: Date.now(), pool, albums: albums.length };
        if (pool.length) {
          gachaCache.set(id, entry);
          if (gachaCache.size > 30) gachaCache.delete(gachaCache.keys().next().value);
        }
      }
      const pool = entry.pool;
      if (!pool.length) { json({ results: [], total: 0, albums: entry.albums }); return; }
      let pick = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1 && String(pick.trackId) === exclude) {
        pick = pool[(pool.indexOf(pick) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length];
      }
      // 試聴URLは期限切れ防止にその都度取り直す
      try {
        const tr = await dzFetch("https://api.deezer.com/track/" + pick.trackId);
        if (tr.ok) { const td = await tr.json(); if (td.preview) pick = { ...pick, previewUrl: td.preview }; }
      } catch {}
      json({ results: [pick], total: pool.length, albums: entry.albums });
    } catch { json({ results: [], total: 0 }, 502); }
    return;
  }
  if (url.pathname === "/api/music") {
    const term = (url.searchParams.get("term") || "").trim().slice(0, 80);
    if (!term) { json({ results: [] }); return; }
    const groupKey = canonicalGroup(term);
    const knownGroup = GROUP_ALIASES.some(([k]) => k === groupKey);
    let searchTerm = term, artistId = null;
    if (knownGroup) {
      const display = { bts: "BTS", txt: "TOMORROW X TOGETHER", gidle: "(G)I-DLE", girlsgen: "Girls' Generation", andteam: "&TEAM", zerobaseone: "ZEROBASEONE", boynextdoor: "BOYNEXTDOOR", babymonster: "BABYMONSTER", lesserafim: "LE SSERAFIM", straykids: "Stray Kids", superjunior: "SUPER JUNIOR", redvelvet: "Red Velvet", newjeans: "NewJeans", blackpink: "BLACKPINK", kissoflife: "KISS OF LIFE" }[groupKey] || groupKey.toUpperCase();
      const normTerm = term.toLowerCase().replace(/[\s　・/]/g, "");
      const aliases = (GROUP_ALIASES.find(([k]) => k === groupKey) || [])[1] || [];
      let rest = normTerm;
      for (const a of aliases) rest = rest.split(a).join("");
      searchTerm = rest ? display + " " + rest : display;
      if (!rest) {
        try {
          const ares = await dzFetch("https://api.deezer.com/search/artist?q=" + encodeURIComponent(display) + "&limit=5");
          if (ares.ok) { const adata = await ares.json(); const exactList = (adata.data || []).filter((a) => normExactName(a.name) === normExactName(display)).sort((a, b) => (b.nb_fan || 0) - (a.nb_fan || 0)); const exact = exactList.length === 1 ? exactList[0] : (exactList.length > 1 && (exactList[0].nb_fan || 0) >= (exactList[1].nb_fan || 0) * 3 ? exactList[0] : null); if (exact) artistId = exact.id; }
        } catch {}
      }
    }
    const api = artistId ? "https://api.deezer.com/artist/" + artistId + "/top?limit=50" : "https://api.deezer.com/search?q=" + encodeURIComponent(searchTerm) + "&limit=50";
    try {
      const res = await fetch(api);
      if (!res.ok) { json({ results: [] }, 502); return; }
      const data = await res.json();
      const seen = new Set();
      const tokens = searchTerm.toLowerCase().split(/\s+/).filter(Boolean);
      const scored = (data.data || []).filter((r) => r.preview).map((r) => {
        const title = r.title || "", artist = (r.artist && r.artist.name) || "";
        const key = (title + "|" + artist).toLowerCase();
        let score = artistId ? (r.rank || 0) : (r.rank || 0) / 1000;
        if (artistId && canonicalGroup(artist) !== groupKey) score -= 1000000;
        const lt = title.toLowerCase(), la = artist.toLowerCase();
        for (const t of tokens) { if (la === t) score += 50; else if (la.includes(t)) score += 20; if (lt === t) score += 40; else if (lt.includes(t)) score += 15; }
        return { key, score, item: { trackName: title, artistName: artist, previewUrl: r.preview, artworkUrl100: (r.album && (deezerCoverPicture(r.album.cover_xl) || deezerCoverPicture(r.album.cover_big))) || "" } };
      }).sort((a, b) => b.score - a.score);
      const results = [];
      for (const e of scored) { if (seen.has(e.key)) continue; seen.add(e.key); results.push(e.item); if (results.length >= 30) break; }
      json({ results });
    } catch { json({ results: [] }, 502); }
    return;
  }
  if (url.pathname === "/api/artistsearch" || url.pathname === "/api/artist") {
    try {
      if (url.pathname === "/api/artistsearch") {
        const q = (url.searchParams.get("q") || "").trim().slice(0, 80);
        if (!q) { json({ results: [] }); return; }
        const groupKey = canonicalGroup(q);
        const known = GROUP_ALIASES.some(([k]) => k === groupKey);
        const memberMap = { "グク": "Jungkook", "ジョングク": "Jungkook", "テテ": "V", "テヒョン": "V", "ジミン": "Jimin", "ジン": "Jin", "ユンギ": "SUGA", "シュガ": "SUGA", "ナム": "RM", "ホビ": "j-hope", "ジェイホープ": "j-hope", "カリナ": "KARINA", "ウィンター": "WINTER", "ジゼル": "GISELLE", "ニンニン": "NINGNING", "ウォニョン": "JANG WONYOUNG", "ユジン": "AN YUJIN", "レイ": "REI", "チェウォン": "KIM CHAEWON", "サクラ": "SAKURA", "カズハ": "KAZUHA", "ウンチェ": "HONG EUNCHAE", "ユンジン": "HUH YUNJIN", "ホシ": "HOSHI", "ミンギュ": "MINGYU", "ジョンハン": "JEONGHAN", "スングァン": "SEUNGKWAN", "ドギョム": "DK", "ウジ": "WOOZI", "ウォヌ": "WONWOO", "ジュン": "JUN", "ディノ": "DINO", "バーノン": "VERNON", "ジョシュア": "JOSHUA", "エスクプス": "S.COUPS", "ディエイト": "THE 8", "ヒョンジン": "Hyunjin", "フィリックス": "Felix", "バンチャン": "Bang Chan", "リノ": "Lee Know", "ハン": "HAN", "スンミン": "Seungmin", "アイエン": "I.N", "チャンビン": "Changbin", "ジェニ": "JENNIE", "リサ": "LISA", "ジス": "JISOO", "ロゼ": "ROSÉ", "ナヨン": "NAYEON", "サナ": "SANA", "モモ": "MOMO", "ミナ": "MINA", "ツウィ": "TZUYU", "ジヒョ": "JIHYO", "ダヒョン": "DAHYUN", "チェヨン": "CHAEYOUNG", "ジョンヨン": "JEONGYEON" };
        const memberTerm = memberMap[q] || memberMap[q.replace(/[\s　]/g, "")];
        const term = memberTerm || (known ? ({ bts: "BTS", txt: "TOMORROW X TOGETHER", gidle: "(G)I-DLE", andteam: "&TEAM", zerobaseone: "ZEROBASEONE", boynextdoor: "BOYNEXTDOOR", babymonster: "BABYMONSTER", lesserafim: "LE SSERAFIM", straykids: "Stray Kids", superjunior: "SUPER JUNIOR", redvelvet: "Red Velvet", newjeans: "NewJeans", blackpink: "BLACKPINK", kissoflife: "KISS OF LIFE" }[groupKey] || groupKey.toUpperCase()) : q);
        let res = await dzFetch("https://api.deezer.com/search/artist?q=" + encodeURIComponent(term) + "&limit=10");
        if (!res.ok) res = await dzFetch("https://api.deezer.com/search/artist?q=" + encodeURIComponent(term) + "&limit=10");
        if (!res.ok) { json({ results: [] }, 502); return; }
        const data = await res.json();
        const normA = normExactName;
        let list = (data.data || []).slice();
        // 同名の別アーティストを登録候補に出さない: 既知グループ/メンバーは完全一致のみ
        if (known || memberTerm) {
          const exactList = list.filter((a) => normA(a.name) === normA(term));
          if (exactList.length) list = exactList;
        }
        list.sort((a, b) => {
          const ea = normA(a.name) === normA(term) ? 1 : 0;
          const eb = normA(b.name) === normA(term) ? 1 : 0;
          if (eb !== ea) return eb - ea;
          return (b.nb_fan || 0) - (a.nb_fan || 0);
        });
        const allowedPicNames = new Set([term, q, memberTerm || ""].map(normExactName).filter(Boolean));
        json({ results: list.map((a) => ({ id: a.id, name: a.name || "",
          // 検索語/別名と完全一致したアーティストだけ picture_xl/big を返す。それ以外はプレースホルダー。
          picture: allowedPicNames.has(normExactName(a.name)) ? deezerArtistPicture(a) : "" })) });
        return;
      }
      const id = url.searchParams.get("id") || "";
      if (!/^\d+$/.test(id)) { json({ error: "bad id" }, 400); return; }
      const [albRes, topRes] = await Promise.all([dzFetch("https://api.deezer.com/artist/" + id + "/albums?limit=30"), dzFetch("https://api.deezer.com/artist/" + id + "/top?limit=10")]);
      const alb = albRes.ok ? await albRes.json() : { data: [] };
      const top = topRes.ok ? await topRes.json() : { data: [] };
      const seen = new Set(); const albums = [];
      for (const a of (alb.data || [])) { const key = String(a.title || "").toLowerCase(); if (seen.has(key)) continue; seen.add(key); albums.push({ id: a.id, title: a.title || "", date: a.release_date || "", cover: deezerCoverPicture(a.cover_xl) || deezerCoverPicture(a.cover_big) }); if (albums.length >= 18) break; }
      json({ albums, tracks: (top.data || []).filter((r) => r.preview).map((r) => ({ trackName: r.title || "", artistName: (r.artist && r.artist.name) || "", previewUrl: r.preview, artworkUrl100: (r.album && (deezerCoverPicture(r.album.cover_xl) || deezerCoverPicture(r.album.cover_big))) || "" })) });
    } catch { json({ results: [], albums: [], tracks: [] }, 502); }
    return;
  }

  if (url.pathname === "/api/imgsearch") {
    // トレカ/グッズ画像検索（サムネイル+販売/公式ページへのリンク）
    const q = (url.searchParams.get("q") || "").trim().slice(0, 60);
    if (!q || containsPersonalInfo(q)) { json({ results: [] }); return; }
    const kindParam = url.searchParams.get("kind");
    // profile=メンバー一覧のソロ宣材 / candid=セルカ・マスター等の非宣材 / photocard=トレカ図鑑（販売画面除外） / member=旧互換(candid扱い)
    const kind = kindParam === "profile" ? "profile" : (kindParam === "candid" || kindParam === "member") ? "candid" : kindParam === "photocard" ? "photocard" : "goods";
    // アーティスト/メンバー画像はDeezer API完全一致のみ。外部画像検索は禁止のため空を返す。
    // （トレカ図鑑・グッズ検索は人物画像の取得元ではないので従来どおり）
    if (kind === "profile" || kind === "candid") { json({ results: [] }); return; }
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "?").split(",")[0];
    // メンバー写真は1画面で人数分（最大13）引くので緩めに
    if (!boardRate("img:" + ip, 90)) { json({ results: [], error: "rate" }, 429); return; }
    const cacheKey = "imgsearch2:" + kind + ":" + q.toLowerCase(); // 本人判定強化前の結果を残さない
    const isJungkookProfile = kind === "profile" && /jungkook|jung kook/i.test(q);
    const isJungkookCandid = kind === "candid" && /jungkook|jung kook/i.test(q);
    const cached = imgSearchCache.get(cacheKey);
    if (cached && Date.now() - cached.at < 10 * 60 * 1000) { json({ results: cached.results }); return; }
    const shopDomains = ["mercari.com","rakuten.co.jp","amazon.co.jp","amazon.com","weverseshop.io","weverse.io","universal-music.co.jp","tower.jp","hmv.co.jp","qoo10.jp","fril.jp","shopping.yahoo.co.jp","store.line.me","linefriends","bts-official.jp","smglobalshop.com","ygselect.com","jyp.shop","kpopmart","ktown4u.com","yes24.com","aladin.co.kr","suruga-ya.jp","animate-onlineshop.jp","amiami.jp","ebay.com","buyee.jp"];
    const results = []; const seen = new Set();
    let addLimit = Infinity; // クエリごとの追加上限（profileの複数クエリで候補を均等に集める）
    // 同一画像の重複排除キー: URL違い（サイズ違い・再投稿）でも元ファイル名/ハッシュで同一判定
    const imgKeys = (u, title) => {
      const keys = [];
      const s = String(u || "");
      if (!s) return keys;
      keys.push("u:" + s.split("?")[0].toLowerCase());
      const dz = s.match(/dzcdn\.net\/images\/(?:artist|album)\/([a-f0-9]{16,})/i);
      if (dz) keys.push("dz:" + dz[1].toLowerCase());
      const bingId = s.match(/[?&]id=([^&]+)/);
      if (s.includes("bing.net/th") && bingId) keys.push("bing:" + decodeURIComponent(bingId[1]).toLowerCase());
      const path = s.split("?")[0];
      const tail = decodeURIComponent(path.split("/").pop() || "").toLowerCase();
      if (tail && tail.length >= 8 && !["media", "img", "crawler"].includes(tail)) {
        keys.push("file:" + tail.replace(/\.(jpe?g|png|webp|gif)$/, "").replace(/[-_](\d{2,4}x\d{2,4}|\d{3,4})$/, ""));
      }
      const t = String(title || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
      // Yahooの合成タイトル（"… photo 3"）は画像判定に使わない
      if (t.length >= 12 && !/photo\d+$/.test(t)) keys.push("title:" + t);
      return keys;
    };
    const add = (title, link, thumb, img, w, h) => {
      if (results.length >= addLimit) return;
      title = String(title || q).slice(0, 120);
      if (!/^https:\/\//.test(link || "") || !/^https:\/\//.test(thumb || "")) return;
      // 本人写真(profile/candid)にDeezer代替・合成タイトルは使わない（別人・集合写真の原因）
      if (kind === "profile" || kind === "candid") {
        const allU = (String(link) + " " + String(thumb) + " " + String(img || "")).toLowerCase();
        if (allU.includes("dzcdn.net") || allU.includes("deezer.com")) return;
        if (/ photo \d+$/.test(title)) return;
      }
      if (containsPersonalInfo(title)) return;
      // 空港ファッション・報道系は完全除外（グッズ検索以外）
      if (kind !== "goods" && /airport|incheon|gimpo|departure|arrival|street[ -]?style|fashion[ -]?week|press[ -]?conference|red[ -]?carpet|空港/i.test(title + " " + link)) return;
      // グクメンバー一覧: 紫背景イベントの顔アップ写真自体を候補から外す
      if (isJungkookProfile && /purple (background|backdrop|wall)|photocall|photo ?call|press|awards?|ceremony|event|backdrop|step and repeat|media day|interview|close ?up|closeup|face close|zoom/i.test(title + " " + link)) return;
      // グク非宣材（コラージュ等）も紫背景・フォトコール・報道イベント系は候補から外す
      if (isJungkookCandid && /purple (background|backdrop|wall)|photocall|photo ?call|press conference|red carpet|awards?|ceremony|backdrop|step and repeat|media day/i.test(title + " " + link)) return;
      // 顔が見えない写真は除外（後ろ姿・顔隠れ・マスク・遠い写真）
      if ((kind === "candid" || kind === "profile") && /wallpaper|stock photo|free stock/i.test(title + " " + link)) return;
      if ((kind === "candid" || kind === "profile") && /back view|from behind|rear view|back of|turned away|face hidden|hidden face|covered face|face covered|masked|silhouette|far away|distant|wide shot|long shot|full body|crowd|audience|後ろ姿|顔隠|マスク|遠景/i.test(title + " " + link)) return;
      // トレカ図鑑: ショッピング画面（販売サイトの商品画像・出品写真）は完全除外
      if (kind === "photocard") {
        const all = (title + " " + link + " " + thumb + " " + (img || "")).toLowerCase();
        if (/mercari|mercdn|rakuten|r\.r10s\.jp|amazon|media-amazon|ebay|ebayimg|qoo10|fril\.jp|shopping\.yahoo|auctions\.c\.yimg|auctions\.yahoo|suruga-ya|buyee|weverseshop|ktown4u|kpopmart|yes24|aladin|tower\.jp|hmv\.co|animate|amiami|メルカリ|ラクマ|楽天|ヤフオク|出品|即購入|送料|円\b|¥|\$\d/.test(all)) return;
      }
      const keys = [...imgKeys(thumb, title), ...imgKeys(img, "")];
      if (keys.some((k) => seen.has(k))) return;
      keys.forEach((k) => seen.add(k));
      let host = ""; try { host = new URL(link).hostname; } catch { return; }
      const shop = shopDomains.some((dom) => host === dom || host.endsWith("." + dom) || host.includes(dom)) ? 0 : 1;
      let bigImg = /^https:\/\//.test(img || "") ? img : thumb;
      // Pinterestは originals が原寸
      bigImg = bigImg.replace("i.pinimg.com/564x/","i.pinimg.com/originals/").replace("i.pinimg.com/736x/","i.pinimg.com/originals/");
      results.push({ title, link, thumb, img: bigImg, host, shop, w: w||0, h: h||0 });
    };
    const UA_DESK = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
    const UA_MOB = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
    const fetchText = async (u, ua, ref) => {
      const res = await fetch(u, { headers: { "User-Agent": ua, "Accept-Language": "ja,en;q=0.8", ...(ref ? { Referer: ref } : {}) }, signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error("http " + res.status);
      return res.text();
    };
    const parseBing = (htmlText) => {
      const re = /class="iusc"[^>]*\sm="([^"]+)"/g; let m, n = 0;
      while ((m = re.exec(htmlText)) && n < 60) {
        try {
          const d = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'"));
          add(d.t, d.purl, d.turl, d.murl, d.mw || d.width || 0, d.mh || d.height || 0); n++;
        } catch {}
      }
    };
    const fetchBing = async (query, target = 24) => {
      for (const [u, ua] of [
        ["https://www.bing.com/images/async?q=" + encodeURIComponent(query) + "&first=1&count=50&mmasync=1", UA_DESK],
        ["https://www.bing.com/images/search?q=" + encodeURIComponent(query) + "&form=HDRSC2&first=1&count=50", UA_DESK],
        ["https://www.bing.com/images/search?q=" + encodeURIComponent(query) + "&form=HDRSC2&first=1&count=50", UA_MOB],
      ]) {
        if (results.length >= target) break;
        try { parseBing(await fetchText(u, ua)); } catch {}
      }
    };
    const fetchYahoo = async (query) => {
      try {
        const htmlText = await fetchText("https://search.yahoo.co.jp/image/search?p=" + encodeURIComponent(query), UA_MOB);
        // __NEXT_DATA__ の algos から本当のタイトル・リンク元・原寸URLを取る
        const nd = htmlText.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
        let n = 0;
        if (nd) {
          try {
            const data = JSON.parse(nd[1]);
            const algos = (((data.props || {}).initialProps || {}).pageProps || {}).algos || [];
            for (const a of algos.slice(0, 40)) {
              const thumb = (a.thumbnail && a.thumbnail.url) || a.imageSrc || "";
              const orig = (a.original && a.original.url) || thumb;
              if (!thumb || thumb.includes("/crawler") || orig.includes("errorImage")) continue;
              if ((kind === "profile" || kind === "candid") && !a.title) continue;
              add(a.title || (query + " photo " + (n + 1)), a.refererUrl || ("https://search.yahoo.co.jp/image/search?p=" + encodeURIComponent(query)), thumb, orig, (a.original && a.original.width) || 0, (a.original && a.original.height) || 0);
              n++;
            }
          } catch {}
        }
        if (!n && kind !== "profile" && kind !== "candid") {
          const re = /"thumbnail":\{"url":"([^"]+)","height":\d+,"width":\d+[^}]*\},"original":\{"url":"([^"]+)","height":(\d+),"width":(\d+)/g;
          let m;
          while ((m = re.exec(htmlText)) && n < 40) {
            const thumb = m[1].replace(/\\u0026/g, "&");
            const orig = m[2].replace(/\\u0026/g, "&");
            if (thumb.includes("/crawler") || orig.includes("errorImage")) continue;
            add(query + " photo " + (n + 1), "https://search.yahoo.co.jp/image/search?p=" + encodeURIComponent(query), thumb, orig, Number(m[4]), Number(m[3])); n++;
          }
        }
        if (!n && kind !== "profile" && kind !== "candid") {
          const re2 = /https:\/\/msp\.c\.yimg\.jp\/images\/v2\/[^"'\s<>]+/g;
          let m;
          while ((m = re2.exec(htmlText)) && n < 40) {
            const u = m[0].replace(/&amp;/g, "&");
            if (u.includes("/crawler") || u.includes("errorImage")) continue;
            add(query + " photo " + (n + 1), "https://search.yahoo.co.jp/image/search?p=" + encodeURIComponent(query), u, u); n++;
          }
        }
      } catch {}
    };
    const fetchDDG = async (query) => {
      try {
        const page = await fetchText("https://duckduckgo.com/?q=" + encodeURIComponent(query) + "&iax=images&ia=images", UA_DESK);
        const vm = page.match(/vqd=([\d-]+)/);
        if (vm) {
          const txt = await fetchText("https://duckduckgo.com/i.js?l=us-en&o=json&q=" + encodeURIComponent(query) + "&vqd=" + vm[1] + "&f=,,,&p=1", UA_DESK, "https://duckduckgo.com/");
          const data = JSON.parse(txt);
          for (const r of (data.results || []).slice(0, 30)) add(r.title, r.url, r.thumbnail, r.image, r.width || 0, r.height || 0);
        }
      } catch {}
    };
    if (kind === "profile") {
      // メンバー紹介は今公式が使っている最新アー写。2026→2025の公式プロフィールを先に集め、
      // 古い宣材だけが候補に残らないよう複数クエリを均等に拾う
      const base = q.replace(/official profile photo|official artist photo|concept photo|profile photo|artist photo|official|upper body|20(23|24|25|26)/gi, " ").replace(/\s+/g, " ").trim() || q;
      const queries = isJungkookProfile ? [
        "BTS Jungkook ARIRANG concept photo official",
        "Jung Kook HYBE official profile photo 2025",
        "BTS Jungkook concept photo official upper body",
        "Jungkook dbkpop profile photo",
        "BTS Jungkook official photo portrait upper body",
      ] : [
        base + " 2026 official profile photo",
        base + " profile photos official",
        base + " kpopping dbkpop profile",
        base + " 2025 official profile photo",
        base + " 2025 concept photo official",
        base + " kpop profile photo",
      ];
      for (let qi = 0; qi < queries.length; qi++) {
        if (results.length >= 56) break;
        if (qi >= 4 && results.length >= 40) break;
        addLimit = results.length + 16;
        await fetchBing(queries[qi], addLimit);
        if (results.length < addLimit - 4) await fetchYahoo(queries[qi]);
        if (results.length < 12) await fetchDDG(queries[qi]);
      }
      addLimit = Infinity;
    } else if (kind === "photocard") {
      // メンバー名だけでも当たるよう日本語ニックネーム→グループ+英名に寄せる
      const ALIAS = { "グク": "BTS JUNGKOOK", "ジョングク": "BTS JUNGKOOK", "テテ": "BTS V", "ジミン": "BTS JIMIN", "ナムさん": "BTS RM", "ナム": "BTS RM", "ジン": "BTS JIN", "ユンギ": "BTS SUGA", "ホビ": "BTS J-HOPE", "カリナ": "aespa KARINA", "ジゼル": "aespa GISELLE", "ウィンター": "aespa WINTER", "ニンニン": "aespa NINGNING", "ウォニョン": "IVE WONYOUNG", "ユジン": "IVE YUJIN", "ジェニ": "BLACKPINK JENNIE", "ジス": "BLACKPINK JISOO", "ロゼ": "BLACKPINK ROSE", "リサ": "BLACKPINK LISA", "サナ": "TWICE SANA", "モモ": "TWICE MOMO", "ミナ": "TWICE MINA", "ホシ": "SEVENTEEN HOSHI", "ヒョンジン": "Stray Kids Hyunjin", "ピリ": "Stray Kids Felix" };
      let base = q.replace(/photocard|photo card|トレカ|一覧|template|公式|グッズ/gi, " ").replace(/\s+/g, " ").trim() || q;
      if (ALIAS[base]) base = ALIAS[base];
      else for (const k of Object.keys(ALIAS)) { if (base === k || base.endsWith(" " + k)) { base = ALIAS[k]; break; } }
      const queries = [base + " photocard", base + " トレカ", base + " 포카", base + " photocard -template -wishlist", base + " poca"];
      for (const query of queries) {
        if (results.length >= 48) break;
        await fetchYahoo(query);
        if (results.length < 36) await fetchBing(query);
        if (results.length < 20) await fetchDDG(query);
      }
    } else if (isJungkookCandid) {
      // グク写真全部選び直し用: 1クエリだけだと旧写真中心の候補になりやすいので、
      // かっこいい高画質・顔が枠内に収まるポートレート系の関連クエリも集める
      const jkQueries = [q,
        "BTS Jungkook 2026 handsome portrait selfie",
        "BTS Jungkook cool fansite stage portrait",
        "BTS Jungkook handsome mirror selfie"];
      for (const query of jkQueries) {
        if (results.length >= 48) break;
        addLimit = results.length + 20;
        await fetchBing(query, addLimit);
        if (results.length < addLimit - 4) await fetchYahoo(query);
        if (results.length < 16) await fetchDDG(query);
      }
      addLimit = Infinity;
    } else {
      await fetchBing(q);
      if (results.length < 20) await fetchYahoo(q);
      if (results.length < 20) await fetchDDG(q);
    }
    if (kind === "profile") {
      const profileScore = (r) => { const t = r.title.toLowerCase(); let s = 0;
        const officialHost = /ibighit|hybecorp|bts-official|weverse|smtown|smglobal|jyp|ygfamily|ygselect|pledis|starship|cubeent|ador|belift|sourcemusic|kqent|wakeone|fncent|rbw|woollim|fantagio|ist-ent|theblacklabel/.test((r.host + " " + r.link).toLowerCase());
        if (/official (profile|artist) (photo|image|picture)|artist photo|profile photo|公式プロフィール|公式アー写|아티스트 프로필|공식 프로필/.test(t)) s += 55;
        else if (/concept|teaser|profile|official|photoshoot|photo ?shoot|pictorial|season'?s greetings|photo-?folio/.test(t)) s += 20;
        if (officialHost) s += 45;
        else if (/dbkpop|kprofiles|kpopping/.test(r.host) && /profile/.test(t)) s += 70;
        // 雑誌・ニュース・広告の2025/2026写真を公式アー写と誤認しない
        if (/magazine|rolling ?stone|pinkvilla|billboard|allkpop|teenvogue|bazaar|vogue|elle|gq|cosmopolitan|ambassador|campaign|interview|exhibition|art basel|news|herald|times|dispatch|soompi|koreaboo|live tour|sns update|instagram update|calvin klein|chanel|dior|gucci|prada|louis vuitton|celine|balenciaga|cartier|tiffany|bulgari|saint laurent|valentino|fendi|burberry|versace|armani|hublot|omega|birthday|rm day|jin day|suga day/.test(t + " " + r.host)) s -= 130;
        if (/pinterest|youtube|instagram|facebook|tiktok|twitter|x\.com/.test(r.host)) s -= 90;
        if (!officialHost && !/dbkpop|kprofiles|kpopping|reddit/.test(r.host)) s -= 30;
        if (/map of the soul|love yourself|wings|persona|dark & wild|fri\(end\)s/.test(t)) s -= 100;
        if (!officialHost && !/dbkpop|kprofiles|kpopping/.test(r.host) && !/official|profile|concept|teaser|photoshoot|photo ?shoot|pictorial|photo-?folio/.test(t)) s -= 120;
        if (isJungkookProfile) {
          if (/upper body|half body|waist up|medium shot|bust/.test(t)) s += 70;
          if (/official (profile|artist)|artist photo|profile photo|concept photo/.test(t)) s += 45;
          if (r.w && r.h) { const pr = r.h / r.w; if (pr >= 1.1 && pr <= 1.7) s += 55; else if (pr < 0.95) s -= 70; }
          const urlText = String(r.img || "") + " " + String(r.link || "");
          if (/arirang[^ ]*concept|concept[^ ]*arirang/i.test(urlText)) s += 130;
          else if (/concept[_-]?photo/i.test(urlText)) s += 60;
          if (/outtake|sketch/.test(t)) s -= 70;
          if (/\bseven\b|golden/.test(t)) s -= 85;
          if (/reddit|facebook/.test(r.host)) s -= 55;
        } else if (/close ?up|portrait|face|looking at camera|eye contact|smile|smiling/.test(t)) s += 20;
        const years = t.match(/20(1[3-9]|2[0-9])/g);
        if (years) { const y = Math.max(...years.map(Number)); s += y >= 2026 ? 95 : y === 2025 ? 80 : y === 2024 ? 18 : y === 2023 ? -110 : -170; }
        else if (!officialHost) s -= 15;
        if (r.w && r.h && r.w / r.h > 1.9) s -= 35;
        if (/selfie|selca|fansite|fancam|instagram|mirror|concert|fanart|drawing|news|dispatch|press|street|fashion/.test(t)) s -= 40;
        if (/wallpaper|photo ?card|trading|slogan|merch|poster|album cover/.test(t)) s -= 25;
        if (!officialHost && r.shop === 0) s -= 30;
        if (/deezer/.test(r.host)) s -= 20;
        s += Math.min(r.w||0,1600)/80; if (r.w && r.w < 600) s -= 60; if (r.w >= 1000) s += 15;
        if (isJungkookProfile) { if (r.w && r.w < 900) s -= 120; if (r.w >= 1200) s += 45; if (r.w >= 1600) s += 35; }
        return s; };
      results.sort((a, b) => profileScore(b) - profileScore(a));
    } else if (kind === "candid") {
      const faceScore = (r) => { const t = r.title.toLowerCase(); let s = 0;
        if (/selfie|selca|mirror/.test(t)) s += 35;
        if (/fansite|fancam|stage|concert|music bank|inkigayo|showcase/.test(t)) s += 30;
        if (/pretty|aesthetic|cute|beautiful|visual|icon|pfp/.test(t)) s += 20;
        if (/handsome|cool|charisma|hot/.test(t)) s += isJungkookCandid ? 45 : 15;
        if (/close ?up|portrait|face|looking at camera|eye contact|smile|smiling/.test(t)) s += 34;
        if (isJungkookCandid && /upper body|half body|waist up|medium shot/.test(t)) s += 25;
        const ym = t.match(/20(1[3-9]|2[0-9])/); if (ym) { const y = Number(ym[0]); s += y >= 2026 ? 48 : y === 2025 ? 42 : y === 2024 ? 34 : y === 2023 ? 12 : y <= 2021 ? -70 : y === 2022 ? -35 : 0; }
        if (r.w && r.h && r.w / r.h > 2.1) s -= 40;
        if (r.w && r.h && r.h / r.w >= 0.85 && r.h / r.w <= 1.8) s += 14;
        if (/instagram|insta|twitter|weverse|behind|daily|update/.test(t)) s += 12;
        if (/pinterest|koreaboo|allkpop|soompi|idntimes|dbkpop/.test(r.host)) s += 10;
        if (/wallpaper|profile|teaser|album|concept photo|photo ?card|trading|slogan|merch|poster|fanart|drawing|edit|news|dispatch|press|street|fashion/.test(t)) s -= 45;
        if (isJungkookCandid && /facebook|rollingstone|billboard|pinkvilla|allkpop|soompi|koreaboo|dispatch|teenvogue|bazaar|vogue|elle|gq|cosmopolitan/.test(r.host)) s -= 120;
        if (r.shop === 0) s -= 40; s += Math.min(r.w||0,2000)/25; if (r.w && r.w < 600) s -= 80; else if (r.w && r.w < 900) s -= 25; if (r.w >= 1200) s += 30; return s; };
      results.sort((a, b) => faceScore(b) - faceScore(a));
    } else if (kind === "photocard") {
      const SERIES = [
        [/season'?s greetings|シーグリ/i, "シーグリ"], [/winter package|ウィンターパッケージ/i, "Winter Package"],
        [/summer package|サマーパッケージ/i, "Summer Package"], [/memories/i, "Memories"], [/muster/i, "MUSTER"],
        [/festa/i, "FESTA"], [/deco ?kit/i, "DECO KIT"], [/dicon/i, "Dicon"], [/photo-?folio|フォトフォリオ/i, "Photo-Folio"],
        [/dvd|blu-?ray/i, "DVD/Blu-ray"], [/lucky ?draw|ラキドロ/i, "ラキドロ"], [/weverse/i, "Weverse特典"],
        [/fan ?meeting|ペンミ/i, "ペンミ"], [/world ?tour|ツアー|concert|ライブ/i, "ツアー/ライブ"],
        [/golden/i, "GOLDEN"], [/proof/i, "Proof"], [/map of the soul|mots|persona/i, "Map of the Soul"],
        [/love yourself|ly[: ]|answer|tear|her/i, "Love Yourself"], [/wings/i, "WINGS"],
        [/you never walk alone|ynwa/i, "You Never Walk Alone"], [/dark ?& ?wild/i, "Dark & Wild"],
        [/skool luv affair|sla/i, "Skool Luv Affair"], [/2 cool 4 skool/i, "2 COOL 4 SKOOL"],
        [/o!rul8/i, "O!RUL8,2?"], [/butter/i, "Butter"], [/permission to dance|ptd/i, "Permission to Dance"],
        [/dynamite/i, "Dynamite"], [/yet to come/i, "Yet To Come"], [/take two/i, "Take Two"],
        [/arirang/i, "ARIRANG"], [/\bbe\b/i, "BE"], [/the most beautiful moment|花様年華|hyyh/i, "花様年華"],
        [/young forever/i, "Young Forever"], [/face yourself/i, "FACE YOURSELF"], [/lights|boy with luv/i, "Lights/Boy With Luv"],
        [/army ?bomb|アミボム/i, "アミボム"], [/exhibition|展示/i, "展示会"], [/popup|pop-?up|ポップアップ/i, "POP-UP"],
        [/fc|ファンクラブ|membership/i, "FC"], [/japan|日本|japanese/i, "日本盤/日本公演"], [/korea|韓国/i, "韓国盤"],
        [/サイン会|fansign|fan ?sign/i, "サイン会"], [/ヨントン|video ?call/i, "ヨントン"],
        [/特典|benefit|pob|pre-?order/i, "特典"], [/album|アルバム/i, "アルバム"]
      ];
      const seriesOf = (r) => {
        const t = r.title || "";
        const quoted = t.match(/[『「]([^』」]{2,30})[』」]/);
        const hits = [];
        for (const [re, label] of SERIES) if (re.test(t) && !hits.includes(label)) hits.push(label);
        const year = t.match(/20(1[3-9]|2[0-9])/);
        let series = hits.slice(0, 2).join(" / ");
        if (quoted && !series.includes(quoted[1])) series = series ? quoted[1] + " / " + series : quoted[1];
        if (year && !series.includes(year[0])) series = series ? series + " " + year[0] : year[0] + "年";
        return series || "トレカ";
      };
      const pcScore = (r) => { const t = r.title.toLowerCase(); let s = 0;
        // 集合画像（テンプレート/一覧シート）は1枚ずつ表示に合わないので大きく下げる
        if (/template|wishlist|wish list|checklist|一覧|まとめ|コンプ|全種|collection|all photocards|photocard set|set of|binder|grid|collage|printable|free to print|print set|set \d|a4 size|sticker sheet/.test(t)) s -= 85;
        if (/wikipedia|news|herald|times|dispatch|soompi|koreaboo/.test(r.host)) s -= 60;
        if (/photocard|photo card|トレカ|포카|\bpoca\b|\bpc\b/.test(t)) s += 35;
        if (/pinterest|x\.com|twitter|tiktok|reddit|instagram/.test(r.host)) s += 12;
        if (/selfie|selca|wallpaper|fanart|drawing|poster|album cover|concept photo|teaser/.test(t)) s -= 35;
        // トレカは縦長（55:85 ≒ 高さ/幅1.55）。比率が近い単体カードを優先
        if (r.w && r.h) { const ratio = r.h / r.w;
          if (ratio >= 1.3 && ratio <= 1.8) s += 50;
          else if ((ratio >= 1.15 && ratio < 1.3) || (ratio > 1.8 && ratio <= 2.1)) s += 18;
          else if (ratio < 0.95) s -= 65;
          else if (ratio < 1.15) s -= 40;
          else s -= 35;
        }
        if (r.shop === 0) s -= 100;
        s += Math.min(r.w || 0, 1200) / 60; if (r.w && r.w < 250) s -= 30;
        return s; };
      results.forEach((r) => { r.series = seriesOf(r); });
      results.sort((a, b) => pcScore(b) - pcScore(a));
    } else { results.sort((a, b) => a.shop - b.shop); }
    // 画質厳選: 幅が判明していて600px未満の小画像は、候補が足りる限り除外
    let pool = results;
    if (kind !== "goods") {
      const hi = results.filter((r) => !r.w || r.w >= (kind === "photocard" ? 350 : 800));
      if (hi.length >= 12) pool = hi;
      if (kind !== "photocard") {
        const hi2 = pool.filter((r) => !r.w || r.w >= 1000);
        if (hi2.length >= 20) pool = hi2;
        const hi3 = pool.filter((r) => !r.w || r.w >= 1200);
        if (hi3.length >= 24) pool = hi3;
      }
    }
    const out = pool.slice(0, 40).map(({ title, link, thumb, img, host, w, h, series }) => ({ title, link, thumb, img, host, w, h, series: series || "" }));
    if (out.length) imgSearchCache.set(cacheKey, { at: Date.now(), results: out });
    if (imgSearchCache.size > 200) imgSearchCache.delete(imgSearchCache.keys().next().value);
    json({ results: out });
    return;
  }
  if (url.pathname === "/api/album") {
    const id = url.searchParams.get("id") || "";
    if (!/^\d+$/.test(id)) { json({ error: "bad id" }, 400); return; }
    try {
      const res = await dzFetch("https://api.deezer.com/album/" + id + "/tracks?limit=50");
      if (!res.ok) { json({ tracks: [] }, 502); return; }
      const data = await res.json();
      json({ tracks: (data.data || []).map((r) => ({ trackName: r.title || "", artistName: (r.artist && r.artist.name) || "", previewUrl: r.preview || "" })) });
    } catch { json({ tracks: [] }, 502); }
    return;
  }
  if (url.pathname === "/api/youtube") {
    const id = url.searchParams.get("id") || "";
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) { json({ error: "bad id" }, 400); return; }
    try {
      const res = await fetch("https://www.youtube.com/oembed?url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id) + "&format=json", { headers: { "Accept": "application/json" } });
      if (!res.ok) { json({ title: "YouTube動画", author: "", thumbnail: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" }); return; }
      const data = await res.json();
      json({ title: String(data.title || "YouTube動画").slice(0, 100), author: String(data.author_name || "").slice(0, 100), thumbnail: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" });
    } catch { json({ title: "YouTube動画", author: "", thumbnail: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" }); }
    return;
  }
  if (url.pathname === "/api/ytsearch") {
    const q = (url.searchParams.get("q") || "").trim().slice(0, 80);
    if (!q) { json({ results: [] }); return; }
    const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
    const mk = (id, title, artist) => ({ youtubeId: id, title: String(title || "YouTube動画").slice(0, 100), artist: String(artist || "YouTube").slice(0, 100), artworkUrl: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" });
    try {
      const res = await fetch("https://www.youtube.com/youtubei/v1/search?prettyPrint=false", {
        method: "POST", headers: { "Content-Type": "application/json", "User-Agent": UA, "Accept-Language": "ja" },
        signal: AbortSignal.timeout(8000), body: JSON.stringify({ context: { client: { clientName: "WEB", clientVersion: "2.20240101.00.00", hl: "ja", gl: "JP" } }, query: q, ...(url.searchParams.get("sort") === "relevance" ? {} : { params: "CAMSAhAB" }) }),
      });
      if (res.ok) {
        const text = await res.text(); const results = []; const seen = new Set();
        const re = /"videoRenderer":\{"videoId":"([A-Za-z0-9_-]{11})"[\s\S]{0,1500}?"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/g;
        let m;
        while ((m = re.exec(text)) && results.length < 15) {
          if (seen.has(m[1])) continue; seen.add(m[1]);
          let title = m[2]; try { title = JSON.parse('"' + title + '"'); } catch {}
          const tail = text.slice(m.index, m.index + 5000);
          const owner = tail.match(/"ownerText":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/);
          let channel = "YouTube";
          if (owner) { try { channel = JSON.parse('"' + owner[1] + '"'); } catch { channel = owner[1]; } }
          results.push(mk(m[1], title, channel));
        }
        if (results.length) { json({ results }); return; }
      }
    } catch {}
    for (const host of ["pipedapi.kavin.rocks", "pipedapi.adminforge.de", "api.piped.yt", "pipedapi.leptons.xyz"]) {
      try {
        const res = await fetch("https://" + host + "/search?q=" + encodeURIComponent(q) + "&filter=videos", { headers: { "User-Agent": UA, "Accept": "application/json" } });
        if (!res.ok) continue;
        const data = await res.json();
        const items = (data.items || []).filter((i) => i.url && i.url.indexOf("/watch?v=") === 0);
        if (!items.length) continue;
        json({ results: items.slice(0, 15).map((i) => mk(i.url.slice(9, 20), i.title, i.uploaderName)) }); return;
      } catch {}
    }
    for (const host of ["inv.nadeko.net", "invidious.nerdvpn.de", "yt.artemislena.eu", "invidious.privacyredirect.com"]) {
      try {
        const res = await fetch("https://" + host + "/api/v1/search?q=" + encodeURIComponent(q) + "&type=video", { headers: { "User-Agent": UA, "Accept": "application/json" } });
        if (!res.ok) continue;
        const data = await res.json();
        const items = (Array.isArray(data) ? data : []).filter((i) => i.videoId);
        if (!items.length) continue;
        json({ results: items.slice(0, 15).map((i) => mk(i.videoId, i.title, i.author)) }); return;
      } catch {}
    }
    json({ results: [] }, 502); return;
  }
  json({ error: "not found" }, 404);
});

server.listen(PORT, () => console.log("listening on " + PORT));
