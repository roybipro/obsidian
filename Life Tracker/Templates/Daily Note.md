---
type: daily
date: "{{date:YYYY-MM-DD}}"
sleep_time: ""
wake_time: ""
english: false
paper: false
leetcode: false
deep_study: false
exercise: false
running: false
running_km: 0
running_min: 0
plan: false
english_minutes: 0
study_hours: 0
jobs_applied: 0
topics: []
mood:
tags:
  - daily
---
# {{date:dddd, D MMMM YYYY}}

```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "mood" })
```

```dataviewjs
const p = dv.current(), h = (() => { const t = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v < 2400 && v % 100 < 60) return Math.floor(v / 100) * 60 + v % 100; return null; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let a = +m[1], b = +(m[2] || 0); if (a > 23 || b > 59) return null; if (m[3] === "pm" && a < 12) a += 12; if (m[3] === "am" && a === 12) a = 0; return a * 60 + b; }; const a = t(p.sleep_time), b = t(p.wake_time); if (a === null || b === null) return null; let d = (b - a + 2880) % 1440 || 1440; if (d > 960 && a <= 720) d = (b - a - 720 + 2880) % 1440 || 1440; return d; })();
if (h !== null && h > 960) dv.paragraph(`⚠️ Check sleep_time / wake_time (${p.sleep_time} → ${p.wake_time}): that is over 16h. Add am/pm, e.g. 11:30 pm → 5:30 am.`); else if (h !== null) dv.paragraph(`😴 **Slept ${Math.floor(h / 60)}h ${String(h % 60).padStart(2, "0")}m** (${p.sleep_time} → ${p.wake_time}) ${h >= 420 ? "✅" : "· below the 7h goal"}`);
```

## ✅ Today's to-do
```dataviewjs
await dv.view("obsidian/ML Job Plan/_views/today", { add: true })
```

## 🧠 What I learned today
```dataviewjs
await dv.view("obsidian/ML Job Plan/_views/learned-box", {})
```

## 🗣️ English mistakes to fix

## 🏆 Wins / notes

---
```dataviewjs
// Today's score: ticked habits; sleep counts at 7-16h from sleep_time / wake_time
const H = ["english", "paper", "leetcode", "deep_study", "exercise", "running", "sleep", "plan"], p = dv.current();
const t = v => { if (v === null || v === undefined || v === "") return null; const m = String(v).trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let a = +m[1], b = +(m[2] || 0); if (a > 23 || b > 59) return null; if (m[3] === "pm" && a < 12) a += 12; if (m[3] === "am" && a === 12) a = 0; return a * 60 + b; };
const s = t(p.sleep_time), w = t(p.wake_time);
let d = s !== null && w !== null ? ((w - s + 2880) % 1440 || 1440) : 0;
if (d > 960 && s <= 720) d = (w - s - 720 + 2880) % 1440 || 1440;
const sh = Number(p.sleep_hours) || 0;
const slept = p.sleep === true || (d >= 420 && d <= 960) || (sh >= 7 && sh <= 16);
const n = H.filter(h => h === "sleep" ? slept : p[h] === true).length;
dv.paragraph("**Today's score:** " + "●".repeat(n) + "○".repeat(H.length - n) + "  " + Math.round(n / H.length * 100) + "%");
```
