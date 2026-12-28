// Quick-entry box for "🧠 What I learned today". Adds one bullet per entry under the section heading.
const HEAD = "## 🧠 What I learned today";
const cur = dv.current();
const file = app.vault.getAbstractFileByPath(cur.file.path);
let d = cur.date ? dv.date(cur.date) : null; if (!d) d = dv.date("today");
const key = d.toFormat("yyyy-MM-dd");

// Topics planned for this day (links in the ML Job Plan tasks) + this note's `topics`
const topics = [];
const add = l => { if (!l || !l.path) return; const pg = dv.page(l.path); const name = pg ? pg.file.name : String(l.path).split("/").pop().replace(/\.md$/, ""); if (/Roadmap Home$|^Applications$|^English Hub$|^ML Job Plan$/.test(name)) return; if (!topics.includes(name)) topics.push(name); };
const wk = dv.pages('"obsidian/ML Job Plan/Weeks"').where(w => w.type === "plan-week" && dv.date(w.start) <= d && d <= dv.date(w.end).endOf("day")).first();
if (wk) for (const t of wk.file.tasks.where(t => ((t.section && t.section.subpath) || "").startsWith(key))) for (const l of (t.outlinks || [])) add(l);
const tp = cur.topics; if (tp) for (const l of (Array.isArray(tp) ? tp : (tp.values || [tp]))) add(l);

const box = dv.el("div", "", { attr: { style: "border:1px solid var(--background-modifier-border);border-radius:10px;padding:10px 12px;margin:4px 0 8px" } });
let topic = "";
const chipRow = box.createEl("div", { attr: { style: "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;align-items:center" } });
chipRow.createEl("small", { text: "Topic:", attr: { style: "opacity:.7" } });
const chips = [];
const chip = (label, val) => {
  const c = chipRow.createEl("button", { text: label, attr: { style: "padding:1px 10px;font-size:12px;border-radius:12px" } });
  c.onclick = () => { topic = val; chips.forEach(x => x.style.outline = ""); c.style.outline = "2px solid var(--interactive-accent)"; txt.focus(); };
  chips.push(c); return c;
};
chip("none", "").style.outline = "2px solid var(--interactive-accent)";
topics.forEach(n => chip(n, n));

const row = box.createEl("div", { attr: { style: "display:flex;gap:6px;flex-wrap:wrap" } });
const kind = row.createEl("select", { attr: { style: "padding:2px 6px" } });
[["💡", "💡 Learned"], ["🛠️", "🛠️ Built / coded"], ["❓", "❓ Still confused"]].forEach(([v, t]) => kind.createEl("option", { text: t, value: v }));
const txt = row.createEl("input", { type: "text", attr: { placeholder: "One idea in your own words… (Enter to add)", style: "flex:1;min-width:200px;padding:4px 8px" } });
const conf = row.createEl("select", { attr: { style: "padding:2px 6px", title: "How well do you understand it?" } });
[["", "confidence"], ["1", "1 · lost"], ["2", "2 · shaky"], ["3", "3 · ok"], ["4", "4 · good"], ["5", "5 · could teach it"]].forEach(([v, t]) => conf.createEl("option", { text: t, value: v }));
const btn = row.createEl("button", { text: "Add", attr: { style: "padding:2px 14px;font-weight:600" } });
box.createEl("small", { text: "💡 and 🛠️ go into your learning log. ❓ items become tasks and show up under Learn today until you tick them.", attr: { style: "display:block;opacity:.6;margin-top:6px" } });

const addEntry = async () => {
  const text = txt.value.trim(); if (!text || !file) return;
  const k = kind.value;
  const line = (k === "❓" ? "- [ ] ❓ " : `- ${k} `) + (topic ? `[[${topic}]] · ` : "") + text + (conf.value ? ` (confidence ${conf.value}/5)` : "");
  await app.vault.process(file, s => {
    const lines = s.split("\n");
    let i = lines.findIndex(l => l.trim() === HEAD);
    if (i < 0) { lines.push("", HEAD, line); return lines.join("\n"); }
    let j = i + 1; while (j < lines.length && !/^##?\s/.test(lines[j]) && !/^---\s*$/.test(lines[j])) j++;
    let k2 = j; while (k2 > i + 1 && (lines[k2 - 1].trim() === "" || lines[k2 - 1].trim() === "-")) k2--;
    lines.splice(k2, j - k2, line, "");
    return lines.join("\n");
  });
  txt.value = ""; conf.value = ""; new Notice("Added ✓");
};
btn.onclick = addEntry;
txt.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addEntry(); } });
