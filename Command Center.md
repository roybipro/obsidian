---
type: dashboard
tags: [moc, home]
updated: 2026-11-11
cssclasses: [wide-page, nt-page, nt-cover]
---
# 🎛️ Command Center

**Mission now:** a remote ML / AI engineer role by May 2027 → [[ML Job Plan]]. **Long-term:** a funded PhD abroad (Fall 2028 intake). Everything you track, plan and study starts here.
Pin this tab, or set it as your homepage (Settings → Core plugins → Homepage).

```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "stats" })
```

## 📍 Today
```dataviewjs
// Each link creates the note from its template (or fills a blank one), then opens it.
const R = "obsidian/Life Tracker", m = window.moment;
const fill = (s, at = "") => { const ds = (String(at).match(/(\d{4}-\d{2}-\d{2})\.md$/) || [])[1], md = () => ds ? m(ds, "YYYY-MM-DD") : m(); return s.replace(/\{\{date:([^}]+)\}\}/g, (_, f) => md().format(f)).replace(/\{\{date\}\}/g, md().format("YYYY-MM-DD")).replace(/\{\{title\}\}/g, ""); };  // dates come from the note's own file name
const LINKS = [
  { icon: "📝", label: "Today's note", path: `${R}/Journal/Daily/${m().format("YYYY/MM MMMM/YYYY-MM-DD")}.md`, tpl: `${R}/Templates/Daily Note.md` },
  { icon: "📅", label: "This week's plan", path: `${R}/Journal/Plans/Weekly/${m().startOf("isoWeek").format("YYYY")}/${m().startOf("isoWeek").format("MM MMMM")}/${m().format("GGGG-[W]WW")}.md`, tpl: `${R}/Templates/Weekly Plan.md` },
  { icon: "🗓️", label: "This month's plan", path: `${R}/Journal/Plans/Monthly/${m().format("YYYY")}/${m().format("MM MMMM")}/${m().format("YYYY-MM")}.md`, tpl: `${R}/Templates/Monthly Plan.md` },
];
async function openNote(l) {
  const t = app.vault.getAbstractFileByPath(l.tpl);
  const body = t ? fill(await app.vault.read(t), l.path) : "";
  let f = app.vault.getAbstractFileByPath(l.path);
  if (!f) {
    const dir = l.path.split("/").slice(0, -1).join("/");
    { let acc = ""; for (const part of dir.split("/")) { acc = acc ? `${acc}/${part}` : part; if (!app.vault.getAbstractFileByPath(acc)) await app.vault.createFolder(acc); } }  // makes year + month folders
    f = await app.vault.create(l.path, body);
  } else if (!(await app.vault.read(f)).trim() && body) await app.vault.modify(f, body);
  await app.workspace.getLeaf(false).openFile(f);
}
const row = dv.el("p", "");
LINKS.forEach((l, i) => {
  if (i) row.appendText(" · ");
  row.appendText(l.icon + " ");
  const a = row.createEl("a", { text: l.label, href: "#", cls: "internal-link" });
  a.onclick = async e => { e.preventDefault(); try { await openNote(l); } catch (err) { new Notice("Could not open: " + err.message); } };
});
```

[[📆 Weekly Review]] · [[🗓️ Monthly Review]] · 🚀 [[ML Job Plan]]

