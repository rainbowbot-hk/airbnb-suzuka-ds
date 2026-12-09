---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=67-1332
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — Button (Airbnb Redesign)

## 1. Request & Rules Applied
- Task: Update `src/components/Button/` to match Airbnb UI Kit Buttons (`Primary Buttons` `238:2153`, `Secondary Buttons` `238:2188`, `Tertiary Buttons` `238:2256`) using synced Airbnb semantic tokens.
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09, `docs/ai-design-system-spec.md`.
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x` (`Airbnb-Redesign-A2`), page `Buttons` (`67:1332`).

## 2. Component Role & Design Decisions
| Aspect | Verified Fact | Decision | Status |
|---|---|---|---|
| Role | Primary / Secondary / Tertiary action buttons across `Home`, `Listing Detail` (`Reserve`, `Share`, `Save`), and `Booking Confirmation` (`Back to Home`, `View Hotel`). | Native `<button type="button">` reusing existing `Button`. | Confirmed |
| Hit target | Full `8px` rounded button surface (`48px` height). | Full `<button>` hit target. | Confirmed |
| Interaction | Fires `onClick` callback; never uses clickable `<div>`. | Standard `onClick`. | Confirmed |
| Focus ring | Figma `State=Focus` (`238:2183`, `238:2253`) outlines full button. | `:focus-visible` with `outline: var(--border-width-thick) solid var(--color-text)`. | Confirmed |
| Disabled | Figma `State=Disabled` (`238:2158`, `238:2229`) mutes fill and blocks clicks. | Explicit `disabled={disabled}` prop passed to `<button>`. | Confirmed |

## 3. Existing Component & Scope
- Reused component: `src/components/Button/Button.tsx` (R05).
- Props: `variant?: "primary" | "secondary" | "outline" | "tertiary"`, `size?: "l" | "m" | "s"`, `fullWidth?: boolean`, `disabled?: boolean`, `onClick`.
- Files updated: `Button.tsx`, `Button.css`, `Button.stories.tsx`.

## 4. Nested Parts
- Confirmed absence of nested kit instances (`Icon=Off` text buttons).

## 5. Figma States & Sizes
- Primary (`238:2166`, `238:2156`, `238:2162`, `238:2158`, `238:2164`): coral fill (`--color-primary`), white text (`--color-on-primary`), CSS `:hover` / `:active` / `:focus-visible`, native `disabled`, `fullWidth`.
- Secondary (`238:2223`, `238:2225`, `238:2229`): charcoal fill (`--color-secondary`), white text (`--color-on-secondary`).
- Tertiary (`238:2273`, `238:2277`, `238:2307`): white surface (`--color-surface`), `1px solid --color-text`, subtle hover (`--color-surface-hover`).

## 6. Color & Token Mapping
- Primary: `--color-primary` (`#FF385C`), `--color-primary-hover` (`#F6475F`), `--color-primary-active` (`#D03660`), `--color-on-primary` (`#FFFFFF`).
- Secondary: `--color-secondary` (`#222222`), `--color-secondary-hover` (`#5E5E5E`), `--color-on-secondary` (`#FFFFFF`).
- Tertiary / Disabled: `--color-surface`, `--color-surface-hover`, `--color-disabled-bg`, `--color-text-disabled`, `--color-border`.

## 7. Verification Results
- `pnpm ai:check Button`: PASS (initial check caught implicit `disabled` forwarding via `...rest`; fixed by explicit `disabled={disabled}`).
- `pnpm typecheck`: PASS
- `pnpm ai:verify Button`: PASS (6 stories · 4 play functions in Chromium)

## 8. Approval Record
- Approved revision: 1 (Approved in chat: "Approve revision 1. Go ahead with this plan.")
