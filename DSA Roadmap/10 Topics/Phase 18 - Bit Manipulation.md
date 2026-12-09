---
type: topic
phase_name: "DSA P18 · Bit Manipulation"
order: 118
phase: 18
topic: bit-manipulation
kind: topic
tags: [dsa, dsa/topic, phase/18]
updated: 2026-11-11
---
# Phase 18 - Bit Manipulation


**Goal:** Use XOR, AND, and shifts to save space and time.

Back to [[DSA Roadmap Home]] · [[How to Use the DSA Roadmap]]
**Previous:** [[Phase 17 - Math and Geometry]]

## Core patterns
- XOR cancels duplicates (single number)
- n & (n - 1) clears the lowest set bit
- Shifts to read or build bits
- Addition with XOR and carry using AND

## Checklist before moving on
- [ ] I can name the pattern for each problem without looking
- [ ] I solved every problem below once without a reference
- [ ] I can state time and space for each solution
- [ ] I re-solved the hardest problem here after a week

## Progress
```dataview
TABLE WITHOUT ID length(rows) AS "Problems", length(filter(rows, (r) => r.status = "solved" OR r.status = "mastered")) AS "Solved", length(filter(rows, (r) => r.status = "mastered")) AS "Mastered"
FROM "obsidian/DSA Roadmap/20 Problems" WHERE type = "problem" AND topic = "bit-manipulation"
GROUP BY topic
```

## Problems
```dataview
TABLE WITHOUT ID file.link AS "Problem", difficulty AS "Level", status AS "Status", attempts AS "Attempts", next_review AS "Next review"
FROM "obsidian/DSA Roadmap/20 Problems" WHERE type = "problem" AND topic = "bit-manipulation"
SORT order ASC
```

## Resources
- NeetCode.io roadmap: video walkthroughs
- Striver's A2Z DSA sheet (takeUforward)

## My notes
### Key ideas


### Mistakes that keep repeating


