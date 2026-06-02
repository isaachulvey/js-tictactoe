## 2025-05-15 - Optimizing Tic Tac Toe win detection

**Learning:** Caching the first lookup of a combination and checking if it's a player mark ('X' or 'O') allows us to short-circuit the comparison logic. Also, using move count to skip win checks before move 5 provides a major boost in the early game.

**Action:** Always check if a win is even possible (e.g. minimum moves) before running expensive detection logic. Cache repetitive lookups in loops.
