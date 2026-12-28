---
type: plan-week
week: 9
start: 2027-02-15
end: 2027-02-21
phase: "C · GenAI engineering (LLM apps & RAG)"
focus: "Production LLM engineering: providers, async, structured extraction"
apply_target: 10
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 9 · 15–21 Feb 2027
**Production LLM engineering: providers, async, structured extraction** · Phase C · GenAI engineering (LLM apps & RAG) · [[ML Job Plan]]

- 🎯 **Goal:** Go from LLM basics (done on the side in weeks 1–8) to production habits: cost, speed, reliability.
- 🚢 **Ship by Sunday:** A provider benchmark + a job-post parser API you'll use for your own job hunt.
- 📚 **Resources:** Provider API docs · DeepLearning.AI short courses · [[GenAI Roadmap Home]]
- 💼 **Applications this week:** 10 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-02-15 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Decoding in depth: temperature, top-p, logprobs, token and cost math
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-02-16 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Open models through APIs: Groq, Together, Ollama; when to use which
- [ ] 🛠️ Build: Benchmark 3 LLM providers on the same 20 prompts (cost, latency, quality)
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-02-17 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Prompts in production: versioning, templates, prompt-injection basics
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-02-18 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Structured extraction at scale: validation, retries, batch APIs
- [ ] 🛠️ Build: Job-post parser: paste a job ad → structured JSON (skills, seniority, remote policy) with pydantic
- [ ] 💼 Career: Apply to 4 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-02-19 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Async LLM calls: asyncio, rate limits, caching
- [ ] 🛠️ Build: Job-post parser v2: 50 posts, async + caching
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-02-20 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Conversation state design: windows vs summaries vs retrieval
- [ ] 🛠️ Build: Serve the parser as a FastAPI service + README
- [ ] 💼 Career: Apply to 3 roles + message 3 ML engineers on LinkedIn for a 15-minute chat
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-02-21 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Week review
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 08 · 08 Feb|Week 8]] · [[ML Job Plan]] · [[Week 10 · 22 Feb|Week 10]] →
