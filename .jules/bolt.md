# Bolt's Journal - Critical Learnings

## 2026-05-29 - Early game win detection optimization
**Learning:** In Tic Tac Toe, a win is impossible before 5 moves (3 by first player, 2 by second). Checking combinations early is a waste of CPU cycles. Additionally, caching the first board lookup in a combination can short-circuit the rest of the checks if the cell is not marked by a player.
**Action:** Implement move-count based early returns and lookup caching in `checkWinner`.
