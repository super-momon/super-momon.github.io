# UI/UX Reference

## Purpose

Use this reference to keep interface decisions consistent across the portfolio and game experiences. It defines common UI/UX terms in practical project language so they can be applied during design, implementation, review, and content work.

This document complements:

- [DESIGN.md](DESIGN.md) for visual tokens, components, themes, and responsive contracts.
- [UI_DESIGN_LAWS.md](UI_DESIGN_LAWS.md) for perceptual and behavioral principles.
- [UI_DESIGN_CRITERIA.md](UI_DESIGN_CRITERIA.md) for concrete interface review criteria.
- [UI_ANIMATION_GUIDELINES.md](UI_ANIMATION_GUIDELINES.md) for motion behavior and accessibility.
- [PRODUCT.md](PRODUCT.md) for audiences, goals, and product principles.

---

## Open Graph

Open Graph metadata controls how a page is represented when its URL is shared in social, messaging, and preview surfaces.

**Apply it by**

- Giving each indexable route a clear title, concise description, canonical URL, and representative preview image.
- Keeping the image focused on the actual page subject rather than decorative brand art alone.
- Using a stable preview composition with important text and imagery inside a safe central area.
- Testing the title and description at realistic truncation lengths.
- Ensuring the preview communicates the same audience, purpose, and product as the page it opens.

**Avoid**

- Reusing a generic preview for pages with meaningfully different content.
- Placing critical information in small text or near the edges of the image.
- Claiming metrics, availability, or outcomes that the live page cannot support.

**Project application:** Portfolio, quiz, and game routes should publish honest Next.js metadata and route-specific Open Graph assets when their content is distinct enough to require a separate preview.

## Gaze Cueing

Gaze cueing uses the direction of a face, eyes, gesture, illustration, or visual path to guide attention toward relevant content or an action.

**Apply it by**

- Pointing human or character imagery toward the headline, primary content, or primary action.
- Using a gaze direction only when it reinforces the existing visual hierarchy.
- Combining the cue with readable labels and layout structure rather than relying on it alone.
- Checking the cropped image at mobile widths so the directional relationship is not lost.

**Avoid**

- Directing attention toward decoration, unrelated content, or away from the main task.
- Making the cue feel manipulative or forcing a user to search for the intended target.
- Using an image's implied gaze as a substitute for contrast, focus states, or clear copy.

## Microcopy

Microcopy is the short interface text that explains actions, states, choices, errors, and recovery: labels, helper text, placeholders, empty states, confirmations, and status messages.

**Apply it by**

- Naming the action and outcome clearly: "Start Quiz," "Submit Score," or "Try Again."
- Explaining the current state, what happened, and the next useful step.
- Keeping error copy specific and recoverable.
- Writing empty, loading, success, and disabled states as real product states rather than generic messages.
- Matching the project's concise, professional voice.

**Avoid**

- Vague labels such as "Continue," "Submit," or "Something went wrong" when the object or recovery is unclear.
- Blaming the user, exposing internal implementation terms, or pretending an operation succeeded.
- Adding explanatory copy that merely repeats a clear heading or control.

**Review question:** If the message stood alone, would the user know the state and the best next action?

## Optical Center

The optical center is the point where an object appears visually balanced, which may differ from its mathematically measured center.

**Apply it by**

- Aligning icons, avatars, illustrations, and text by visual mass rather than bounding boxes alone.
- Adjusting asymmetric artwork slightly inside circular or rounded controls.
- Preserving the underlying grid while making small visual corrections for letters, arrows, play symbols, or logos.
- Reviewing the result in the actual theme, size, and browser rendering.

**Avoid**

- Moving an entire layout off-grid to correct one uneven object.
- Using arbitrary offsets when an accessible wrapper, baseline, or container alignment solves the issue.
- Applying the same mechanical correction to artwork with different weight or shape.

## Affordance

An affordance is a visual or semantic cue that communicates what a user can do and how an element behaves.

**Apply it by**

- Making buttons, links, inputs, switches, dialogs, and draggable elements recognizable before interaction.
- Pairing appearance with semantic HTML, accessible names, and visible focus states.
- Giving hover, active, selected, loading, and disabled states a consistent response.
- Keeping a 44px minimum interactive target even when the visible icon is smaller.
- Placing an action close to the content or result it affects.

**Avoid**

- Relying on cursor changes, color alone, or hidden hover behavior to reveal an essential action.
- Styling static text or decorative surfaces like controls.
- Giving a surface a draggable, clickable, or selected appearance when that behavior is unavailable.

