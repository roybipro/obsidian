---
type: moc
phase: 2
tags: [moc, phase/2, genai]
updated: 2026-11-29
---
# Phase 2 - Embeddings and Vector Stores

Turn documents into searchable vectors and store them efficiently.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 2
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 2
SORT order ASC
```

## All pages in this phase
- [[Embedding Models and How to Choose One]]
- [[Chunking Strategies]]
- [[Vector Databases]]
- [[Similarity Search and Metadata Filtering]]
- [[Project - Semantic Search over My Notes]]
