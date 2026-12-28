---
type: plan-week
week: 2
start: 2026-12-28
end: 2027-01-03
phase: "A · Foundations & classical ML"
focus: "Classical ML I: regression, classification, evaluation"
apply_target: 0
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 2 · 28 Dec – 3 Jan 2027
**Classical ML I: regression, classification, evaluation** · Phase A · Foundations & classical ML · [[ML Job Plan]]

- 🎯 **Goal:** Understand the core supervised-learning loop well enough to explain it in an interview.
- 🚢 **Ship by Sunday:** Linear + logistic regression from scratch, and a first Kaggle submission.
- 📚 **Resources:** Andrew Ng *Machine Learning Specialization* (Course 1–2) · scikit-learn user guide

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2026-12-28 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: ML framing: supervised vs unsupervised, train/val/test, bias–variance (Andrew Ng C1 W1) · [[Andrew Ng - Machine Learning Specialization]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2026-12-29 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Linear regression, cost functions, L1/L2 regularization · [[Linear and Logistic Regression]]
- [ ] 🛠️ Build: Linear regression from scratch vs scikit-learn: same data, compare results
- [ ] 🧠 GenAI (30m): Prompt engineering basics · [[Prompt Engineering Basics]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2026-12-30 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Logistic regression: sigmoid, cross-entropy, decision boundary
- [ ] 🛠️ Build: Logistic regression from scratch · [[Project - ML Algorithms from Scratch]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2026-12-31 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Evaluation: precision/recall/F1, ROC-AUC, cross-validation, leakage · [[Model Evaluation]]
- [ ] 🛠️ Build: Kaggle (Titanic or House Prices): baseline sklearn Pipeline with 5-fold CV
- [ ] 💼 Career: Read 10 remote ML/AI job posts; write the 10 most-requested skills in [[Applications]]
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-01-01 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: scikit-learn Pipelines + ColumnTransformer + feature engineering · [[Data Preprocessing and Feature Engineering]]
- [ ] 🛠️ Build: Add feature engineering, compare 3 models in a results table
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-01-02 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: kNN, SVM, k-means and PCA · [[SVM, kNN, k-means and PCA]]
- [ ] 🛠️ Build: Submit to Kaggle · [[Milestone - Submit to a Kaggle Competition]]
- [ ] 🧠 GenAI (45m): Write your first LLM CLI script · [[Milestone - First LLM CLI Script]]
- [ ] 💼 Career: LinkedIn post #1: "What I learned building logistic regression from scratch"
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-01-03 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Derive the logistic regression gradient on paper · [[Checkpoint - Derive the Logistic Regression Gradient]]
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 01 · 14 Dec|Week 1]] · [[ML Job Plan]] · [[Week 03 · 04 Jan|Week 3]] →
