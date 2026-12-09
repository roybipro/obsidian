---
type: daily
date: "{{date:YYYY-MM-DD}}"
english: false
paper: false
leetcode: false
deep_study: false
exercise: false
running: false
running_km: 0
running_min: 0
sleep: false
sleep_hours: 0
plan: false
english_minutes: 0
study_hours: 0
topics: []
mood:
tags:
  - daily
---
# {{date:dddd, D MMMM YYYY}}

```dataviewjs
await dv.view("obsidian/Life Tracker/_views/nt", { kind: "mood" })
```

> Tick your habits in the **Properties** above (English, paper, LeetCode, deep study, exercise, running, sleep, plan). They feed the Home dashboard and the [[📅 Monthly Tracker]].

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

## 📝 Learned today

## 🗣️ English mistakes to fix

## 🏆 Wins / notes

---
Today's score: `$= const H=["english", "paper", "leetcode", "deep_study", "exercise", "running", "sleep", "plan"]; const p=dv.current(); const n=H.filter(h=>p[h]===true).length; "●".repeat(n)+"○".repeat(H.length-n)+"  "+Math.round(n/H.length*100)+"%"`
