---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=144-1886
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — Callout (Airbnb Highlight & Info Card)

## 1. Request & Rules Applied
- Task: Build `src/components/Callout/` matching Figma `Callouts` (`235:2640` `Type=Property Highlight`) and subtle info callout for Suzuka transit/shuttle info.
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09.
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x`, page `Callout` (`144:1886`).

## 2. Role & Design Decisions
- `variant="highlight"`: White bordered card (`--color-surface`, `--color-border`, `--radius-lg`) with coral diamond icon (`--color-primary`).
- `variant="subtle"`: Light surface card (`--color-surface-raised`) for Suzuka Circuit transit & race-day shuttle info.

## 3. Nested Parts
- Confirmed absence of nested kit imports; inline diamond SVG uses `currentColor`.

## 4. Verification Results
- `pnpm ai:check Callout`: PASS
- `pnpm typecheck`: PASS
- `pnpm ai:verify Callout`: PASS (2 stories · 1 play function in Chromium)

## 5. Approval Record
- Approved revision: 1 (Approved in chat)
