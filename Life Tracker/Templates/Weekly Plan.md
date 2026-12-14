---
type: weekly-plan
week: {{date:GGGG-[W]WW}}
start: {{date:YYYY-MM-DD}}
run_target_km: 0
study_target_h: 0
sleep_target_h: 7
tags: [plan, weekly]
---
# 📅 Week {{date:W}} plan ({{date:D MMM YYYY}})

## 🎯 Goals
- [ ] 
- [ ] 
- [ ] 

## 📊 Targets & progress
```dataviewjs
// sleep: hours come from sleep_time + wake_time (older notes: sleep_hours)
const ntClock = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v < 2400 && v % 100 < 60) return Math.floor(v / 100) * 60 + v % 100; return null; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) return null; if (m[3] === "pm" && h < 12) h += 12; if (m[3] === "am" && h === 12) h = 0; return h * 60 + mi; };
const ntSleepH = p => { if (!p) return 0; const a = ntClock(p.sleep_time), b = ntClock(p.wake_time); if (a !== null && b !== null) { let d = (b - a + 2880) % 1440 || 1440; if (d > 960 && a <= 720) d = (b - a - 720 + 2880) % 1440 || 1440; return d > 960 ? 0 : Math.round(d / 6) / 10; } const v = Number(p.sleep_hours) || 0; return v > 0 && v <= 16 ? v : 0; };
const ntOn = (p, h) => h === "sleep" ? (p.sleep === true || ntSleepH(p) >= 7) : p[h] === true;
const MODE = "weekly";
const p = dv.current();
const days = dv.pages('"obsidian/Life Tracker/Journal/Daily"').where(d => d.date);
const start = MODE === "weekly" ? dv.date(p.start) : dv.date(p.month + "-01");
const end = MODE === "weekly" ? start.plus({ days: 6 }) : start.endOf("month");
const inP = days.where(d => d.date >= start && d.date <= end).array();
const km = inP.reduce((s, d) => s + (Number(d.running_km) || 0), 0);
const st = inP.reduce((s, d) => s + (Number(d.study_hours) || 0), 0);
const sl = inP.map(d => ntSleepH(d)).filter(h => h > 0);
const slAvg = sl.length ? sl.reduce((a, b) => a + b, 0) / sl.length : 0;
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
const bar = (a, t) => { if (!(t > 0)) return "set a target above"; const r = Math.min(a / t, 1), n = Math.round(r * 10); return "█".repeat(n) + "░".repeat(10 - n) + " " + Math.round(a / t * 100) + "%"; };
dv.table(["Target", "Actual", "Goal", "Progress"], [
  ["🏃 Running (km)", f1(km), f1(Number(p.run_target_km) || 0), bar(km, Number(p.run_target_km))],
  ["📚 Study (h)", f1(st), f1(Number(p.study_target_h) || 0), bar(st, Number(p.study_target_h))],
  ["😴 Sleep avg (h/night)", sl.length ? f1(slAvg) : "—", f1(Number(p.sleep_target_h) || 7), sl.length ? bar(slAvg, Number(p.sleep_target_h) || 7) : "no nights logged"],
]);
const t = p.file.tasks.where(x => x.text.trim());
const total = t.length, done = t.where(x => x.completed).length;
dv.paragraph(`**Tasks done:** ${done}/${total}${total ? " (" + Math.round(done / total * 100) + "%)" : ""} · **Period:** ${start.toFormat("d LLL")} – ${end.toFormat("d LLL")} · ${dv.fileLink(MODE === "weekly" ? "obsidian/Life Tracker/Journal/📆 Weekly Review" : "obsidian/Life Tracker/Journal/🗓️ Monthly Review", false, "Review page")}`);
```

## 🎯 Plan
- [ ] 

## 📚 Topics & roadmap focus
- 

## 🔁 End-of-week review
- What went well:
- What didn't:
- One change for next week:
