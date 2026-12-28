---
type: plan-week
week: 11
start: 2027-02-22
end: 2027-02-28
phase: "C · GenAI engineering (LLM apps & RAG)"
focus: "Advanced RAG + evaluation · design the flagship"
apply_target: 10
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 11 · 22–28 Feb 2027
**Advanced RAG + evaluation · design the flagship** · Phase C · GenAI engineering (LLM apps & RAG) · [[ML Job Plan]]

- 🎯 **Goal:** Learn to measure RAG quality and improve it with numbers, not vibes.
- 🚢 **Ship by Sunday:** An eval harness with before/after numbers, and a 1-page design doc for your flagship project.
- 📚 **Resources:** RAGAS docs · sentence-transformers cross-encoders · SelfCheckGPT paper
- 💼 **Applications this week:** 10 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-02-22 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Hybrid search (BM25 + dense) · [[Hybrid Search (BM25 + Dense)]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-02-23 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Reranking with cross-encoders · [[Reranking with Cross-Encoders]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-02-24 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Query rewriting, multi-query, HyDE · [[Query Rewriting, Multi-Query and HyDE]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-02-25 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: RAG evaluation with RAGAS · [[RAG Evaluation with RAGAS]]
- [ ] 🛠️ Build: Build a 50-question eval set for your PDF Q&A
- [ ] 💼 Career: Apply to 4 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-02-26 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Hallucination detection · [[Hallucination Detection in RAG Answers]] · [[SelfCheckGPT]]
- [ ] 🛠️ Build: RAG eval harness · [[Project - RAG Evaluation Harness]]
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-02-27 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Parent-document retrieval, contextual compression · [[Parent-Document and Contextual Compression]]
- [ ] 🛠️ Build: Add hybrid search + reranking, measure the gain
- [ ] 💼 Career: Apply to 3 roles + blog post: "How reranking improved my RAG by X%"
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-02-28 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Write the flagship design doc: users, data, architecture, eval plan
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 10 · 15 Feb|Week 10]] · [[ML Job Plan]] · [[Week 12 · 01 Mar|Week 12]] →
