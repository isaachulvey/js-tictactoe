## 2025-05-14 - Syncing ARIA Labels with State Resets
**Learning:** When adding dynamic accessibility attributes like `aria-label` to reflect UI state, it's critical to ensure they are properly reset when the application state is cleared. Failing to do so can leave stale, misleading information for screen reader users even after a "Reset" action.
**Action:** Always include ARIA attribute cleanup in the application's reset or initialization logic.
