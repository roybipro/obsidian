---
type: dashboard
tags: [moc]
cssclasses: [wide-page, nt-page, nt-cover]
---
# 🏠 Bipro's Life Tracker

> 🎛️ Your homepage is now [[Command Center]] (planner, roadmaps, goals and tracking in one place).

**Mission:** a funded PhD abroad (Fall 2028 intake). Open today's note with the **calendar icon** in the left ribbon (or `Ctrl/Cmd+P` → "Open today's daily note").

```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "stats" })
```

## 🗓️ Planner
> Type a task and press **Enter**. Today's list starts fresh every day, the weekly list every Monday, the monthly list on the 1st.

```dataviewjs
const ROOT = "obsidian/Life Tracker";
const m = window.moment;
const PLANS = [
  { title: "📝 Today", sub: m().format("dddd, D MMMM"), path: `${ROOT}/Journal/Daily/${m().format("YYYY/MM MMMM/YYYY-MM-DD")}.md`,
    heading: "## ✅ Today's to-do", template: `${ROOT}/Templates/Daily Note.md`, ph: "Add a task for today…" },
  { title: "📅 This week", sub: `Week ${m().isoWeek()} · ${m().startOf("isoWeek").format("D MMM")} – ${m().endOf("isoWeek").format("D MMM")}`,
    path: `${ROOT}/Journal/Plans/Weekly/${m().startOf("isoWeek").format("YYYY")}/${m().startOf("isoWeek").format("MM MMMM")}/${m().format("GGGG-[W]WW")}.md`, heading: "## 🎯 Plan",
    template: `${ROOT}/Templates/Weekly Plan.md`, ph: "Add a goal for this week…" },
  { title: "🗓️ This month", sub: m().format("MMMM YYYY"), path: `${ROOT}/Journal/Plans/Monthly/${m().format("YYYY")}/${m().format("MM MMMM")}/${m().format("YYYY-MM")}.md`,
    heading: "## 🎯 Plan", template: `${ROOT}/Templates/Monthly Plan.md`, ph: "Add a goal for this month…" },
];
const roadmapPages = dv.pages('"obsidian/AI-ML Roadmap/10 Topics" or "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" or "obsidian/DSA Roadmap/10 Topics"').where(t => t.type === "topic").sort(t => t.order, "asc");
const ROADMAP = new Set(roadmapPages.map(t => t.file.name).array());
const TOPICS = roadmapPages.map(t => ({ name: t.file.name, where: (t.file.path.includes("GenAI Roadmap/") ? "GenAI " : t.file.path.includes("DSA Roadmap/") ? "DSA " : "AI-ML ") + (t.phase_name || "Roadmap").replace(/^Phase (\d) - /, "P$1 · ") })).array()
  .concat(dv.pages(`"${ROOT}/Learning"`).map(t => ({ name: t.file.name, where: "Learning" })).array())
  .concat(dv.pages('"obsidian/AI-ML Roadmap/20 Papers"').map(t => ({ name: t.file.name, where: "Paper" })).array());
const SEEN = new Set(TOPICS.map(t => t.name));
const RM = p => p.includes("GenAI Roadmap/") ? "GenAI" : p.includes("DSA Roadmap/") ? "DSA" : "AI-ML";
// Sweep: every note in any "... Roadmap" folder (current and future roadmaps), plus goals, so nothing is missed.
const KIND = p => p.type === "moc" ? " phase" : p.type === "dashboard" ? " home" : p.type === "guide" ? " guide" : p.type === "problem" || p.file.path.includes("/20 Problems/") ? " problem" : p.file.path.includes("/20 Papers/") ? " paper" : p.phase_name ? " " + String(p.phase_name).replace(/^Phase (\d+) - /, "P$1 · ") : "";
dv.pages('"obsidian"').where(p => /Roadmap\//.test(p.file.path) && !/\/(\d+ )?(Templates|Weekly Reviews|Reviews)\//.test(p.file.path) && !p.file.path.includes("/Journal/"))
  .forEach(p => { if (!SEEN.has(p.file.name)) { SEEN.add(p.file.name); TOPICS.push({ name: p.file.name, where: RM(p.file.path) + KIND(p) }); } });
dv.pages(`"${ROOT}/Goals"`).forEach(p => { if (!SEEN.has(p.file.name)) { SEEN.add(p.file.name); TOPICS.push({ name: p.file.name, where: "Goal" }); } });
const STOP = new Set("the and for with from into this that what how why are was were has have had not but you your our all any can will about over under then than per via its off out own one two read learn study do did done finish make watch write work".split(" "));
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ");
const match = (name, q) => { const n = norm(name); return norm(q).split(" ").filter(Boolean).every(w => n.includes(w)); };
const fill = (s, at = "") => { const ds = (String(at).match(/(\d{4}-\d{2}-\d{2})\.md$/) || [])[1], md = () => ds ? m(ds, "YYYY-MM-DD") : m(); return s.replace(/\{\{date:([^}]+)\}\}/g, (_, f) => md().format(f)).replace(/\{\{date\}\}/g, md().format("YYYY-MM-DD")).replace(/\{\{title\}\}/g, ""); };  // dates come from the note's own file name
async function ensure(p) {
  let f = app.vault.getAbstractFileByPath(p.path);
  if (f) {
    if (!(await app.vault.read(f)).trim()) {            // blank note (e.g. created without template)
      const t = app.vault.getAbstractFileByPath(p.template);
      if (t) await app.vault.modify(f, fill(await app.vault.read(t), p.path));
    }
    return f;
  }
  const dir = p.path.split("/").slice(0, -1).join("/");
  { let acc = ""; for (const part of dir.split("/")) { acc = acc ? `${acc}/${part}` : part; if (!app.vault.getAbstractFileByPath(acc)) await app.vault.createFolder(acc); } }  // makes year + month folders
  const t = app.vault.getAbstractFileByPath(p.template);
  const body = t ? fill(await app.vault.read(t), p.path) : `${p.heading}\n`;
  return await app.vault.create(p.path, body);
}
async function addTask(p, text) {
  const f = await ensure(p);
  await app.vault.process(f, s => {
    const lines = s.split("\n");
    let h = lines.findIndex(l => l.trim() === p.heading);
    if (h < 0) { lines.push("", p.heading); h = lines.length - 1; }
    let end = lines.length;
    for (let i = h + 1; i < lines.length; i++) if (/^#{1,6} /.test(lines[i]) || /^---\s*$/.test(lines[i])) { end = i; break; }
    const empty = lines.findIndex((l, i) => i > h && i < end && /^\s*- \[ \]\s*$/.test(l));
    if (empty >= 0) lines[empty] = `- [ ] ${text}`;
    else {
      let last = h;
      for (let i = h + 1; i < end; i++) if (/^\s*- \[.\]/.test(lines[i]) || /^`{3}\s*$/.test(lines[i].trim())) last = i;  // after tasks, or after the plan block
      lines.splice(last + 1, 0, `- [ ] ${text}`);
    }
    return lines.join("\n");
  });
}
const barHtml = (done, total) => {
  const pct = total ? Math.round(done / total * 100) : 0;
  return `<progress value="${done}" max="${Math.max(total, 1)}" style="width:140px;vertical-align:middle"></progress> ${done}/${total} done (${pct}%)`;
};
async function linkTopics(p, v) {
  const linked = [...v.matchAll(/\[\[([^\]|#]+)/g)].map(x => x[1]).filter(n => ROADMAP.has(n));
  if (linked.length) {
    const f = app.vault.getAbstractFileByPath(p.path);
    await app.fileManager.processFrontMatter(f, fm => {
      const cur = Array.isArray(fm.topics) ? fm.topics : (fm.topics ? [fm.topics] : []);
      for (const n of linked) if (!cur.includes(`[[${n}]]`)) cur.push(`[[${n}]]`);
      fm.topics = cur;
    });
  }
  return linked;
}
// ---- weekly/monthly → today ----
const FROM_RE = /\s*\[from:: (week|month)\]/;
const strip = s => s.replace(FROM_RE, "").replace(/\s+$/, "");
const SRC = { week: PLANS[1], month: PLANS[2] };
// sync: a pulled task ticked today → tick the original in the week/month plan
async function syncBack() {
  const td = dv.page(PLANS[0].path.replace(/\.md$/, ""));
  if (!td) return;
  for (const t of td.file.tasks.where(t => t.completed && FROM_RE.test(t.text))) {
    const kind = t.text.match(FROM_RE)[1], base = strip(t.text);
    const f = app.vault.getAbstractFileByPath(SRC[kind].path);
    if (!f) continue;
    const s = await app.vault.read(f);
    const lines = s.split("\n");
    const i = lines.findIndex(l => /^\s*- \[ \]/.test(l) && strip(l.replace(/^\s*- \[ \]\s*/, "")) === base);
    if (i >= 0) { lines[i] = lines[i].replace("- [ ]", "- [x]"); await app.vault.modify(f, lines.join("\n")); }
  }
}
await syncBack();
function renderPull() {
  const td = dv.page(PLANS[0].path.replace(/\.md$/, ""));
  const already = new Set(td ? td.file.tasks.map(t => strip(t.text)).array() : []);
  const rows = [];
  for (const kind of ["week", "month"]) {
    const pg = dv.page(SRC[kind].path.replace(/\.md$/, ""));
    if (!pg) continue;
    for (const t of pg.file.tasks.where(t => !t.completed && t.text.trim())) {
      const base = strip(t.text);
      if (!already.has(base)) rows.push({ kind, base });
    }
  }
  if (!rows.length) return;
  dv.paragraph(`<small><b>📌 Pull from your plan</b> · click ➕ to do it today. Ticking it in Today also ticks it in the weekly/monthly plan.</small>`);
  const box = dv.el("div", "", { attr: { style: "display:flex;flex-direction:column;gap:3px;margin:0 0 8px" } });
  for (const r of rows) {
    const line = box.createEl("div", { attr: { style: "display:flex;align-items:center;gap:8px" } });
    const b = line.createEl("button", { text: "➕ Today", attr: { style: "padding:1px 8px;font-size:12px" } });
    line.createEl("span", { text: r.kind === "week" ? "📅" : "🗓️", attr: { title: r.kind === "week" ? "This week's plan" : "This month's plan" } });
    line.createEl("span", { text: r.base.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, "$1").replace(/\[(\w+):: ([^\]]+)\]/g, "($1 $2)") });
    b.onclick = async () => {
      b.disabled = true;
      try { await addTask(PLANS[0], `${r.base} [from:: ${r.kind}]`); await linkTopics(PLANS[0], r.base); new Notice("Added to today ✓"); line.remove(); }
      catch (e) { new Notice("Could not add: " + e.message); b.disabled = false; }
    };
  }
}
for (const p of PLANS) {
  { const f0 = app.vault.getAbstractFileByPath(p.path); if (p === PLANS[0] ? true : (f0 && !(await app.vault.read(f0)).trim())) await ensure(p); }  // today's note: auto-create every day
  dv.header(3, `${p.title} <small style="font-weight:normal;opacity:.7">· ${p.sub}</small>`);
  const page = dv.page(p.path.replace(/\.md$/, ""));
  const tasks = page ? page.file.tasks.where(t => t.text.trim()) : [];
  let total = tasks.length, done = page ? tasks.where(t => t.completed).length : 0;
  if (p === PLANS[0]) {  // include today's ML Job Plan tasks in the progress
    const _t = dv.date("today"), _k = _t.toFormat("yyyy-MM-dd");
    const _wk = dv.pages('"obsidian/ML Job Plan/Weeks"').where(w => w.type === "plan-week" && dv.date(w.start) <= _t && _t <= dv.date(w.end).endOf("day")).first();
    if (_wk) { const pt = _wk.file.tasks.where(t => ((t.section && t.section.subpath) || "").startsWith(_k)); total += pt.length; done += pt.where(t => t.completed).length; }
  }
  if (page) {
    dv.paragraph(`${barHtml(done, total)} · ${dv.fileLink(p.path, false, "open note")}`);
    if (p === PLANS[0]) { await dv.view("obsidian/ML Job Plan/_views/today", {}); dv.paragraph("<small>📝 <b>My to-dos</b></small>"); }
    if (tasks.length) dv.taskList(tasks, false); else dv.paragraph("<small>Nothing planned yet.</small>");
  } else {
    dv.paragraph("<small>Nothing planned yet. Add the first task below and the note is created for you.</small>");
  }
  if (p === PLANS[0]) renderPull();
  const wrap = dv.el("div", "", { attr: { style: "position:relative;margin:4px 0 14px" } });
  const row = wrap.createEl("div", { attr: { style: "display:flex;gap:6px" } });
  const inp = row.createEl("input", { type: "text", attr: { placeholder: p.ph + "  (type a topic name to link it)", style: "flex:1;padding:4px 8px" } });
  const btn = row.createEl("button", { text: "Add" });
  const sug = wrap.createEl("div", { attr: { style: "display:none;position:absolute;left:0;right:60px;top:100%;z-index:50;margin-top:2px;background:var(--background-primary);border:1px solid var(--background-modifier-border);border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.35);max-height:240px;overflow-y:auto" } });
  let items = [], sel = 0, frag = null;
  const close = () => { sug.style.display = "none"; items = []; frag = null; };
  const fragment = () => {
    const v = inp.value.slice(0, inp.selectionStart ?? inp.value.length);
    const b = v.lastIndexOf("[[");
    if (b >= 0 && !v.slice(b).includes("]]")) return { start: b, q: v.slice(b + 2), br: true };
    const mm = v.match(/(\S+(?: \S+){0,2})$/);           // last 1-3 words
    if (!mm) return null;
    // try longest trailing phrase that matches something
    const words = mm[1].split(" ");
    for (let k = words.length; k >= 1; k--) {
      const q = words.slice(-k).join(" ");
      if (q.includes("]]") || q.includes("[[")) continue;
      const sig = q.split(" ").filter(w => w.length >= 3 && !STOP.has(w.toLowerCase()));
      if (!sig.length || q.length < 3) continue;
      if (TOPICS.some(t => match(t.name, q))) return { start: v.length - q.length, q };
    }
    return null;
  };
  const render = () => {
    frag = fragment();
    if (!frag) return close();
    { const q = frag.q.trim(), nq = norm(q).trim();
      items = TOPICS.filter(t => frag.br ? match(t.name + " " + t.where, q) : match(t.name, q))
        .map((t, i) => ({ t, i, s: norm(t.name).startsWith(nq) ? 0 : match(t.name, q) ? 1 : 2 }))
        .sort((a, b) => a.s - b.s || a.i - b.i).map(x => x.t).slice(0, frag.br ? 80 : 8); }
    if (!items.length) return close();
    sel = Math.min(sel, items.length - 1);
    sug.empty();
    items.forEach((t, i) => {
      const it = sug.createEl("div", { attr: { style: `padding:5px 10px;cursor:pointer;display:flex;justify-content:space-between;gap:10px;${i === sel ? "background:var(--background-modifier-hover)" : ""}` } });
      it.createEl("span", { text: t.name });
      it.createEl("small", { text: t.where, attr: { style: "opacity:.6;white-space:nowrap" } });
      it.addEventListener("mousedown", e => { e.preventDefault(); pick(i); });
    });
    sug.style.display = "block";
  };
  const pick = i => {
    const t = items[i]; if (!t || !frag) return;
    const pos = inp.selectionStart ?? inp.value.length;
    const before = inp.value.slice(0, frag.start), after = inp.value.slice(pos);
    inp.value = `${before}[[${t.name}]] ${after.replace(/^\]\]\s*/, "")}`;
    const c = before.length + t.name.length + 5;
    inp.setSelectionRange(c, c); inp.focus(); close();
  };
  const go = async () => {
    const v = inp.value.trim(); if (!v) return;
    btn.disabled = true;
    try {
      await addTask(p, v);
      const linked = await linkTopics(p, v);
      inp.value = ""; close();
      new Notice(linked.length ? `Added ✓ (linked: ${linked.join(", ")})` : "Added ✓");
    } catch (e) { new Notice("Could not add: " + e.message); }
    btn.disabled = false;
  };
  btn.onclick = go;
  inp.addEventListener("input", () => { sel = 0; render(); });
  inp.addEventListener("blur", () => setTimeout(close, 150));
  inp.addEventListener("keydown", e => {
    const open = sug.style.display === "block" && items.length;
    if (open && e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % items.length; render(); }
    else if (open && e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; render(); }
    else if (open && (e.key === "Enter" || e.key === "Tab")) { e.preventDefault(); pick(sel); }
    else if (open && e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Enter") { e.preventDefault(); go(); }
  });
}
// carry-over
const today = dv.date("today");
const old = dv.pages(`"${ROOT}/Journal/Daily"`)
  .where(p => p.date && p.date < today && p.date >= today.minus({ days: 14 }))
  .file.tasks.where(t => !t.completed && t.text.trim());
if (old.length) {
  dv.header(4, `↩️ Unfinished from the last 14 days (${old.length})`);
  dv.paragraph("<small>Tick them here when done, or re-add the important ones to today.</small>");
  dv.taskList(old, true);
}
```

## ⏰ Tasks & due dates
```dataviewjs
const INBOX = "obsidian/Life Tracker/Tasks/Task Inbox.md";
const today = dv.date("today");
const tk = today.toISODate();
const we = today.endOf("week").toISODate();
const row = dv.el("div", "", { attr: { style: "display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 12px" } });
const txt = row.createEl("input", { type: "text", attr: { placeholder: "Add a task…", style: "flex:1;min-width:180px;padding:4px 8px" } });
const dt = row.createEl("input", { type: "date", attr: { value: tk, style: "padding:4px 8px" } });
const btn = row.createEl("button", { text: "+", attr: { style: "padding:2px 14px;font-weight:700;font-size:16px" } });
const add = async () => {
  const text = txt.value.trim(); if (!text) return;
  const line = "- [ ] " + text + (dt.value ? " [due:: " + dt.value + "]" : "");
  const f = app.vault.getAbstractFileByPath(INBOX);
  if (!f) { new Notice("Task Inbox not found"); return; }
  await app.vault.process(f, s => {
    const H = "## ➕ Quick add";
    if (!s.includes(H)) s = s.replace(/\s*$/, "\n\n" + H + "\n");
    return s.replace(H, H + "\n" + line);
  });
  txt.value = ""; new Notice("Added to Task Inbox ✓");
};
btn.onclick = add;
txt.addEventListener("keydown", e => { if (e.key === "Enter") add(); });
const k = t => { const d = dv.date(t.due); return d ? d.toFormat("yyyy-MM-dd") : ""; };
const all = dv.pages().file.tasks.where(t => !t.completed && t.due).array().filter(t => k(t) !== "");
const by = (a, b) => (k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0);
const overdue = all.filter(t => k(t) < tk).sort(by);
const todays = all.filter(t => k(t) === tk);
const thisWeek = all.filter(t => k(t) > tk && k(t) <= we).sort(by);
const later = all.filter(t => k(t) > we).sort(by);
dv.header(4, `🔴 Overdue (${overdue.length})`);
overdue.length ? dv.taskList(overdue, true) : dv.paragraph("<small>Nothing overdue 🎉</small>");
dv.header(4, `📌 Today (${todays.length})`);
todays.length ? dv.taskList(todays, true) : dv.paragraph("<small>Nothing due today.</small>");
dv.header(4, `🗓️ This week (${thisWeek.length})`);
thisWeek.length ? dv.taskList(thisWeek, true) : dv.paragraph("<small>Nothing else due this week.</small>");
dv.header(4, `📆 Later (${later.length})`);
later.length ? dv.taskList(later, true) : dv.paragraph("<small>Nothing scheduled later.</small>");
```

## 🔥 Consistency
```dataviewjs
// sleep: hours come from sleep_time + wake_time (older notes: sleep_hours)
const ntClock = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v < 2400 && v % 100 < 60) return Math.floor(v / 100) * 60 + v % 100; return null; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) return null; if (m[3] === "pm" && h < 12) h += 12; if (m[3] === "am" && h === 12) h = 0; return h * 60 + mi; };
const ntSleepH = p => { if (!p) return 0; const a = ntClock(p.sleep_time), b = ntClock(p.wake_time); if (a !== null && b !== null) { let d = (b - a + 2880) % 1440 || 1440; if (d > 960 && a <= 720) d = (b - a - 720 + 2880) % 1440 || 1440; return d > 960 ? 0 : Math.round(d / 6) / 10; } const v = Number(p.sleep_hours) || 0; return v > 0 && v <= 16 ? v : 0; };
const ntOn = (p, h) => h === "sleep" ? (p.sleep === true || ntSleepH(p) >= 7) : p[h] === true;
const HABITS = ["english", "paper", "leetcode", "deep_study", "exercise", "running", "sleep", "plan"];
const LABELS = {"english": "English 45m", "paper": "Read 1 paper", "leetcode": "LeetCode", "deep_study": "Deep study 90m", "exercise": "Exercise 30m", "running": "Running", "sleep": "Sleep 7h+", "plan": "Plan tomorrow"};
const score = p => HABITS.filter(h => ntOn(p, h)).length / HABITS.length;
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, 'asc');

