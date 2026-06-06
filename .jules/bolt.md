# Bolt's Journal - Critical Learnings Only

## 2025-05-15 - Optimizing Tic Tac Toe Win Detection
**Learning:** Significant performance gains can be achieved by moving static data (winning combinations) out of the hot path and adding early returns based on game state (e.g., minimum moves required for a win). In this case, `checkWinner` was being called on every move, and early game checks were redundant until at least 5 moves were made.
**Action:** Always check for "impossible state" early returns in frequently called logic. Move static arrays/objects outside of functions to avoid repeated allocation and garbage collection pressure.
