// Today's plan tasks (from the ML Job Plan) + carry-over + open ❓ items.
// In a daily note it also fills `topics` and (with { add: true }) shows an add box for your own to-dos.
const PLAN = "obsidian/ML Job Plan/Weeks";
const cur = dv.current();
let d = cur && cur.date ? dv.date(cur.date) : null;
if (!d) d = dv.date("today");
const key = d.toFormat("yyyy-MM-dd");
const isDaily = !!(cur && cur.type === "daily" && cur.file);
const weeks = dv.pages(`"${PLAN}"`).where(w => w.type === "plan-week").sort(w => w.week);
const wk = weeks.where(w => dv.date(w.start) <= d && d <= dv.date(w.end).endOf("day")).first();
const sec = t => (t.section && t.section.subpath) || "";
const uni = [7, 1, 2, 3].includes(d.weekday); // Sun–Wed
const dayType = uni ? "🎓 University day · ~2.5h · library 8:00–9:30 + evening" : "🏖️ Off day · ~6–7h deep work";

if (!wk) {
  const first = weeks.first();
  dv.paragraph(!first ? "<small>No plan weeks found in ML Job Plan/Weeks.</small>"
    : d < dv.date(first.start) ? `<small>The ML Job Plan starts on ${dv.date(first.start).toFormat("ccc d LLL yyyy")}.</small>`
    : "<small>This date is after the last plan week. Time to write the next plan in [[ML Job Plan]].</small>");
} else {
  const todays = wk.file.tasks.where(t => sec(t).startsWith(key));
  // Fill `topics` with what was actually studied: ticked plan tasks + 💡/🛠️/❓ entries in this note.
  if (isDaily) {
    const HUB = /Roadmap Home$|^Applications$|^English Hub$|^ML Job Plan$|^Command Center$/;
    const names = [];
    const addL = l => { if (!l || !l.path) return; const pg = dv.page(l.path); if (!pg) return; const n = pg.file.name; if (!HUB.test(n) && !names.includes(n)) names.push(n); };
    for (const t of todays.where(t => t.completed)) for (const l of (t.outlinks || [])) addL(l);
    for (const li of cur.file.lists.where(li => /^(💡|🛠️|❓)/.test(li.text || ""))) for (const l of (li.outlinks || [])) addL(l);
    const have = (Array.isArray(cur.topics) ? cur.topics : (cur.topics ? [cur.topics] : [])).map(x => (x && x.path) ? String(x.path).split("/").pop().replace(/\.md$/, "") : String(x).replace(/^\[\[|\]\]$/g, ""));
    const missing = names.filter(n => !have.includes(n));
    if (missing.length) {
      const f = app.vault.getAbstractFileByPath(cur.file.path);
      if (f) app.fileManager.processFrontMatter(f, fm => {
        const arr = Array.isArray(fm.topics) ? fm.topics : (fm.topics ? [fm.topics] : []);
        for (const n of missing) { const v = `[[${n}]]`; if (!arr.includes(v)) arr.push(v); }
        fm.topics = arr;
      }).catch(() => {});
    }
  }
  dv.paragraph(`📘 **${dv.fileLink(wk.file.path, false, "Week " + wk.week)}** · ${wk.focus}<br><small>${dayType}</small>`);
  if (todays.length) dv.taskList(todays, false);
  else dv.paragraph("<small>Nothing planned for this date.</small>");
  const late = wk.file.tasks.where(t => !t.completed && /^\d{4}-\d{2}-\d{2}/.test(sec(t)) && sec(t).slice(0, 10) < key);
  if (late.length) {
    dv.paragraph(`<small>⏪ <b>Carry-over from earlier this week (${late.length})</b>: do the Learn/Build ones first, skip the rest if you're short on time.</small>`);
    dv.taskList(late, false);
  }
}

// ❓ "Still confused" items from the last 7 daily notes that aren't ticked yet
const conf = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date && dv.date(p.date) < d.startOf("day") && dv.date(p.date) >= d.minus({ days: 7 }).startOf("day"))
  .file.tasks.where(t => !t.completed && /^❓/.test(t.text));
if (conf.length) {
  dv.paragraph(`<small>❓ <b>Still confused from earlier (${conf.length})</b>: revisit these, tick when clear.</small>`);
  dv.taskList(conf, false);
}

// Add box for your own to-dos (daily note only). They go in as normal tasks right below this block.
if (isDaily && input && input.add) {
  const HEAD = "## ✅ Today's to-do";
  const row = dv.el("div", "", { attr: { style: "display:flex;gap:6px;margin:10px 0 2px" } });
  const txt = row.createEl("input", { type: "text", attr: { placeholder: "➕ Add your own to-do… (Enter)", style: "flex:1;padding:4px 8px" } });
  const btn = row.createEl("button", { text: "Add", attr: { style: "padding:2px 14px;font-weight:600" } });
  const add = async () => {
    const text = txt.value.trim(); if (!text) return;
    const f = app.vault.getAbstractFileByPath(cur.file.path); if (!f) return;
    await app.vault.process(f, s => {
      const lines = s.split("\n");
      let h = lines.findIndex(l => l.trim() === HEAD);
      if (h < 0) { lines.push("", HEAD, `- [ ] ${text}`); return lines.join("\n"); }
      let end = lines.length;
      for (let i = h + 1; i < lines.length; i++) if (/^#{1,6} /.test(lines[i]) || /^---\s*$/.test(lines[i])) { end = i; break; }
      const empty = lines.findIndex((l, i) => i > h && i < end && /^\s*- \[ \]\s*$/.test(l));
      if (empty >= 0) lines[empty] = `- [ ] ${text}`;
      else {
        let last = -1, fenceEnd = h;
        for (let i = h + 1; i < end; i++) { if (/^```\s*$/.test(lines[i].trim())) fenceEnd = i; if (/^\s*- \[.\]/.test(lines[i])) last = i; }
        lines.splice((last >= 0 ? last : fenceEnd) + 1, 0, `- [ ] ${text}`);
      }
      return lines.join("\n");
    });
    txt.value = ""; new Notice("Added ✓");
  };
  btn.onclick = add;
  txt.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); add(); } });
  dv.paragraph("<small>📝 <b>My to-dos</b> (yours + from the Command Center planner; ⭐ = priority)</small>");
}