const byDate = {};
for (const p of days) byDate[p.date.toFormat('yyyy-MM-dd')] = score(p);
// streak
let streak = 0, d = dv.date('today');
if (!(byDate[d.toFormat('yyyy-MM-dd')] >= 0.5)) d = d.minus({days:1});
while (byDate[d.toFormat('yyyy-MM-dd')] >= 0.5) { streak++; d = d.minus({days:1}); }
const last7 = [...Array(7).keys()].map(i => byDate[dv.date('today').minus({days:i}).toFormat('yyyy-MM-dd')] ?? 0);
const avg7 = Math.round(last7.reduce((a,b)=>a+b,0)/7*100);
dv.paragraph(`**🔥 Streak:** ${streak} day(s) at 50%+  ·  **Last 7 days:** ${avg7}%`);

// Heatmap: last 16 weeks, GitHub style
const wrap = dv.el('div', '', {attr:{style:'display:flex;gap:3px;overflow-x:auto;padding:6px 0'}});
const end = dv.date('today'); const start = end.minus({weeks:16}).startOf('week');
const color = s => s === undefined ? 'var(--background-modifier-border)' : s >= 0.8 ? '#216e39' : s >= 0.5 ? '#30a14e' : s > 0 ? '#9be9a8' : '#ebedf0';
for (let w = start; w <= end; w = w.plus({weeks:1})) {
  const col = wrap.createEl('div', {attr:{style:'display:flex;flex-direction:column;gap:3px'}});
  for (let i = 0; i < 7; i++) {
    const day = w.plus({days:i}); const k = day.toFormat('yyyy-MM-dd');
    const s = day > end ? undefined : byDate[k];
    col.createEl('div', {attr:{title:`${k}: ${s===undefined?'no note':Math.round(s*100)+'%'}`, style:`width:13px;height:13px;border-radius:3px;background:${day>end?'transparent':color(s)}`}});
  }
}
dv.paragraph('<small>⬜ no note · 🟩 light = some · green = 50%+ · dark = 80%+ (hover a square for the %)</small>');
```

## 📈 Last 30 days
```dataviewjs
// sleep: hours come from sleep_time + wake_time (older notes: sleep_hours)
const ntClock = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v < 2400 && v % 100 < 60) return Math.floor(v / 100) * 60 + v % 100; return null; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) return null; if (m[3] === "pm" && h < 12) h += 12; if (m[3] === "am" && h === 12) h = 0; return h * 60 + mi; };
const ntSleepH = p => { if (!p) return 0; const a = ntClock(p.sleep_time), b = ntClock(p.wake_time); if (a !== null && b !== null) { let d = (b - a + 2880) % 1440 || 1440; if (d > 960 && a <= 720) d = (b - a - 720 + 2880) % 1440 || 1440; return d > 960 ? 0 : Math.round(d / 6) / 10; } const v = Number(p.sleep_hours) || 0; return v > 0 && v <= 16 ? v : 0; };
const ntOn = (p, h) => h === "sleep" ? (p.sleep === true || ntSleepH(p) >= 7) : p[h] === true;
const HABITS = ["english", "paper", "leetcode", "deep_study", "exercise", "running", "sleep", "plan"];
const LABELS = {"english": "English 45m", "paper": "Read 1 paper", "leetcode": "LeetCode", "deep_study": "Deep study 90m", "exercise": "Exercise 30m", "running": "Running", "sleep": "Sleep 7h+", "plan": "Plan tomorrow"};
const score = p => HABITS.filter(h => ntOn(p, h)).length / HABITS.length;
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, 'asc');

