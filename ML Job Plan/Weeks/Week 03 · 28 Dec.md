---
type: plan-week
week: 3
start: 2026-12-28
end: 2027-01-03
phase: "A · Foundations & classical ML"
focus: "Classical ML II: trees, boosting, tuning · start Project 1"
apply_target: 0
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 3 · 28 Dec – 3 Jan 2027
**Classical ML II: trees, boosting, tuning · start Project 1** · Phase A · Foundations & classical ML · [[ML Job Plan]]

- 🎯 **Goal:** Master tree models (they win most tabular problems) and start your first end-to-end project.
- 🚢 **Ship by Sunday:** Project 1 trained, tuned, tracked in MLflow, with a FastAPI /predict endpoint.
- 📚 **Resources:** StatQuest (trees, XGBoost) · Optuna docs · FastAPI tutorial

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2026-12-28 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Decision trees: entropy, Gini, overfitting
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2026-12-29 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Random forests and bagging · [[Trees, Random Forests and Gradient Boosting]]
- [ ] 🛠️ Build: Project 1: pick a real problem (e.g. Dhaka rent price or loan default), write the problem statement in the README · [[Project - End-to-End ML Pipeline]]
- [ ] 🧠 GenAI (30m): Embeddings intuition · [[Embeddings Intuition]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2026-12-30 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Gradient boosting: XGBoost and LightGBM
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2026-12-31 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Hyperparameter tuning with Optuna · [[Hyperparameter Tuning]]
- [ ] 🛠️ Build: Project 1: baseline + LightGBM with CV, tracked in MLflow
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-01-01 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: Error analysis + SHAP interpretability · [[Error Analysis and Interpretability]]
- [ ] 🛠️ Build: Project 1: Optuna tuning + SHAP plots
- [ ] 💼 Career: Fill in 5 target companies in [[Applications]] (role, link, what they need)
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-01-02 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: FastAPI + pydantic basics for serving models · [[Serving Models with FastAPI and Docker]]
- [ ] 🛠️ Build: Project 1: FastAPI /predict endpoint
- [ ] 🧠 GenAI (45m): LangChain: models and prompt templates · [[LangChain - Models and Prompt Templates]]
- [ ] 💼 Career: Resume v1 (1 page, Overleaf): education, skills, projects section
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-01-03 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Experiment tracking with MLflow · [[Experiment Tracking and Data Versioning]]
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 02 · 21 Dec|Week 2]] · [[ML Job Plan]] · [[Week 04 · 04 Jan|Week 4]] →
