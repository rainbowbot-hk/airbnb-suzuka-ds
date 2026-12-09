---
kind: component
component: ReviewCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=174-1464
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — ReviewCard (Rating Scale & Guest Review)

## 1. Request & Rules Applied
- Task: Build `src/components/ReviewCard/` matching Figma `Reviews` (`234:2300` — `Review Scale` `225:1585` & `Review` `223:1533`).
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09.
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x`, page `Reviews` (`174:1464`).

## 2. Role & Design Decisions
- `ReviewScale`: 2-column grid of 6 category rating bars (`--color-border` track, `--color-text` fill).
- `ReviewCard`: Guest comment card with circular initial avatar, bold author name, secondary date, and review text.

## 3. Nested Parts
- Confirmed absence of nested kit imports.

## 4. Verification Results
- `pnpm ai:check ReviewCard`: PASS
- `pnpm typecheck`: PASS
- `pnpm ai:verify ReviewCard`: PASS (2 stories · 1 play function in Chromium)

## 5. Approval Record
- Approved revision: 1 (Approved in chat)
