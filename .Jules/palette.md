## 2025-05-27 - Semantic Board Implementation
**Learning:** For grid-based games like Tic Tac Toe, individual cells must be explicitly identified as interactive (e.g., `role="button"`) and provide dynamic state updates (e.g., `aria-label="Cell 1, X"`) to ensure screen reader users can comprehend the board state.
**Action:** Always include ARIA labels that describe both the position and the current content of game cells.

## 2025-05-27 - Keyboard Navigation for Custom UI
**Learning:** Simply adding `tabindex="0"` is insufficient for accessibility; explicit `keydown` listeners for 'Enter' and 'Space' are required to mirror standard button behavior on non-button elements.
**Action:** When making custom elements interactive, always pair `tabindex` with keyboard event handlers to support universal input.
