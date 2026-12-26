import test from 'node:test';
import assert from 'node:assert/strict';
import { jumpDistance } from '../src/lib/jumpDistance.js';

test('distance uses the edited step count before rounding the other measurement', () => {
    const mine = jumpDistance(46, 40, 10, 'my');
    assert.equal(mine.otherSteps, 11.5);
    assert.equal(mine.metres.toFixed(2), '3.06');
    assert.equal(mine.tiles, 10);
    assert.equal(mine.bags, 53.5);
    const friend = jumpDistance(41, 40, 10, 'friend');
    assert.equal(friend.otherSteps, 10);
    assert.equal(friend.metres.toFixed(2), '2.66');
    assert.equal(jumpDistance(40, 40, 10.5, 'friend').otherSteps, 10.5);
});

test('clearing an input or entering an out-of-range value hides the result', () => {
    for (const values of [[undefined, 40, 10], [44, 0, 10], [40, 51, 10], [46, 40, undefined],
        [40, 45, 0], [40, 45, 100]]) {
        assert.equal(jumpDistance(...values, 'my'), null);
    }
});
