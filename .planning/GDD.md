# Sirius Smugglers — Game Design Document

The one design document for this game: 14 chapters, each marked empty, loose, chosen, worked out or built. BMUZ writes between its marks (<!-- bmuz … -->); anything you write outside them is yours and is always kept, and if you change BMUZ's text, your version is kept too.

## Part 1 · The concept (one page)

### 1 · The Feelings
*the one or two feelings that are this game · how we'll know a player feels them · what it deliberately won't have*

Level: chosen
<!-- bmuz 1 · 36d29dcc -->
**The feeling:** the challenge of outthinking everyone ("think 2-4 turns ahead") — challenge: planning moves that also steer the Space Force; and the drama of a cat-and-mouse chase — drama: steering the Space Force onto a rival instead of you
**We'll know when:** players pause to count where the Space Force will land before they move, and the table groans or laughs when it lands on someone else's Evidence
**Not this game:** a hidden traitor; the Undercover Agent mode is abandoned
<!-- /bmuz 1 -->

### 2 · The 3 Pillars
*three rules that settle arguments*

Level: chosen
<!-- bmuz 2 · 3fcf5d83 -->
- **Fast & Simple**: 2 of 3 actions a turn, one contract wins, done in 15-35 minutes. When we argue about adding a rule or step, it says keep turns short and the rules light.
- **Steer the Heat**: every Shuttle and Hypergate also moves the Space Force, so each move is a chance to point it at a rival. When we argue about movement or the Space Force, it says the player must always be able to see and plan where it goes.
- **Hidden Deals**: secret hands and face-down cards on the Planets; peeking, swapping and bluffing about what's where. When we argue about what to show on screen, it says keep each player's cards and the Planet cards hidden unless a rule reveals them.
<!-- /bmuz 2 -->

### 3 · The Pitch
*the game in 3–5 lines written to "you" · one line · the familiar part and the new part*

Level: chosen
<!-- bmuz 3 · 1d98f558 -->
You're a smuggler new to the Sirius system, out to make your name with one big score.
You hop between 12 Planets by Shuttle and Hypergate, bartering for the right Contraband.
Every trade leaves Evidence behind, and the Space Force follows every move you make.
So you lead them onto your rivals' trail instead of yours.
Fill one Contract and you win, or be the cleanest smuggler left when someone else gets caught.
**One line:** Race rival smugglers to fill one secret contract while you steer the Space Force onto their trail
<!-- /bmuz 3 -->

### 4 · The Core Loop
*what you do over and over, in plain words*

Level: worked out
<!-- bmuz 4 · d9d353cd -->
**You pick 2 of your 3 actions to move and barter, then the Space Force follows your move, so you can gather the right Contraband for a Contract while the heat lands on someone else**
- **Most often:** Barter
- **Each step:** the Space Force and your locked action are in the way; you Shuttle, Hypergate or Barter; you get a new card (or the Contract), and the Space Force moves toward or away from rivals' Evidence
- **The Flow:** 28 steps, in the rulebook, as modules strung together by what you do: THE TURN: choose a 1st action (not locked) → do its module → the Space Force follows a Shuttle or Hypergate → choose a 2nd action → do it, the Space Force follows → the 2nd action is locked next turn; always exactly 2 actions. A.1/A.2 Shuttle (gain 1 Booster, or spend Boosters to go further and gain none). B.1/B.2 Hypergate (the Space Force takes the same-side gate, or the opposite one if you spend a Booster). Any move collects your Evidence on Planets you land on or pass. C Barter: place Evidence, then C.1 face-down Contract (face up, Evidence back, +1 Booster, board clears) · C.2 face-up Contract with its 3 symbols = WIN · C.3 face-up Contract without = nothing · C.4 Trap (hits you, replaced) · C.5 Contraband to hand, then place a hand card face down / face up (its ability) / a Trap always face down. SF Space Force: 1 toward you after a Shuttle (none straight across the sun), mirrors your gate after a Hypergate, collects only where it lands; 7 Evidence each, the game ends when it has all 7 of one player's; least collected wins, ties to most Boosters, then closest to Atmo (alphabetical).
<!-- /bmuz 4 -->

### 5 · Platform & Play Structure
*where it's played first · solo, together, online, by turns, against the computer*

