---
type: plan-week
week: 8
start: 2027-02-08
end: 2027-02-14
phase: "B · Deep learning & transformers"
focus: "Hugging Face, fine-tuning and LoRA"
apply_target: 8
milestone: "M2 · 3 projects on GitHub, models on the HF Hub, applying every week"
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 8 · 8–14 Feb 2027
**Hugging Face, fine-tuning and LoRA** · Phase B · Deep learning & transformers · [[ML Job Plan]]

- 🎯 **Goal:** Fine-tune real pretrained models, including a Bangla one, and publish them.
- 🚢 **Ship by Sunday:** 2 fine-tuned models on the Hugging Face Hub with model cards. Resume v2. **Milestone M2.**
- 📚 **Resources:** Hugging Face LLM Course · PEFT docs · BanglaBERT paper
- 💼 **Applications this week:** 8 (log `jobs_applied` in each daily note)
- 🏁 **Milestone:** M2 · 3 projects on GitHub, models on the HF Hub, applying every week

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-02-08 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: HF course ch. 1–2: pipelines, tokenizers, models · [[Hugging Face LLM Course]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-02-09 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: HF datasets + Trainer API
- [ ] 🧠 GenAI (30m): Prompting and in-context learning (deeper) · [[Prompting and In-Context Learning]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-02-10 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: BERT vs GPT, and what embeddings are · [[Embeddings and BERT vs GPT]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-02-11 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Fine-tuning for classification (BanglaBERT) · [[BanglaBERT]]
- [ ] 🛠️ Build: Fine-tune BanglaBERT or XLM-R on Bangla sentiment/news classification
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-02-12 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: LoRA / PEFT: the idea and the code · [[Fine-tuning, LoRA and Alignment]] · [[LoRA]]
- [ ] 🛠️ Build: LoRA fine-tune a small open model (e.g. Qwen 0.5B) on instruction data in Colab
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-02-13 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: LLM evaluation basics · [[LLM Evaluation]]
- [ ] 🛠️ Build: Push both models to the HF Hub with model cards
- [ ] 🧠 GenAI (45m): Put a Gradio chat UI on your chatbot and deploy it to HF Spaces
- [ ] 💼 Career: Resume v2 with 3 projects + apply to 2 roles
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-02-14 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Month 2 review
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 07 · 01 Feb|Week 7]] · [[ML Job Plan]] · [[Week 09 · 15 Feb|Week 9]] →
