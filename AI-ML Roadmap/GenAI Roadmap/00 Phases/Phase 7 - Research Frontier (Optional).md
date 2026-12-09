---
type: moc
phase: 7
tags: [moc, phase/7, genai]
updated: 2026-11-29
---
# Phase 7 - Research Frontier (Optional)

Optional deeper topics for research and PhD work.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 7
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 7
SORT order ASC
```

## All pages in this phase
- [[Fine-Tuning vs RAG vs Long Context]]
- [[GraphRAG and Knowledge Graphs]]
- [[Self-RAG and Corrective RAG]]
- [[Bangla and Multilingual RAG]]
- [[Milestone - RAG Results Write-Up]]
