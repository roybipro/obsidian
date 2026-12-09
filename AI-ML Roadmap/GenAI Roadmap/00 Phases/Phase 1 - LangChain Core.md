---
type: moc
phase: 1
tags: [moc, phase/1, genai]
updated: 2026-11-29
---
# Phase 1 - LangChain Core

Build the basic LangChain building blocks: models, prompts, chains, tools and memory.

[[GenAI Roadmap Home]]

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Items",
  length(filter(rows, (r) => r.status = "done")) AS "Done",
  "<progress value='" + length(filter(rows, (r) => r.status = "done")) + "' max='" + length(rows) + "'></progress>" AS "Progress"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 1
GROUP BY phase
```

## Topics
```dataview
TABLE WITHOUT ID file.link AS "Topic", kind AS "Type", status AS "Status", confidence AS "Confidence", completed AS "Completed"
FROM "obsidian/AI-ML Roadmap/GenAI Roadmap/10 Topics" WHERE type = "topic" AND phase = 1
SORT order ASC
```

## All pages in this phase
- [[LangChain - Models and Prompt Templates]]
- [[LangChain - Output Parsers and Structured Output]]
- [[LangChain - LCEL and Runnables]]
- [[LangChain - Tools and Function Calling]]
- [[LangChain - Memory and Chat History]]
- [[LangChain - Streaming and Callbacks]]
- [[Project - LangChain CLI Chatbot with Tools]]
