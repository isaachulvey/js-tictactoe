## 2025-05-14 - [checkWinner Optimization]
**Learning:** Significant performance gains can be achieved in Tic Tac Toe win detection by implementing move-count based early returns and caching Map lookups. Caching the first element of a winning combination and verifying it is a player mark ('X' or 'O') before checking the rest of the combination short-circuits redundant logic.
**Action:** Always check if a game state allows for a win before executing complex win-detection algorithms.
