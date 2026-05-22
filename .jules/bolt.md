## 2026-05-22 - Optimizing Tic Tac Toe win detection
**Learning:** Significant performance gains in win detection can be achieved by:
1. Short-circuiting evaluation with a move-count check (winner impossible < 5 moves).
2. Avoiding constant re-allocation of static data by moving it to module scope.
3. Caching the first lookup of a combination and verifying it is a player mark ('X' or 'O') to short-circuit redundant logic.
**Action:** Always check for early return opportunities based on game state (like move counts) and minimize redundant DOM or Map lookups in hot paths.
