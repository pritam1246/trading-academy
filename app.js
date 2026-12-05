(() => {
  const KEY = "tradingAcademy.v1";
  const L = window.LESSONS;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- dates ----------
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => ymd(new Date());
  const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return ymd(new Date(y, m - 1, d + n)); };

  // ---------- state ----------
  const blankProfile = (name, color) => ({ name, color, lessons: {}, days: {}, journal: [] });
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch { S = null; }
  if (!S || !S.profiles) {
    S = { active: "p1", videos: {}, profiles: { p1: blankProfile("Learner 1", "var(--p1)"), p2: blankProfile("Learner 2", "var(--p2)") } };
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const me = () => S.profiles[S.active];
  const lp = (p, id) => (p.lessons[id] ||= { answers: {}, task: false, done: null });

  const markActive = () => { me().days[today()] = true; save(); };

  // ---------- stats ----------
  function streaks(days) {
    const set = new Set(Object.keys(days));
    let cur = 0, d = today();
    if (!set.has(d)) d = addDays(d, -1);            // streak survives until end of today
    while (set.has(d)) { cur++; d = addDays(d, -1); }
    const sorted = [...set].sort(); let best = 0, run = 0, prev = null;
    for (const s of sorted) { run = prev && addDays(prev, 1) === s ? run + 1 : 1; best = Math.max(best, run); prev = s; }
    return { cur, best, total: set.size };
  }
  function stats(p) {
    const done = L.filter(l => p.lessons[l.id]?.done).length;
    let correct = 0, answered = 0;
    for (const l of L) {
      const a = p.lessons[l.id]?.answers || {};
      for (const [qi, choice] of Object.entries(a)) { answered++; if (l.quiz[qi]?.answer === choice) correct++; }
    }
    const pnl = p.journal.reduce((t, j) => t + (Number(j.pnl) || 0), 0);
    return { done, pct: Math.round(done / L.length * 100), quiz: answered ? Math.round(correct / answered * 100) : null, pnl, ...streaks(p.days) };
  }
  function togetherStreak() {
    const a = S.profiles.p1.days, b = S.profiles.p2.days, both = {};
    for (const d in a) if (b[d]) both[d] = true;
    return streaks(both);
  }

  // ---------- UI helpers ----------
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2200); }
  function showTab(name) {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.id === name));
    document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === (name === "lesson" ? "lessons" : name)));
    window.scrollTo(0, 0);
  }
  function renderHeader() {
    const sel = $("#profileSel");
    sel.innerHTML = Object.entries(S.profiles).map(([k, p]) => `<option value="${k}" ${k === S.active ? "selected" : ""}>${esc(p.name)}</option>`).join("");
    $("#headerStreak").textContent = `🔥 ${stats(me()).cur}`;
  }
  function heatmap(p) {
    const weeks = 15, end = today(), cells = [];
    const dow = new Date().getDay();
    const start = addDays(end, -(weeks * 7 - 1) + (6 - dow)); // last column ends on Saturday
    for (let i = 0; i < weeks * 7; i++) {
      const d = addDays(start, i);
      if (d > end) { cells.push(`<i style="visibility:hidden"></i>`); continue; }
      cells.push(`<i class="${p.days[d] ? "on" : ""} ${d === end ? "today" : ""}" title="${d}"></i>`);
    }
    return `<div class="heat">${cells.join("")}</div>`;
  }
  const nextLesson = p => L.find(l => !p.lessons[l.id]?.done);

  // ---------- dashboard ----------
  function renderDashboard() {
    const tg = togetherStreak();
    const cards = Object.entries(S.profiles).map(([k, p]) => {
      const s = stats(p), nx = nextLesson(p);
      return `<div class="card learner" style="--c:${p.color}">
        <div class="top">
          <div class="ring" style="--p:${s.pct}"><span>${s.pct}%</span></div>
          <div><h3>${esc(p.name)} ${k === S.active ? '<span class="muted">(you)</span>' : ""}</h3>
          <div class="muted">${s.done} of ${L.length} lessons complete</div>
          <div class="muted">Next: ${nx ? esc(nx.title) : "🎓 All done!"}</div></div>
        </div>
        <div class="stats">
          <div class="stat"><b>🔥 ${s.cur}</b><small>day streak</small></div>
          <div class="stat"><b>🏆 ${s.best}</b><small>best streak</small></div>
          <div class="stat"><b>${s.quiz === null ? "–" : s.quiz + "%"}</b><small>quiz accuracy</small></div>
          <div class="stat"><b>${s.total}</b><small>days studied</small></div>
        </div>
        ${heatmap(p)}
      </div>`;
    }).join("");
    const studied = !!me().days[today()];
    const nx = nextLesson(me());
    $("#dashboard").innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:16px">
        <h2>Hi ${esc(me().name)} 👋</h2>
        <div class="row">
          ${nx ? `<button class="btn" id="goNext">Continue: ${esc(nx.title)}</button>` : ""}
          <button class="btn ${studied ? "ghost" : "green"}" id="checkin" ${studied ? "disabled" : ""}>${studied ? "✅ Studied today" : "Check in for today"}</button>
        </div>
      </div>
      <div class="grid">${cards}
        <div class="card together">
          <h3>Together streak 💞</h3>
          <div class="big">${tg.cur}</div>
          <div class="muted">consecutive days you <b>both</b> studied<br>Best: ${tg.best} · Total shared days: ${tg.total}</div>
          <p class="muted" style="margin-top:14px">Your partner's progress shows up here after you import their sync code (Sync & Settings tab), or if you both use this same device.</p>
        </div>
      </div>`;
    $("#checkin")?.addEventListener("click", () => { markActive(); toast("Day logged 🔥"); render(); });
    $("#goNext")?.addEventListener("click", () => openLesson(nx.id));
  }

  // ---------- lesson list ----------
  function renderLessons() {
    let html = `<h2>Course</h2><p class="muted">Work through these in order. Each lesson has a video, notes, a 3-question quiz, and a practice task.</p>`;
    let mod = "";
    L.forEach((l, i) => {
      if (l.module !== mod) { mod = l.module; html += `<div class="module">${esc(mod)}</div>`; }
      const dots = Object.entries(S.profiles).map(([k, p]) => `<div class="dot ${p.lessons[l.id]?.done ? "done" : ""}" style="--c:${p.color}" title="${esc(p.name)}">${esc(p.name[0] || "?")}</div>`).join("");
      html += `<div class="card lessonItem" data-id="${l.id}" style="margin-top:10px">
        <div><b>${i + 1}. ${esc(l.title)}</b><div class="muted">~${l.minutes} min · ${l.video ? "🎬 video" : "🔎 video search"} · ${l.quiz.length} questions</div></div>
        <div class="badges">${dots}</div></div>`;
    });
    html += `<div class="module">Advanced (unlocks after all ${L.length} lessons + 30 paper trades)</div>`;
    html += `<div class="grid" style="margin-top:10px">${window.ADVANCED.map(a => `<div class="card locked">🔒 ${esc(a)}</div>`).join("")}</div>`;
    $("#lessons").innerHTML = html;
    document.querySelectorAll(".lessonItem").forEach(el => el.addEventListener("click", () => openLesson(el.dataset.id)));
  }

  // ---------- single lesson ----------
  function parseYT(url) {
    url = url.trim(); if (!url) return null;
    const list = url.match(/[?&]list=([\w-]+)/);
    const id = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/) || (/^[\w-]{11}$/.test(url) ? [0, url] : null);
    if (id) return { id: id[1], title: "Your chosen video" };
    if (list) return { list: list[1], title: "Your chosen playlist" };
    return null;
  }
  function embed(v) {
    if (!v) return "";
    const src = v.list ? `https://www.youtube-nocookie.com/embed/videoseries?list=${v.list}` : `https://www.youtube-nocookie.com/embed/${v.id}`;
    const link = v.list ? `https://www.youtube.com/playlist?list=${v.list}` : `https://www.youtube.com/watch?v=${v.id}`;
    return `<div class="video"><iframe src="${src}" title="${esc(v.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>
      <div class="muted" style="margin:6px 0 14px">🎬 ${esc(v.title)} · <a href="${link}" target="_blank" rel="noopener">open on YouTube</a></div>`;
  }
  function openLesson(id) {
    const i = L.findIndex(l => l.id === id), l = L[i], p = lp(me(), id);
    const v = S.videos[id] || l.video;
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(l.search)}`;
    const quiz = l.quiz.map((q, qi) => {
      const chosen = p.answers[qi];
      const opts = q.options.map((o, oi) => {
        let cls = "";
        if (chosen !== undefined) { if (oi === q.answer) cls = "right"; else if (oi === chosen) cls = "wrong"; }
        return `<button class="opt ${cls}" data-q="${qi}" data-o="${oi}" ${chosen !== undefined ? "disabled" : ""}>${esc(o)}</button>`;
      }).join("");
      return `<div class="q"><b>Q${qi + 1}. ${esc(q.q)}</b>${opts}${chosen !== undefined ? `<div class="explain">${chosen === q.answer ? "✅ Correct." : "❌ Not quite."} ${esc(q.explain)}</div>` : ""}</div>`;
    }).join("");
    const allAnswered = l.quiz.every((_, qi) => p.answers[qi] !== undefined);
    $("#lesson").innerHTML = `
      <button class="btn ghost" id="back">← All lessons</button>
      <h2 style="margin-top:16px">${i + 1}. ${esc(l.title)}</h2>
      <p class="muted">${esc(l.module)} · ~${l.minutes} min</p>
      ${v ? embed(v) : `<div class="novideo">No video picked yet for this lesson.<br><br><a class="btn" href="${searchUrl}" target="_blank" rel="noopener">🔎 Find one on YouTube</a></div>`}
      ${l.altVideo && !S.videos[id] ? `<details style="margin-bottom:14px"><summary class="muted">Alternative video</summary>${embed(l.altVideo)}</details>` : ""}
      <details class="muted" style="margin-bottom:20px"><summary>Video not playing, or want a different one?</summary>
        <div class="row" style="margin-top:8px"><input id="vidUrl" placeholder="Paste a YouTube link" style="flex:1;min-width:220px">
        <button class="btn ghost" id="vidSave">Use this video</button>${S.videos[id] ? `<button class="btn ghost" id="vidReset">Reset</button>` : ""}
        <a href="${searchUrl}" target="_blank" rel="noopener">search YouTube</a></div>
        <div style="margin-top:6px">Saved on this device. It applies to both learners.</div></details>
      <div class="card lessonBody">${l.body}</div>
      <div class="card" style="margin-top:16px"><h3>Quiz</h3>${quiz}
        ${allAnswered ? `<button class="btn ghost" id="retry">Retry quiz</button>` : ""}</div>
      <div class="card" style="margin-top:16px"><h3>Practice task</h3><p>${esc(l.task)}</p>
        <label class="row"><input type="checkbox" id="taskChk" ${p.task ? "checked" : ""}> I did the task</label></div>
      <div class="row" style="margin-top:20px;justify-content:space-between">
        ${p.done ? `<span>✅ Completed on ${p.done}</span><button class="btn ghost" id="undo">Mark as not done</button>` :
          `<button class="btn green" id="complete" ${allAnswered ? "" : "disabled"}>Mark lesson complete</button><span class="muted">${allAnswered ? "" : "Answer all quiz questions to complete."}</span>`}
        ${L[i + 1] ? `<button class="btn ghost" id="nextL">Next lesson →</button>` : ""}
      </div>`;
    showTab("lesson");
    $("#back").onclick = () => { renderLessons(); showTab("lessons"); };
    document.querySelectorAll(".opt").forEach(b => b.onclick = () => { p.answers[b.dataset.q] = Number(b.dataset.o); markActive(); openLesson(id); renderHeader(); });
    $("#retry") && ($("#retry").onclick = () => { p.answers = {}; save(); openLesson(id); });
    $("#taskChk").onchange = e => { p.task = e.target.checked; if (p.task) markActive(); save(); };
    $("#complete") && ($("#complete").onclick = () => { p.done = today(); markActive(); toast("Lesson complete 🎉"); openLesson(id); renderHeader(); });
    $("#undo") && ($("#undo").onclick = () => { p.done = null; save(); openLesson(id); });
    $("#nextL") && ($("#nextL").onclick = () => openLesson(L[i + 1].id));
    $("#vidSave").onclick = () => { const pv = parseYT($("#vidUrl").value); if (!pv) return toast("That doesn't look like a YouTube link"); S.videos[id] = pv; save(); openLesson(id); };
    $("#vidReset") && ($("#vidReset").onclick = () => { delete S.videos[id]; save(); openLesson(id); });
  }

  // ---------- journal ----------
  function renderJournal() {
    const p = me(), s = stats(p);
    const wins = p.journal.filter(j => Number(j.pnl) > 0).length;
    const rows = p.journal.slice().reverse().map(j => `<tr>
      <td>${esc(j.date)}</td><td>${esc(j.symbol)}</td><td>${esc(j.entry)}</td><td>${esc(j.stop)}</td><td>${esc(j.target)}</td><td>${esc(j.qty)}</td>
      <td class="${Number(j.pnl) >= 0 ? "pos" : "neg"}">${esc(j.pnl)}</td><td>${esc(j.followed)}</td><td>${esc(j.notes)}</td>
      <td><button class="btn ghost" data-del="${j.id}" style="padding:4px 8px">✕</button></td></tr>`).join("");
    $("#journal").innerHTML = `
      <h2>${esc(p.name)}'s paper-trade journal</h2>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:16px">
        <div class="stat"><b>${p.journal.length} / 30</b><small>paper trades</small></div>
        <div class="stat"><b>${p.journal.length ? Math.round(wins / p.journal.length * 100) : 0}%</b><small>win rate</small></div>
        <div class="stat"><b class="${s.pnl >= 0 ? "pos" : "neg"}">₹${s.pnl.toLocaleString("en-IN")}</b><small>total P&L</small></div>
        <div class="stat"><b>${p.journal.length ? Math.round(p.journal.filter(j => j.followed === "Yes").length / p.journal.length * 100) : 0}%</b><small>followed plan</small></div>
      </div>
      <div class="card"><h3>Log a trade</h3>
        <form class="form" id="jform">
          <input name="date" type="date" value="${today()}" required>
          <input name="symbol" placeholder="Stock (e.g. RELIANCE)" required>
          <input name="entry" type="number" step="any" placeholder="Entry ₹" required>
          <input name="stop" type="number" step="any" placeholder="Stop-loss ₹" required>
          <input name="target" type="number" step="any" placeholder="Target ₹">
          <input name="qty" type="number" placeholder="Shares">
          <input name="pnl" type="number" step="any" placeholder="Result ₹ (+/−)">
          <select name="followed"><option>Yes</option><option>No</option></select>
          <textarea name="notes" placeholder="Why I took it · emotion · what I'd do differently"></textarea>
          <div class="row" style="grid-column:1/-1"><button class="btn">Add trade</button><span class="muted" id="sizeHint"></span></div>
        </form></div>
      <div class="card" style="margin-top:16px;overflow-x:auto"><table>
        <tr><th>Date</th><th>Stock</th><th>Entry</th><th>Stop</th><th>Target</th><th>Qty</th><th>P&L ₹</th><th>Plan?</th><th>Notes</th><th></th></tr>
        ${rows || `<tr><td colspan="10" class="muted">No trades yet. Start with lesson 10.</td></tr>`}</table></div>`;
    const f = $("#jform");
    f.oninput = () => {
      const e = Number(f.entry.value), st = Number(f.stop.value), t = Number(f.target.value);
      if (e && st && e !== st) $("#sizeHint").textContent = `Risk/share ₹${Math.abs(e - st).toFixed(2)}` + (t ? ` · R:R 1:${(Math.abs(t - e) / Math.abs(e - st)).toFixed(1)}` : "");
    };
    f.onsubmit = ev => {
      ev.preventDefault();
      const j = Object.fromEntries(new FormData(f)); j.id = Date.now().toString(36);
      p.journal.push(j); markActive(); toast("Trade logged"); renderJournal(); renderHeader();
    };
    document.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      if (!confirm("Delete this trade?")) return;
      p.journal = p.journal.filter(j => j.id !== b.dataset.del); save(); renderJournal();
    });
  }

  // ---------- sync & settings ----------
  const encode = o => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  const decode = s => JSON.parse(decodeURIComponent(escape(atob(s.trim()))));
  function mergeProfile(into, from) {
    into.name = from.name || into.name;
    Object.assign(into.days, from.days);
    for (const [id, l] of Object.entries(from.lessons || {})) {
      const cur = into.lessons[id];
      if (!cur || (l.done && !cur.done) || Object.keys(l.answers || {}).length > Object.keys(cur.answers || {}).length) into.lessons[id] = l;
    }
    const ids = new Set(into.journal.map(j => j.id));
    for (const j of from.journal || []) if (!ids.has(j.id)) into.journal.push(j);
    into.journal.sort((a, b) => (a.date > b.date ? 1 : -1));
  }
  function renderSettings() {
    const names = Object.entries(S.profiles).map(([k, p]) => `<label>${k === "p1" ? "Learner 1" : "Learner 2"} name <input data-name="${k}" value="${esc(p.name)}"></label>`).join("<br><br>");
    $("#settings").innerHTML = `
      <h2>Sync & Settings</h2>
      <div class="grid">
        <div class="card"><h3>Names</h3>${names}<br><br><button class="btn" id="saveNames">Save names</button></div>
        <div class="card"><h3>Share my progress with my partner</h3>
          <p class="muted">This site has no server. Progress is saved in this browser. To see each other's progress, copy your code and send it to your partner (WhatsApp is fine). They paste it below on their device.</p>
          <textarea class="code" readonly id="myCode">${encode({ v: 1, slot: S.active, profile: me() })}</textarea>
          <button class="btn" id="copy">Copy my code</button></div>
        <div class="card"><h3>Import partner's code</h3>
          <p class="muted">Paste the code your partner sent. It updates their card on your dashboard and merges study days, lessons and journal trades.</p>
          <textarea class="code" id="importCode" placeholder="Paste code here"></textarea>
          <button class="btn" id="import">Import</button></div>
        <div class="card"><h3>Danger zone</h3>
          <p class="muted">Reset deletes everything stored on this device for the selected learner.</p>
          <button class="btn ghost" id="reset" style="border-color:var(--red);color:var(--red)">Reset ${esc(me().name)}</button></div>
      </div>`;
    $("#saveNames").onclick = () => { document.querySelectorAll("[data-name]").forEach(i => S.profiles[i.dataset.name].name = i.value.trim() || S.profiles[i.dataset.name].name); save(); render(); toast("Saved"); };
    $("#copy").onclick = () => { navigator.clipboard?.writeText($("#myCode").value).then(() => toast("Copied!"), () => { $("#myCode").select(); }); };
    $("#import").onclick = () => {
      try {
        const d = decode($("#importCode").value);
        if (!d.profile || !S.profiles[d.slot]) throw 0;
        if (d.slot === S.active && !confirm(`This code is for "${d.profile.name}", the same slot you're using. Merge it into your own progress?`)) return;
        mergeProfile(S.profiles[d.slot], d.profile); save(); render(); toast(`Imported ${d.profile.name}'s progress`);
      } catch { toast("That code didn't work. Copy it again in full."); }
    };
    $("#reset").onclick = () => {
      if (!confirm(`Delete all progress for ${me().name} on this device?`)) return;
      const p = me(); S.profiles[S.active] = blankProfile(p.name, p.color); save(); render();
    };
  }

  // ---------- wiring ----------
  function render() { renderHeader(); renderDashboard(); renderLessons(); renderJournal(); renderSettings(); }
  $("#profileSel").onchange = e => { S.active = e.target.value; save(); render(); showTab("dashboard"); };
  document.querySelectorAll("nav button").forEach(b => b.onclick = () => { render(); showTab(b.dataset.tab); });
  render();
})();
