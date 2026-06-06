## 2025-05-15 - Improving Accessibility and Keyboard Navigation

**Learning:** Converting static layout elements (like `section`) into interactive components requires a multi-faceted approach: `role="button"`, `tabindex="0"`, `keydown` listeners (Enter/Space), and distinct `:focus-visible` styles. Providing a consistent experience for non-mouse users is crucial for modern web applications.

**Action:** Always check if interactive-looking elements are accessible via keyboard and have appropriate ARIA roles/labels from the start.