## 🗂️ Planner: add your to-dos here
> Type a task and press **Enter**. Today's list starts fresh every day, the weekly list every Monday, the monthly list on the 1st. Type a topic, paper or problem name to link it.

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
  .concat(dv.pages('"obsidian/AI-ML Roadmap/20 Papers"').map(t => ({ name: t.file.name, where: "Paper" })).array())
  .concat(dv.pages('"obsidian/DSA Roadmap/20 Problems"').map(t => ({ name: t.file.name, where: "DSA problem" })).array());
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
  await vaultProcess(f, s => {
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
const strip = s => s.replace(FROM_RE, "").replace(/^⭐ /, "").replace(/\s+$/, "");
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
// ---- clickable to-dos: the checkbox or the row toggles the task in its note ----
async function vaultProcess(f, fn) {
  await app.vault.process(f, fn);
  app.workspace.trigger("dataview:refresh-views");
}
async function setTask(p, line, done) {
  const f = app.vault.getAbstractFileByPath(p.path);
  if (!f) return;
  await vaultProcess(f, s => {
    const lines = s.split("\n");
    if (/^\s*- \[.\]/.test(lines[line] || "")) lines[line] = lines[line].replace(/- \[.\]/, done ? "- [x]" : "- [ ]");
    return lines.join("\n");
  });
}
const isTop = s => /^⭐ /.test(s);
async function editTask(path, line) {
  const f = app.vault.getAbstractFileByPath(path);
  if (!f) return;
  await vaultProcess(f, s => {
    const lines = s.split("\n");
    if (/^\s*- \[.\]/.test(lines[line] || "")) lines[line] = lines[line].replace(/^(\s*- \[.\] )(⭐ )?/, (m, pre, star) => star ? pre : pre + "⭐ ");
    return lines.join("\n");
  });
}
async function renderTodos(p, tasks) {
  const list = tasks.array().slice().sort((a, b) => Number(isTop(b.text)) - Number(isTop(a.text)));
  const topCount = list.filter(x => !x.completed && isTop(x.text)).length;
  const box = dv.el("div", "", { attr: { style: "display:flex;flex-direction:column;gap:2px;margin:0 0 6px" } });
  for (const t of list) {
    let top = isTop(t.text);
    const row = box.createEl("div", { attr: { style: "display:flex;align-items:flex-start;gap:8px;cursor:pointer;padding:3px 6px;border-radius:6px;border-left:3px solid " + (top ? "#fbbf24;background:rgba(251,191,36,.14)" : "transparent") } });
    const cb = row.createEl("input", { type: "checkbox", attr: { style: "margin-top:5px;cursor:pointer" } });
    cb.checked = !!t.completed;
    const label = row.createEl("span", { attr: { style: "flex:1;" + (top ? "font-weight:600;" : "") } });
    const clean = t.text.replace(/\s*\[from:: (week|month)\]/, "");
    let last = 0;
    for (const m of clean.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) {
      if (m.index > last) label.appendChild(document.createTextNode(clean.slice(last, m.index)));
      const a = label.createEl("a", { text: m[2] || m[1], cls: "internal-link", href: "#" });
      const target = m[1];
      a.onclick = e => { e.preventDefault(); e.stopPropagation(); app.workspace.openLinkText(target, p.path, false); };
      last = m.index + m[0].length;
    }
    if (last < clean.length) label.appendChild(document.createTextNode(clean.slice(last)));
    const star = row.createEl("button", { text: top ? "★" : "☆", attr: { style: "padding:0 6px;font-size:15px;line-height:1.4;" + (top ? "color:#fbbf24;" : "") } });
    const paintDone = () => {
      label.style.textDecoration = cb.checked ? "line-through" : "none";
      label.style.opacity = cb.checked ? ".6" : "1";
    };
    const paintTop = () => {
      star.textContent = top ? "★" : "☆";
      star.title = top ? "Remove top priority" : "Mark as top priority";
      star.style.color = top ? "#fbbf24" : "";
      row.style.background = top ? "rgba(251,191,36,.14)" : "";
      row.style.borderLeftColor = top ? "#fbbf24" : "transparent";
      label.style.fontWeight = top ? "600" : "400";
    };
    paintDone();
    star.onclick = async e => {
      e.stopPropagation();
      if (!top && p === PLANS[0] && topCount >= 3) { new Notice("Top 3 are already set. Remove one first."); return; }
      top = !top;
      paintTop();
      try { await editTask(p.path, t.line); } catch (err) { new Notice("Could not update: " + err.message); }
    };
    const save = async () => {
      paintDone();
      try {
        await setTask(p, t.line, cb.checked);
        if (/\[from:: (week|month)\]/.test(t.text)) await syncBack();
      } catch (err) { new Notice("Could not update: " + err.message); }
    };
    cb.onchange = save;
    row.onclick = async e => {
      if (e.target.closest && e.target.closest("button, input, a")) return;
      cb.checked = !cb.checked;
      await save();
    };
  }
}
function renderDueByDay(p) {
  const isWeek = p === PLANS[1];
  const from = (isWeek ? m().startOf("isoWeek") : m().startOf("month")).format("YYYY-MM-DD");
  const to = (isWeek ? m().endOf("isoWeek") : m().endOf("month")).format("YYYY-MM-DD");
  const due = dv.pages().file.tasks.where(t => !t.completed && t.due).array()
    .map(t => ({ t, day: dv.date(t.due) ? dv.date(t.due).toFormat("yyyy-MM-dd") : "" }))
    .filter(x => x.day >= from && x.day <= to);
  const label = isWeek ? "this week" : "this month";
  if (!due.length) { dv.paragraph(`<small>No due work ${label}.</small>`); return; }
  const title = `📋 Due work ${label} (${due.length})`;
  const det = isWeek ? null : dv.el("details", "");   // week: always shown; month: toggle
  if (det) det.createEl("summary", { text: title, attr: { style: "cursor:pointer;font-weight:600;margin:6px 0" } });
  else dv.header(5, title);
  const prevC = dv.container; if (det) dv.container = det;
  try {
    const today = m().format("YYYY-MM-DD");
    const days = [...new Set(due.map(x => x.day))].sort();
    for (const d of days) {
      const list = due.filter(x => x.day === d).map(x => x.t);
      dv.header(6, `${m(d, "YYYY-MM-DD").format("ddd D MMM")}${d === today ? " · today" : ""} (${list.length})`);
      dv.taskList(dv.array(list), false);
    }
  } finally { if (det) dv.container = prevC; }
}
async function renderToWeek() {
  const mp = dv.page(PLANS[2].path.replace(/\.md$/, ""));
  if (!mp) return;
  const wk = dv.page(PLANS[1].path.replace(/\.md$/, ""));
  const inWeek = new Set(wk ? wk.file.tasks.map(t => strip(t.text)).array() : []);
  const open = mp.file.tasks.where(t => !t.completed && t.text.trim()).array();
  if (!open.length) return;
  dv.paragraph("<small><b>➕ Move to this week</b></small>");
  for (const t of open) {
    const base = strip(t.text);
    const row = dv.el("div", "", { attr: { style: "display:flex;gap:8px;align-items:center;padding:2px 0" } });
    const done = inWeek.has(base);
    const b = row.createEl("button", { text: done ? "✓ in week" : "➕ This week", attr: { style: "padding:1px 8px;font-size:12px" } });
    b.disabled = done;
    row.createEl("span", { text: base.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, "$1"), attr: { style: "flex:1" } });
    b.onclick = async () => {
      b.disabled = true;
      try {
        await addTask(PLANS[1], base);
        await linkTopics(PLANS[1], base);
        b.textContent = "✓ in week";
        app.workspace.trigger("dataview:refresh-views");
        new Notice("Added to this week ✓");
      } catch (e) { new Notice("Could not add: " + e.message); b.disabled = false; }
    };
  }
}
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
  let det = null, prevC = null;
  if (p === PLANS[2]) {
    det = dv.el("details", "");
    det.createEl("summary", { text: `${p.title} · ${p.sub}`, attr: { style: "cursor:pointer;font-weight:600;margin:8px 0" } });
    prevC = dv.container; dv.container = det;
  }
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
    if (p === PLANS[0]) { await dv.view("obsidian/ML Job Plan/_views/today", {}); dv.paragraph("<small>📝 <b>My to-dos</b> (⭐ = top priority)</small>"); }
    if (tasks.length) await renderTodos(p, tasks); else dv.paragraph("<small>No to-dos written here yet. Your due work is listed below.</small>");
  } else {
    if (p === PLANS[0]) { dv.paragraph(barHtml(done, total)); await dv.view("obsidian/ML Job Plan/_views/today", {}); }
    dv.paragraph("<small>No to-dos written here yet. Your due work is listed below.</small>");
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
  if (p !== PLANS[0]) renderDueByDay(p);
  if (p === PLANS[2]) await renderToWeek();
  if (det) dv.container = prevC;
}
// carry-over: only yesterday's unfinished to-dos, each with an option to add it to today
const today = dv.date("today");
const yest = today.minus({ days: 1 });
const old = dv.pages(`"${ROOT}/Journal/Daily"`)
  .where(p => p.date && p.date >= yest && p.date < today)
  .file.tasks.where(t => !t.completed && t.text.trim());
