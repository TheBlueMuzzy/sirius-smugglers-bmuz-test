// B003 · S02 Action picker locks the wrong action
// Rule (from Muzzy): last turn's 2nd action is locked for the WHOLE next turn.
// Picked A then B this turn -> next turn you can only pick A or C (B can't be 1st or 2nd).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../.planning/research/sketches/S02-action-picker.html', import.meta.url), 'utf8');

// Pull the sketch's own lock rule out of the page, so the test checks the real code.
const src = html.match(/function isLocked\(id\) \{[^\n]*\}/);
assert.ok(src, 'isLocked() found in the S02 sketch');
const makeIsLocked = S => new Function('S', `${src[0]}; return isLocked;`)(S);

test('last turn\'s 2nd action is locked for the 1st pick', () => {
  const S = { locked: 'hypergate', first: null, second: null };
  assert.equal(makeIsLocked(S)('hypergate'), true);
});

test('last turn\'s 2nd action is still locked for the 2nd pick', () => {
  // Last turn: Shuttle, then Hypergate. This turn: picked Shuttle first.
  const S = { locked: 'hypergate', first: 'shuttle', second: null };
  const isLocked = makeIsLocked(S);
  assert.equal(isLocked('hypergate'), true, 'Hypergate must stay locked for the 2nd pick');
  assert.equal(isLocked('barter'), false, 'Barter is free');
});
