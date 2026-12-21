const $ = (s, r = document) => r.querySelector(s);
let page = document.body.dataset.page;
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(pointer: fine)").matches;
const root = document.documentElement;
const fmt = d => { const x = new Date(d); return isNaN(x) ? d : x.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }); };
const mk = (cls) => { const e = document.createElement("div"); e.className = cls; document.body.appendChild(e); return e; };
const socialsHTML = () => `<div class="socials">${SOCIALS.map(s =>
  `<a href="${s.url}" target="_blank" rel="noopener" style="--c:${s.color}"><i></i>${s.name}</a>`).join("")}</div>`;
const isHead = t => t.startsWith("## ");
const isMedia = t => /^(img|video):/.test(t);
const proj = slug => PROJECTS.find(p => p.slug === slug);
const cover = p => p.cover || (proj(p.project) || {}).img || "assets/img/blog-cover.svg";
const curOf = pg => pg === "post" ? "blog" : pg;
const fmtT = s => { s = Math.max(0, s || 0); return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"); };
const splitTitle = s => { const q = s.match(/^(.*) by (.+)$/); return q ? [q[1], q[2]] : [s, ""]; };
const coverOf = i => {
  const t = TRACKS[i]; if (t && t.cover) return t.cover;
  const h = (i * 47 + 210) % 360;
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h},70%,45%)'/><stop offset='1' stop-color='hsl(${h + 40},70%,65%)'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/><text x='50' y='66' font-size='46' text-anchor='middle' fill='white' fill-opacity='.85'>&#9834;</text></svg>`);
};
/* Cover bulat berputar di header dan footer mengikuti lagu yang diputar */
function syncNow() {
  if (!window.PLAYER) return;
  const c = coverOf(PLAYER.index), n = $("#npname");
  document.querySelectorAll(".disc").forEach(im => { if (im.getAttribute("src") !== c) im.src = c; im.classList.toggle("spin", PLAYER.playing); });
  if (n) n.textContent = TRACKS[PLAYER.index].title;
}
addEventListener("player", syncNow);

/* Dock navigasi kiri */
const links = [["index.html", "Beranda", "home"], ["experience.html", "Pengalaman", "experience"], ["blog.html", "Blog", "blog"], ["websites.html", "Website", "websites"], ["contact.html", "Kontak", "contact"]];
const ICONS = {
  websites: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 010 18a14 14 0 010-18"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2"/><path d="M3 13h18"/>',
  blog: '<path d="M2 4h7a3 3 0 013 3v13a2 2 0 00-2-2H2z"/><path d="M22 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8z"/>',
  contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};