Level: chosen
<!-- bmuz 5 · 97834169 -->
- **Where:** at a computer in a web browser (GitHub Pages), and someone on a phone can open it too
- **First:** computer; the phone might need too much extra tech
- **Who plays:** on one computer against the computer; online against friends or the computer
- **The computer as opponent:** yes, and it has to be good
<!-- /bmuz 5 -->

### 6 · Scope
*must / should / could / won't · effort vs impact · the vertical slice*

Level: chosen
<!-- bmuz 6 · 9b8ad395 -->
**Must:** The rules as written (with the Booster rule: shuttle gains 1, spend any number for +1 Planet each, the Space Force still moves 1, a Booster spent on a Hypergate sends the Space Force out the opposite Hypergate) · Online play with friends (and the computer) · Space Force preview (see where it will land before you move) · Traps
**Should:** Computer opponent (a good one)
**Could:** Tutorial with progressive hints
**Won't:** Asymmetrical powers (everyone plays the same rules: keeps it Fast & Simple) · Player aid (the screen shows card abilities and where the Space Force goes) · Booster on Evidence capture (an old test rule, dropped) · Undercover Agent mode ("it just doesn't work. i'm abandoning it")
**Smallest version that still gives "the challenge of outthinking everyone, and the drama of a cat-and-mouse chase":** the vertical slice below
**Someday platforms:** phones eventually; if this goes well, a Unity version on Steam someday

