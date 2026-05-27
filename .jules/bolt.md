## 2025-05-15 - Optimizing Win Detection
**Learning:** Initial win detection logic was re-allocating the winning combinations array on every call and performing redundant Map lookups even when a win was mathematically impossible (moves < 5).
**Action:** Move static constants to module scope, implement early returns based on game state (move count), and cache repeated lookups within loops.
