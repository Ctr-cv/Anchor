# UI Cleanup Log — Phase 1: Remove Pure Decoration

## Date: 2026-05-17

## Summary

Removed purely decorative elements from the UI that contributed visual clutter without functional value. The neumorphic core style (dual shadows, color palette, typography) is preserved. This covers **Phase 1** — stripping non-functional decoration only.

## Files Changed

### `frontend/src/ui/App.tsx` (239 lines, down from 287)

| Change | Lines | Rationale |
|---|---|---|
| Removed `DevicePanel` function component | was 246–276 | A pure-CSS 3D device mockup ("ANCHOR BUS" screen with scope lines, grid, hardware keys). Consumed ~40% of hero space with zero functional purpose. |
| Removed `<DevicePanel />` usage in hero grid | was 162 | The component no longer exists. |
| Removed `.screw` divs from module cards | was 172–173 | Decorative corner screw indentations that added visual noise to every card. |
| Removed `.vent` divs from command panel header | was 134–138 | Three decorative vent-slot bars that served no purpose. |
| Removed gauge panel section (`#service`) | was 223–229 | A 180px radial dial permanently at 0% — pure decoration with no function in this scaffold. |
| Reduced `navItems` from 5 to 4 | line 4 | Removed "Service" nav item that pointed to the now-deleted gauge panel. |

### `frontend/src/styles.css` (577 lines, down from 783)

| Removed | Lines (was) | Rationale |
|---|---|---|
| `body::after` (SVG noise overlay) | 51–60 | Second decorative texture overlay over entire body. |
| Simplified `body::before` | 38–49 | Removed radial gradient hotspot, kept only the subtle grid pattern as a single background texture. |
| `.device-shell` from shared rule | 82 | Class no longer exists in markup. |
| `.device-shell` block | 453–457 | All device-related CSS removed. |
| `.device-bezel` block | 458–472 | Decorative dark bezel framing. |
| `.screen` block | 474–486 | Fake CRT screen with scanlines. |
| `.screen-topline` block | 488–504 | Status bar within fake screen. |
| `.scope-lines` block | 506–534 | Decorative glowing scope-line bars. |
| `.screen-grid` block | 536–549 | Decorative 4-cell grid within fake screen. |
| `.hardware-keys` block | 551–565 | Red decorative keys on device panel edge. |
| `::before` screw pseudo-elements on 4 panels | 315–328 | Radial-gradient fake screws at every panel corner — applied to `.command-panel`, `.timeline-panel`, `.output-panel`, `.gauge-panel`. |
| `.vent` block | 337–350 | Vent slot styling for removed decorative elements. |
| `.screw` classes (`.screw`, `.screw.top-left`, `.screw.top-right`) | 464–478 | Corner screw indentations on module cards. |
| `.gauge-panel` block | 543–546 | Gauge container grid layout. |
| `.gauge` block | 548–560 | 180px radial conic-gradient dial. |
| `.gauge span` block | 562–566 | Gauge percentage display. |
| `screen-grid` from 760px media query | 580 | Removed reference to deleted class. |
| `hardware-keys` from 760px media query | 593–594 | Removed reference to deleted class. |
| Updated nav-stack media query from `repeat(5, ...)` to `repeat(4, ...)` | 542 | Matches the 4 remaining nav items. |

### Layout changes

| Change | Rationale |
|---|---|
| `.hero-grid` now single-column (was `1.08fr / 0.92fr` split) | Device panel removed; no need for 2-column hero split. |
| Removed `.gauge-panel` from `.command-panel, .timeline-panel, .output-panel, .gauge-panel` grouping | Class no longer exists. |

## What's Preserved

- All CSS custom properties (color palette, shadows, fonts)
- Neumorphic dual-shadow system (`--shadow-card`, `--shadow-floating`, `--shadow-pressed`, `--shadow-recessed`)
- Sidebar with navigation and status cartridge
- Topbar with heading and identity tags
- Command panel with session readouts and controls
- Input module cards (2x2 grid)
- Timeline panel and output relays panel
- All interactive states (hover lifts, pressed shadows)
- Responsive breakpoints

## Verification

- `npm run typecheck` — passes
- `npm run lint` — passes

## Stats

| Metric | Before | After | Delta |
|---|---|---|---|
| App.tsx lines | 287 | 239 | −48 (−17%) |
| styles.css lines | 783 | 577 | −206 (−26%) |
| Total | 1070 | 816 | −254 (−24%) |

