---
type: dashboard
tags:
  - moc
  - home
updated: 2026-11-11
cssclasses: [nt-page]
---

# 🤖 AI/ML & GenAI

Back to [[Command Center]]

## ✅ Study today
```dataviewjs
const m = window.moment;
const T = m().format("YYYY-MM-DD");
const dueOf = t => { const d = dv.date(t.due); return d ? d.toFormat("yyyy-MM-dd") : ""; };
const KEEP = /^\S+\s+(AI\/ML|GenAI)\b/;
const tasks = dv.page("obsidian/Life Tracker/Tasks/Task Inbox").file.tasks.array()
  .filter(t => !t.completed && t.due && KEEP.test(t.text) && dueOf(t) !== "");
const today = tasks.filter(t => dueOf(t) === T);
const overdue = tasks.filter(t => dueOf(t) < T);
if (overdue.length) { dv.header(4, `🔴 Overdue (${overdue.length})`); dv.taskList(overdue, false); }
if (today.length) dv.taskList(today, false); else dv.paragraph("<small>Nothing for AI/ML or GenAI today. Add a topic in the Command Center.</small>");
```

## 📅 This week
```dataviewjs
const m = window.moment;
const T = m().format("YYYY-MM-DD");
const WE = m().endOf("isoWeek").format("YYYY-MM-DD");
const dueOf = t => { const d = dv.date(t.due); return d ? d.toFormat("yyyy-MM-dd") : ""; };
const KEEP = /^\S+\s+(AI\/ML|GenAI)\b/;
const week = dv.page("obsidian/Life Tracker/Tasks/Task Inbox").file.tasks.array()
  .filter(t => !t.completed && t.due && KEEP.test(t.text) && dueOf(t) > T && dueOf(t) <= WE)
  .sort((a, b) => (dueOf(a) < dueOf(b) ? -1 : dueOf(a) > dueOf(b) ? 1 : 0));
if (week.length) dv.taskList(week, false); else dv.paragraph("<small>Nothing else this week.</small>");
```

## 📚 Phases
- [[Phase 0 - Math]]
- [[Phase 1 - Data Toolkit]]
- [[Phase 2 - Classical ML]]
- [[Phase 3 - Deep Learning]]
- [[Phase 4 - NLP and LLMs]]
- [[Phase 5 - MLOps]]
- [[Phase 6 - Research and Career]]

## 🧠 GenAI track
[[GenAI Roadmap Home]]
