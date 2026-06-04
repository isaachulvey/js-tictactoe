# Palette Journal - UX & Accessibility Learnings

## 2025-05-15 - [Initial Setup: Tic Tac Toe Accessibility Patterns]
**Learning:** Converting static layout elements (like `section`) into interactive components requires `role="button"`, `tabindex="0"`, `keydown` listeners (Enter/Space), and distinct `:focus-visible` styles to ensure a complete non-mouse experience. Screen readers need `aria-live` for game status updates and dynamic `aria-label` updates on cells to track the board state.
**Action:** Always implement the "Interactive Quad" (role, tabindex, keydown, focus-styles) when making non-button elements clickable.
