---
type: plan-week
week: 17
start: 2027-04-12
end: 2027-04-18
phase: "D · Agents, LLMOps & fine-tuning"
focus: "Fine-tuning deep dive: QLoRA, DPO, evaluation"
apply_target: 15
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 17 · 12–18 Apr 2027
**Fine-tuning deep dive: QLoRA, DPO, evaluation** · Phase D · Agents, LLMOps & fine-tuning · [[ML Job Plan]]

- 🎯 **Goal:** Fine-tune an open model on data you built, and prove it helped.
- 🚢 **Ship by Sunday:** A QLoRA fine-tuned Bangla model on the HF Hub with an honest eval vs the base model.
- 📚 **Resources:** Unsloth notebooks · TRL docs · lm-evaluation-harness
- 💼 **Applications this week:** 15 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-04-12 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Instruction tuning and chat templates
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-04-13 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: QLoRA mechanics (4-bit, bitsandbytes)
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-04-14 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Alignment overview: RLHF and DPO
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-04-15 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Dataset curation and synthetic data
- [ ] 🛠️ Build: Build a 1–2k example Bangla instruction dataset
- [ ] 💼 Career: Apply to 5 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-04-16 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Evaluating fine-tuned models: lm-eval-harness, LLM-as-judge
- [ ] 🛠️ Build: QLoRA fine-tune a small model with Unsloth
- [ ] 💼 Career: Apply to 5 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-04-17 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Pretraining and scaling laws (overview) · [[Pretraining and Scaling Laws]]
- [ ] 🛠️ Build: Evaluate vs base model, push to HF with a model card
- [ ] 💼 Career: Apply to 5 roles
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-04-18 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Week review
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 16 · 05 Apr|Week 16]] · [[ML Job Plan]] · [[Week 18 · 19 Apr|Week 18]] →
