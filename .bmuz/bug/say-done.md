**Fixed: B003 · S02 Action picker locks the wrong action · P1 — a feature doesn't work**
· Cause: In the S02 sketch (.planning/research/sketches/S02-action-picker.html), isLocked() only locks last turn's 2nd action while the 1st pick is still empty (`S.first === null && id === S.locked`). A code comment shows the helper read the rule wrong ('locked for your 1st pick only'), so once you've made your 1st pick, the locked action can be picked 2nd.
· Guarded by: tests/b003-action-picker-lock.test.mjs, which fails if the bug ever comes back.
· Committed: "Fix B003: S02 Action picker locks the wrong action"
Check it yourself, then say "bmuz bug verified B003".
Back to Design · 1 of 10 · Sketches, Round 1.
