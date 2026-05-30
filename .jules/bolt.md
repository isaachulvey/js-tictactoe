## 2025-05-30 - Tic Tac Toe Win Detection Optimization
**Learning:** In a small, high-frequency function like `checkWinner` (which runs after every move), early returns based on move count and caching Map lookups provide significant performance gains.
**Action:** Always look for logical constraints (like the minimum number of moves to win) to short-circuit expensive loops. Caching repetitive lookups inside hot loops is a standard win.