---

# UI Cleanup Log — Phase 2: Simplify Layout

## Date: 2026-05-17

## Summary

Reduced layout complexity by merging sections, flattening nested grid containers, and consolidating the information architecture. Removed the 2-column dashboard split, merged timeline + outputs into one panel, and moved version info from the topbar to the sidebar.

## Files Changed

### `frontend/src/ui/App.tsx` (231 lines, down from 239)

| Change | Rationale |
|---|---|
| Reduced `navItems` from 4 to 3: `['Control', 'Inputs', 'Activity']` | Merged "Session" and "Outputs" sections; 3 nav items for 3 actual sections. |
| Removed `#session` and `#outputs` sections; added combined `#activity` section | Timeline and output relays now live in one panel with sub-headings — less visual fragmentation. |
| Removed `.main-rack` and `.output-rack` wrapper divs | Eliminated unnecessary nesting; module-grid and activity-panel are direct children of dashboard-grid. |
| Removed `.identity-tags` div from topbar | App name/version metadata moved to sidebar status cartridge — less noise in the header. |
| Shortened topbar label: `"SYSTEM OPERATIONAL / PLACEHOLDER BUS"` → `"ANCHOR DASHBOARD"` | Dropped verbose technical jargon for a clean label. |
| Added version line to sidebar status cartridge | Replaces the removed identity tags; version now shows as `v0.1.0` below platform info. |
| Changed `"DESKTOP PENDING"` fallback to `"DESKTOP"` | Cleaner status text. |

### `frontend/src/styles.css` (570 lines, down from 577)

| Change | Rationale |
|---|---|
| Removed `.identity-tags` block | Class no longer in markup. |
| Removed `.main-rack, .output-rack` block | Intermediate grid wrappers eliminated. |
| `.dashboard-grid`: removed `grid-template-columns: minmax(0, 1fr) 320px` | Flattened from 2-column to single-column — activity panel now full-width below input cards. |
| Replaced `.timeline-panel` / `.output-panel` selector with `.activity-panel` | Consolidated panel selectors for the merged section. |
| Replaced `.timeline-panel ol/.output-panel ul` with `.activity-panel ol/.activity-panel ul` | Scoped list styles under the new panel class. |
| Replaced `.timeline-panel li` + `.output-panel li` with `.activity-panel ol li` + `.activity-panel ul li` | `ol` lists use grid layout (timestamp + text); `ul` lists use flex layout (LED + text). |
| Added `.section-label` class | Monospace sub-heading for "Timeline" and "Outputs" within the activity panel. |
| Updated 1120px media query: `repeat(4, ...)` → `repeat(3, ...)` | Matches 3 nav items. |
| Updated 760px media query: `.timeline-panel li` → `.activity-panel ol li` | Corrected selector reference. |

### Layout structure before/after

```
Before:
  app-shell
    side-panel
    workbench
      topbar (with identity-tags)
      hero-grid (single column from Phase 1)
        command-panel
      dashboard-grid (2-column)
        main-rack
          module-grid (2x2)
          timeline-panel
        output-rack
          output-panel

After:
  app-shell
    side-panel (now includes version)
    workbench
      topbar (no identity-tags)
      hero-grid (single column)
        command-panel
      dashboard-grid (single column)
        module-grid (2x2)
        activity-panel (timeline + outputs merged)
```

## Verification

- `npm run typecheck` — passes
- `npm run lint` — passes

## Cumulative Stats

| Metric | Original | Phase 1 | Phase 2 | Total Delta |
|---|---|---|---|---|
| App.tsx lines | 287 | 239 | 231 | −56 (−20%) |
| styles.css lines | 783 | 577 | 570 | −213 (−27%) |
| Total | 1070 | 816 | 801 | −269 (−25%) |

---

# UI Cleanup Log — Phase 3: Tone Down Visual Noise

## Date: 2026-05-17

## Summary

Reduced typographic busyness by restricting monospace to data values only, dialed back accent color overuse, removed unnecessary neumorphic shadows from small/passive elements, and unified border-radius across components. Cleaned up verbose label copy.

## Files Changed

### `frontend/src/ui/App.tsx` (231 lines)

