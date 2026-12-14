// Collects the "What I learned today" section from recent daily notes.
const N = (input && input.days) || 14;
const pages = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(p => p.date).sort(p => p.date, "desc").limit(60).array();
const HEAD = /^##\s+(🧠 What I learned today|📝 Learned today)\s*$/;
let shown = 0;
for (const p of pages) {
  if (shown >= N) break;
  const txt = await dv.io.load(p.file.path);
  if (!txt) continue;
  const lines = txt.split("\n");
  const i = lines.findIndex(l => HEAD.test(l.trim()));
  if (i < 0) continue;
  const body = [];
  let fence = false;
  for (let j = i + 1; j < lines.length && !/^##?\s/.test(lines[j]) && !/^---\s*$/.test(lines[j]); j++) { if (/^```/.test(lines[j].trim())) { fence = !fence; continue; } if (!fence) body.push(lines[j]); }
  const keep = body.filter(l => l.trim() && !/^\*.*\*$/.test(l.trim()) && !/^- \*\*[^*]+:\*\*\s*$/.test(l.trim()) && l.trim() !== "-");
  if (!keep.length) continue;
  shown++;
  dv.paragraph(`**${dv.fileLink(p.file.path, false, dv.date(p.date).toFormat("ccc d LLL"))}**\n${keep.join("\n")}`);
}
if (!shown) dv.paragraph("<small>Nothing yet. Fill in “🧠 What I learned today” at the end of each day and it collects here.</small>");