const map = {};
for (const p of days) map[p.date.toFormat('yyyy-MM-dd')] = score(p);
const box = dv.el('div', '', {attr:{style:'display:flex;align-items:flex-end;gap:3px;height:140px;border-bottom:1px solid var(--background-modifier-border);padding-top:10px'}});
for (let i = 29; i >= 0; i--) {
  const d = dv.date('today').minus({days:i}); const k = d.toFormat('yyyy-MM-dd'); const s = map[k] ?? 0;
  const bar = box.createEl('div', {attr:{title:`${d.toFormat('dd LLL')}: ${Math.round(s*100)}%`, style:`flex:1;min-width:6px;height:${Math.max(s*100,2)}%;background:${s>=0.8?'#216e39':s>=0.5?'#30a14e':s>0?'#9be9a8':'var(--background-modifier-border)'};border-radius:3px 3px 0 0`}});
}
dv.paragraph('<small>Daily habit score, oldest → today. Hover for values.</small>');
```

## 🧩 Habit hit-rate (this month)
```dataviewjs
// sleep: hours come from sleep_time + wake_time (older notes: sleep_hours)
const ntClock = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v < 2400 && v % 100 < 60) return Math.floor(v / 100) * 60 + v % 100; return null; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) return null; if (m[3] === "pm" && h < 12) h += 12; if (m[3] === "am" && h === 12) h = 0; return h * 60 + mi; };
const ntSleepH = p => { if (!p) return 0; const a = ntClock(p.sleep_time), b = ntClock(p.wake_time); if (a !== null && b !== null) { let d = (b - a + 2880) % 1440 || 1440; if (d > 960 && a <= 720) d = (b - a - 720 + 2880) % 1440 || 1440; return d > 960 ? 0 : Math.round(d / 6) / 10; } const v = Number(p.sleep_hours) || 0; return v > 0 && v <= 16 ? v : 0; };
const ntOn = (p, h) => h === "sleep" ? (p.sleep === true || ntSleepH(p) >= 7) : p[h] === true;
const HABITS = ["english", "paper", "leetcode", "deep_study", "exercise", "running", "sleep", "plan"];
const LABELS = {"english": "English 45m", "paper": "Read 1 paper", "leetcode": "LeetCode", "deep_study": "Deep study 90m", "exercise": "Exercise 30m", "running": "Running", "sleep": "Sleep 7h+", "plan": "Plan tomorrow"};
const score = p => HABITS.filter(h => ntOn(p, h)).length / HABITS.length;
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, 'asc');

