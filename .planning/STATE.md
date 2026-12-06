# State

## Don't re-break
- B003: Last turn's 2nd action stays locked for the whole next turn: it can't be your 1st pick or your 2nd.

## ▶ RESUME HERE (2026-12-06)
- Design, done by hand (the bmuz MCP isn't connected): Muzzy wants the loose core loop proved before any flow/polish sketch.
- Sketch: .planning/research/sketches/C01-core-loop.html (art from Drive SiriusSmugglers/V4 + /Tokens + /Traps, in assets/core/).
- Muzzy's 12 notes on v1 (2026-12-06), being built into v2:
  1. Cards turned like the Planet names (top outward), sitting in the board's card slots and overlapping the Planets. 2. V4 board with the slots.
  3. The real Space Force token shape. 4. No made-up Hypergate lines. 5. You can't start on Atmo.
  6. You start on a Planet of your colour: the colours cycle green/purple/blue/orange from Atmo (my reading: blue = Cros, Glaz, Kyns).
  7. Every option shows on the board at once: action colours, an icon badge on each Planet, click → ghost Space Force + Evidence preview + boost choices, then Reset / Confirm.
  8. Booster count clearly visible. 9. Start with 2 Traps + 1 Contraband. 10. ANSWERED: keep recover-on-landing (GDD 2026-12-06). 11. Hypergate + 1 Booster = Space Force takes the opposite gate. 12. Contract win in any card order (already in).
- v2 built (b63c862). Muzzy's 8 play notes on v2 (2026-12-06), built into v3:
  1. A Trap you place always goes face down (no face-up choice). 2. LATER, no action now: the UI/UX gets reworked after the core loop is proved (e.g. Confirm sits far from where you acted).
  3+4. Board art was the 2022 V4 board (no arcs). Now the 2023 Board.png from Drive (sits next to the Hypergate token PNGs, 2023-06-02): each gate circle has a solid orange arc and a dashed pink arc. Gate tokens sit exactly between Planets (r 20.9%, -75°+30°·g), size 5.6%.
  5. The 2 Hypergates you may take are ringed violet and clickable (Planets still clickable). 6. He loves the deal animation: keep it.
  7. Card back cropped to a slim white border; cards 5% smaller (cardScale 0.95). 8. The Space Force's destination Planet gets a red ring OUTSIDE your rings (Shuttle and Hypergate); its gate stays red.
  Also built: revealing a face-down Contract you can't complete = back face up + Evidence back + 1 Booster + action board clears (GDD 2026-12-06).
- v3 played by Muzzy 2026-12-06: CORE LOOP CONFIRMED ("feels great"). The UI is "off pretty bad": next is the turn UI/UX (GDD Ideas for Later).
- 2026-12-06 · Paused here to fix BMUZ first (framework ROADMAP F241 merge, F242, F243; framework STATE RESUME HERE). When Sirius resumes: the Design gap walk (read the whole GDD; Part 1 is SETTLED: PC browser first, you vs the computer on one computer then online, the slice = 2 players vs a simple stand-in bot with Inside Man, Framed, Chartered Ship + Traps). Gaps to walk first: rules (tie for least Evidence, Blackmail exchange, High Alert direction, Trap effects), and the CONFLICT rules vs art: rules list Framed + Stolen Stash, the V4 card art has Deal Gone Wrong + Hidden Stash (the slice names Framed). Stale Open Questions to close: Platform/online/hidden-hand/smallest version/vs computer (answered in Part 1 §5-6), Contract symbols (read off the art in C01), Planet names + Hypergate links (board art; links random at setup). S01-S04 are covered by C01 (Muzzy to confirm retiring them).
- Arcs ANSWERED: solid yellow = left gate, dotted pink = right, facing the sun from your Planet. Sketch labels fixed (only the labels were mirrored; who goes where was already right).