| Change | Rationale |
|---|---|
| `"INPUT BUS"` label → `"STATUS"` | Shorter, less jargon. |
| Paragraph text shortened | Old: "Screen, keyboard, audio, and app focus channels are staged as placeholders until permissions exist." → New: "Input channels are staged until permissions are granted." |
| `"SESSION ACTIVITY"` label → `"ACTIVITY"` | Redundant prefix removed; cleaner. |
| `"Log & outputs"` h2 → `"Session log"` | Simpler phrasing. |
| `"SESSION CONTROL"` brand subtitle → `"DASHBOARD"` | Less dramatic, more descriptive. |

### `frontend/src/styles.css` (564 lines, down from 570)

**Monospace reduction —** removed `font-family: var(--mono)` from 4 selectors:

| Selector | Rationale |
|---|---|
| `.brand-module span` (was "SESSION CONTROL", now "DASHBOARD") | Brand subtitle — should use body font. |
| `.status-cartridge span` (platform + version lines) | Informational metadata, not data. |
| `.state-pill` ("Standby" / "Locked" tags) | Status labels, not data values. |
| `.serial` ("IN-01" etc.) | Short codes work well in body font at this size. |

Monospace retained on: `.brand-module strong`, `.readout span`, `.label`, `.section-label` — elements where the technical/printed-label aesthetic adds value.

**Accent color reduction —** `#ff4757` limited to interactive elements and status indicators:

| Selector | Old | New | Rationale |
|---|---|---|---|
| `.module-card strong` (metric values) | `var(--accent)` | `var(--ink)` | Data display, not interactive. |
| `.activity-panel ol time` (timestamps) | `var(--accent)` | `var(--muted)` | Timestamps don't need accent emphasis. |
| `.state-pill` | `var(--accent-dark)` | `var(--muted)` | Status tag, not an alert. |

Accent retained on: `.brand-badge` (brand), `.nav-key span`/`:hover`/`.active` (interactive nav), `.primary-key` (primary action), `.led.alert` (error indicator), `.warning-strip` (warnings).

**Shadow reduction —** removed `box-shadow` from 3 element groups:

| Selector | Shadow was | Rationale |
|---|---|---|
| `.status-cartridge` | `var(--shadow-recessed)` | Small info block — dark background is enough to distinguish it. |
| `.state-pill, .serial` | `var(--shadow-recessed)` | Tiny pill badges — shadows at this scale add noise. |
| `.activity-panel li` | `var(--shadow-recessed)` | Every row in a list doesn't need elevation. Background color alone distinguishes them. |

Shadows retained on: `.side-panel`, `.module-panel`, `.module-card` (main panels — defines the space), `.nav-key` (interactive), `.primary-key`/`.secondary-key` (interactive), `.readout`/`.data-slot` (recessed data displays where inset shadows add meaning), `.brand-badge` (brand emphasis).

**Border-radius unification —** reduced from 5 tiers to 4:

| Component | Old | New | Rationale |
|---|---|---|---|
| `.brand-badge` | 14px | 12px | Unified with buttons at 12px. |
| `.primary-key, .secondary-key` | 14px | 12px | Unified with nav-keys and readouts. |
| `.activity-panel li` | 14px | 12px | Unified with buttons. |

Now 4 consistent tiers: 12px (buttons, badges, readouts, list items), 16px (status cartridge, warnings), 18px (module cards), 24px (panels, sidebar), 999px (pills, LEDs).

## Verification

- `npm run typecheck` — passes
- `npm run lint` — passes

## Cumulative Stats

| Metric | Original | Phase 1 | Phase 2 | Phase 3 | Total Delta |
|---|---|---|---|---|---|
| App.tsx lines | 287 | 239 | 231 | 231 | −56 (−20%) |
| styles.css lines | 783 | 577 | 570 | 564 | −219 (−28%) |
| Total | 1070 | 816 | 801 | 795 | −275 (−26%) |

---

# UI Cleanup Log — Phase 4: Component Architecture

## Date: 2026-05-17

## Summary

Decomposed the monolithic `App.tsx` (231 lines, single file) into 6 focused components with co-located styles. Split the monolithic `styles.css` (564 lines) into 8 CSS files organized by concern. This makes each file self-contained, testable, and immediately understandable.

## New File Structure

```
frontend/src/
  main.tsx                        (entry — imports all CSS + renders App)
  styles/
    tokens.css                    (26 lines — CSS variables only)
    reset.css                     (45 lines — global resets, body, typography)
    shared.css                    (129 lines — reusable patterns)
  ui/
    App.tsx                       (60 lines — layout shell + state)
    App.css                       (51 lines — layout grid, responsive)
    components/
      Sidebar.tsx | .css          (brand, nav, status cartridge)
      TopBar.tsx                  (header — uses App.css + shared.css)
      CommandPanel.tsx | .css     (session readouts, data-slot, controls)
      ModuleGrid.tsx | .css       (input module cards)
      ActivityPanel.tsx | .css    (timeline + output relays)
```

