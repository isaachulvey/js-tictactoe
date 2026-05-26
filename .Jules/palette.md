## 2025-05-14 - Soft Reset vs Page Reload
**Learning:** Using `window.location.reload()` for game resets is a performance bottleneck and can disrupt screen readers. A "soft reset" that manually clears the UI and state provides a smoother experience and allows for precise control over ARIA attribute updates.
**Action:** Favor manual state and UI clearing for game resets to maintain accessibility state and improve perceived performance.