document.body.insertAdjacentHTML("afterbegin", `<nav class="dock" aria-label="Utama">${links.map(l =>
  `<a href="${l[0]}" data-p="${l[2]}" aria-label="${l[1]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[l[2]]}</svg><span>${l[1]}</span></a>`).join("")}</nav>`);

/* Header: nama, pemutar musik, mode terang/gelap */
const PI = {
  prev: '<polygon points="19 20 9 12 19 4 19 20" fill="currentColor"/><line x1="5" y1="19" x2="5" y2="5"/>',
  next: '<polygon points="5 4 15 12 5 20 5 4" fill="currentColor"/><line x1="19" y1="5" x2="19" y2="19"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/>',
  pause: '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',
  vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M19 5a10 10 0 010 14"/>',
  mute: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="16" y1="9" x2="22" y2="15"/><line x1="22" y1="9" x2="16" y2="15"/>'
};
const pbtn = (id, label, ic, cls = "") => `<button class="pbtn ${cls}" id="${id}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg></button>`;
$("#top").innerHTML = `<div class="wrap"><div class="hl"><a class="brand" href="index.html">Mahasta Banendra</a><span class="visits" title="Jumlah pengunjung website">Pengunjung: <b id="vcount">...</b></span></div>
<div class="lyrics none" id="lyrics" tabindex="0" aria-label="Lirik lagu">
  <div class="lcur" id="lcur"><span class="ic" aria-hidden="true">&#9834;</span><span id="ltxt">Lirik belum ditambahkan</span></div>
  <div class="lpanel"><div class="lbox" id="lbox"><div class="llines" id="llines"></div></div></div>
</div>
<div class="right">
<div class="player" id="player" role="group" aria-label="Pemutar musik">
  <a class="ptitle" id="ptitle" href="playtrack.html" title="Buka Playtrack"><img class="disc" alt="" src=""><span class="tw"><span></span></span></a>
  ${pbtn("pprev", "Lagu sebelumnya", PI.prev)}${pbtn("pplay", "Putar musik", PI.play, "play")}${pbtn("pnext", "Lagu berikutnya", PI.next)}
  <div class="vol">${pbtn("pvol", "Volume", PI.vol)}<div class="vpop"><div class="vbox"><div class="vtrack" id="vtrack" role="slider" tabindex="0" aria-label="Atur volume" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60"><div class="vfill" id="vfill"></div><div class="vthumb" id="vthumb"></div></div><output class="vnum" id="vnum">60</output></div></div></div>
</div>
<button class="theme" id="theme" aria-label="Ganti mode terang atau gelap"></button></div></div>`;
$("#foot").innerHTML = `<div class="wrap"><p>© ${new Date().getFullYear()} ${SITE.name}. </p><a class="np" href="playtrack.html" title="Buka Playtrack"><img class="disc" alt="" src=""><span class="npt"><small>Playtrack</small><b id="npname">Putar lagu</b></span></a>${socialsHTML()}</div>`;
$("#theme").addEventListener("click", () => {
  const dark = root.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
});

/* Isi artikel: teks, foto, atau video */
const split = s => s.split("|").map(x => x.trim());
function block(t) {
  if (isHead(t)) return `<h3>${t.slice(3)}</h3>`;
  if (t.startsWith("img:")) { const [s, c = ""] = split(t.slice(4)); return `<figure class="media"><img src="${s}" alt="${c}" loading="lazy">${c ? `<figcaption>${c}</figcaption>` : ""}</figure>`; }
  if (t.startsWith("video:")) { const [s, c = ""] = split(t.slice(6)); return `<figure class="media"><video src="${s}" controls preload="metadata" playsinline></video>${c ? `<figcaption>${c}</figcaption>` : ""}</figure>`; }
  return `<p>${t}</p>`;
}

let heroStop = () => {};
function heroRotator() {
  const h = $("#rot"), fig = $("#slides");
  if (!h || !fig || typeof HERO === "undefined" || !HERO.length) return () => {};
  const ms = typeof HERO_MS === "number" ? HERO_MS : 5000;
  h.innerHTML = HERO.map(s => `<span class="g" aria-hidden="true">${s.text}</span>`).join("") + '<span class="live"></span>';
  fig.innerHTML = HERO.map(s => `<img src="${s.img}" alt="${s.alt || "Foto Mahasta Banendra"}" decoding="async">`).join("")
    + `<div class="dots">${HERO.map((s, i) => `<button aria-label="Tampilkan foto ${i + 1}"></button>`).join("")}</div>`;
  const live = h.lastElementChild, imgs = fig.querySelectorAll("img"), dots = fig.querySelectorAll(".dots button");
  let timers = [], tt = 0;
  const stop = () => { timers.forEach(clearTimeout); timers = []; clearTimeout(tt); };
  const cycle = n => {
    stop();
    imgs.forEach((im, k) => im.classList.toggle("on", k === n)); dots.forEach((d, k) => d.setAttribute("aria-current", k === n));
    const txt = HERO[n].text; live.classList.remove("out");
    if (RM) { live.textContent = txt; return; }
    let c = 0; const step = () => { live.textContent = txt.slice(0, ++c); if (c < txt.length) tt = setTimeout(step, 34); }; step();
    timers.push(setTimeout(() => live.classList.add("out"), ms - 450), setTimeout(() => cycle((n + 1) % HERO.length), ms));
  };
  dots.forEach((d, k) => d.addEventListener("click", () => cycle(k)));
  imgs[0].classList.add("on"); dots[0].setAttribute("aria-current", true);
  const first = () => cycle(0);
  if (root.classList.contains("loading")) addEventListener("ready", first, { once: true }); else first();
  return () => { removeEventListener("ready", first); stop(); };
}

/* Isi tiap halaman */
function route(initial) {
  heroStop(); heroStop = () => {};
  page = document.body.dataset.page;
  document.querySelectorAll(".dock a").forEach(a => curOf(page) === a.dataset.p ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));

  if (page === "home") {
    $("#projects").innerHTML = PROJECTS.slice(0, 3).map((p, i) => `
      <button class="card" data-i="${i}" aria-haspopup="dialog">
        <img src="${p.img}" alt="Gambar ${p.title}" loading="lazy">
        <div class="body"><h3>${p.title}</h3><p>${p.short}</p>
        <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join("")}</div></div></button>`).join("");
    const dlg = $("#dlg");
    $("#projects").addEventListener("click", e => {
      const c = e.target.closest(".card"); if (!c) return;
      const p = PROJECTS[c.dataset.i];
      dlg.innerHTML = `<button class="x" aria-label="Tutup" onclick="this.closest('dialog').close()">×</button>
        <img src="${p.img}" alt=""><div class="dlg"><h3>${p.title}</h3><p>${p.detail}</p>
        <div class="row"><a class="btn primary" href="post.html?id=${p.slug}" onclick="this.closest('dialog').close()">Baca di blog</a>
        <button class="btn" onclick="this.closest('dialog').close()">Tutup</button></div></div>`;
      dlg.showModal();
    });
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    $("#socials").innerHTML = socialsHTML();
    const thumb = v => { if (v.thumb) return v.thumb; const m = v.url.match(/(?:v=|youtu\.be\/)([\w-]{6,})/); return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : ""; };
    $("#videos").innerHTML = VIDEOS.slice(0, 3).map(v => `
      <a class="vcard" href="${v.url}" target="_blank" rel="noopener">
        <div class="thumb"><img src="${thumb(v)}" alt="Thumbnail: ${v.title}" loading="lazy"></div>
        <div class="body"><h3>${v.title}</h3><small>${fmt(v.date)}. Klik Guys</small></div></a>`).join("");
    $("#yt").href = SOCIALS[0].url;
    heroStop = heroRotator();
  }

  if (page === "blog") {
    const list = $("#posts"), bar = $("#filters");
    const cats = [["", "Semua"], ...PROJECTS.map(p => [p.slug, p.title])];
    const draw = f => {
      bar.innerHTML = cats.map(c => `<button aria-pressed="${c[0] === f}" data-f="${c[0]}">${c[1]}</button>`).join("");
      list.innerHTML = POSTS.filter(p => !f || p.project === f).map(p => `
        <a class="pcard" href="post.html?id=${p.id}"><img src="${cover(p)}" alt="" loading="lazy">
        <div class="b"><small>${fmt(p.date)}</small><h3>${p.title}</h3><p>${p.body.find(t => !isHead(t) && !isMedia(t))}</p><span class="more">Baca selengkapnya</span></div></a>`).join("")
        || "<p>Belum ada tulisan untuk bagian ini.</p>";
    };
    bar.addEventListener("click", e => { if (e.target.dataset.f !== undefined) draw(e.target.dataset.f); });
    draw("");
  }

  if (page === "post") {
    const id = new URLSearchParams(location.search).get("id");
    const i = POSTS.findIndex(p => p.id === id), p = POSTS[i], art = $("#article");
    if (!p) art.innerHTML = `<h1>Tulisan tidak ditemukan</h1><p class="sub">Pilih tulisan lain dari daftar blog.</p><a class="btn primary" href="blog.html" style="margin-top:1.5rem">Ke daftar blog</a>`;
    else {
      document.title = p.title + " | " + SITE.name;
      const pr = proj(p.project);
      const nav = (q, label) => q ? `<a class="btn" href="post.html?id=${q.id}">${label}: ${q.title}</a>` : "<span></span>";
      art.innerHTML = `<a class="back" href="blog.html">Kembali ke blog</a><br><span class="tag">${pr ? pr.title : "Umum"}</span>
        <h1>${p.title}</h1><p class="meta">${fmt(p.date)}</p>
        <img class="cover" src="${cover(p)}" alt="">
        <div class="prose">${p.body.map(block).join("")}</div>
        <div class="nextrow">${nav(POSTS[i - 1], "Sebelumnya")}${nav(POSTS[i + 1], "Berikutnya")}</div>`;
    }
  }

  if (page === "experience") {
    $("#timeline").innerHTML = EXPERIENCE.map(x => `<div class="step"><time>${x.time}</time><h3>${x.title}</h3><p>${x.text}</p></div>`).join("");
  }
  if (page === "contact") {
    $("#socials").innerHTML = socialsHTML();
    $("#form").addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target);
      window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(`Halo ${SITE.name}, saya ${f.get("nama")}.\n${f.get("pesan")}`)}`, "_blank");
    });
  }
  if (page === "websites") {
    const dlg = $("#ask");
    $("#sites").innerHTML = WEBSITES.map((w, i) => `
      <button class="card" data-i="${i}" aria-haspopup="dialog">
        <img src="${w.img}" alt="Gambar ${w.title}" loading="lazy">
        <div class="body"><h3>${w.title}</h3><p>${w.desc}</p></div></button>`).join("");
    $("#sites").addEventListener("click", e => {
      const c = e.target.closest(".card"); if (!c) return;
      const w = WEBSITES[c.dataset.i];
      dlg.innerHTML = `<div class="dlg"><h3>Apakah kamu ingin melanjutkan ke website?</h3>
        <p><b>${w.title}</b><br><span class="url">${w.url.replace(/^https?:\/\//, "")}</span></p>
        <div class="row"><a class="btn primary" href="${w.url}" target="_blank" rel="noopener" onclick="this.closest('dialog').close()">Ya</a>
        <button class="btn" onclick="this.closest('dialog').close()">Tidak, nanti saja</button></div></div>`;
      dlg.showModal();
    });
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  }
  if (page === "music") {
    const list = $("#tracks"), bar = $("#pbar"), box = $("#ptlbox"), lines = $("#ptllines");
    const IC = {
      shuf: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
      rep: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/>'
    };
    const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    bar.innerHTML = `<div class="ptime"><span id="tcur">0:00</span><input id="pseek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Posisi lagu"><span id="tdur">0:00</span></div>
      <div class="prow">
        <div class="pnow"><img id="pcov" class="cov" alt="" src=""><div><b id="pname"></b><small id="part"></small></div></div>
        <div class="pctl"><button class="pbtn" id="bprev" aria-label="Lagu sebelumnya">${ic(PI.prev)}</button><button class="pill" id="bplay"></button><button class="pbtn" id="bnext" aria-label="Lagu berikutnya">${ic(PI.next)}</button></div>
        <div class="pex"><button class="pbtn" id="bshuf" aria-label="Acak">${ic(IC.shuf)}</button><button class="pbtn" id="brep" aria-label="Ulangi">${ic(IC.rep)}</button></div>
      </div>`;
    const seek = $("#pseek"); let drag = false;
    const drawList = () => {
      const cur = PLAYER.index, on = PLAYER.playing;
      list.innerHTML = TRACKS.map((t, i) => `<li><button class="trk ${i === cur ? "cur" : ""}" data-i="${i}" aria-label="Putar ${t.title}">
        <span class="n">${i === cur && on ? '<i class="eq"><b></b><b></b><b></b></i>' : String(i + 1).padStart(2, "0")}</span>
        <img class="cov" src="${coverOf(i)}" alt="">
        <span class="tt">${t.title}</span><span class="st">${i === cur ? (on ? "Sedang diputar" : "Dijeda") : "Putar"}</span></button></li>`).join("");
    };
    const drawBar = () => {
      const [nm, ar] = splitTitle(TRACKS[PLAYER.index].title), on = PLAYER.playing;
      $("#pcov").src = coverOf(PLAYER.index); $("#pname").textContent = nm; $("#part").textContent = ar;
      $("#bplay").innerHTML = ic(on ? PI.pause : PI.play) + `<span>${on ? "Pause" : "Play"}</span>`;
      $("#bshuf").classList.toggle("on", PLAYER.shuffle);
      const r = $("#brep"); r.classList.toggle("on", PLAYER.repeat !== "off"); r.dataset.m = PLAYER.repeat;
      $("#ptltitle").textContent = TRACKS[PLAYER.index].title;
    };
    const setSeek = (t, d) => { seek.max = d || 100; seek.value = t; seek.style.setProperty("--p", (d ? t / d * 100 : 0) + "%"); $("#tcur").textContent = fmtT(t); $("#tdur").textContent = fmtT(d); };
    const hl = (k, smooth = true) => {
      const prev = lines.querySelector(".on"); if (prev) prev.classList.remove("on");
      const el = k >= 0 && lines.querySelector(`[data-k="${k}"]`); if (!el) return;
      el.classList.add("on"); box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2, behavior: smooth ? "smooth" : "auto" });
    };
    const drawLyr = () => {
      const L = PLAYER.lines;
      lines.innerHTML = L.length ? L.map((l, k) => `<p data-k="${k}">${l.x}</p>`).join("") : '<p class="empty">Lirik belum ditambahkan untuk lagu ini.</p>';
      hl(PLAYER.line, false);
    };
    const alive = () => document.body.contains(bar);
    const onP = () => { if (!alive()) return gone(); drawList(); drawBar(); };
    const onL = () => { if (!alive()) return gone(); drawLyr(); };
    const onK = e => { if (!alive()) return gone(); hl(e.detail); };
    const gone = () => { removeEventListener("player", onP); removeEventListener("lyrics", onL); removeEventListener("lyricline", onK); };
    addEventListener("player", onP); addEventListener("lyrics", onL); addEventListener("lyricline", onK);
    list.onclick = e => { const b = e.target.closest(".trk"); if (!b) return; const n = +b.dataset.i; n === PLAYER.index ? PLAYER.toggle() : PLAYER.play(n); };
    lines.onclick = e => { const p = e.target.closest("p[data-k]"); if (p) PLAYER.seek(PLAYER.lines[+p.dataset.k].t); };
    $("#bprev").onclick = () => PLAYER.prev(); $("#bnext").onclick = () => PLAYER.next(); $("#bplay").onclick = () => PLAYER.toggle();
    $("#bshuf").onclick = () => PLAYER.toggleShuffle(); $("#brep").onclick = () => PLAYER.cycleRepeat();
    seek.addEventListener("input", () => { drag = true; setSeek(+seek.value, PLAYER.duration); });
    seek.addEventListener("change", () => { PLAYER.seek(+seek.value); drag = false; });
    drawList(); drawBar(); drawLyr();
    (function loop() { if (!alive()) return; if (!drag) setSeek(PLAYER.time, PLAYER.duration); requestAnimationFrame(loop); })();
  }
  if (!initial) reveal();
}


let busy = false;
async function go(url, push = true) {
  if (busy) return; busy = true;
  const main = $("main");
  try {
    const res = await fetch(url); if (!res.ok) throw 0;
    const doc = new DOMParser().parseFromString(await res.text(), "text/html"), next = doc.querySelector("main");
    if (!next) throw 0;
    if (!RM) { main.style.transition = "opacity .15s"; main.style.opacity = 0; await new Promise(r => setTimeout(r, 160)); }
    main.innerHTML = next.innerHTML;
    document.body.dataset.page = doc.body.dataset.page; document.title = doc.title;
    if (push) history.pushState(null, "", url);
    scrollTo(0, 0); dispatchEvent(new Event("route"));
    route(false);
    main.style.transition = "opacity .35s"; main.style.opacity = 1;
    setTimeout(() => { main.style.transition = ""; main.style.opacity = ""; }, 400);
  } catch (e) { location.href = url; }
  busy = false;
}
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]"); if (!a || a.target || a.hasAttribute("download")) return;
  if (a.closest(".dock")) a.blur();
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || !/\.html$/.test(u.pathname)) return;
  e.preventDefault();
  if (u.pathname === location.pathname && u.search === location.search) { scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); return; }
  go(u.href);
});
addEventListener("popstate", () => go(location.href, false));

/* Pemutar musik */
function player() {
  const box = $("#player");
  if (typeof TRACKS === "undefined" || !TRACKS.length) { box.remove(); return; }
  const a = new Audio(); a.preload = "metadata";
  let saved = {}; try { saved = JSON.parse(localStorage.getItem("player") || "{}"); } catch (e) {}
  let i = Math.min(saved.i || 0, TRACKS.length - 1), lastSave = 0;
  const icon = (id, ic) => $(`#${id} svg`).innerHTML = ic, emit = () => dispatchEvent(new Event("player"));
  a.volume = typeof saved.v === "number" ? Math.max(0, Math.min(1, saved.v)) : 0.6;
  const save = () => { try { localStorage.setItem("player", JSON.stringify({ i, t: a.currentTime, v: a.volume, playing: !a.paused })); } catch (e) {} };
  const label = () => {
    const t = $("#ptitle"), w = t.querySelector(".tw"), s = w.firstElementChild;
    s.textContent = TRACKS[i].title; t.classList.remove("m");
    requestAnimationFrame(() => { const d = w.clientWidth - s.scrollWidth; if (d < 0) { s.style.setProperty("--d", d + "px"); t.classList.add("m"); } });
  };

  /* Slider volume buatan sendiri: bisa mentok 0 dan 100, tetap terbuka selama digeser */
  const vol = $(".vol"), track = $("#vtrack"), fill = $("#vfill"), thumb = $("#vthumb"), num = $("#vnum"), TH = 18;
  const paint = () => {
    const h = track.clientHeight, px = a.volume * (h - TH);
    thumb.style.bottom = px + "px"; fill.style.height = px + TH / 2 + "px";
    num.textContent = Math.round(a.volume * 100); track.setAttribute("aria-valuenow", num.textContent);
    icon("pvol", a.volume === 0 ? PI.mute : PI.vol);
  };
  const setV = v => { v = Math.max(0, Math.min(1, v)); if (v < 0.03) v = 0; if (v > 0.97) v = 1; a.volume = v; paint(); save(); };
  const fromY = y => { const r = track.getBoundingClientRect(); return (r.bottom - TH / 2 - y) / (r.height - TH); };
  track.addEventListener("pointerdown", e => { e.preventDefault(); track.setPointerCapture(e.pointerId); vol.classList.add("drag"); setV(fromY(e.clientY)); });
  track.addEventListener("pointermove", e => { if (track.hasPointerCapture(e.pointerId)) setV(fromY(e.clientY)); });
  ["pointerup", "pointercancel"].forEach(ev => track.addEventListener(ev, () => vol.classList.remove("drag")));
  track.addEventListener("keydown", e => {
    const k = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[e.key];
    if (k) { e.preventDefault(); setV(a.volume + k); } else if (e.key === "Home") setV(0); else if (e.key === "End") setV(1);
  });
  vol.addEventListener("wheel", e => { e.preventDefault(); e.stopPropagation(); setV(a.volume + (e.deltaY < 0 ? 0.05 : -0.05)); }, { passive: false });
  $("#pvol").addEventListener("click", () => {
    if (matchMedia("(hover: none)").matches) { vol.classList.toggle("open"); return; } if (a.volume > 0) { a.dataset.v = a.volume; setV(0); } else setV(+a.dataset.v || 0.6); });

  /* Lirik */
  let L = [], li = -1, raf = 0;
  const parseLrc = s => {
    const out = [];
    String(s || "").split(/\r?\n/).forEach(row => {
      const ts = [...row.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)], x = row.replace(/\[[^\]]*\]/g, "").trim() || "\u266A";
      ts.forEach(q => out.push({ t: +q[1] * 60 + +q[2], x }));
    });
    return out.sort((p, q) => p.t - q.t);
  };
  const showLine = k => {
    dispatchEvent(new CustomEvent("lyricline", { detail: k }));
    const chip = $("#lcur"), t = $("#ltxt"), box = $("#lbox"), lines = $("#llines");
    t.textContent = L.length ? (k >= 0 ? L[k].x : "\u266A") : "Lirik belum ditambahkan";
    chip.classList.remove("in"); void chip.offsetWidth; chip.classList.add("in");
    const prev = lines.querySelector(".on"); if (prev) prev.classList.remove("on");
    const el = lines.children[k]; if (!el) return;
    el.classList.add("on"); box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2, behavior: "smooth" });
  };
  const update = () => {
    if (!L.length) return;
    const tm = a.currentTime + 0.12; let k = -1;
    for (let q = 0; q < L.length; q++) { if (L[q].t <= tm) k = q; else break; }
    if (k !== li) { li = k; showLine(k); }
  };
  const loop = () => { update(); raf = a.paused ? 0 : requestAnimationFrame(loop); };
  const setLyrics = () => {
    L = parseLrc(TRACKS[i].lrc); li = -2;
    $("#llines").innerHTML = L.map((l, k) => `<p data-k="${k}">${l.x}</p>`).join("");
    dispatchEvent(new Event("lyrics"));
    $("#lyrics").classList.toggle("none", !L.length); update(); if (li === -2) { li = -1; showLine(-1); }
  };
  $("#llines").addEventListener("click", e => {
    const p = e.target.closest("p"); if (!p) return;
    a.currentTime = L[+p.dataset.k].t; if (a.paused) a.play().catch(() => {}); update();
  });
  a.addEventListener("play", () => { if (!raf) raf = requestAnimationFrame(loop); });
  a.addEventListener("seeked", update);

  const load = (n, play) => { i = (n + TRACKS.length) % TRACKS.length; a.src = TRACKS[i].src; label(); setLyrics(); if (play) a.play().catch(() => {}); save(); emit(); };
  a.src = TRACKS[i].src; label(); setLyrics(); paint();
  if (saved.t) a.addEventListener("loadedmetadata", () => { a.currentTime = saved.t; }, { once: true });
  a.addEventListener("play", () => { icon("pplay", PI.pause); $("#pplay").setAttribute("aria-label", "Jeda musik"); emit(); });
  a.addEventListener("pause", () => { icon("pplay", PI.play); $("#pplay").setAttribute("aria-label", "Putar musik"); save(); emit(); });
  let shuffle = false, repeat = "all";
  const next = () => {
    if (shuffle && TRACKS.length > 1) { let n; do { n = Math.floor(Math.random() * TRACKS.length); } while (n === i); load(n, true); } else load(i + 1, true);
  };
  const prev = () => { if (a.currentTime > 3) { a.currentTime = 0; update(); } else load(i - 1, true); };
  a.addEventListener("ended", () => {
    if (repeat === "one") { a.currentTime = 0; a.play().catch(() => {}); }
    else if (repeat === "off" && !shuffle && i === TRACKS.length - 1) { emit(); }
    else next();
  });
  a.addEventListener("timeupdate", () => { if (Date.now() - lastSave > 1500) { lastSave = Date.now(); save(); } });
  const toggle = () => a.paused ? a.play().catch(() => {}) : a.pause();
  $("#pplay").addEventListener("click", toggle);
  $("#pprev").addEventListener("click", prev);
  $("#pnext").addEventListener("click", next);
  document.addEventListener("click", e => { if (!e.target.closest(".vol")) vol.classList.remove("open"); });
  addEventListener("pagehide", save);
  window.PLAYER = {
    get index() { return i; }, get playing() { return !a.paused; }, get time() { return a.currentTime; },
    get duration() { return isFinite(a.duration) ? a.duration : 0; }, get lines() { return L; }, get line() { return li; },
    get shuffle() { return shuffle; }, get repeat() { return repeat; },
    play: n => load(n, true), toggle, next, prev, seek: t => { a.currentTime = t; update(); },
    toggleShuffle: () => { shuffle = !shuffle; emit(); }, cycleRepeat: () => { repeat = { all: "one", one: "off", off: "all" }[repeat]; emit(); }
  };
  syncNow();
  if (saved.playing) a.play().catch(() => {});
}

