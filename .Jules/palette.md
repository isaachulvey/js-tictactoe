## 2025-05-15 - Accessibility for Grid-based Games
**Learning:** Converting a static grid (like `section` elements) into an interactive game board requires a combination of ARIA roles (`role="button"`, `role="region"`), keyboard event listeners (handling 'Enter' and 'Space'), and clear focus indicators (`:focus-visible`) to ensure a comparable experience for keyboard and screen reader users.
**Action:** Always include keyboard listeners and ARIA labels when making non-button elements interactive.
