## 2025-05-15 - Enhancing Keyboard Accessibility for Custom Board Components
**Learning:** Converting static layout elements (like `section`) into interactive components requires `role="button"`, `tabindex="0"`, `keydown` listeners (Enter/Space), and distinct `:focus-visible` styles to ensure a complete non-mouse experience.
**Action:** Always include these four pillars when building custom interactive elements.