/* Scroll halus ala inertia */
function smoothScroll() {
  if (RM || !FINE) return;
  let target = scrollY, now = scrollY, run = false;
  const max = () => document.documentElement.scrollHeight - innerHeight;
  const loop = () => { const d = target - now; now += d * 0.085; scrollTo(0, now); if (Math.abs(d) > 0.4) requestAnimationFrame(loop); else run = false; };
  addEventListener("wheel", e => {
    if (e.ctrlKey || document.querySelector("dialog[open]")) return;
    e.preventDefault();
    target = Math.max(0, Math.min(max(), target + e.deltaY * (e.deltaMode === 1 ? 32 : 1)));
    if (!run) { run = true; now = scrollY; requestAnimationFrame(loop); }
  }, { passive: false });
  addEventListener("scroll", () => { if (!run) target = now = scrollY; }, { passive: true });
  addEventListener("route", () => { target = now = scrollY; });
}

/* Kursor: logo atom tepat di titik pointer */
function cursorFx() {
  if (!FINE) return;
  const atom = document.createElement("div"); atom.id = "atom"; atom.setAttribute("popover", "manual"); atom.setAttribute("aria-hidden", "true");
  const orbit = (rot, dur) => `<g transform="rotate(${rot})"><ellipse rx="16" ry="6" fill="none" stroke="currentColor" stroke-width="1.1"/><circle r="1.8" fill="currentColor"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M16 0 A16 6 0 1 1 -16 0 A16 6 0 1 1 16 0"/></circle></g>`;
  atom.innerHTML = `<svg viewBox="-20 -20 40 40" width="34" height="34"><g>${orbit(0, 1.6)}${orbit(60, 2)}${orbit(120, 2.4)}<circle r="2.6" fill="currentColor"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="9s" repeatCount="indefinite"/></g></svg>`;
  document.body.appendChild(atom);
  const show = () => { try { atom.hidePopover(); } catch (e) {} try { atom.showPopover(); } catch (e) {} };
  show();
  if (RM) atom.firstElementChild.pauseAnimations();
  const sm = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function () { sm.call(this); show(); };
  addEventListener("mousemove", e => { atom.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; atom.style.opacity = 1; }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { atom.style.opacity = 0; });
  addEventListener("mouseover", e => atom.classList.toggle("hov", !!e.target.closest("a,button,.card,.pcard,.vcard,.trk,input,textarea,[role=slider],.lyrics")));
  addEventListener("mousedown", () => atom.classList.add("press"));
  addEventListener("mouseup", () => atom.classList.remove("press"));
}