| Idea | MoSCoW | Effort | Impact | Box |
|---|---|---|---|---|
| The rules as written | Must | High (the whole rules engine: Planets, Hypergates, Space Force, 10 card abilities, two ways to win) | High | Big project |
| Online play with friends | Must | High (a game server, rooms, each player's hand kept secret) | High | Big project |
| Space Force preview | Must | Low (the rules engine already works out its move; draw it on the board) | High | Quick win |
| Traps | Must | Low (one more card type, the art already exists) | High | Quick win |
| Computer opponent (a good one) | Should | High (it has to plan ahead and bluff with hidden cards) | High | Big project |
| Tutorial with progressive hints | Could | High (scripted lessons and hints, best built after playtests) | Low | Avoid for now |
| Asymmetrical powers | Won't | High | Low | Avoid |
| Player aid | Won't | Low | Low | Fill-in |
| Booster on Evidence capture | Won't | Low | Low | Fill-in |

**Vertical slice:**
- The full board: 12 Planets, the random Hypergate links and the cards dealt face down
- 2 players on one computer: you against a simple stand-in computer player, so your hand stays hidden
- Your turn: pick 2 of 3 actions (Shuttle, Hypergate, Barter), with last turn's second action locked
- Boosters, with your Booster rule: spend for +1 Planet each, one spent on a Hypergate sends the Space Force out the other one
- The Space Force following every move, with the preview showing where it will land and whose Evidence it grabs
- Evidence: placing it, recovering it, the Space Force collecting it
- Both ways to win: fill a Contract, or be the cleanest smuggler when someone is caught
- 3 Contraband abilities that steer the heat: Inside Man, Framed, Chartered Ship
- Traps
- Not yet: the other 7 Contraband abilities, online play, the good computer opponent, 3-4 players, the tutorial
<!-- /bmuz 6 -->

### 7 · Risks & Unknowns
*what could stop it being great · what needs research or a sketch*

Level: chosen
<!-- bmuz 7 · 75b2403f -->
- The Undercover Agent mode detracted from the core game (it's cut)
- A good computer opponent is hard when hands and Planet cards are hidden
- Online play must keep each hand secret from the others
- Space Force edge cases still open (straight across the sun, High Alert direction)
- The 12 Planets, Hypergate links and Contract recipes aren't written down yet (the board is in an unread PDF)
- The 12-Planet board has to stay readable on a smaller screen
- Open: What worries you most about the game on a screen compared with at a table?
- Needs research: How digital board games build computer players that handle hidden cards
- Needs research: How to run online rooms that keep each player's hand secret
- Needs research: How digital board games show a rival's move so you can follow it
<!-- /bmuz 7 -->

## Part 2 · The game

### 8 · Rulebook
*overview, components, how to win, setup, the flow, each action, game end, scoring, keywords, development log*

Level: worked out
<!-- bmuz 8 · ff197c9e -->
The rulebook: .planning/design/RULEBOOK.md (its own tab on the project page).
- **Overview:** You're a smuggler racing rivals to fill one secret Contract. Every Shuttle and Hypergate also moves the Space Force, so you steer it onto your rivals' Evidence instead of yours. Fill a Contract to win, or be the cleanest smuggler left when someone is caught.
- **The Flow:** 28 steps: THE TURN (a string of modules, strung together by what you do): Choose your 1st action from the ones not locked: usually 2 are open (last turn's 2nd action is locked), all 3 on your first turn or after your action board clears. Mark it (Cosmo token). Do that action: run its module (A, B or C below). If it was a Shuttle or a Hypergate, the Space Force moves (module SF). A Barter never moves it. Choose your 2nd action from the ones still open (Barter may repeat only after a cleared board, see C.1). Mark it (your X token). Do it, and the Space Force follows again if it was a Shuttle or a Hypergate. Your turn is over. Your 2nd action stays covered: it's locked on your next turn. Play passes left. You always take exactly 2 actions a turn. A.1 Shuttle, no Booster spent: move 1 Planet left or right. Gain 1 Booster (none if the supply of 12 is empty). Then SF. A.2 Shuttle, Boosters spent: move 1 Planet left or right, then 1 more Planet in the same direction for each Booster you discard (any number). You gain no Booster. Then SF: it still moves only 1. B.1 Hypergate, no Booster spent: take one of the 2 Hypergates beside your Planet (left = solid yellow arc, right = dotted pink, facing the sun) to the Planet it names. Then SF: it takes the same side's gate (left or right) from its own Planet. B.2 Hypergate, 1 Booster spent: you go as in B.1; the Space Force takes the OPPOSITE gate from its Planet. Moving (any move, actions and card abilities alike): every Planet you land on or pass through, you collect your Evidence tokens there. Movement from a card ability never moves the Space Force. C Barter (any card): first place 1 of your Evidence on your Planet (none left = place none). Then the card on the Planet decides: C.1 Contract, face down: turn it face up (it stays face up, visible to everyone), your Evidence on that Planet comes back to you, gain 1 Booster, your action board clears (every action open again; you still take exactly 2 actions this turn). Finding it never wins on its own. C.2 Contract, face up, you hold its 3 Contraband symbols: YOU WIN. This is the only way to win by Contract. C.3 Contract, face up, you don't hold its 3: nothing more happens (no bonuses; your Evidence stays). C.4 Trap: reveal it, its bad effect hits you (each Trap's effect TBD), discard it, put a new Contraband from the unused deck face down on the Planet. C.5 Contraband: it goes into your hand. Then drag any one card from your hand onto the Planet: C.5a Contraband, face down (hidden): it sits there. Done. C.5b Contraband, face up (visible): it sits there and its ability happens now. C.5c Trap: always face down, never the face-up choice. SF The Space Force (after every Shuttle and Hypergate): SF.1 After a Shuttle: it moves 1 Planet toward you, the shorter way round. Straight across the sun from you: it doesn't move. SF.2 After a Hypergate: it takes a gate from its own Planet (same side as yours, or opposite if you spent a Booster, B.2). SF.3 It collects only where it lands (finishes its move): every Evidence token on that Planet, and 1 Evidence directly from each Smuggler standing there. SF.4 Bartering on the Space Force's Planet: your Evidence goes down and it takes nothing (it didn't land). If it later lands on a Planet where you stayed with your Evidence, it takes both: the one on the Planet and 1 from you. SF.5 Game end: each player has 7 Evidence. When the Space Force has collected all 7 of at least one player's Evidence, the game ends; the player with the least Evidence collected wins. Tie: most Boosters wins; still tied, the player closer to Atmo wins (an equal distance goes alphabetical: Bara beats Lera).
- **Actions:** Shuttle · Hypergate · Barter · Moving (any) · The Space Force · High Alert (edge case) · Hidden information
- **How to win:** Win by Contract: Barter on a Contract, face up or face down, while holding its 3 Contraband symbols (a face-down Contract is always revealed); you win at once. Win as the cleanest smuggler: when the game ends, the player with the least Evidence collected wins. Tie: most Boosters; still tied, the player closer to Atmo (equal distance goes alphabetical: Bara beats Lera).
- **Still rough:** 3 TBD · 0 Rule A / Rule B to test
<!-- /bmuz 8 -->

### 9 · Content & Balance
*a summary and link to the content tables*

Level: loose
<!-- bmuz 9 · 4fc416a2 -->
- Fixed: "Blackmail - Choose another Smuggler. Peek at their hand and exchange 1 card with them." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Call In A Favor - Choose ringed or non-ringed. Swap two cards on Planets of that type." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Chartered Ship - Move 2 Planets left or right. Gain 2 Boosters if you move towards the Space Force." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Cover Your Tracks - Spend 0-6 Boosters to collect that much of your Evidence from any Planets." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Framed - Move another Smuggler’s Evidence token to this Planet and collect yours." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "High Alert - All Smugglers move one Planet away from the Space Force and lose a Booster." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Inside Man - Move the Space Force one Planet left or right. Peek at the card on that Planet." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Shady Dealings - Peek at a card on any Planet. You may exchange it with a card from your hand." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Stolen Stash - Steal 1 Booster from each Smuggler and clear your Action tokens." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: "Stowaway - Hypergate. Gain 1 Booster for each Smuggler on that Planet, including you." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: The Tabletopia card art matches this list: 10 abilities in 5 colours (R, Y, P, G, B) = 50 Contraband cards. (my reading)
- Fixed: 10 Contract card images exist, each named for a crime boss (Etyp Rowg, Veshar Keev, Anook Leshev, Nahan Salg, Muzilius Aul, Wexlain Nol, Demgin Frow, Mibdar Blod, Slevin Grex, Baxal Kalax): the images weren't looked at. (my reading)
- Open: Your rules list 10 Contraband abilities; the card spreadsheets hold older lists (Double Or Nothing, Sabotage, Spy Network…). Is the rules list the final one?
- Open: What are the 12 Planets' names, which are ringed, and which Planet does each Hypergate lead to? (Only Atmo is named in the rules; the board is in a PDF that wasn't read.)
<!-- /bmuz 9 -->

### 10 · Change Over Time
*what changes within a game and between games · progression · pacing*

Level: loose
<!-- bmuz 10 · 6df160e0 -->
- Fixed: Every game deals the 12 Planets' cards and the Hypergate links at random, so each board is different. (my reading)
- Open: Does anything carry over between games (stats, unlocks), or is each game on its own?
<!-- /bmuz 10 -->

## Part 3 · The digital game (starts the TDD)

### 11 · Players & Opponents
*the computer opponent's personality · online people (leaving, joining, idling) · saves, accounts*

Level: loose
<!-- bmuz 11 · 974b7946 -->
- Clear: local against AI, online against friends/ai (my reading)
<!-- /bmuz 11 -->

### 12 · Look & Sound
*style, references, audio mood*

Level: loose
<!-- bmuz 12 · 39c54993 -->
- Fixed: "Good luck, Smuggler… You’ll need it!" (from SiriusSmugglers/Sirius Smugglers - Rules)
- Fixed: Finished card and board art exists for print and Tabletopia (Contraband, Contracts, Traps, card backs, board, sell sheet, Illustrator files): listed but not looked at yet. (my reading)
- Open: Should the digital game use your existing card and board art as it is, or a new look?
- Open: What should it sound like?
<!-- /bmuz 12 -->

### 13 · Screens & Menus
*UI style · the screen map · what the player must see (HUD) · names of things*

Level: empty
<!-- bmuz 13 · 85c8ec64 -->
open: nothing yet
<!-- /bmuz 13 -->

### 14 · Teaching
*what a new player must learn (notes in Design; the tutorial itself is built in Develop after playtests)*

Level: loose
<!-- bmuz 14 · 202bb201 -->
- Fixed: "It is often best to use the Barter action as your first action each turn, however there will be times where using Shuttle and Hypergate in the same turn is strategically better." (from SiriusSmugglers/Sirius Smugglers - Rules)
- Idea: "Create player aid cards for key elements"
- Clear: a tutorial, including progressive hints. (my reading)
- Clear: moving the space force can be done by the build (my reading)
<!-- /bmuz 14 -->

## Sketches
- S01 Space Force preview — answers: Before you move, can you see at a glance where the Space Force will go and whose Evidence it will grab?
- S02 Action picker — answers: Does picking 2 of 3 actions, with last turn's second one locked, feel quick and clear on a screen?
- S03 S03 Barter choice — answers: Are the four Barter options clear on a screen?
- S04 S04 Trap reveal — answers: Does springing a Trap feel like a moment?
- C01 Core loop — answers: does the loose loop (Shuttle / Hypergate / Barter, the Space Force following, Evidence, Traps, Contracts) feel right? CONFIRMED by Muzzy 2026-12-06 ("feels great… core loop confirmed").

## Open Questions
- Does anything carry over between games (stats, unlocks), or is each game on its own? (Change Over Time)
- Should the digital game use your existing card and board art as it is, or a new look? (Look & Sound)
- What should it sound like? (Look & Sound)
- What worries you most about the game on a screen compared with at a table? (Risks & Unknowns)
- Your rules list 10 Contraband abilities; the card spreadsheets hold older lists (Double Or Nothing, Sabotage, Spy Network…). Is the rules list the final one? (Content & Balance)
- What are the 12 Planets' names, which are ringed, and which Planet does each Hypergate lead to? (Only Atmo is named in the rules; the board is in a PDF that wasn't read.) (Content & Balance)
- How do digital board games build computer players that handle hidden cards?
- How do you run online rooms that keep each player's hand secret?
- How do digital board games show a rival's move so you can follow it?
- Conflict: the GDD says "Also: 4 Smuggler figurines, 1 Space Force figurine, a 2nd Action ('X') token per player, 1 Cosmo token (first action), 5 optional Undercover tokens.", but GDD ch 6 Won't (the 5 Undercover tokens belong to the cut mode) says "Undercover Agent mode ("it just doesn't work. i'm abandoning it")". Which holds? (Rulebook)
- Conflict: the GDD says "The UA works for the Space Force, and so will secretly be working against the other players.", but GDD ch 6 Won't says "Undercover Agent mode ("it just doesn't work. i'm abandoning it")". Which holds? (Rulebook)
- Conflict: the GDD says "Have both Contracts in your hand.", but GDD ch 6 Won't (this is the Undercover Agent's win condition) says "Undercover Agent mode ("it just doesn't work. i'm abandoning it")". Which holds? (Rulebook)
- Conflict: the GDD says "You cannot lose by having your Evidence tokens collected by the Space Force.", but GDD ch 6 Won't (this is an Undercover Agent rule) says "Undercover Agent mode ("it just doesn't work. i'm abandoning it")". Which holds? (Rulebook)
- Conflict: the GDD says "Starting with that player, in clockwise order each player places their Smuggler figurine on any unoccupied non-ringed Planet.", but GDD Decisions 2026-12-06 (Muzzy's v1 note 6) says "Start on a Planet of your own colour, never Atmo; colours cycle green/purple/blue/orange from Atmo". Which holds? (Rulebook)
- Conflict: the GDD says "From the Contraband deck, deal 3 Contraband cards to each player to form their hand.", but STATE.md, Muzzy's 12 notes on v1 (2026-12-06); GDD Decisions 2026-12-05: "only 10 of all contraband cards + 1 per player are 'in play'" says "9. Start with 2 Traps + 1 Contraband.". Which holds? (Rulebook)
- Conflict: the GDD says "Framed - Move another Smuggler’s Evidence token to this Planet and collect yours.", but STATE.md RESUME HERE; C01 card list (Artifact_DealGoneWrong_3, Artifact_HiddenStash_3 …) says "the V4 card art has Deal Gone Wrong + Hidden Stash (the slice names Framed)". Which holds? (Content & Balance)
- Conflict: the GDD says "Stolen Stash - Steal 1 Booster from each Smuggler and clear your Action tokens.", but STATE.md RESUME HERE; C01 card list says "the V4 card art has Deal Gone Wrong + Hidden Stash (the slice names Framed)". Which holds? (Content & Balance)
- Conflict: the GDD says "The Tabletopia card art matches this list: 10 abilities in 5 colours (R, Y, P, G, B) = 50 Contraband cards.", but C01-core-loop.html line 158: the card art has 5 symbols (Artifact, Bio, Gems, Intel, Weapon) and includes Deal Gone Wrong + Hidden Stash, not Framed + Stolen Stash says "Artifact_DealGoneWrong_3 Artifact_HiddenStash_3 … Bio_ … Gems_ … Intel_ … Weapon_". Which holds? (Content & Balance)

## Decisions

Answered once, never asked again.
- 2026-11-15 · Boosters: shuttle gains 1; spend any number for +1 Planet each, the Space Force still moves only 1; spending a Booster on a Hypergate sends the Space Force out the opposite Hypergate (you said: "Spending a booster moves you +1 spaces, and the spaceforce always moves 1 space. You may spend any number of boosters. when you shuttle, you gain a booster. if you spend a booster when you hypergate, the spaceforce moves the opposite direction (out the other hypegate)")
- 2026-11-15 · Cut: No Booster gained when Evidence is captured (an old test rule, dropped) (you said: "I think this is a rule I was testing to reduce the sting of evidence capture, but I didn't move forward with it - it's probably an old rule.")
- 2026-11-15 · The concept (Part 1: The Feelings to Risks & Unknowns) locked in Define; Design builds on it, and every change is logged under Changes
- 2026-11-15 · You recover your Evidence when you land on or Shuttle over its Planet (with or without Boosters) (you said: "when you land on, or shuttle (with or without boost) over a planet that has your evidence, it should be picked up.")
- 2026-12-05 · PC first, not phone yet: Barter uses drag and drop (drag a hand card onto the Planet, choose face up or face down on drop), not buttons or a Next button (you said: "i expected drag and drop, not buttons since this is PC focused and not phone focused yet. the 'next' button is really clunky.")
- 2026-12-05 · Barter flow: leave an Evidence token on the Planet, then by card: Trap = revealed, its bad effect hits you, discarded, replaced by a new Contraband card from the unused deck; Contract = revealed, your Evidence returns, you gain a Booster, your action tokens clear, and holding its 3 Contraband wins; Contraband = goes to your hand, you drag any hand card to the Planet and choose face down (done) or face up (its action happens) (you said: "When my unit is on a planet, and I choose barter, first I leave an evidence token there, then, based on what that card is, 3 different things may happen. A) it's a trap. it becomes revealed, the bad thing happens to me, and the trap is discarded and a new contraband card is placed there (from the unused deck, since there are a bunch left over because only 10 of all contraband cards + 1 per player are 'in play'). B) it's a contract. it is immediately revealed, my evidence is returned to me. i gain a booster, and my action tokens are cleared (the ones that show which action, or actions I've completed this turn). However, if my hand has the correct 3 contraband in it, I win!. C) it's a contraband card. it automatically goes into my hand. i drag a card from my hand to the planet (any card). on drop, i choose face up or face down. if face down, that's it. if face up, the action on the card takes place.")

- 2026-12-06 · Evidence: you recover your Evidence the moment you land on its Planet, so a Space Force that follows you there takes only 1 (from you). If your Evidence was already there and you stayed (e.g. you Bartered), a Space Force landing there takes both: the one on the Planet and 1 from you (you said: "You are correct, but if I was already there, and I bartered and stayed there, then in a following turn the spaceforce lands on my planet, both are captured")
- 2026-12-06 · Cards on Planets turn the same way as the Planet names (you said: "they should turn the same way as the planets. that's better.")
- 2026-12-06 · Start on a Planet of your own colour, never Atmo; colours cycle green/purple/blue/orange from Atmo (your note 6; the cycle is my reading of the board)
- 2026-12-06 · Revealing a face-down Contract you can't complete yet: it goes back face up, your Evidence returns, you gain 1 Booster, and your action board clears (every action token comes off, so the lock from last turn is gone too). You still take exactly 2 actions a turn: after a 1st-action Barter you may take any 1 more action, Barter included. Bartering on an already face-up Contract gives none of this. The written rulebook is out of date here (you said: "'clear' means that if there are any action tokens on your action board, they are removed. you still must make exactly 2 actions on a turn... you only gain the benefits stated if you REVEAL a contract you can't complete.")
- 2026-12-06 · Core loop confirmed by playing sketch C01 (you said: "feels great. the UI is off pretty bad, but we'll get there. core loop confirmed.")
- 2026-12-06 · Hypergate left and right are as seen from your Planet facing the sun: the solid yellow arc marks the left gate, the dotted pink arc the right one. From Glaz, left is the gate toward Hoku; from Atmo, left is the gate toward Bara (you said: "Yellow solid = left (leave glaz, go to lera. spaceforce leave atmo, go to Erux), and dotted pink - go right")
- 2026-12-06 · A Trap you place on a Planet always goes face down; you never get the face-up choice for it (your v2 note 1)
- 2026-12-07 · Answered: Where is the digital game played first: computer, phone, or both? → Computer first, in a web browser; phones later (GDD ch 5 Platform & Play: "First: computer; the phone might need too much extra tech")
- 2026-12-07 · Answered: Do people play together online, live or taking turns over hours, or on one screen passed around? → On one computer against the computer first; online against friends or the computer (GDD ch 5: "Who plays: on one computer against the computer; online against friends or the computer")
- 2026-12-07 · Answered: Each player has a secret hand: on one shared screen, how do players keep their hands hidden? → No shared-screen hot seat: one human vs the computer on one screen, so your hand stays hidden; online, each player has their own screen (GDD ch 6 vertical slice: "you against a simple stand-in computer player, so your hand stays hidden")
- 2026-12-07 · Answered: Your Blackmail card says peek at their hand and exchange 1 card with them. Do you pick both cards, or does the other player choose what they give? → You pick the card you take from them; they get a random card from you (GDD ch 8 Clear: "you pick their card to take, and they pick a random one from you.")
- 2026-12-07 · Answered: Is the optional Undercover Agent mode part of the digital game, later, or out? → Out: the Undercover Agent mode is cut (GDD ch 6 Won't: "Undercover Agent mode (\"it just doesn't work. i'm abandoning it\")")
- 2026-12-07 · Answered: What's the smallest version you'd want to play first: 2 players, or all 2-4 right away? → 2 players first (you vs a simple stand-in computer player); 3-4 later (GDD ch 6 vertical slice)
- 2026-12-07 · Answered: Can you play against the computer? If so, how good should it be? → Yes, and it has to be good (GDD ch 5: "The computer as opponent: yes, and it has to be good")
- 2026-12-07 · Answered: Online with other people: friends by invite code, strangers, or both? → Friends (and the computer); strangers aren't in scope (GDD ch 6 Must: "Online play with friends (and the computer)")
- 2026-12-07 · Answered: Which 3 Contraband symbols does each of the 10 Contracts need? → Read off the 10 Contract cards' art: Anook Leshev Intel/Gems/Bio, Baxal Kalax Weapon/Bio/Artifact, Demgin Frow Weapon/Gems/Intel, Etyp Rowg Bio/Gems/Artifact, Mibdar Blod Weapon/Gems/Bio, Muzilius Aul Intel/Gems/Artifact, Nahan Salg Intel/Bio/Artifact, Slevin Grex Weapon/Intel/Artifact, Veshar Keev Weapon/Gems/Artifact, Wexlain Nol Weapon/Bio/Intel (.planning/research/sketches/C01-core-loop.html line 161 (CT table, from the card art in Drive))
- 2026-12-07 · Answered: How good should the computer opponent be? → It has to be good; the slice uses a simple stand-in first (GDD ch 5 and ch 6 Should: "Computer opponent (a good one)")
- C01 Core loop (v3): kept — the board, cards, deal, hand, actions and several turns play; Muzzy 2026-12-06: "feels great" (no knobs, no values)
- 2026-12-07 · UI sketches start from Muzzy: before building any UI sketch, offer him the chance to describe or sketch the UI himself, or to start from a few different sketches made from a short description (or the GDD); then a few rounds of revisions (you said: "for UI, maybe you should offer me the opportunity to explain the ui, or even sketch it out before you just make it yourself. but definitely offer to make a few sketches as a jumping off point or somethign too. that's probably good practice. something like, "I can create a few sketches showing different UI for this function based off a short description (or from the GDD). Or you can give me a new description to start from. Either way, we can do a few rounds of revisions to get it where you like it."")
- 2026-12-07 · Tie for least Evidence at game end: most Boosters (rockets) wins; still tied, the player closer to Atmo wins, alphabetical order breaking an equal distance (Bara beats Lera) (you said: "Ties are broken by rockets, and then broken by whichever player is closer to Atmo (in alphabetical order, B is closer than L to A, even though they are both directly adjacent to Atmo)")
- 2026-12-07 · Answered: Your rules say the player with the least Evidence collected wins when someone is arrested. What if two players tie for least? → Tie for least Evidence at game end: most Boosters (rockets) wins; still tied, the player closer to Atmo wins, alphabetical order breaking an equal distance (Bara beats Lera) (you said)
- 2026-12-07 · Each player has 7 Evidence tokens (not 6), for balance; the game ends when the Space Force has collected all 7 of at least one player's Evidence (you said: "It' spossible that it takes all 6 (we're moving to 7 actually for balance reasons) of multiple players, so the trigger is really when it has collected all 7 of at least one player's evidence, the game ends.")
- 2026-12-07 · Any Contract you find goes face up and stays visible; bartering a face-down Contract gives the bonuses (Evidence back, +1 Booster, board clears); you can only win by bartering a Contract that's already face up while holding its 3 Contraband (you said: "barter a contract that is face down, it's put back face up and you get the bonuses. barter a contract that is already face up, you either win, or you don't, but you don't get those bonuses.")
- 2026-12-07 · A Shuttle that spends Boosters to move more than 1 Planet gains no Booster (you said: "A.2 - you do not gain boosters if you spend them to move more than 1 space.")
- 2026-12-07 · Answered: When two players tie for least Evidence, is it a shared win or does the most Boosters break the tie? → Neither a shared win: most Boosters (rockets) wins the tie, then the player closer to Atmo, alphabetical order breaking an equal distance (Muzzy, flow-check 2026-12-07: "Ties are broken by rockets, and then broken by whichever player is closer to Atmo")
- 2026-12-07 · Correction: you win by bartering on a Contract face up OR face down while holding its 3 Contraband symbols (a face-down Contract is always revealed when bartered on). Replaces the earlier note that only a face-up Contract can win (you said: "You can win by contract two ways. Barter on a face up OR face down contract while holding its 3 contraband symbols. contracts, when bartered on while face down are always revealed.")
- 2026-12-07 · Setup: each player starts with 2 Traps + 1 Contraband in hand, 1 Booster and their 7 Evidence, and places their Smuggler on a Planet that shows their colour (several options); replaces the rulebook's 3 Contraband hand and "any unoccupied non-ringed Planet" (you said: "give each player 2 trap cards and 1 contraband card. Also give them 1 Booster and their 7 evidence tokens. Then the players all place their smuggler meeple on a planet that contains the color of their meeple (there are several options).")
- 2026-12-07 · High Alert: a Smuggler on the Space Force's Planet chooses which way to move; a Smuggler straight across the sun from it doesn't move (you said: "if you are on the same planet as the SF when this card is played, you choose which direction you move. If you are completely opposite of the SF, then you don't move.")
- 2026-12-07 · Answered: High Alert moves every Smuggler one Planet away from the Space Force. Which way does a Smuggler go who's on the Space Force's Planet, or straight across from it? → High Alert: a Smuggler on the Space Force's Planet chooses which way to move; a Smuggler straight across the sun from it doesn't move (you said)
- 2026-12-07 · The first player is chosen at random; Smugglers are placed in turn order, starting with the first player (you said: "The first player is chosen randomly. initial placement is done in turn order, starting with the first player.")
- 2026-12-07 · Answered: Your rules say the first player is whoever most recently stole something. Who goes first in the digital game? → The first player is chosen at random; Smugglers are placed in turn order, starting with the first player (you said)
## Ideas for Later
- 2026-12-06 · Rework the turn UI/UX once the core loop is in: e.g. Confirm sits far from the action you just took (your v2 note 2: "we'll have to refine the UI experience later")

## Changes
- 2026-11-14 · Ideate · rules-open: 2 on Open Questions
- 2026-11-14 · Ideate · sketches: 2 on Sketches
- 2026-11-14 · Define · decides: chapters 1, 2, 3, 4 (chosen)
- 2026-11-14 · Define · platform-rules: chapters 5 (chosen)
- 2026-11-15 · Define · scope: 1 on Decisions
- 2026-11-15 · Define · scope: 1 on Cut
- 2026-11-15 · Define · slice: chapters 6, 7; 2 on Sketches; 3 on Open Questions (chosen)
- 2026-11-15 · Define · lock: 1 on Decisions
- 2026-11-15 · Design · sketch-play: 1 on Decisions
- 2026-12-05 · Design · sketch-play: 1 on Decisions
- 2026-12-07 · Design · record check: 10 answered, 9 conflict
- 2026-12-07 · Design · sketch-play: 1 on Decisions (loose)
- 2026-12-07 · Design · order: 1 on Decisions
- 2026-12-07 · Design · flow: chapters 8 (loose)
- 2026-12-07 · Design · flow-check: 1 on Decisions
- 2026-12-07 · Design · record check (flow-check): 1 answered
- 2026-12-07 · Design · flow-check: chapters 8 (loose)
- 2026-12-07 · Design · flow-check: chapters 4 (worked out)
- 2026-12-07 · Design · sections: 1 on Decisions
- 2026-12-07 · Design · sections: chapters 8 (worked out)
