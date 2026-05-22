## 2025-05-15 - Keyboard Accessibility and Interactive States
**Learning:** Using semantic roles (role="grid", role="button") and tabindex="0" on non-interactive elements like `section` is crucial for making a custom game board accessible to screen readers and keyboard users. Providing a clear `:focus-visible` outline is also essential for visual orientation during navigation.
**Action:** Always ensure custom UI components that represent interactive elements are properly annotated with ARIA roles and included in the tab order.
