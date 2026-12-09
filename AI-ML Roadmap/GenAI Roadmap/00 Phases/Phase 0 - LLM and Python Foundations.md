---
type: moc
phase: 0
tags: [moc, phase/0, genai]
updated: 2026-11-29
---
# Phase 0 - LLM and Python Foundations

Python, how LLMs behave, and calling model APIs before any framework.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 0
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 0
SORT order ASC
```

## All pages in this phase
- [[Python for LLM Apps]]
- [[How LLMs Work]]
- [[Calling LLM APIs]]
- [[Prompt Engineering Basics]]
- [[Embeddings Intuition]]
- [[Milestone - First LLM CLI Script]]
