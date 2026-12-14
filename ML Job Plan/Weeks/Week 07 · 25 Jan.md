---
type: plan-week
week: 7
start: 2027-01-25
end: 2027-01-31
phase: "B · Deep learning & transformers"
focus: "Transformers from scratch"
apply_target: 5
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 7 · 25–31 Jan 2027
**Transformers from scratch** · Phase B · Deep learning & transformers · [[ML Job Plan]]

- 🎯 **Goal:** Build a GPT yourself so attention is no longer magic.
- 🚢 **Ship by Sunday:** A tiny GPT trained on your own text + a blog post explaining attention.
- 📚 **Resources:** Karpathy *makemore* and *Let's build GPT* · Jay Alammar *The Illustrated Transformer*
- 💼 **Applications this week:** 5 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-01-25 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Karpathy makemore (bigram): what language modeling is
- [ ] 🛠️ Build: Project 2: finish README + LinkedIn post
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-01-26 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Tokenization and BPE · [[Tokenization]]
- [ ] 🧠 GenAI (30m): Embedding models and how to choose one · [[Embedding Models and How to Choose One]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-01-27 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Attention, step by step (Illustrated Transformer) · [[Attention and Transformers]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-01-28 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Karpathy "Let's build GPT" (first half)
- [ ] 🛠️ Build: Code a self-attention head from scratch in PyTorch
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-01-29 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Karpathy "Let's build GPT" (second half)
- [ ] 🛠️ Build: Train a tiny GPT on Bangla or English text · [[Project - Small Language Model from Scratch]]
- [ ] 💼 Career: Apply to 2 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-01-30 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Read *Attention Is All You Need* with the three-pass method · [[Attention Is All You Need]]
- [ ] 🛠️ Build: Push the GPT repo with loss curves and generated samples
- [ ] 🧠 GenAI (45m): Finish the CLI chatbot, push it with a README
- [ ] 💼 Career: Blog post: "Self-attention in 30 lines of PyTorch" (Hashnode, Medium or dev.to)
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-01-31 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Draw a transformer block from memory and explain every arrow
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 06 · 18 Jan|Week 6]] · [[ML Job Plan]] · [[Week 08 · 01 Feb|Week 8]] →
