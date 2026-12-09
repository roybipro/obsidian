---
type: moc
phase: 3
tags: [moc, phase/3, genai]
updated: 2026-11-29
---
# Phase 3 - RAG Pipeline

Connect retrieval to generation: ingest, retrieve, answer with sources.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 3
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 3
SORT order ASC
```

## All pages in this phase
- [[Document Loaders for PDF, Web and Markdown]]
- [[Basic RAG Chain with LangChain]]
- [[Retrievers and Top-k Tuning]]
- [[Citations and Source Grounding]]
- [[Retrieval-Augmented Generation (Lewis et al., 2020)]]
- [[Project - PDF Q&A with Citations]]
