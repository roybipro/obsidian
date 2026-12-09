---
type: moc
phase: 5
tags: [moc, phase/5, genai]
updated: 2026-11-29
---
# Phase 5 - Agents with LangGraph

Move from fixed chains to agents that decide what to do next.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 5
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 5
SORT order ASC
```

## All pages in this phase
- [[LangGraph - State Graphs]]
- [[Agentic RAG]]
- [[Human-in-the-Loop and Checkpoints]]
- [[Multi-Agent Patterns]]
- [[Observability with LangSmith or Langfuse]]
- [[Project - Research Assistant Agent]]
