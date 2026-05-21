## 2025-05-15 - [Accessible Game Board]
**Learning:** Using semantic `<button>` elements for game cells combined with dynamic `aria-label` updates significantly improves accessibility for screen reader and keyboard users compared to generic `<div>` or `<section>` tags.
**Action:** Always prefer interactive HTML elements (like `button`) for clickable components and ensure their state (e.g., "marked with X", "disabled") is reflected in ARIA attributes.
