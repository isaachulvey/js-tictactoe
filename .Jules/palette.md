## 2025-05-15 - [Accessible Board Interaction]
**Learning:** Converting static layout elements (like `section` or `div`) into interactive game components requires not just ARIA roles and labels, but also manual keyboard event handling (Enter/Space) and visible focus indicators to provide a complete and intuitive experience for non-mouse users.
**Action:** When implementing grid-based or custom interactive components, always pair `role="button"` and `tabindex="0"` with both click and keydown listeners, and ensure `:focus-visible` styles are distinct from hover states.