if (old.length) {
  const todayPage = dv.page(PLANS[0].path.replace(/\.md$/, ""));
  const inToday = new Set(todayPage ? todayPage.file.tasks.map(t => strip(t.text)).array() : []);
  dv.header(4, `↩️ Unfinished from yesterday (${old.length})`);
  dv.paragraph("<small>Tick a task to finish it in yesterday's note, or ➕ add it to today's list.</small>");
  const box = dv.el("div", "", { attr: { style: "display:flex;flex-direction:column;gap:2px;margin:0 0 6px" } });
  for (const t of old.array()) {
    const base = strip(t.text);
    const row = box.createEl("div", { attr: { style: "display:flex;align-items:flex-start;gap:8px;padding:2px 4px" } });
    const already = inToday.has(base);
    const add = row.createEl("button", { text: already ? "✓ in today" : "➕ Today", attr: { style: "padding:1px 8px;font-size:12px;white-space:nowrap" } });
    add.disabled = already;
    add.onclick = async () => {
      add.disabled = true;
      try {
        await addTask(PLANS[0], base);
        await linkTopics(PLANS[0], base);
        add.textContent = "✓ in today";
        new Notice("Added to today ✓");
      } catch (e) { new Notice("Could not add: " + e.message); add.disabled = false; }
    };
    const cb = row.createEl("input", { type: "checkbox", attr: { style: "margin-top:5px;cursor:pointer" } });
    cb.onchange = async () => { await setTask({ path: t.path }, t.line, cb.checked); };
    const label = row.createEl("span", { attr: { style: "flex:1" } });
    let last = 0;
    for (const m of base.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) {
      if (m.index > last) label.appendChild(document.createTextNode(base.slice(last, m.index)));
      const a = label.createEl("a", { text: m[2] || m[1], cls: "internal-link", href: "#" });
      const target = m[1];
      a.onclick = e => { e.preventDefault(); e.stopPropagation(); app.workspace.openLinkText(target, t.path, false); };
      last = m.index + m[0].length;
    }
    if (last < base.length) label.appendChild(document.createTextNode(base.slice(last)));
  }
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
const by = (x, y) => (k(x) < k(y) ? -1 : k(x) > k(y) ? 1 : 0);
const overdue = all.filter(t => k(t) < tk).sort(by);
const todays = all.filter(t => k(t) === tk);
const thisWeek = all.filter(t => k(t) > tk && k(t) <= we).sort(by);
const later = all.filter(t => k(t) > we).sort(by);
async function editInbox(t, fn) {
  const f = app.vault.getAbstractFileByPath(t.path);
  if (!f) return;
  await app.vault.process(f, s => {
    const lines = s.split("\n");
    if (/^\s*- \[.\]/.test(lines[t.line] || "")) lines[t.line] = fn(lines[t.line]);
    return lines.join("\n");
  });
  app.workspace.trigger("dataview:refresh-views");
}
dv.header(4, `🔴 Overdue (${overdue.length})`);
if (!overdue.length) dv.paragraph("<small>Nothing overdue 🎉</small>");
for (const t of overdue) {
  const row = dv.el("div", "", { attr: { style: "display:flex;gap:8px;align-items:center;padding:2px 0" } });
  const cb = row.createEl("input", { type: "checkbox" });
  cb.onchange = () => editInbox(t, l => l.replace(/- \[ \]/, "- [x]"));
  const sp = row.createEl("span", { attr: { style: "flex:1" } });
  t.text.replace(/\s*\[due:: [^\]]*\]/, "").trim().split(/(\[\[[^\]]+\]\])/).forEach(part => {
    const m = part.match(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/);
    if (m) { const a = sp.createEl("a", { text: m[2] || m[1], cls: "internal-link", href: m[1] }); a.setAttr("data-href", m[1]); a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(m[1], t.path); }; }
    else if (part) sp.appendText(part);
  });
  sp.createEl("small", { text: `  · due ${k(t)}`, attr: { style: "opacity:.7" } });
  const mv = row.createEl("button", { text: "→ Today", attr: { style: "padding:1px 8px;font-size:12px" } });
  mv.onclick = () => editInbox(t, l => l.replace(/\[due:: \d{4}-\d{2}-\d{2}\]/, `[due:: ${tk}]`));
}
dv.header(4, `📌 Today (${todays.length})`);
todays.length ? dv.taskList(todays, true) : dv.paragraph("<small>Nothing due today.</small>");
const fold = (title, list) => {
  const det = dv.el("details", "");
  det.createEl("summary", { text: `${title} (${list.length})`, attr: { style: "cursor:pointer;font-weight:600;margin:6px 0" } });
  const prev = dv.container;
  dv.container = det;
  try { list.length ? dv.taskList(list, true) : dv.paragraph("<small>Nothing here.</small>"); }
  finally { dv.container = prev; }
};
fold("📆 Later", later);
```

## 🎯 Targets (this week & month)
```dataviewjs
const today = dv.date("today");
const wk = today.toFormat("kkkk-'W'WW"), mo = today.toFormat("yyyy-MM");
const plans = dv.pages().where(p => p.type === "weekly-plan" || p.type === "monthly-plan");
const W = plans.where(p => p.type === "weekly-plan" && String(p.week) === wk).first();
const M = plans.where(p => p.type === "monthly-plan" && String(p.month).slice(0, 7) === mo).first();
const days = dv.pages().where(d => d.date && d.file.path.includes("Journal/Daily"));
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
const bar = (a, t) => { if (!(t > 0)) return "set a target in the plan"; const r = Math.min(a / t, 1), n = Math.round(r * 10); return "█".repeat(n) + "░".repeat(10 - n) + " " + Math.round(a / t * 100) + "%"; };
const rows = [];
const add = (label, plan, start, end) => {
  if (!plan) { rows.push([label, "—", "—", "no plan note yet (open This week / This month)"]); return; }
  const inP = days.where(d => d.date >= start && d.date <= end).array();
  const km = inP.reduce((s, d) => s + (Number(d.running_km) || 0), 0);
  const st = inP.reduce((s, d) => s + (Number(d.study_hours) || 0), 0);
  const rt = Number(plan.run_target_km) || 0, stt = Number(plan.study_target_h) || 0;
  rows.push([`${label} · 🏃 Running (km)`, f1(km), f1(rt), bar(km, rt)]);
  rows.push([`${label} · 📚 Study (h)`, f1(st), f1(stt), bar(st, stt)]);
};
const wStart = today.startOf("week");
add(W ? dv.fileLink(W.file.path, false, "Week " + wk.slice(-2)) : "Week " + wk.slice(-2), W, wStart, wStart.plus({ days: 6 }).endOf("day"));
add(M ? dv.fileLink(M.file.path, false, today.toFormat("LLLL")) : today.toFormat("LLLL"), M, today.startOf("month"), today.endOf("month"));
dv.table(["Target", "Actual", "Goal", "Progress"], rows);
```

## 📊 Charts & dashboards

## 🔥 Consistency
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "consistency", weeks: 16 })
```

