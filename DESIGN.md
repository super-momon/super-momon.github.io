---
name: super-momon Portfolio & Quiz Hub
description: A responsive portfolio and interactive game interface with switchable Classic and Liquid Glass designs
colors:
  action-light: "#067a3a"
  action-hover-light: "#05602e"
  action-contrast-light: "#ffffff"
  action-dark: "#08ca5f"
  action-hover-dark: "#23d873"
  action-contrast-dark: "#052e16"
  classic-background-light: "#ffffff"
  classic-foreground-light: "#0f172a"
  classic-surface-light: "#f6f8fa"
  classic-border-light: "#d5dbe2"
  classic-muted-light: "#4b5563"
  classic-background-dark: "#0a0a0f"
  classic-foreground-dark: "#f1f5f9"
  classic-surface-dark: "#111827"
  classic-border-dark: "#273449"
  classic-muted-dark: "#9aa8bd"
  liquid-background-light: "#edf3f8"
  liquid-foreground-light: "#17243d"
  liquid-surface-light: "#f7fafc"
  liquid-border-light: "rgba(92, 128, 164, 0.22)"
  liquid-muted-light: "#60748c"
  liquid-background-dark: "#080f1c"
  liquid-foreground-dark: "#edf5fb"
  liquid-surface-dark: "#141f32"
  liquid-border-dark: "rgba(180, 210, 238, 0.16)"
  liquid-muted-dark: "#a9bada"
  warning-light: "#b45309"
  warning-dark: "#fbbf24"
  status-easy: "#166534"
  status-medium: "#854d0e"
  status-hard: "#9a3412"
  status-extra-hard: "#b91c1c"
  status-info: "#6d28d9"
  status-info-strong: "#5b21b6"
  status-success: "#15803d"
  status-danger: "#b91c1c"
  status-easy-dark: "#4ade80"
  status-medium-dark: "#fbbf24"
  status-hard-dark: "#fb923c"
  status-extra-hard-dark: "#f87171"
  status-info-dark: "#c4b5fd"
  status-info-strong-dark: "#7c3aed"
  status-success-dark: "#08ca5f"
  status-danger-dark: "#ef4444"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.01em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action-light}"
    textColor: "{colors.action-contrast-light}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover-light}"
    textColor: "{colors.action-contrast-light}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-dark:
    backgroundColor: "{colors.action-dark}"
    textColor: "{colors.action-contrast-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.liquid-surface-light}"
    textColor: "{colors.liquid-foreground-light}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
---

# Design System: super-momon Portfolio & Quiz Hub

## Overview

The interface is one semantic design system with two implemented visual treatments. The portfolio defaults to **Liquid Glass**: cool pearl and ink-navy surfaces, restrained optical depth, cyan-blue atmosphere, and emerald actions. **Classic** is the solid, high-contrast alternative and the required visual treatment for `/games` and every `/games/*` route.

Design and theme are independent. `data-design="classic|liquid-glass"` selects the visual treatment, while `html.dark` selects the light or dark theme. Eligible routes default to Liquid Glass in light theme; a visitor may independently switch design and theme. Game routes always resolve to Classic while retaining their own light/dark behavior.

The system is experience-led on the portfolio and task-led in the games. Portfolio composition can use depth, atmosphere, and authored motion around the work, but the primary action and actual content remain more prominent than decoration. Game controls prioritize readable state, stable geometry, and immediate feedback.

**Key Characteristics:**

- Two registry-driven designs share one component markup model.
- Emerald identifies action, selection, and keyboard focus; semantic status colors identify outcomes and difficulty.
- Geist Sans carries the interface; Geist Mono is reserved for technical values where alignment helps.
- Rounded surfaces, clear borders, and 44px interaction targets provide a consistent touch and desktop vocabulary.
- Motion communicates state or spatial continuity and is reduced when the visitor requests it.

## Colors

Emerald is the only interaction accent. Surface, border, foreground, and atmosphere colors change by design and theme, while action meaning remains stable.

### Primary

- **Emerald action** (`action-light` / `action-dark`): Primary actions, active selections, important links, focus rings, progress, and the strongest current state.
- **Contrast-safe action text** (`action-contrast-light` / `action-contrast-dark`): Text and icons placed on filled emerald controls. Never replace it with neutral foreground text.
- **Hover emerald** (`action-hover-light` / `action-hover-dark`): A slight darkening in light theme and brightening in dark theme for pointer feedback without changing semantic meaning.

