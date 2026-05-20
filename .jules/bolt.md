## 2025-05-15 - Win Detection Optimization
**Learning:** Recreating constant arrays like `winningCombinations` inside a frequently called function like `checkWinner` causes unnecessary allocations. Additionally, `Map.get` calls can be minimized by caching the first element of a combination and checking its validity ('X' or 'O') before performing further lookups. Early returns based on move count (`this.moves < 5`) can also skip entirely win detection in the early game.
**Action:** Move constants to module level, implement early returns, and cache initial lookups in loops.