## 🧩 Habit hit-rate (this month)
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "hitrate" })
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
const _plans = dv.pages().where(p => p.type === "weekly-plan" || p.type === "monthly-plan");
const _W = _plans.where(p => p.type === "weekly-plan" && String(p.week) === today.toFormat("kkkk-'W'WW")).first();
const _M = _plans.where(p => p.type === "monthly-plan" && String(p.month).slice(0, 7) === today.toFormat("yyyy-MM")).first();
const tgt = (plan, key) => plan ? (Number(plan[key]) || 0) : 0;
const addTarget = (card, actual, target, unit, color) => {
  const box = card.createEl("div", { attr: { style: "margin-top:8px" } });
  if (!(target > 0)) { box.createEl("div", { text: "🎯 no target set", attr: { style: "font-size:11px;opacity:.5" } }); return; }
  const pct = Math.round(actual / target * 100);
  box.createEl("div", { text: `🎯 ${(Math.round(actual * 10) / 10).toFixed(1)} / ${target} ${unit} · ${pct}%`, attr: { style: "font-size:12px;font-weight:600;color:" + color } });
  const track = box.createEl("div", { attr: { style: "height:6px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:4px;overflow:hidden" } });
  track.createEl("div", { attr: { style: `height:100%;width:${Math.min(pct, 100)}%;background:${color};border-radius:4px` } });
};
const cards = [
  ["This week", `${f1(sum(weekStart, today))} h`, "total study time", sum(weekStart, today), tgt(_W, "study_target_h")],
  ["This month", `${f1(sum(monthStart, today))} h`, "total study time", sum(monthStart, today), tgt(_M, "study_target_h")],
  ["Avg per study day", `${f1(mAvg)} h`, `${mLog.length} day(s) logged this month`, null, null],
];
const wrap = dv.el("div", "", { attr: { style: "display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 16px" } });
for (const [label, big, sub, act, tg] of cards) {
  const c = wrap.createEl("div", { attr: { style: "flex:1;min-width:150px;background:var(--background-secondary);border-radius:12px;padding:12px 14px;border-left:4px solid #86efac" } });
  c.createEl("div", { text: label, attr: { style: "font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.06em" } });
  c.createEl("div", { text: big, attr: { style: "font-size:24px;font-weight:700;margin-top:2px" } });
  c.createEl("div", { text: sub, attr: { style: "font-size:12px;opacity:.75;margin-top:2px" } });
  if (act !== null) addTarget(c, act, tg, "h", "#86efac");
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
const _plans = dv.pages().where(p => p.type === "weekly-plan" || p.type === "monthly-plan");
const _W = _plans.where(p => p.type === "weekly-plan" && String(p.week) === today.toFormat("kkkk-'W'WW")).first();
const _M = _plans.where(p => p.type === "monthly-plan" && String(p.month).slice(0, 7) === today.toFormat("yyyy-MM")).first();
const tgt = (plan, key) => plan ? (Number(plan[key]) || 0) : 0;
const addTarget = (card, actual, target, unit, color) => {
  const box = card.createEl("div", { attr: { style: "margin-top:8px" } });
  if (!(target > 0)) { box.createEl("div", { text: "🎯 no target set", attr: { style: "font-size:11px;opacity:.5" } }); return; }
  const pct = Math.round(actual / target * 100);
  box.createEl("div", { text: `🎯 ${(Math.round(actual * 10) / 10).toFixed(1)} / ${target} ${unit} · ${pct}%`, attr: { style: "font-size:12px;font-weight:600;color:" + color } });
  const track = box.createEl("div", { attr: { style: "height:6px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:4px;overflow:hidden" } });
  track.createEl("div", { attr: { style: `height:100%;width:${Math.min(pct, 100)}%;background:${color};border-radius:4px` } });
};
const cards = [
  ["This week", sum(weekStart, today, km), sum(weekStart, today, mins), tgt(_W, "run_target_km")],
  ["This month", sum(monthStart, today, km), sum(monthStart, today, mins), tgt(_M, "run_target_km")],
  ["All time", days.array().reduce((s, p) => s + km(p), 0), days.array().reduce((s, p) => s + mins(p), 0), null],
];
const wrap = dv.el("div", "", { attr: { style: "display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 16px" } });
for (const [label, k, mn, tg] of cards) {
  const c = wrap.createEl("div", { attr: { style: "flex:1;min-width:150px;background:var(--background-secondary);border-radius:12px;padding:12px 14px;border-left:4px solid #7dd3fc" } });
  c.createEl("div", { text: label, attr: { style: "font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.06em" } });
  c.createEl("div", { text: `${(Math.round(k * 10) / 10).toFixed(1)} km`, attr: { style: "font-size:24px;font-weight:700;margin-top:2px" } });
  c.createEl("div", { text: `⏱ ${fmtT(mn)}  ·  ⚡ ${pace(k, mn)}`, attr: { style: "font-size:12px;opacity:.75;margin-top:2px" } });
  if (tg !== null) addTarget(c, k, tg, "km", "#7dd3fc");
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

## 📊 Improvement graph
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "trend", days: 60 })
```

## 📊 Habits, last 7 days
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "habits", days: 7 })
```
Full month view: [[📅 Monthly Tracker]]