### Neutral

- **Classic light and dark surfaces** (`classic-*-light` / `classic-*-dark`): White or obsidian foundations with solid, bounded slate surfaces. This is the simpler, more predictable treatment used by game routes.
- **Liquid Glass light and dark surfaces** (`liquid-*-light` / `liquid-*-dark`): Cool pearl or ink-navy foundations with blue-toned glass, softened contrast, and bounded translucent layers.
- **Muted hierarchy** (`classic-muted-*` / `liquid-muted-*`): Supporting copy, timestamps, metadata, and inactive navigation. It must not be used when the text carries the primary task or action.
- **Semantic status** (`status-*` and `warning-*`): Difficulty, information, success, warning, and danger states with separate light and dark variants. Status colors supplement text and icons; they do not replace the emerald action system.

### Named Rules

**The Semantic Accent Rule.** Emerald means "actionable or selected." Decorative atmosphere may use blue, cyan, neutral gradients, or glass, but it must never become a second action accent.

**The Contrast by Theme Rule.** Each design defines complete light and dark values. Do not reuse a light-theme foreground or accent on a dark surface.

## Typography

**Display and Body Font:** Geist Sans (fallback: `ui-sans-serif, system-ui, sans-serif`)

**Technical Font:** Geist Mono (fallback: `ui-monospace, monospace`)

Geist gives the portfolio a direct, contemporary voice without competing with the work. Mono is functional, not decorative: use it for timers, scores, code-like values, and numeric data whose alignment or technical meaning benefits from fixed-width characters.

### Hierarchy

- **Display** (`typography.display`): Hero names and singular focal headlines. Use balanced wrapping and one display-scale message per view.
- **Headline** (`typography.headline`): Section titles, major card headings, and clear task titles.
- **Body** (`typography.body`): Long-form portfolio copy, project descriptions, questions, and form guidance.
- **Label** (`typography.label`): Buttons, navigation, compact headings, metadata labels, badges, and controls. Labels remain readable at mobile sizes.
- **Mono** (`typography.mono`): Technical values, timers, scores, counters, and code-adjacent diagnostics.

### Named Rules

**The Purposeful Mono Rule.** Do not mix mono into ordinary sentences or use it to imply technical credibility without a data-alignment benefit.

**The Specific Headline Rule.** Labels should name the section, task, result, or decision. Prefer "Choose a Quiz Category" over "Choose Category" and "Colony Defense Field Report" over "Results."

## Layout

Layout uses an 8px-derived rhythm, fluid single-column behavior on mobile, and responsive multi-column grids on larger screens. Common content wrappers range from `max-w-5xl` for compact navigation and focus to `max-w-7xl` for full portfolio sections. The desktop portfolio commonly uses a 12-column grid; dense tools and game states keep controls grouped around their primary object instead of filling a generic column count.

The hero is a full-viewport first section with a generous 1.2:0.8 content split on wide screens and a single-column stack on mobile. Portfolio sections keep related items close and separate independent content groups with `gap-6` to `gap-8`. Cards use internal padding around 20-32px, increasing with their visual weight.

Navigation remains fixed and compact. The desktop navbar is centered at 1024px maximum width; mobile navigation becomes a bounded disclosure below it. Dialogs and popovers preserve the viewport gutters and never depend on fixed page width. Touch targets are at least 44px, including visually smaller icon artwork.

**The Group with Space Rule.** Use spacing and alignment before adding another border or nested container. Add a new surface only when it establishes a real grouping, elevation level, or interaction region.

## Elevation & Depth

Depth is a design capability, not a universal effect.

### Classic

Classic uses solid or nearly solid surfaces, one-pixel semantic borders, and restrained ambient shadows. The navbar receives the strongest standing shadow; cards and controls are flatter. Hover depth is subtle and never introduces shimmer or moving light.

### Liquid Glass

Liquid Glass uses bounded optical layers:

- Functional surfaces use 12-20px backdrop blur when supported.
- A single fine border, soft top-edge highlight, and restrained offset shadow establish separation.
- `design-surface` carries section and card grouping.
- `design-elevated-control` carries controls and compact panels.
- `design-navbar` and `design-dialog` carry the highest functional layers.
- `design-ambient` applies blue-cyan atmosphere only where a section benefits from a spatial field.
- Primary actions may use the `liquid-glass-action` optical edge, but their fill remains near-solid so interaction contrast is not sacrificed.

Glass must not hide the content behind it. Layering is strongest on navigation and dialogs, moderate on controls, and lightest on reading surfaces. Hover changes border strength and depth; it does not add glare, shimmer, or a traveling light source.

### Fallbacks

Opaque light and dark surfaces replace translucent values when `prefers-reduced-transparency: reduce` is active. Backdrop filters are removed in that mode. Browsers without backdrop-filter support retain the base tinted or opaque surface. `prefers-reduced-motion: reduce` removes ornamental loops, spatial transitions, and shimmer-like effects while preserving state changes through color, text, icons, and borders.

**The Readability over Material Rule.** A design effect is invalid if it weakens text contrast, focus visibility, selected state, or interaction recognition.

## Shapes

The interface uses softly rounded geometry rather than sharp dashboard corners:

- **Compact controls** use 8px radii.
- **Buttons, inputs, chips, and nested controls** use 12px radii.
- **Cards and standard panels** use 16px radii.
- **Dialogs, nav shells, and large focal cards** may use 24px radii.
- **Badges, status pills, and hero actions** may use full pills.

Nested radius should respond to padding: inner radius equals outer radius minus the available inset whenever both boundaries are visible. Do not add arbitrary radii between the established 8/12/16/24px steps.

Borders are one pixel and use the active design's semantic border token. Accent borders indicate focus, selection, or a meaningful hover response; they are not the default outline for every panel.

## Components

Shared markup uses semantic Tailwind color utilities and the `design-*` CSS contract. Component code must not branch on a design ID to reproduce the same element with different markup. A future design changes scoped variables and semantic class behavior, not application structure.

### Buttons

Buttons are tactile, compact, and action-oriented.

- **Shape:** 12px for standard actions, full pill for hero-scale or status-adjacent actions.
- **Primary:** Filled emerald with the matching theme-specific contrast foreground. `liquid-glass-action` may add an optical highlight in Liquid Glass.
- **Secondary:** Bounded surface fill, semantic border, and neutral text. It is quieter than the primary action.
- **States:** Hover changes fill, border, or depth within 120-300ms. Press feedback may scale to `0.97-0.98`; focus always uses a visible emerald ring and offset.
- **Touch:** Preserve a 44px minimum target even when the visible icon or label is smaller.
- **Async:** Keep the control footprint stable, show an immediate loading label or icon, disable unsafe repetition, and surface errors as real states.

### Cards and Section Surfaces

Cards are grouped content, not decoration.

- **Contract:** `design-surface`.
- **Padding:** Usually 20-24px; primary focal cards may use 28-32px.
- **Border:** One-pixel semantic border.
- **Depth:** Classic uses a restrained solid/tinted surface. Liquid Glass uses bounded translucent depth with a reading-safe fallback.
- **Motion:** Hover may lift only a few pixels and should change depth with scale when it does. Avoid perpetual card movement.

### Elevated Controls and Controls

Compact navigation actions, appearance controls, status controls, and selectors use `design-elevated-control`. They share 12px radii, semantic fills, visible focus rings, and 44px targets. Switch controls expose state through position plus an accessible label, not color alone.

### Navigation

The navbar is centered, fixed near the viewport top, and visually separated from content with its `design-navbar` surface. Desktop links use a quiet active tint; mobile links expand into a compact `design-dialog` region. Popovers open from the trigger's origin, remain aligned to it, and close by pointer outside, Escape, or navigation.

The appearance control contains independent design and theme switches on eligible routes. The design switch is hidden on game routes. Navigation, menus, and dialogs use `aria-current`, `aria-expanded`, `aria-haspopup`, `aria-controls`, and focus restoration where applicable.

### Dialogs and Popovers

Dialogs and menu panels use `design-dialog`, 24px radii, bounded width, and viewport-safe maximum height. They preserve the visitor's place, give focus to meaningful controls, remain keyboard-dismissible, and never trap essential status behind hover. Liquid Glass dialogs use the strongest optical separation; Classic dialogs use a solid elevated panel.

