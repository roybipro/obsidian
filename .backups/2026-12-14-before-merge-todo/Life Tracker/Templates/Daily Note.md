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

> 😴 **Morning:** in Properties, set `sleep_time` = when you went to bed last night and `wake_time` = when you got up (24-hour clock, e.g. `23:40` and `05:30`). Hours are calculated for you, and 7h+ ticks the Sleep habit by itself.
> Tick the other habits in **Properties**. `jobs_applied` = job applications you sent today.

```dataviewjs
const p = dv.current(), h = (() => { const t = v => { if (v === null || v === undefined || v === "") return null; if (typeof v === "number") { if (v <= 24) return v * 60; if (v >= 1440) return Math.floor(v / 100) * 60 + v % 100; return v; } const s = v.toFormat ? v.toFormat("HH:mm") : String(v); const m = s.trim().toLowerCase().replace(/\s+/g, "").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/); if (!m) return null; let a = +m[1], b = +(m[2] || 0); if (a > 23 || b > 59) return null; if (m[3] === "pm" && a < 12) a += 12; if (m[3] === "am" && a === 12) a = 0; return a * 60 + b; }; const a = t(p.sleep_time), b = t(p.wake_time); if (a === null || b === null) return null; let d = b - a; if (d <= 0) d += 1440; return d; })();
dv.paragraph(h === null ? "<small>😴 Sleep: add <code>sleep_time</code> and <code>wake_time</code> above.</small>" : `😴 **Slept ${Math.floor(h / 60)}h ${String(h % 60).padStart(2, "0")}m** (${p.sleep_time} → ${p.wake_time}) ${h >= 420 ? "✅" : "· below the 7h goal"}`);
```

## 📘 Learn today
```dataviewjs
await dv.view("obsidian/ML Job Plan/_views/today", {})
```

## 🎯 Top 3 priorities
```dataviewjs
const top = dv.current().file.tasks.where(t => /^⭐ /.test(t.text)).array().slice(0, 3);
if (!top.length) dv.paragraph("<small>Star a to-do (☆ → ★) in the Command Center planner and it appears here.</small>");
else dv.list(top.map(t => (t.completed ? "✅ " : "") + t.text.replace(/^⭐ /, "")));
```

## ✅ Today's to-do
- [ ] 
- [ ] 
- [ ] 

## 🧠 What I learned today
```dataviewjs
await dv.view("obsidian/ML Job Plan/_views/learned-box", {})
```

## 🗣️ English mistakes to fix

## 🏆 Wins / notes

---
Today's score: `$= const H=["english", "paper", "leetcode", "deep_study", "exercise", "running", "sleep", "plan"]; const p=dv.current(); const t=v=>{if(v===null||v===undefined||v==="")return null;const m=String(v).trim().toLowerCase().replace(/\s+/g,"").match(/^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm)?$/);if(!m)return null;let a=+m[1],b=+(m[2]||0);if(m[3]==="pm"&&a<12)a+=12;if(m[3]==="am"&&a===12)a=0;return a*60+b;}; const s=t(p.sleep_time),w=t(p.wake_time); const sl=p.sleep===true||(s!==null&&w!==null&&((w-s+1440)%1440||1440)>=420)||(Number(p.sleep_hours)||0)>=7; const n=H.filter(h=>h==="sleep"?sl:p[h]===true).length; "●".repeat(n)+"○".repeat(H.length-n)+"  "+Math.round(n/H.length*100)+"%"`