## 🧭 Roadmaps
**DSA: problems by phase** · [[DSA Roadmap Home]]
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "phases", roadmap: "dsa" })
```

**AI-ML: topics by phase** · [[AI-ML Roadmap Home]]
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "phases", roadmap: "aiml" })
```

**GenAI: topics by phase** · [[GenAI Roadmap Home]]
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "phases", roadmap: "genai" })
```
<small>Status updates by itself: a phase turns **In progress** as soon as you tick a task that links one of its topics (in a daily note, the ML Job Plan or the Task Inbox), list a topic in a daily note's `topics`, or tick a checkbox inside a topic note. Those topic notes are switched to `status: in-progress` too. Mark a topic `done` (or a problem `solved`) to fill the bar; a phase is **Done** when all of them are.</small>

## 🎯 Goals
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "cards", type: "goal" })
```

## 📚 Learning
Hours and status for every learning item: [[Learning Hub]]
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "table", source: '"obsidian/Life Tracker/Learning"', type: "learning", sort: "status", cols: [["Topic","file","link"],["Area","area","area"],["Status","status","pill"],["Hours","hours","hours"]] })
```

## 🎓 Applications and research
**Internships and universities** · [[Applications]]
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "table", source: '"obsidian/Life Tracker/Applications"', type: ["internship","university"], cols: [["Item","file","link"],["Type","type","pill"],["Status","status","pill"],["Deadline","deadline","date"],["Follow up","follow_up","date"]] })
```

