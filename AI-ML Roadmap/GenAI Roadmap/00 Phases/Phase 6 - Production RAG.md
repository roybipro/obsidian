---
type: moc
phase: 6
tags: [moc, phase/6, genai]
updated: 2026-11-29
---
# Phase 6 - Production RAG

Ship a RAG app that is fast, safe and observable.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 6
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 6
SORT order ASC
```

## All pages in this phase
- [[FastAPI Serving with Streaming]]
- [[Caching and Cost and Latency Control]]
- [[Guardrails and Prompt Injection Defense]]
- [[Docker and Deployment]]
- [[Monitoring and Feedback Loops]]
- [[Milestone - Deploy a Production RAG App]]
