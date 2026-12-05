# Sirius Smugglers — Bugs
Open: 2 (P0 0 · P1 1 · P2 1 · P3 0)

## Open
### B001 · P2 · open · found 2026-11-14 in Define · 7 of 8 · Scope, First Pass
<!-- bmuz bug:b001 · e84a617c -->
Effort vs impact chart is only a table
Steps: 1. Define, Scope First Pass: sort ideas into Must/Should/Could/Won't 2. Engine says 'Here's the effort vs impact chart, on your project page now' 3. Open the project page, Scope chapter · Expected: A visual 2x2 effort vs impact chart (quick wins / big projects / fill-ins / avoid), with each idea placed and tagged Must/Should/Could/Won't, shown on the project page and pointed to in the chat · Actual: No chart is drawn: the project page only has the markdown table in the Scope chapter, and the chat line says 'here's the chart' without showing anything · How often: every time
<!-- /bmuz bug:b001 -->

### B002 · P1 · open · found 2026-11-14 in Define · 8 of 8 · Concept Lock
<!-- bmuz bug:b002 · 61ef42bc -->
Concept lock gate ignores "lock it"
Steps: 1. Finish Define step 7 (Scope, First Pass) 2. Engine shows the Concept Lock card, with no question box and no instruction for the creative 3. Creative types "lock it" · Expected: The card ends with a clear 'your move' (a box: Lock it / Change something), and answering it locks the concept and starts Design · Actual: The card has no action for the creative. After "lock it" the status bar still says "Define · 8 of 8 · Concept Lock · waiting for you", and every tool is refused with "waiting at gate lock for the creative" · How often: every time
<!-- /bmuz bug:b002 -->

## Fixed (newest first)
### B003 · P1 · fixed 2026-12-05 · found 2026-12-05 in Design · 1 of 10 · Sketches, Round 1 · fixed in 8b8a686 · Guarded by: tests/b003-action-picker-lock.test.mjs
<!-- bmuz bug:b003 · 0ae14c1a -->
S02 Action picker locks the wrong action
Steps: 1. Open the S02 Action picker sketch 2. Turn 1: pick two actions, e.g. A then B 3. Go on to turn 2 and see which action is locked · Expected: On the next turn, the second action picked last turn (B) is locked, so you can only pick A or C. · Actual: The sketch's pick-and-lock order doesn't follow that rule. In the creative's words: "the 'flow' of selection is incorrect. If I select A and B this round, then next round I can only select A or C. the second action is locked during the next round." Because of this they couldn't test the knobs. · How often: every time
Cause: In the S02 sketch (.planning/research/sketches/S02-action-picker.html), isLocked() only locks last turn's 2nd action while the 1st pick is still empty (`S.first === null && id === S.locked`). A code comment shows the helper read the rule wrong ('locked for your 1st pick only'), so once you've made your 1st pick, the locked action can be picked 2nd.
Don't re-break: Last turn's 2nd action stays locked for the whole next turn: it can't be your 1st pick or your 2nd.
<!-- /bmuz bug:b003 -->
