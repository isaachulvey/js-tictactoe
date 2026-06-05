## 2025-05-15 - Win Detection Optimization
**Learning:** Significant performance gains can be achieved in TicTacToe by leveraging mathematical constraints (e.g., win impossible before move 5) and short-circuiting logic based on cell occupancy. Constant hoisting for static data like `WINNING_COMBINATIONS` also reduces garbage collection pressure by avoiding repeated allocations.
**Action:** Always check for early return opportunities based on state invariants (like move count) in frequently called game logic functions.