## Component Breakdown

| Component | TSX | CSS | Responsibility |
|---|---|---|---|
| `App` | 60 | 51 | Shell layout, state management, data fetching |
| `Sidebar` | 40 | 116 | Brand badge, nav stack, bridge status |
| `TopBar` | 10 | — | Dash heading (reuses `.topbar` from App.css + `.module-panel` from shared) |
| `CommandPanel` | 56 | 59 | Session readouts, status slot, action buttons, `Readout` helper, `formatDate` utility |
| `ModuleGrid` | 47 | 33 | Input module cards grid with placeholder data |
| `ActivityPanel` | 47 | 50 | Merged timeline log + output relays with sub-headings |

### CSS Organization

| File | Lines | Purpose |
|---|---|---|
| `tokens.css` | 26 | `:root` custom properties (colors, shadows, fonts) |
| `reset.css` | 45 | Box-sizing, body, grid texture, buttons, h1/h2/p base |
| `shared.css` | 129 | Reusable patterns: panels, labels, LEDs, pills, buttons, panel-header, responsive button/pill rules |
| `App.css` | 51 | Layout grids: app-shell, workbench, topbar, hero-grid, dashboard-grid, module-grid, responsive breakpoints |
| `Sidebar.css` | 116 | Side-panel layout, brand, nav keys, status cartridge, responsive nav |
| `CommandPanel.css` | 59 | Command panel, readout grid, data-slot, control row |
| `ModuleGrid.css` | 33 | Module card hover, card header, card typography |
| `ActivityPanel.css` | 50 | Activity panel, timeline/relay list items, responsive list |

## Removed

- `frontend/src/styles.css` — monolithic 564-line stylesheet deleted; replaced by 8 modular CSS files above.

## Verification

- `npm run typecheck` — passes
- `npm run lint` — passes

---

# UI Cleanup Log — Phase 5: Visual Tone Refinement

## Date: 2026-05-17

## Summary

Phase 5 is predominantly realized through Phases 1–4. The core Industrial Skeuomorphism DNA is preserved (neumorphic shadows, Inter + JetBrains Mono, `#e0e5ec` chassis, `#ff4757` accent) while applied with restraint:

| Principle | How it's achieved |
|---|---|
| Shadows only on raised panels and buttons | Phases 1+3 stripped shadows from small/passive elements (pills, list items, status cartridge) |
| Negative space breathes | Phase 2 flattened nested grids — fewer containers, cleaner flow |
| Labels are calm and human-readable | Phase 3 shortened verbose jargon to simple labels ("DASHBOARD", "STATUS", "ACTIVITY") |
| Accent used sparingly | Phase 3 limited `#ff4757` to brand, nav, primary buttons, and alert indicators only |
| Monospace for data only | Phase 3 removed monospace from tags, metadata, and subtitle text |

## Final File Stats

| File | Lines |
|---|---|
| `App.tsx` | 60 |
| `Sidebar.tsx` | 40 |
| `TopBar.tsx` | 10 |
| `CommandPanel.tsx` | 56 |
| `ModuleGrid.tsx` | 47 |
| `ActivityPanel.tsx` | 47 |
| **TSX total** | **260** |
| `tokens.css` | 26 |
| `reset.css` | 45 |
| `shared.css` | 129 |
| `App.css` | 51 |
| `Sidebar.css` | 116 |
| `CommandPanel.css` | 59 |
| `ModuleGrid.css` | 33 |
| `ActivityPanel.css` | 50 |
| **CSS total** | **509** |
| **Grand total** | **769** |

## Cumulative Stats

| Metric | Original | Phase 1–3 | Phase 4–5 | Total Delta |
|---|---|---|---|---|
| TSX lines | 287 (1 file) | 231 (1 file) | 260 (6 files) | −27 (−9%) |
| CSS lines | 783 (1 file) | 564 (1 file) | 509 (8 files) | −274 (−35%) |
| Total | 1070 (2 files) | 795 (2 files) | 769 (14 files) | −301 (−28%) |

Despite splitting into 14 files, total line count is 28% lower than the original monolithic codebase due to deduplication and removal of decorative bloat.
