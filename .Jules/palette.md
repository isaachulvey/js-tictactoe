## 2025-05-15 - Improving Game Accessibility

**Learning:** Adding keyboard support and ARIA labels to a grid-based game significantly improves the experience for users relying on screen readers or keyboard-only navigation. Visual focus indicators are crucial for orientation on the board.

**Action:** Always ensure interactive grid elements have `role="button"`, `tabindex="0"`, and dynamic `aria-label` updates. Use `:focus-visible` to provide clear visual feedback without cluttering the UI for mouse users.
