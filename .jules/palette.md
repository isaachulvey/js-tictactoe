## 2025-05-15 - Improving Keyboard Accessibility for Custom Grid Components
**Learning:** When using non-semantic elements like `section` for interactive grid cells, simply adding `tabindex="0"` is not enough. You must also add `role="button"`, `aria-label`, and explicit `keydown` listeners for 'Enter' and 'Space' to ensure they behave like buttons for all users.
**Action:** Always pair `tabindex="0"` on non-semantic interactive elements with appropriate ARIA roles and keyboard event handlers.
