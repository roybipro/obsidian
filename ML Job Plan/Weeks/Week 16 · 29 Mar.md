---
type: plan-week
week: 16
start: 2027-03-29
end: 2027-04-04
phase: "D · Agents, LLMOps & fine-tuning"
focus: "LLMOps: eval in CI, monitoring, serving open models"
apply_target: 15
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 16 · 29 Mar – 4 Apr 2027
**LLMOps: eval in CI, monitoring, serving open models** · Phase D · Agents, LLMOps & fine-tuning · [[ML Job Plan]]

- 🎯 **Goal:** Learn what keeps LLM apps healthy in production.
- 🚢 **Ship by Sunday:** Eval-in-CI on the flagship + a benchmark of serving an open model.
- 📚 **Resources:** vLLM and Ollama docs · Evidently AI · Chip Huyen *AI Engineering*
- 💼 **Applications this week:** 15 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-03-29 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Versioning prompts, data and models
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-03-30 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: CI for LLM apps: run evals on every PR · [[Testing and CI for ML]]
- [ ] 🛠️ Build: GitHub Action that fails if the flagship's eval score drops
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-03-31 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Monitoring and drift · [[Model Monitoring and Data Drift]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-04-01 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Inference optimization: quantization, batching, KV cache · [[Inference Optimization]]
- [ ] 🛠️ Build: Run a quantized model locally with Ollama
- [ ] 💼 Career: Apply to 5 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-04-02 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Serving open models: vLLM, Ollama, TGI
- [ ] 🛠️ Build: Serve a model with vLLM on Colab/Kaggle and benchmark throughput
- [ ] 💼 Career: Apply to 5 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-04-03 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Fine-tuning vs RAG vs long context · [[Fine-Tuning vs RAG vs Long Context]]
- [ ] 🛠️ Build: Blog post: "API model vs self-hosted: cost and latency"
- [ ] 💼 Career: Apply to 5 roles
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-04-04 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Week review
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 15 · 22 Mar|Week 15]] · [[ML Job Plan]] · [[Week 17 · 05 Apr|Week 17]] →
