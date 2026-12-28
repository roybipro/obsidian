---
type: plan-week
week: 10
start: 2027-02-22
end: 2027-02-28
phase: "C · GenAI engineering (LLM apps & RAG)"
focus: "Embeddings, vector databases, RAG basics"
apply_target: 10
tags: [ml-job-plan]
cssclasses: [nt-page]
---
# Week 10 · 22–28 Feb 2027
**Embeddings, vector databases, RAG basics** · Phase C · GenAI engineering (LLM apps & RAG) · [[ML Job Plan]]

- 🎯 **Goal:** Build retrieval-augmented generation end to end, with citations.
- 🚢 **Ship by Sunday:** Semantic search over your own notes + a PDF Q&A app with citations.
- 📚 **Resources:** LangChain RAG tutorial · Chroma / Qdrant / pgvector docs · Pinecone learning center
- 💼 **Applications this week:** 10 (log `jobs_applied` in each daily note)

```dataviewjs
const t = dv.current().file.tasks, done = t.where(x => x.completed).length, n = t.length || 1;
const r = Math.round(done / n * 100);
dv.paragraph(`**Progress:** ${'█'.repeat(Math.round(r / 10))}${'░'.repeat(10 - Math.round(r / 10))} ${r}% · ${done}/${t.length} tasks`);
```

> Each day's tasks show up automatically under **📘 Learn today** in that day's daily note. Tick them there or here.

## 2027-02-22 Mon · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Embedding models and how to choose one · [[Embedding Models and How to Choose One]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Listening on the commute: 1 tech talk or podcast, note 5 useful phrases

## 2027-02-23 Tue · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Chunking strategies · [[Chunking Strategies]]
- [ ] 🗣️ English (30m): Writing: explain today's topic in 150 words, then fix your mistakes

## 2027-02-24 Wed · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Vector databases: FAISS, Chroma, Qdrant, pgvector · [[Vector Databases]]
- [ ] 🧩 DSA (30m): 1 problem from your current phase · [[DSA Roadmap Home]]
- [ ] 🗣️ English (30m): Speaking: record a 2-minute explanation of a concept, interview style

## 2027-02-25 Thu · off day · ~6–7h deep work
- [ ] 📘 Learn: Similarity search + metadata filtering · [[Similarity Search and Metadata Filtering]]
- [ ] 🛠️ Build: Semantic search over your Obsidian notes · [[Project - Semantic Search over My Notes]]
- [ ] 💼 Career: Apply to 4 roles
- [ ] 🗣️ English (45m): Reading: 1 tech blog or paper section, summarize it in 5 sentences

## 2027-02-26 Fri · off day · ~6–7h deep work
- [ ] 📘 Learn: A basic RAG chain: loaders, retrievers, prompts · [[Basic RAG Chain with LangChain]] · [[Document Loaders for PDF, Web and Markdown]]
- [ ] 🛠️ Build: PDF Q&A with citations, part 1 · [[Project - PDF Q&A with Citations]]
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Writing: IELTS Task 2 essay or a blog/README paragraph

## 2027-02-27 Sat · off day · ~6–7h deep work
- [ ] 📘 Learn: Citations and source grounding · [[Citations and Source Grounding]]
- [ ] 🛠️ Build: PDF Q&A, part 2: Streamlit UI + README
- [ ] 💼 Career: Apply to 3 roles
- [ ] 🗣️ English (45m): Speaking: answer 2 interview questions out loud (STAR), record and review

## 2027-02-28 Sun · university day · ~2.5h (library 8:00–9:30 + evening)
- [ ] 📘 Learn: Read the RAG paper · [[Retrieval-Augmented Generation (Lewis et al.)]]
- [ ] 🗣️ English (30m): Review your mistakes list + 1 IELTS practice section · [[English Hub]]
- [ ] 📝 Weekly review: fill in the review below (15m)

## 📝 Weekly review
- **What I shipped:** 
- **What I learned (top 3):** 
- **What slipped and why:** 
- **Applications sent / replies / interviews:** 
- **One change for next week:** 

← [[Week 09 · 15 Feb|Week 9]] · [[ML Job Plan]] · [[Week 11 · 01 Mar|Week 11]] →
