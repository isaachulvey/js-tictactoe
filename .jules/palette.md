## 2025-05-15 - Improving board accessibility and interactive feedback

**Learning:** Converting static layout elements (like `section`) into interactive components requires more than just a click listener. To ensure a complete non-mouse experience, it's essential to provide:
1. `role="button"` and `tabindex="0"` for keyboard focus and screen reader identification.
2. `keydown` listeners specifically for 'Enter' and 'Space' keys.
3. Distinct `:focus-visible` styles that don't overlap with existing borders (using `outline-offset: -3px`).
4. Dynamic `aria-label` updates to provide context for screen readers when the state of an interactive element changes (e.g., from "empty" to "X").

**Action:** Always include this "Accessibility Trio" (Semantics, Keyboard, Feedback) when making custom UI elements interactive. Ensure that any state changes (like turns or game end) are announced using `aria-live` regions.