### Floating Visitor Action

The portfolio visitor action remains in the lower-right safe area below navigation and dialog stacking levels. It is a single compact action with a stable width, tabular count, explicit loading/error/completion copy, a live status announcement, and a 44px minimum target. It does not add a competing floating action or decorative color.

### Portfolio First-Load Transition

The portfolio homepage shows a restrained brand welcome transition on every visit and refresh. It uses the existing logo mark and owner name on the active design and theme surface, a truthful "Loading portfolio" label, and a bounded indeterminate emerald line rather than a percentage or invented loading stages. It waits for page readiness with a 2.5-second minimum reveal, exits within the 300-500ms authored-motion budget, isolates the underlying page from focus, and has a five-second non-blocking failsafe. Reduced motion bypasses the transition.

### Game Interfaces

Game routes always resolve through `isGameRoute()` to Classic. The design toggle and design persistence path are disabled there; the independent theme axis is not forced by design routing, although a particular full-screen game may hide the shared navbar and its toggle. Timers, objectives, scores, options, current threat, cost, and completion feedback stay readable without color alone. Frequent state updates should not be animated merely because a number changed.

### Motion

Use the timings and implementation rules in `UI_ANIMATION_GUIDELINES.md`. Routine feedback lasts roughly 120-300ms, press feedback 80-150ms, and authored focal movement no longer than 300-500ms. Use transform and opacity for movement, preserve layout slots, make popovers origin-aware, and avoid repeated or queued keyboard animation. A first-load transition must never become artificial latency. `MotionConfig` and project CSS both honor reduced-motion preferences.

### Design Registry and Routing

`src/lib/designSystem.ts` owns `DESIGN_IDS`, `DesignId`, `DESIGN_REGISTRY`, `DEFAULT_DESIGN`, persistence keys, and `isGameRoute()`. `DesignProvider` writes `html[data-design]`; the inline initializer in `src/app/layout.tsx` resolves the same state before hydration.

For non-game routes, precedence is:

1. A valid `?design=<id>` URL value.
2. A valid `design-preference` local-storage value.
3. `DEFAULT_DESIGN` (`liquid-glass`).

Selecting a design updates the DOM attribute and local storage. To keep navigation stable, the selector does not add URL state; if the current URL supplied a design override, selection removes only that parameter with a synchronous history replacement while preserving the pathname, hash, other query parameters, and history state. `/games` and `/games/*` override all of the above with `classic`. Any future route exclusion must update both the centralized route check and the pre-hydration initializer.

Each registered design must define complete light and dark variables and the shared `design-surface`, `design-elevated-control`, `design-navbar`, `design-dialog`, and `design-ambient` contracts. Tailwind owns layout and composition; design CSS owns design meaning.

## Do's and Don'ts

### Do:

- **Do** use `src/lib/designSystem.ts`, `DesignProvider`, semantic Tailwind colors, and shared `design-*` classes as the source of truth.
- **Do** preserve a real light and dark variant for every registered design.
- **Do** keep one primary action visually dominant and place it near the information or result it completes.
- **Do** show loading, success, error, disabled, selected, and completed states with text, icon, border, or position as well as color.
- **Do** test portfolio routes in both Classic and Liquid Glass, and test all game routes in forced Classic, at desktop and mobile widths.
- **Do** preserve reduced-motion and reduced-transparency behavior for any new surface effect.
- **Do** use tabular numerals for changing timers, scores, counters, leaderboards, and other aligned values.

### Don't:

- **Don't** impose one Creative North Star or metaphor across both implemented designs; document the actual shared contracts and the evidence-backed differences instead.
- **Don't** branch component markup on a design name when variables and semantic classes can express the difference.
- **Don't** let glass, glow, gradients, noise, or ambient color reduce foreground contrast or obscure control boundaries.
- **Don't** introduce blue, cyan, purple, amber, or red as competing interaction accents. Reserve blue/cyan for atmosphere and semantic colors for status.
- **Don't** animate routine timer ticks, live counters, rapid selections, or frequent data refreshes without useful state meaning.
- **Don't** place a design toggle on a game route or allow game-route persistence to overwrite the portfolio design preference.
