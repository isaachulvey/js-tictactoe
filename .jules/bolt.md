# Bolt's Performance Journal

## 2025-05-14 - Optimized Win Detection with Early Return
**Learning:** In a 3x3 grid, a win is mathematically impossible until the 5th move (3 for X, 2 for O). Adding an early return based on move count significantly reduces unnecessary logic execution in the early game. Additionally, hoisting static arrays to module scope and caching Map lookups provides measurable micro-speedups even in small datasets.
**Action:** Always check for mathematical/logical lower bounds before entering expensive loops or computation blocks.
