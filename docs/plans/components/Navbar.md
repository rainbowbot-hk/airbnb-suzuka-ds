---
kind: component
component: Navbar
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=150-2325
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — Navbar (Airbnb Header & Hero Search Bar)

## 1. Request & Rules Applied
- Task: Build `src/components/Navbar/` matching Figma `Navigation` (`235:2441` — `Main Navigation` `8:297` & `Expanded Stays Navigation` `234:4360`).
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09.
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x`, page `Navigation` (`150:2325`), set `235:2441`.

## 2. Role & Design Decisions
- `Navbar`: Semantic `<header>` with `<a href>` Airbnb brand mark (`--color-primary`), optional `showMiniSearch` pill (`hidden` on Home/Confirmation to prevent duplicate search bars; `shown` on Listing Detail), and account pill.
- `HeroSearchBar`: Interactive `<form>` pill (`Where`, `Check-in`, `Check-out`, `Who`, and coral submit `<button>`) for the Home Hero banner.

## 3. Nested Parts
- Confirmed absence of nested kit component imports; inline SVGs use `currentColor`.

## 4. Verification Results
- `pnpm ai:check Navbar`: PASS
- `pnpm typecheck`: PASS
- `pnpm ai:verify Navbar`: PASS (3 stories · 1 play function in Chromium)

## 5. Approval Record
- Approved revision: 1 (Approved in chat)
