---
type: plan-week
week: 12
start: 2027-03-08
end: 2027-03-14
phase: "C · GenAI engineering (LLM apps & RAG)"
focus: "Flagship build: Bangla health Q&A with hallucination checks"
apply_target: 10
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 12 · 8–14 Mar 2027
**Flagship build: Bangla health Q&A with hallucination checks** · Phase C · GenAI engineering (LLM apps & RAG) · [[ML Job Plan]]

- 🎯 **Goal:** Build the project recruiters will remember. It ties to your research (Bangla RAG + hallucination detection).
- 🚢 **Ship by Sunday:** Flagship working end to end locally: retrieval, cited answers, hallucination flag, chat UI.
- 📚 **Resources:** Your [[Bangla medical question answering with RAG]] and [[Hallucination detection for Bangla LLM outputs]] notes
- 💼 **Applications this week:** 10 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-03-08 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Bangla and multilingual RAG · [[Bangla and Multilingual RAG]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-03-09 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Guardrails and prompt-injection defense · [[Guardrails and Prompt Injection Defense]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-03-10 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: FastAPI streaming responses · [[FastAPI Serving with Streaming]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-03-11 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Caching, cost and latency control · [[Caching and Cost and Latency Control]]
- [ ] 🛠️ Build: Flagship: ingestion + retrieval, with eval numbers
- [ ] 💼 Career: Apply to 4 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-03-12 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Chat UI for AI apps in Next.js (streaming), using your web skills
- [ ] 🛠️ Build: Flagship: generation with citations + hallucination flag
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-03-13 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Monitoring and feedback loops · [[Monitoring and Feedback Loops]]
- [ ] 🛠️ Build: Flagship: FastAPI backend + Next.js chat UI
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-03-14 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Week review
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 11 · 01 Mar|Week 11]] · [[ML Job Plan]] · [[Week 13 · 15 Mar|Week 13]] →