const m = dv.date('today').toFormat('yyyy-MM');
const month = days.where(p => p.date.toFormat('yyyy-MM') === m);
const n = month.length || 1;
const rows = HABITS.map(h => { const c = month.where(p => ntOn(p, h)).length; const pct = Math.round(c/n*100);
  return [LABELS[h], '█'.repeat(Math.round(pct/10)) + '░'.repeat(10-Math.round(pct/10)) + ' ' + pct + '%', `${c}/${month.length}`]; });
dv.table(['Habit','Hit-rate','Days'], rows);
```

## 😴 Sleep
```dataviewjs
// sleep: hours come from sleep_time + wake_time (older notes: sleep_hours)
const ntClock = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v < 2400 && v % 100 < 60) return Math.floor(v / 100) * 60 + v % 100; return null; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) return null; if (m[3] === "pm" && h < 12) h += 12; if (m[3] === "am" && h === 12) h = 0; return h * 60 + mi; };
const ntSleepH = p => { if (!p) return 0; const a = ntClock(p.sleep_time), b = ntClock(p.wake_time); if (a !== null && b !== null) { let d = (b - a + 2880) % 1440 || 1440; if (d > 960 && a <= 720) d = (b - a - 720 + 2880) % 1440 || 1440; return d > 960 ? 0 : Math.round(d / 6) / 10; } const v = Number(p.sleep_hours) || 0; return v > 0 && v <= 16 ? v : 0; };
const ntOn = (p, h) => h === "sleep" ? (p.sleep === true || ntSleepH(p) >= 7) : p[h] === true;
const fmt1 = v => (Math.round(v * 10) / 10).toFixed(1);
const lineChart = (vals, labels, o) => {
  const W = 760, H = 230, L = 34, R = 14, T = 26, B = 26, n = vals.length;
  const x = i => n <= 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (n - 1);
  const y = v => H - B - (Math.min(Math.max(v, 0), o.max) / o.max) * (H - T - B);
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const ok = i => i >= 0 && i < n && (!o.gaps || vals[i] > 0);
  const cl = (v, a, b) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
  let d = "";
  for (let i = 0; i < n; i++) {
    if (!ok(i)) continue;
    if (!ok(i - 1)) d += ` M${pts[i][0]},${pts[i][1]}`;
    if (ok(i + 1)) {
      const p0 = ok(i - 1) ? pts[i - 1] : pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = ok(i + 2) ? pts[i + 2] : p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${cl(p1[1] + (p2[1] - p0[1]) / 6, p1[1], p2[1])} ${p2[0] - (p3[0] - p1[0]) / 6},${cl(p2[1] - (p3[1] - p1[1]) / 6, p1[1], p2[1])} ${p2[0]},${p2[1]}`;
    }
  }
  if (!d) d = `M${L},${H - B}`;
  let g = "";
  for (let k = 0; k <= 4; k++) {
    const yy = T + k * (H - T - B) / 4;
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="rgba(125,211,252,.14)" stroke-dasharray="3 4"/>`;
    g += `<text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="#94a3b8">${(o.max * (1 - k / 4)).toFixed(o.max < 10 ? 1 : 0)}</text>`;
  }
  labels.forEach((lab, i) => { if (lab) g += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#94a3b8">${lab}</text>`; });
  if (o.goal) g += `<line x1="${L}" x2="${W - R}" y1="${y(o.goal)}" y2="${y(o.goal)}" stroke="#fbbf24" stroke-dasharray="5 4" opacity=".75"/><text x="${L + 6}" y="${y(o.goal) - 6}" text-anchor="start" font-size="10" fill="#fbbf24">${o.goal} ${o.unit} goal</text>`;
  const dots = pts.map((p, i) => vals[i] > 0 ? `<g><title>${labels[i] || ""}: ${fmt1(vals[i])} ${o.unit}</title><circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#e0f2fe"/><text x="${p[0]}" y="${p[1] - 9}" text-anchor="middle" font-size="10" font-weight="600" fill="#e0f2fe">${fmt1(vals[i])}</text></g>` : "").join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;overflow:visible">${g}<path d="${d}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 4px ${o.color})"/>${dots}</svg>`;
};
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, "asc");
const hrs = p => ntSleepH(p);
const today = dv.date("today");
const avg = (a, b) => { const xs = days.where(p => p.date >= a && p.date <= b).array().map(hrs).filter(h => h > 0); return xs.length ? { v: xs.reduce((s, h) => s + h, 0) / xs.length, n: xs.length } : null; };
const fmtH = h => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return `${hh}h ${String(mm).padStart(2, "0")}m`; };
const weekStart = today.minus({ days: (today.weekday + 6) % 7 });
const monthStart = today.startOf("month");
const last = days.where(p => p.date <= today).array().filter(p => hrs(p) > 0).slice(-1)[0];
const aw = avg(weekStart, today), am = avg(monthStart, today);
const cards = [
  ["Last night", last ? fmtH(hrs(last)) : "—", last ? ((last.sleep_time && last.wake_time) ? `${last.sleep_time} → ${last.wake_time} · ` : "") + (hrs(last) >= 7 ? "✅ 7h+ goal met" : "below 7h goal") : "no entry yet"],
  (() => { const xs = days.where(p => p.date >= weekStart && p.date <= today).array().map(p => ntClock(p.sleep_time)).filter(v => v !== null).map(v => v < 720 ? v + 1440 : v); if (!xs.length) return ["Avg bedtime (week)", "—", "log sleep_time"]; const r = Math.round(xs.reduce((s, v) => s + v, 0) / xs.length), a = r % 1440; return ["Avg bedtime (week)", `${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`, r <= 23 * 60 ? "✅ on target (by 23:00)" : "later than 23:00 goal"]; })(),
  (() => { const xs = days.where(p => p.date >= weekStart && p.date <= today).array().map(p => ntClock(p.wake_time)).filter(v => v !== null); if (!xs.length) return ["Avg wake-up (week)", "—", "log wake_time"]; const a = Math.round(xs.reduce((s, v) => s + v, 0) / xs.length); return ["Avg wake-up (week)", `${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`, `${xs.length} mornings logged`]; })(),
  ["Avg this week", aw ? fmtH(aw.v) : "—", aw ? `${aw.n} nights logged` : "no entries"],
  ["Avg this month", am ? fmtH(am.v) : "—", am ? `${am.n} nights logged` : "no entries"],
];
const wrap = dv.el("div", "", { attr: { style: "display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 16px" } });
for (const [label, big, sub] of cards) {
  const c = wrap.createEl("div", { attr: { style: "flex:1;min-width:150px;background:var(--background-secondary);border-radius:12px;padding:12px 14px;border-left:4px solid #7dd3fc" } });
  c.createEl("div", { text: label, attr: { style: "font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.06em" } });
  c.createEl("div", { text: big, attr: { style: "font-size:24px;font-weight:700;margin-top:2px" } });
  c.createEl("div", { text: sub, attr: { style: "font-size:12px;opacity:.75;margin-top:2px" } });
}
const byDay = {}; for (const p of days) byDay[p.date.toFormat("yyyy-MM-dd")] = hrs(p);
dv.paragraph("<b>Last 30 nights</b> <small style=\"opacity:.6\">· hours slept</small>");
const N = 30, vals = [], labels = [];
for (let i = 0; i < N; i++) {
  const d = today.minus({ days: N - 1 - i });
  vals.push(byDay[d.toFormat("yyyy-MM-dd")] ?? 0);
  labels.push(i % 5 === 0 || i === N - 1 ? d.toFormat("dd LLL") : "");
}
const host = dv.el("div", "", { attr: { style: "margin:0 0 6px" } });
host.innerHTML = lineChart(vals, labels, { max: Math.max(9, ...vals) * 1.05, goal: 7, unit: "h", color: "#7dd3fc", gaps: true });
dv.paragraph("<small>Fill in <code>sleep_time</code> (bedtime) and <code>wake_time</code> in each day's Properties, e.g. <code>23:30</code> and <code>05:30</code>. Hours are calculated; older notes use <code>sleep_hours</code>. Hover a point for its date.</small>");
```

## 📚 Study hours
```dataviewjs
const fmt1 = v => (Math.round(v * 10) / 10).toFixed(1);
const lineChart = (vals, labels, o) => {
  const W = 760, H = 230, L = 34, R = 14, T = 26, B = 26, n = vals.length;
  const x = i => n <= 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (n - 1);
  const y = v => H - B - (Math.min(Math.max(v, 0), o.max) / o.max) * (H - T - B);
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const ok = i => i >= 0 && i < n && (!o.gaps || vals[i] > 0);
  const cl = (v, a, b) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
  let d = "";
  for (let i = 0; i < n; i++) {
    if (!ok(i)) continue;
    if (!ok(i - 1)) d += ` M${pts[i][0]},${pts[i][1]}`;
    if (ok(i + 1)) {
      const p0 = ok(i - 1) ? pts[i - 1] : pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = ok(i + 2) ? pts[i + 2] : p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${cl(p1[1] + (p2[1] - p0[1]) / 6, p1[1], p2[1])} ${p2[0] - (p3[0] - p1[0]) / 6},${cl(p2[1] - (p3[1] - p1[1]) / 6, p1[1], p2[1])} ${p2[0]},${p2[1]}`;
    }
  }
  if (!d) d = `M${L},${H - B}`;
  let g = "";
  for (let k = 0; k <= 4; k++) {
    const yy = T + k * (H - T - B) / 4;
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="rgba(125,211,252,.14)" stroke-dasharray="3 4"/>`;
    g += `<text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="#94a3b8">${(o.max * (1 - k / 4)).toFixed(o.max < 10 ? 1 : 0)}</text>`;
  }
  labels.forEach((lab, i) => { if (lab) g += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#94a3b8">${lab}</text>`; });
  if (o.goal) g += `<line x1="${L}" x2="${W - R}" y1="${y(o.goal)}" y2="${y(o.goal)}" stroke="#fbbf24" stroke-dasharray="5 4" opacity=".75"/><text x="${L + 6}" y="${y(o.goal) - 6}" text-anchor="start" font-size="10" fill="#fbbf24">${o.goal} ${o.unit} goal</text>`;
  const dots = pts.map((p, i) => vals[i] > 0 ? `<g><title>${labels[i] || ""}: ${fmt1(vals[i])} ${o.unit}</title><circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#e0f2fe"/><text x="${p[0]}" y="${p[1] - 9}" text-anchor="middle" font-size="10" font-weight="600" fill="#e0f2fe">${fmt1(vals[i])}</text></g>` : "").join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;overflow:visible">${g}<path d="${d}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 4px ${o.color})"/>${dots}</svg>`;
};
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, "asc");
const hrs = p => Number(p.study_hours) || 0;
const today = dv.date("today");
const sum = (a, b) => days.where(p => p.date >= a && p.date <= b).array().reduce((s, p) => s + hrs(p), 0);
const logged = (a, b) => days.where(p => p.date >= a && p.date <= b).array().filter(p => hrs(p) > 0);
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
const weekStart = today.minus({ days: (today.weekday + 6) % 7 });
const monthStart = today.startOf("month");
const mLog = logged(monthStart, today);
const mAvg = mLog.length ? mLog.reduce((s, p) => s + hrs(p), 0) / mLog.length : 0;
const cards = [
  ["This week", `${f1(sum(weekStart, today))} h`, "total study time"],
  ["This month", `${f1(sum(monthStart, today))} h`, "total study time"],
  ["Avg per study day", `${f1(mAvg)} h`, `${mLog.length} day(s) logged this month`],
];
const wrap = dv.el("div", "", { attr: { style: "display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 16px" } });
for (const [label, big, sub] of cards) {
  const c = wrap.createEl("div", { attr: { style: "flex:1;min-width:150px;background:var(--background-secondary);border-radius:12px;padding:12px 14px;border-left:4px solid #86efac" } });
  c.createEl("div", { text: label, attr: { style: "font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.06em" } });
  c.createEl("div", { text: big, attr: { style: "font-size:24px;font-weight:700;margin-top:2px" } });
  c.createEl("div", { text: sub, attr: { style: "font-size:12px;opacity:.75;margin-top:2px" } });
}
const byDay = {}; for (const p of days) byDay[p.date.toFormat("yyyy-MM-dd")] = hrs(p);
dv.paragraph("<b>This month</b> <small style=\"opacity:.6\">· hours studied per day</small>");
const N = today.daysInMonth, vals = [], labels = [];
for (let i = 0; i < N; i++) {
  const d = monthStart.plus({ days: i });
  vals.push(byDay[d.toFormat("yyyy-MM-dd")] ?? 0);
  labels.push(String(i + 1));
}
const host = dv.el("div", "", { attr: { style: "margin:0 0 6px" } });
host.innerHTML = lineChart(vals, labels, { max: Math.max(4, ...vals) * 1.1, unit: "h", color: "#86efac" });
dv.paragraph("<small>Enter <code>study_hours</code> in a day's Properties (for example <code>2.5</code>). Hover a point for its value.</small>");
```

## 🏃 Running
```dataviewjs
const fmt1 = v => (Math.round(v * 10) / 10).toFixed(1);
const lineChart = (vals, labels, o) => {
  const W = 760, H = 230, L = 34, R = 14, T = 26, B = 26, n = vals.length;
  const x = i => n <= 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (n - 1);
  const y = v => H - B - (Math.min(Math.max(v, 0), o.max) / o.max) * (H - T - B);
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const ok = i => i >= 0 && i < n && (!o.gaps || vals[i] > 0);
  const cl = (v, a, b) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
  let d = "";
  for (let i = 0; i < n; i++) {
    if (!ok(i)) continue;
    if (!ok(i - 1)) d += ` M${pts[i][0]},${pts[i][1]}`;
    if (ok(i + 1)) {
      const p0 = ok(i - 1) ? pts[i - 1] : pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = ok(i + 2) ? pts[i + 2] : p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${cl(p1[1] + (p2[1] - p0[1]) / 6, p1[1], p2[1])} ${p2[0] - (p3[0] - p1[0]) / 6},${cl(p2[1] - (p3[1] - p1[1]) / 6, p1[1], p2[1])} ${p2[0]},${p2[1]}`;
    }
  }
  if (!d) d = `M${L},${H - B}`;
  let g = "";
  for (let k = 0; k <= 4; k++) {
    const yy = T + k * (H - T - B) / 4;
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="rgba(125,211,252,.14)" stroke-dasharray="3 4"/>`;
    g += `<text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="#94a3b8">${(o.max * (1 - k / 4)).toFixed(o.max < 10 ? 1 : 0)}</text>`;
  }
  labels.forEach((lab, i) => { if (lab) g += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#94a3b8">${lab}</text>`; });
  if (o.goal) g += `<line x1="${L}" x2="${W - R}" y1="${y(o.goal)}" y2="${y(o.goal)}" stroke="#fbbf24" stroke-dasharray="5 4" opacity=".75"/><text x="${L + 6}" y="${y(o.goal) - 6}" text-anchor="start" font-size="10" fill="#fbbf24">${o.goal} ${o.unit} goal</text>`;
  const dots = pts.map((p, i) => vals[i] > 0 ? `<g><title>${labels[i] || ""}: ${fmt1(vals[i])} ${o.unit}</title><circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#e0f2fe"/><text x="${p[0]}" y="${p[1] - 9}" text-anchor="middle" font-size="10" font-weight="600" fill="#e0f2fe">${fmt1(vals[i])}</text></g>` : "").join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;overflow:visible">${g}<path d="${d}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 4px ${o.color})"/>${dots}</svg>`;
};
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, "asc");
const km = p => Number(p.running_km) || 0;
const mins = p => Number(p.running_min) || 0;
const today = dv.date("today");
const sum = (a, b, f) => days.where(p => p.date >= a && p.date <= b).array().reduce((s, p) => s + f(p), 0);
const fmtT = n => { const h = Math.floor(n / 60), m = Math.round(n % 60); return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`; };
const pace = (k, mn) => { if (!(k > 0 && mn > 0)) return "no pace yet"; const s = Math.round(mn / k * 60); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} /km`; };
const weekStart = today.minus({ days: (today.weekday + 6) % 7 });
const monthStart = today.startOf("month");
const cards = [
  ["This week", sum(weekStart, today, km), sum(weekStart, today, mins)],
  ["This month", sum(monthStart, today, km), sum(monthStart, today, mins)],
  ["All time", days.array().reduce((s, p) => s + km(p), 0), days.array().reduce((s, p) => s + mins(p), 0)],
];
const wrap = dv.el("div", "", { attr: { style: "display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 16px" } });
for (const [label, k, mn] of cards) {
  const c = wrap.createEl("div", { attr: { style: "flex:1;min-width:150px;background:var(--background-secondary);border-radius:12px;padding:12px 14px;border-left:4px solid #7dd3fc" } });
  c.createEl("div", { text: label, attr: { style: "font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.06em" } });
  c.createEl("div", { text: `${(Math.round(k * 10) / 10).toFixed(1)} km`, attr: { style: "font-size:24px;font-weight:700;margin-top:2px" } });
  c.createEl("div", { text: `⏱ ${fmtT(mn)}  ·  ⚡ ${pace(k, mn)}`, attr: { style: "font-size:12px;opacity:.75;margin-top:2px" } });
}
const byDay = {}; for (const p of days) byDay[p.date.toFormat("yyyy-MM-dd")] = km(p);
dv.paragraph("<b>This month</b> <small style=\"opacity:.6\">· km per day</small>");
const N = today.daysInMonth, vals = [], labels = [];
for (let i = 0; i < N; i++) {
  const d = monthStart.plus({ days: i });
  vals.push(byDay[d.toFormat("yyyy-MM-dd")] ?? 0);
  labels.push(String(i + 1));
}
const host = dv.el("div", "", { attr: { style: "margin:0 0 6px" } });
host.innerHTML = lineChart(vals, labels, { max: Math.max(5, ...vals) * 1.1, goal: 5, unit: "km", color: "#7dd3fc" });
dv.paragraph("<small>Enter <code>running_km</code> (distance) and <code>running_min</code> (time) in a day's Properties. Pace is calculated automatically.</small>");
```

## 📊 Improvement
```dataviewjs
const ROOT = "obsidian/Life Tracker";
const today = dv.date("today");
const days = dv.pages(`"${ROOT}/Journal/Daily"`).where(p => p.date);
const weekly = dv.pages(`"${ROOT}/Journal/Plans/Weekly"`);
const topics = dv.pages(`"obsidian/AI-ML Roadmap/10 Topics"`).where(p => p.type === "topic");
const key = d => d.toFormat("yyyy-MM-dd");
const wkey = d => d.toFormat("kkkk-'W'WW");
const byDay = {};
for (const p of days) byDay[key(p.date)] = p;

function chart(title, data, opt = {}) {
  const max = Math.max(opt.max ?? 0, ...data.map(d => d.v), 1);
  dv.paragraph(`**${title}**${opt.note ? ` <small style="opacity:.7">· ${opt.note}</small>` : ""}`);
  const box = dv.el("div", "", { attr: { style: "display:flex;align-items:flex-end;gap:3px;height:120px;border-bottom:1px solid var(--background-modifier-border);padding-top:8px" } });
  for (const d of data) {
    const h = d.v > 0 ? Math.max(d.v / max * 100, 3) : 2;
    box.createEl("div", { attr: { title: `${d.label}: ${d.v}${opt.unit ?? ""}`,
      style: `flex:1;min-width:6px;height:${h}%;background:${d.v > 0 ? (opt.color ?? "#30a14e") : "var(--background-modifier-border)"};border-radius:3px 3px 0 0;opacity:${d.dim ? .55 : 1}` } });
  }
  const lab = dv.el("div", "", { attr: { style: "display:flex;justify-content:space-between;font-size:11px;opacity:.6;margin-bottom:14px" } });
  lab.createEl("span", { text: data[0]?.label ?? "" }); lab.createEl("span", { text: data[data.length - 1]?.label ?? "" });
}
const tasksIn = ps => ps.flatMap(p => p.file.tasks.array()).filter(t => t.text.trim());
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const arrow = (a, b, unit = "") => { const d = Math.round((a - b) * 10) / 10; return d > 0 ? `🟢 +${d}${unit}` : d < 0 ? `🔴 ${d}${unit}` : `⚪ 0${unit}`; };

// ---- this week vs last week ----
const wk0 = today.startOf("week"), wk1 = wk0.minus({ weeks: 1 });
const inRange = (a, b) => days.where(p => p.date >= a && p.date < b);
const W0 = inRange(wk0, wk0.plus({ weeks: 1 })), W1 = inRange(wk1, wk0);
const hrs = ps => Math.round(ps.array().reduce((s, p) => s + (Number(p.study_hours) || 0), 0) * 10) / 10;
const tw = tasksIn(W0.array()), lw = tasksIn(W1.array());
const r0 = pct(tw.filter(t => t.completed).length, tw.length), r1 = pct(lw.filter(t => t.completed).length, lw.length);
const done0 = topics.where(p => p.completed && dv.date(p.completed) >= wk0).length;
const done1 = topics.where(p => p.completed && dv.date(p.completed) >= wk1 && dv.date(p.completed) < wk0).length;
dv.table(["This week vs last week", "This week", "Last week", "Change"], [
  ["⏱ Study hours", hrs(W0), hrs(W1), arrow(hrs(W0), hrs(W1), " h")],
  ["✅ To-dos completed", `${r0}%`, `${r1}%`, arrow(r0, r1, "%")],
  ["📅 Days logged", W0.length, W1.length, arrow(W0.length, W1.length)],
  ["🧠 Roadmap topics finished", done0, done1, arrow(done0, done1)],
]);

// ---- study hours, last 30 days ----
const last30 = [...Array(30).keys()].reverse().map(i => {
  const d = today.minus({ days: i }); const p = byDay[key(d)];
  return { label: d.toFormat("dd LLL"), v: Number(p?.study_hours) || 0 };
});
const tot30 = Math.round(last30.reduce((s, d) => s + d.v, 0) * 10) / 10;
chart("⏱ Study hours per day (last 30 days)", last30, { unit: " h", color: "#1e88e5", note: `total ${tot30} h · avg ${Math.round(tot30 / 30 * 10) / 10} h/day` });

// ---- weekly hours + completion, last 12 weeks ----
const weeks = [...Array(12).keys()].reverse().map(i => today.startOf("week").minus({ weeks: i }));
const wh = weeks.map(w => ({ label: `W${w.toFormat("W")}`, v: hrs(inRange(w, w.plus({ weeks: 1 }))), dim: +w === +wk0 }));
chart("📈 Study hours per week (last 12 weeks)", wh, { unit: " h", color: "#1e88e5", note: "faded bar = current week" });
const wc = weeks.map(w => {
  const ts = tasksIn(inRange(w, w.plus({ weeks: 1 })).array())
    .concat(tasksIn(weekly.where(p => p.file.name === wkey(w)).array()));
  return { label: `W${w.toFormat("W")}`, v: pct(ts.filter(t => t.completed).length, ts.length), dim: +w === +wk0 };
});
chart("✅ To-do completion rate per week (daily + weekly plans)", wc, { unit: "%", max: 100, color: "#30a14e" });

// ---- roadmap progress over time ----
if (topics.length) {
  const total = topics.length;
  const rp = weeks.map(w => {
    const end = w.plus({ weeks: 1 });
    const n = topics.where(p => p.completed && dv.date(p.completed) < end).length;
    return { label: `W${w.toFormat("W")}`, v: n };
  });
  const nowDone = topics.where(p => p.status === "done").length;
  chart("🧠 AI/ML roadmap: topics completed (cumulative)", rp, { max: Math.max(...rp.map(d => d.v), 5), color: "#8e24aa",
    note: `${nowDone}/${total} done (${pct(nowDone, total)}%) · [[AI-ML Roadmap Home]]` });
}
```

## 🎯 Goals
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "cards", type: "goal" })
```

## 🗂️ Navigate
- 🚀 [[ML Job Plan]] · [[📅 Monthly Tracker]] · [[PhD Roadmap]] · [[Task Inbox]] · [[AI-ML Roadmap Home]]
- [[Research Pipeline]] · [[Applications]] · [[Learning Hub]] · [[English Hub]]
