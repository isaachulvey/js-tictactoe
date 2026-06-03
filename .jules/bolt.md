## 2025-05-15 - Tic Tac Toe Win Detection Optimization
**Learning:** In highly repetitive game logic like win detection, simple state-based early returns (e.g., `moves < 5`) and moving static data structures to the module level provide massive speedups (up to 31x) with minimal complexity.
**Action:** Prioritize early returns based on game rules and static data hoisting in core logic loops.
