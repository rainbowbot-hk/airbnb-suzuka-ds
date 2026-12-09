---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=169-1479
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — Chip (Airbnb Filter & Amenity Pill)

## 1. Request & Rules Applied
- Task: Build `src/components/Chip/` matching Figma `Chips` (`234:2568`) with horizontal HUG padding for F1 Suzuka category filters (`Home`) and hotel amenities (`Listing Detail`).
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09.
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x`, page `Chips` (`169:1479`), set `234:2568`.

## 2. Role & Design Decisions
- Interactive `<button type="button" aria-pressed={selected} disabled={disabled}>` pill control.
- Default (`234:2567`): `--color-surface`, `1px solid --color-border`, `--color-text`, `--radius-full`.
- Hover / Active (`234:2565`, `234:2566`): CSS `:hover` (`--color-surface-hover`, `--color-text` border) & `:active` (`--color-disabled-bg`).
- Selected (`234:2564`): `--color-secondary` (`#222222`) fill + `--color-on-secondary` (`#FFFFFF`) text.
- Focus (`234:2563`): `:focus-visible` outer ring.

## 3. Nested Parts
- Confirmed absence of nested kit instances.

## 4. Verification Results
- `pnpm ai:check Chip`: PASS
- `pnpm typecheck`: PASS
- `pnpm ai:verify Chip`: PASS (4 stories · 2 play functions in Chromium)

## 5. Approval Record
- Approved revision: 1 (Approved in chat)