function circuitBg() {
  const cv = document.createElement("canvas"); cv.id = "bg"; document.body.prepend(cv);
  const g = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2), S = 44;
  const off = document.createElement("canvas"); off.width = 128; off.height = 64;
  const o = off.getContext("2d", { willReadFrequently: true });
  const VOLTS = ["5V", "3.3V", "12V", "GND", "VCC", "9V"], HOT = ["5V", "12V", "9V", "VCC"];
  /* Teks yang tampil bergantian di layar OLED. Tambah atau ubah barisnya di sini. */
  const PHR = (typeof OLED_LINES !== "undefined" && OLED_LINES.length) ? OLED_LINES : [["Haloo!"], ["Aku Mahasta", "Banendra"], ["Siswa SMK", "Kelas XI TITL"], ["Suka bikin", "prototype"], ["Arduino ESP32", "Raspberry Pi"], ["Mochi Dasai", "by Mahasta"], ["Yuk kolaborasi", "bareng aku!"], ["Salam kenal :)"]];
  const QUO = (typeof LCD_QUOTES !== "undefined" && LCD_QUOTES.length) ? LCD_QUOTES : [["Halo dunia!", "Hello world!"]];
  const seq = (arr, D, hold, gap) => {
    const dur = arr.map(p => p.join("").length * D + hold + gap), cyc = dur.reduce((a, b) => a + b, 0);
    return t => {
      let m = RM ? 1800 : t % cyc, k = 0; while (k < arr.length - 1 && m >= dur[k]) { m -= dur[k]; k++; }
      const lines = arr[k], n = lines.join("").length; return { lines, n, c: Math.min(n, Math.floor(m / D)), show: m < n * D + hold };
    };
  };
  const oledSeq = seq(PHR, 95, 1900, 350), lcdSeq = seq(QUO, 80, 2600, 500);
  const lcd = document.createElement("canvas"); lcd.width = 80; lcd.height = 16;
  const lc = lcd.getContext("2d", { willReadFrequently: true });
  let W, H, paths = [], pulses = [];
  const build = () => {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    paths = []; pulses = [];
    const n = Math.round(W * H / 52000) + 6;
    for (let i = 0; i < n; i++) {
      let x = Math.round(Math.random() * W / S) * S, y = Math.round(Math.random() * H / S) * S, h = Math.random() < 0.5;
      const pts = [[x, y]], cum = [0];
      for (let s = 0, k = 3 + Math.floor(Math.random() * 3); s < k; s++) {
        const len = (1 + Math.floor(Math.random() * 4)) * S * (Math.random() < 0.5 ? -1 : 1);
        if (h) x += len; else y += len; h = !h;
        cum.push(cum[cum.length - 1] + Math.abs(len)); pts.push([x, y]);
      }
      const volt = Math.random() < 0.4 ? VOLTS[Math.floor(Math.random() * VOLTS.length)] : null;
      paths.push({ pts, cum, volt, chip: !volt && Math.random() < 0.4 });
      pulses.push({ p: i, d: Math.random() * cum[cum.length - 1], v: 0.6 + Math.random() * 0.9, amber: volt ? HOT.includes(volt) : Math.random() < 0.25 });
    }
  };
  const at = (p, d) => {
    const c = p.cum; let i = 1; while (i < c.length - 1 && c[i] < d) i++;
    const t = (d - c[i - 1]) / (c[i] - c[i - 1] || 1), a = p.pts[i - 1], b = p.pts[i];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const rr = (x, y, w, h, r = 4) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };

  const draw = t => {
    const dark = root.classList.contains("dark"), ink = dark ? "91,155,255" : "29,95,224", bg = dark ? "8,13,24" : "244,248,255";
    const line = `rgba(${ink},${dark ? 0.18 : 0.14})`, bl = `rgba(${ink},${dark ? 0.5 : 0.4})`, tx = `rgba(${ink},${dark ? 0.75 : 0.65})`;
    g.clearRect(0, 0, W, H); g.textAlign = "center"; g.textBaseline = "middle";
    paths.forEach(p => {
      g.beginPath(); p.pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]));
      g.strokeStyle = line; g.lineWidth = 1.2; g.lineJoin = "round"; g.stroke();
      const s = p.pts[0], e = p.pts[p.pts.length - 1];
      g.beginPath(); g.arc(s[0], s[1], 4, 0, 7); g.stroke();
      if (p.volt) {
        g.font = "600 11px ui-monospace,Menlo,monospace"; const w = g.measureText(p.volt).width + 14;
        rr(e[0] - w / 2, e[1] - 10, w, 20, 10); g.fillStyle = `rgba(${bg},.92)`; g.fill(); g.strokeStyle = bl; g.stroke();
        g.fillStyle = HOT.includes(p.volt) ? "rgba(235,140,50,.9)" : tx; g.fillText(p.volt, e[0], e[1] + 1);
      } else if (p.chip) g.strokeRect(e[0] - 6, e[1] - 6, 12, 12);
      else { g.beginPath(); g.arc(e[0], e[1], 2.5, 0, 7); g.fillStyle = line; g.fill(); }
    });
    pulses.forEach(u => {
      const p = paths[u.p], total = p.cum[p.cum.length - 1];
      if (!RM) u.d = (u.d + u.v) % total;
      const col = u.amber ? "255,154,60" : (dark ? "91,200,255" : "25,150,230");
      for (let k = 0; k < 7; k++) {
        const d = u.d - k * 6; if (d < 0) continue;
        const q = at(p, d); g.beginPath(); g.arc(q[0], q[1], 2.6 - k * 0.28, 0, 7);
        g.fillStyle = `rgba(${col},${(dark ? 0.85 : 0.6) * (1 - k / 7)})`; g.fill();
      }
    });
    if (W < 1200) return;

    /* ---- papan elektronik ---- */
    const gut = Math.max(0, (W - 1100) / 2), s0 = Math.max(0.5, Math.min(1.1, (gut - 28) / 200)), cx = Math.max(s0 * 112 + 16, gut / 2);
    const place = (side, fy, ph, fn) => { g.save(); g.translate(side < 0 ? cx : W - cx, H * fy + Math.sin(t / 1700 + ph) * 3); g.scale(s0, s0); g.lineWidth = 1.4; g.strokeStyle = bl; g.fillStyle = `rgba(${bg},.88)`; fn(); g.restore(); };
    const base = (w, h) => { rr(-w / 2, -h / 2, w, h, 8); g.fill(); g.stroke(); };
    const pins = (n, x, y, dx, sz = 5) => { for (let i = 0; i < n; i++) g.strokeRect(x + i * dx, y, sz, sz); };
    const led = (x, y, on, c) => { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fillStyle = on ? c : `rgba(${ink},.22)`; g.fill(); };
    const label = (s, x, y, px = 10) => { g.font = `700 ${px}px ui-monospace,Menlo,monospace`; g.fillStyle = tx; g.fillText(s, x, y); };
    const blink = (p) => Math.floor(t / p) % 2 === 0;

    place(-1, 0.74, 0, () => {             /* Arduino Uno */
      base(200, 140);
      g.strokeRect(-100, -50, 36, 38); g.strokeRect(-100, 20, 30, 34);
      g.strokeRect(-6, -10, 74, 22); pins(14, -42, -63, 9.5); pins(6, 24, 57, 9.5); pins(8, -52, 57, 9.5);
      g.beginPath(); g.arc(-40, -34, 6, 0, 7); g.stroke(); g.strokeRect(34, -42, 16, 7);
      led(70, -34, blink(500), "rgba(255,170,60,.95)"); label("UNO", 40, 30, 15); label("ARDUINO", 40, 46, 8);
    });
    place(1, 0.76, 2, () => {             /* ESP32 */
      base(200, 92);
      g.beginPath(); for (let i = 0; i < 6; i++) { const x = 66 + i * 5; g.lineTo(x, i % 2 ? -34 : 34); g.lineTo(x + 2.5, i % 2 ? -34 : 34); } g.stroke();
      g.strokeRect(-22, -30, 80, 60); g.strokeRect(-14, -22, 64, 44); label("ESP32", 18, 0, 14);
      pins(18, -88, -44, 9.8, 4); pins(18, -88, 40, 9.8, 4); g.strokeRect(-108, -10, 14, 20);
      g.strokeRect(-82, -24, 10, 8); g.strokeRect(-82, 16, 10, 8); led(-54, 0, blink(700), "rgba(60,170,255,.95)");
    });
    place(-1, 0.27, 4, () => {             /* Raspberry Pi */
      base(200, 130);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 20; i++) { g.beginPath(); g.arc(-88 + i * 9.3, -56 + r * 8, 2, 0, 7); g.stroke(); }
      g.strokeRect(-6, -10, 36, 36); label("BCM", 12, 8, 9); g.strokeRect(-62, -8, 30, 24); label("RAM", -47, 4, 8);
      g.strokeRect(76, -50, 30, 30); g.strokeRect(76, -16, 30, 30); g.strokeRect(72, 20, 34, 34); label("USB", 91, -35, 7);
      g.strokeRect(-68, 56, 16, 10); g.strokeRect(-40, 56, 24, 10); g.strokeRect(-8, 56, 24, 10);
      [[-92, -50], [92, -50], [-92, 50], [60, 50]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.stroke(); });
      led(-86, 34, true, "rgba(240,70,70,.9)"); led(-86, 44, blink(350), "rgba(70,210,120,.95)"); label("Raspberry Pi", -42, 40, 8);
    });
    place(1, 0.23, 1, () => {             /* OLED 0,96 inci */
      base(150, 110);
      [[-66, -46], [66, -46], [-66, 46], [66, 46]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, 7); g.stroke(); });
      const { lines, n, c, show } = oledSeq(t);
      o.clearRect(0, 0, 128, 64); o.font = "bold 13px monospace"; o.fillStyle = "#8ee8ff"; o.textBaseline = "middle";
      if (show) {
        let left = c; const y0 = 32 - lines.length * 17 / 2 + 8;
        lines.forEach((ln, i) => {
          const w = o.measureText(ln).width, part = ln.slice(0, Math.max(0, Math.min(ln.length, left))) + ((left > 0 && left <= ln.length && (c < n || blink(400))) ? "_" : "");
          o.fillText(part, 64 - w / 2, y0 + i * 17); left -= ln.length;
        });
      }
      const im = o.getImageData(0, 0, 128, 64), d = im.data; for (let q = 3; q < d.length; q += 4) d[q] = d[q] > 110 ? 255 : 0; o.putImageData(im, 0, 0);
      g.fillStyle = "rgba(4,6,11,.92)"; rr(-60, -40, 120, 60, 3); g.fill(); g.strokeStyle = bl; g.stroke();
      g.imageSmoothingEnabled = false; g.drawImage(off, -60, -40, 120, 60);
      ["GND", "VCC", "SCL", "SDA"].forEach((s, i) => { g.strokeRect(-33 + i * 20, 28, 6, 6); label(s, -30 + i * 20, 43, 7); });
    });
    place(1, 0.5, 3, () => {                 /* LCD 16x2 dengan kata-kata motivasi */
      base(220, 96);
      [[-100, -38], [100, -38], [-100, 38], [100, 38]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, 7); g.stroke(); });
      pins(16, -76, -45, 10, 4); g.strokeRect(-94, -30, 188, 56);
      g.beginPath(); g.arc(88, 40, 5, 0, 7); g.moveTo(88, 40); g.lineTo(91, 37); g.stroke(); label("LCD 1602", -52, 40, 9);
      const { lines, n, c, show } = lcdSeq(t);
      lc.clearRect(0, 0, 80, 16); lc.font = "bold 8px monospace"; lc.fillStyle = "#fff"; lc.textAlign = "center"; lc.textBaseline = "middle";
      if (show) {
        let left = c;
        lines.forEach((ln, r) => {
          const col0 = Math.floor((16 - ln.length) / 2), cnt = Math.max(0, Math.min(ln.length, left));
          for (let j = 0; j < cnt; j++) lc.fillText(ln[j], (col0 + j) * 5 + 2.5, r * 8 + 4.5);
          if (left >= 0 && left <= ln.length && (c < n || blink(400))) lc.fillRect((col0 + cnt) * 5, r * 8 + 7, 5, 1);
          left -= ln.length;
        });
      }
      const im = lc.getImageData(0, 0, 80, 16), d = im.data;
      g.fillStyle = "rgba(22,78,210,.94)"; rr(-88, -26, 176, 48, 3); g.fill();
      g.fillStyle = "rgba(8,34,120,.45)";
      for (let r = 0; r < 2; r++) for (let q = 0; q < 16; q++) g.fillRect(-86 + q * 10.75 + .5, -24 + r * 22, 10, 20);
      g.fillStyle = "rgba(235,245,255,.96)";
      for (let y = 0; y < 16; y++) for (let x = 0; x < 80; x++) if (d[(y * 80 + x) * 4 + 3] > 110) g.fillRect(-86 + x * 2.15, -24 + y * 2.75, 1.85, 2.4);
    });
  };

  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (RM) draw(0); }, 200); });
  build();
  if (RM) draw(0); else { const loop = t => { if (!document.hidden) draw(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}

/* Progress bar */
function progress() {
  const prog = mk(""); prog.id = "prog";
  const upd = () => { const m = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
  addEventListener("scroll", upd, { passive: true }); addEventListener("route", upd); upd();
}
function reveal() {
  if (RM || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".hero .wrap>*,.card,.vcard,.pcard,.step,.band .wrap,section h2,.article>*,.filters,.two>*").forEach((el, i) => {
    el.classList.add("rv"); el.style.animationDelay = (i % 3) * 90 + "ms"; io.observe(el);
  });
}

/* Loader 0% sampai 100% */
function loader() {
  const ld = $("#loader");
  const done = () => { root.classList.remove("loading"); progress(); reveal(); dispatchEvent(new Event("ready")); };
  if (!ld || !root.classList.contains("loading")) { ld && ld.remove(); done(); return; }
  const num = $("#pct"), bar = $("#bar"), dur = RM ? 300 : 1900, t0 = performance.now();
  (function tick(n) {
    const t = Math.min((n - t0) / dur, 1), p = Math.round((1 - Math.pow(1 - t, 3)) * 100);
    num.textContent = p + "%"; bar.style.width = p + "%";
    if (t < 1) return requestAnimationFrame(tick);
    setTimeout(() => {
      ld.classList.add("out"); done(); setTimeout(() => ld.remove(), 900);
      try { sessionStorage.setItem("seen", "1"); } catch (e) {}
    }, 220);
  })(t0);
}

/* Counter pengunjung. */
async function visits() {
  const el = $("#vcount"); if (!el) return;
  const key = (typeof COUNTER_KEY === "string" && COUNTER_KEY) || "mahastabanendra-site-visits";
  const show = n => { el.textContent = Number(n).toLocaleString("id-ID"); };
  let cached = null, last = 0;
  try { cached = localStorage.getItem("visits:n"); last = +localStorage.getItem("visits:t") || 0; } catch (e) {}
  if (cached) show(cached);
  const hit = Date.now() - last > 12 * 3600 * 1000, op = hit ? "hit" : "get";
  const urls = [`https://countapi.mileshilliard.com/api/v1/${op}/${key}`, `https://abacus.jasoncameron.dev/${op}/${key}/visits`];
  for (const u of urls) {
    try {
      const r = await fetch(u); if (!r.ok) continue;
      const v = Number((await r.json()).value); if (isNaN(v)) continue;
      show(v); try { localStorage.setItem("visits:n", v); if (hit) localStorage.setItem("visits:t", Date.now()); } catch (e) {}
      return;
    } catch (e) {}
  }
  if (!cached) el.textContent = "-";
}

player(); route(true); circuitBg(); smoothScroll(); cursorFx(); loader(); visits();
