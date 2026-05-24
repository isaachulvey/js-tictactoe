## 2025-05-15 - Optimizing Tic Tac Toe win detection
**Learning:** Significant speedups can be achieved in simple game logic by:
1. Hoisting constants out of hot loops to avoid repeated allocation.
2. Adding early returns based on game state (e.g., minimum moves required for a win).
3. Short-circuiting redundant Map/Object lookups by verifying the first element before checking the rest.
**Action:** Always check for early return opportunities in core game loops and ensure constants are truly constant (hoisted).
