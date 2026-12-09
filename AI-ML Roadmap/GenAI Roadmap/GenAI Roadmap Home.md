---
type: dashboard
tags: [moc, home, genai]
updated: 2026-11-29
cssclasses: [nt-page]
---
# GenAI Roadmap - Home

Back to [[Command Center]]

LangChain → RAG → Agents → Production. Phase 0 is the base; Phase 7 is optional research.

## Phases
- [[Phase 0 - LLM and Python Foundations]] — Python, how LLMs behave, and calling model APIs before any framework.
- [[Phase 1 - LangChain Core]] — Build the basic LangChain building blocks: models, prompts, chains, tools and memory.
- [[Phase 2 - Embeddings and Vector Stores]] — Turn documents into searchable vectors and store them efficiently.
- [[Phase 3 - RAG Pipeline]] — Connect retrieval to generation: ingest, retrieve, answer with sources.
- [[Phase 4 - Advanced RAG and Evaluation]] — Make RAG accurate and measurable: better retrieval, reranking and evaluation.
- [[Phase 5 - Agents with LangGraph]] — Move from fixed chains to agents that decide what to do next.
- [[Phase 6 - Production RAG]] — Ship a RAG app that is fast, safe and observable.
- [[Phase 7 - Research Frontier (Optional)]] — Optional deeper topics for research and PhD work.

## Progress by phase
```dataview
TABLE WITHOUT ID phase_name AS "Phase", length(rows) AS "Items", length(filter(rows, (r) => r.status = "done")) AS "Done"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic"
GROUP BY phase_name
SORT phase_name ASC
```
