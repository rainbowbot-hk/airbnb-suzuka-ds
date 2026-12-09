---
kind: component
component: ReservationCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=129-1355
facts_complete: true
open_questions: 0
---

# Component Implementation Plan — ReservationCard (Booking & Confirmation Price Card)

## 1. Request & Rules Applied
- Task: Build `src/components/ReservationCard/` matching Figma `Card` variants `238:2383` (`Reservation Card`) and `238:2420` (`Reservation Confirmation Card`).
- Rules applied: `docs/ai-component-workflow.md` v1.0 / R01–R09 (including R05 nested kit `Button` reuse).
- Source Figma file: `IGDSZFBo7KCCsweZ0YCB8x`, page `Card` (`129:1355`).

## 2. Role & Design Decisions
- `mode="booking"` (`Listing Detail`): Nightly rate (`$420` -> `$380 night`), rating, Check-in/Checkout/Guests grid, full-width kit `Button` (`Reserve`), itemized breakdown (`$1,680 - $260 + $100 = $1,520`).
- `mode="confirmation"` (`Booking Confirmation`): Hotel thumbnail & title, AirCover notice, green discount (`--color-success`), and `$1,520 USD` total.

## 3. Nested Parts
| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Reserve Button | Primary Buttons | State=Default, Size=Full Width, Icon=Off | `238:2383` (booking) | `Button { variant="primary", size="l", fullWidth }` | confirmed |

## 4. Verification Results
- `pnpm ai:check ReservationCard`: PASS
- `pnpm typecheck`: PASS
- `pnpm ai:verify ReservationCard`: PASS (2 stories · 1 play function verifying nested `ds-button` in Chromium)

## 5. Approval Record
- Approved revision: 1 (Approved in chat)
