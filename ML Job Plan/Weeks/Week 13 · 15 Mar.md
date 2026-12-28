---
type: plan-week
week: 13
start: 2027-03-15
end: 2027-03-21
phase: "C · GenAI engineering (LLM apps & RAG)"
focus: "Deploy the flagship + write the case study"
apply_target: 12
milestone: "M3 · Flagship GenAI app deployed with eval numbers; about 45 applications sent"
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 13 · 15–21 Mar 2027
**Deploy the flagship + write the case study** · Phase C · GenAI engineering (LLM apps & RAG) · [[ML Job Plan]]

- 🎯 **Goal:** Put the flagship in production with real numbers and tell its story well.
- 🚢 **Ship by Sunday:** Flagship deployed, case-study blog + 2-minute demo video, resume v3. **Milestone M3.**
- 📚 **Resources:** Docker Compose docs · Langfuse docs · Railway/Fly.io/GCP free tier
- 💼 **Applications this week:** 12 (log `jobs_applied` in each daily note)
- 🏁 **Milestone:** M3 · Flagship GenAI app deployed with eval numbers; about 45 applications sent

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-03-15 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Docker Compose and deployment · [[Docker and Deployment]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-03-16 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Cloud basics: one of AWS/GCP free tier, Railway or Fly.io
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-03-17 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Tracing and observability with Langfuse · [[Observability with LangSmith or Langfuse]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-03-18 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Technical writing: the case-study format (problem → approach → numbers → lessons)
- [ ] 🛠️ Build: Deploy the flagship · [[Milestone - Deploy a Production RAG App]]
- [ ] 💼 Career: Apply to 4 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-03-19 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Recording a crisp 2-minute demo video
- [ ] 🛠️ Build: Measure latency + cost per query, add them to the README
- [ ] 💼 Career: Resume v3 + portfolio site update + apply to 4 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-03-20 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Whiteboard your RAG system design end to end
- [ ] 🛠️ Build: Case-study blog + demo video
- [ ] 💼 Career: Share the flagship on LinkedIn and r/LocalLLaMA / r/learnmachinelearning + apply to 4 roles
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-03-21 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Quarter review: compare progress with this plan, adjust weeks 14–22
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 12 · 08 Mar|Week 12]] · [[ML Job Plan]] · [[Week 14 · 22 Mar|Week 14]] →
