---
kind: component
component: StayCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=129-1355
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — StayCard (Hotel Listing & Sleep Card)

## 1. Request & Rules Applied
- Task: Build `src/components/StayCard/` matching Figma `Card` variants `238:2494` (`Default Card`) and `238:2379` (`Sleep Card`).
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09.
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x`, page `Card` (`129:1355`).

## 2. Role & Design Decisions
- `variant="listing"`: Hotel card on `Home` with rounded photo (`--radius-lg`), independent `<button aria-pressed>` favorite heart toggle, hotel title link, star rating, Suzuka commute subtitle, dates, and nightly USD price.
- `variant="sleep"`: Bedroom card on `Listing Detail` (`King Suite`, `Twin Tatami Room`).

## 3. Nested Parts
- Confirmed absence of nested kit component imports; inline star and heart SVGs use `currentColor`.

## 4. Verification Results
- `pnpm ai:check StayCard`: PASS
- `pnpm typecheck`: PASS
- `pnpm ai:verify StayCard`: PASS (3 stories · 1 play function in Chromium)

## 5. Approval Record
- Approved revision: 1 (Approved in chat)