**Project application:** The emerald interaction accent, shared `design-elevated-control` contract, and native control semantics should work together to make behavior legible in every design and theme.

## Front-loading

Front-loading places the information needed to understand or begin a task before secondary explanation or detail.

**Apply it by**

- Putting the page purpose, current task, primary value, or critical state near the top of the reading order.
- Leading labels and messages with the most consequential word or outcome.
- Keeping the first action usable on mobile before optional decoration or supporting material.
- Showing current quiz, game, loading, or error state before historical detail.
- Exposing advanced controls progressively after the main path is clear.

**Avoid**

- Burying the primary action beneath long introductions, navigation, or decorative hero content.
- Removing necessary context, safeguards, or error recovery in pursuit of brevity.
- Front-loading unrelated promotional content at the expense of the user's immediate goal.

## BlurHash

BlurHash is a compact encoded color representation that renders as a blurred placeholder while an image loads. It establishes the image's general color and composition without shipping a full placeholder image.

**Apply it by**

- Using it for image-heavy experiences where a meaningful dominant-color placeholder improves perceived loading.
- Reserving the final image's dimensions or aspect ratio before loading so the placeholder cannot move surrounding content.
- Keeping the final image's `alt` text, focal point, and responsive dimensions independent from the placeholder.
- Replacing the placeholder with the decoded image as soon as the real asset is ready.
- Generating and storing the hash with the asset rather than inventing a value in the interface.

**Avoid**

- Treating BlurHash as a substitute for proper image dimensions, `srcset`, compression, accessibility, or a real asset.
- Adding hashes to small or fast local images when a semantic background color or normal reserved slot is enough.
- Keeping the blurred result visible after a successful image load or after an unrecovered image error.

## Layout Shift

Layout shift is unexpected movement of visible content as a page loads, updates, or responds to new data. Cumulative Layout Shift (CLS) measures the visual instability users experience.

**Apply it by**

- Reserving dimensions for images, media, charts, dialogs, and asynchronously loaded sections.
- Keeping loading, loaded, success, and error content in stable slots.
- Setting explicit media sizes, `aspect-ratio`, and minimum heights where content is intentionally asynchronous.
- Loading fonts and dynamic text without changing established line boxes or control widths.
- Using fixed or tabular numeric regions for timers, counters, and scores.
- Testing shifts on mobile, slow connections, and at browser zoom levels.

**Avoid**

- Inserting banners, images, badges, or status rows above existing content without reserving space.
- Swapping icons or values into containers whose width or height changes.
- Animating layout properties when transform, opacity, or a fixed slot can preserve continuity.
- Mistaking a smooth animation for an intentional layout change when the movement interrupts the user.

**Project target:** Keep CLS at or below `0.1` for a stable experience, while also reviewing actual interactions because an aggregate metric can hide a disruptive local shift.

## Semantic Tokens

Semantic tokens name visual decisions by their role or meaning rather than by a raw value. They allow components to keep the same markup while colors, surfaces, and states vary by theme or design.

**Apply it by**

- Using existing semantic colors and shared `design-*` contracts in components.
- Naming tokens for purpose, such as action, foreground, muted, border, surface, warning, or status.
- Defining primitive color values in the design CSS and exposing semantic roles to component code.
- Giving every registered design complete light and dark semantic values.
- Adding a token only when it represents a repeated, documented meaning.

**Avoid**

- Hardcoding design-specific hex, RGB, or translucent values in components.
- Naming tokens after their appearance, such as "bright-green," if the value can change independently of its purpose.
- Creating aliases that duplicate a meaning or allow the same state to render inconsistently.
- Using a status color as a second action accent.

**Project application:** Components should consume the semantic Tailwind color utilities and `design-surface`, `design-elevated-control`, `design-navbar`, `design-dialog`, and `design-ambient` contracts. Design CSS owns the underlying values.

---

## Interface Review Checklist

Before completing a UI/UX change, confirm:

- [ ] Share previews are route-appropriate, accurate, and readable.
- [ ] Imagery and gaze direction support the intended content hierarchy.
- [ ] Labels and state messages state the action, outcome, and recovery clearly.
- [ ] Icons and artwork look optically centered at their rendered size.
- [ ] Interactive elements have recognizable affordances and non-hover equivalents.
- [ ] The essential goal and primary action appear before secondary detail.
- [ ] Image placeholders reserve space and never replace real image semantics or errors.
- [ ] Loading and dynamic updates do not shift visible content unexpectedly.
- [ ] Components consume semantic tokens rather than ad hoc visual values.
