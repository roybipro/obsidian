---
type: topic
phase_name: "DSA P10 · Backtracking"
order: 110
phase: 10
topic: backtracking
kind: topic
tags: [dsa, dsa/topic, phase/10]
updated: 2026-11-11
---
# Phase 10 - Backtracking


**Goal:** Build candidates one choice at a time and undo each choice.

Back to [[DSA Roadmap Home]] · [[How to Use the DSA Roadmap]]
**Previous:** [[Phase 9 - Heap and Priority Queue]] · **Next:** [[Phase 11 - Graphs]]

## Core patterns
- Choose, recurse, un-choose
- Start index to avoid reordering duplicates
- Sort then skip duplicates at the same level
- Board search with visited marking

## Checklist before moving on
- [ ] I can name the pattern for each problem without looking
- [ ] I solved every problem below once without a reference
- [ ] I can state time and space for each solution
- [ ] I re-solved the hardest problem here after a week

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Problems", length(filter(rows, (r) => r.status = "solved" OR r.status = "mastered")) AS "Solved", length(filter(rows, (r) => r.status = "mastered")) AS "Mastered"
FROM "obsidian/DSA Roadmap/20 Problems" WHERE type = "problem" AND topic = "backtracking"
GROUP BY topic
```

## Problems
```dataview
TABLE WITHOUT ID file.link AS "Problem", difficulty AS "Level", status AS "Status", attempts AS "Attempts", next_review AS "Next review"
FROM "obsidian/DSA Roadmap/20 Problems" WHERE type = "problem" AND topic = "backtracking"
SORT order ASC
```

## Resources
- NeetCode.io roadmap: video walkthroughs
- Striver's A2Z DSA sheet (takeUforward)

## My notes
### Key ideas


### Mistakes that keep repeating


