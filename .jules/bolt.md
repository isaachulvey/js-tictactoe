## 2026-05-23 - Optimized Win Detection logic
**Learning:** Initial win detection logic in `logic.js` was performing redundant Map lookups and array creations on every move. For a simple game like Tic-Tac-Toe, `checkWinner` is the hottest path.
**Action:** Optimized `checkWinner` by:
1. Moving `WINNING_COMBINATIONS` to a module-level constant to avoid array re-allocation on every call.
2. Adding an early return for `moves < 5`, as no player can win before their 3rd move (total 5 moves).
3. Caching the first element of each combination lookup and verifying it's a player mark ('X' or 'O') before checking the rest. This avoids unnecessary lookups and comparisons with the board's initial placeholder values ('a'-'i').
**Impact:** Benchmark shows a speedup from ~234ms to ~8ms for 1,000,000 iterations (~29x improvement).
