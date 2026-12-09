---
type: moc
phase: 4
tags: [moc, phase/4, genai]
updated: 2026-11-29
---
# Phase 4 - Advanced RAG and Evaluation

Make RAG accurate and measurable: better retrieval, reranking and evaluation.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 4
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 4
SORT order ASC
```

## All pages in this phase
- [[Hybrid Search (BM25 + Dense)]]
- [[Reranking with Cross-Encoders]]
- [[Query Rewriting, Multi-Query and HyDE]]
- [[Parent-Document and Contextual Compression]]
- [[RAG Evaluation with RAGAS]]
- [[Hallucination Detection in RAG Answers]]
- [[Project - RAG Evaluation Harness]]