**Research pipeline** · [[Research Pipeline]]
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "table", source: '"obsidian/Life Tracker/Research"', type: "research", cols: [["Project","file","link"],["Stage","stage","pill"],["Topics","topics","pill"],["Venue","venue","text"],["Deadline","deadline","date"],["Next step","next_step","text"]] })
```

## 🗓️ Recent plans
**Weekly:**
```dataview
LIST FROM "obsidian/Life Tracker/Journal/Plans/Weekly" SORT file.name DESC LIMIT 6
```
**Monthly:**
```dataview
LIST FROM "obsidian/Life Tracker/Journal/Plans/Monthly" SORT file.name DESC LIMIT 6
```

## 🧭 Navigate
```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "nav", items: [
  { icon: "📅", page: "📅 Monthly Tracker", name: "Monthly Tracker", desc: "Consistency by month" },
  { icon: "🏠", page: "🏠 Home", name: "Life Tracker Home", desc: "Heatmap, streak, charts" },
  { icon: "📥", page: "Task Inbox", name: "Task Inbox", desc: "To-dos with due dates" },
  { icon: "🚀", page: "ML Job Plan", name: "ML Job Plan", desc: "22-week plan to a remote AI job" },
  { icon: "🧩", page: "DSA Roadmap Home", name: "DSA Roadmap", desc: "Problems by phase" },
  { icon: "🤖", page: "AI-ML Roadmap Home", name: "AI-ML Roadmap", desc: "Topics by phase" },
  { icon: "🗺️", page: "PhD Roadmap", name: "PhD Roadmap", desc: "Timeline & checklist" },
  { icon: "🔬", page: "Research Pipeline", name: "Research", desc: "Papers & ideas" },
  { icon: "🎓", page: "Applications", name: "Applications", desc: "Universities & internships" },
  { icon: "📚", page: "Learning Hub", name: "Learning Hub", desc: "Topics & hours" },
  { icon: "🗣️", page: "English Hub", name: "English Hub", desc: "IELTS practice" },
  { icon: "❓", page: "README - Start Here", name: "Help", desc: "How to use" },
] })
```

- **Roadmaps:** [[ML Job Plan]] · [[DSA Roadmap Home]] · [[AI-ML Roadmap Home]] · [[How to Use the DSA Roadmap]]
- **Life tracker:** [[🏠 Home]] · [[📅 Monthly Tracker]] · [[Task Inbox]] · [[PhD Roadmap]] · [[Learning Hub]] · [[English Hub]] · [[Research Pipeline]] · [[Applications]]
- **Help:** [[README - Start Here]]
