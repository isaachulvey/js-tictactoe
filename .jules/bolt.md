## 2025-05-14 - Optimized Win Detection logic
**Learning:** Checking for winners in Tic-Tac-Toe is mathematically impossible before the 5th move. Adding an early return based on the move counter avoids unnecessary iterations in the early game. Additionally, hoisting the winning combinations to a module-level constant and short-circuiting the loop by verifying the first cell's mark ('X' or 'O') reduces redundant Map lookups.
**Action:** Use early returns based on game state (like move count) and cache lookups in loops to avoid redundant work.
