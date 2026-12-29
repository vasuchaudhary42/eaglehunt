// Sliding window, part 1: the longest window that stays valid, and the shortest window that becomes valid.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/sw-1.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list)].filter(x => x !== right).slice(0, 2); return out.length ? out : ['Nothing changes']; };
// One row of cells with the window [left..r] coloured, the best window so far marked, and both pointers.
const win = (label, vals, left, r, best) => A(label, vals, {
  cls: x => (x >= left && x <= r ? 'sel' : best && x >= best[0] && x <= best[1] ? 'hit' : x < left ? 'out' : ''),
  ptrs: [{ n: 'left', i: left, c: 'p1' }, { n: 'r', i: r, c: 'p2' }].filter(p => p.i >= 0 && p.i < vals.length),
});

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 3, anim: 'lsub',
  full: {
    text: [
      'You get a string called s. Find the longest substring in which every character is different, and return its length.',
      ['A substring is one unbroken piece of the string. You may not skip a character in the middle.', 'No character may appear twice in the piece.', 'Return only the length, not the piece itself. So it does not matter if several pieces are equally long.', 'If the string is empty, return 0.'],
      'Characters are compared exactly: "a" and "A" are different, and a space is a character too.',
    ],
    input: [['s', 'string', 'the text to look at']],
    output: ['number', 'the length of the longest substring without a repeated character'],
    limits: ['0 ≤ s.length ≤ 5 × 10⁴', 's may hold letters, digits, signs and spaces.'],
    fits: d => d.s.length <= 5e4 && /^[ -~]*$/.test(d.s),
    notes: [
      '"abc" has three different characters. Every piece of length 4 holds some character twice.',
      '"wke" has length 3. "pwke" would be longer, but it skips the second w, so it is not one unbroken piece.',
      '"ab" and "ba" have length 2. Every piece of length 3 holds b twice.',
    ],
  },
  ask: 'Find the longest part of a string in which no character appears twice. The part must be one unbroken piece. Return its length.',
  signals: ['The words "longest substring" with a rule about what the substring may contain.', 'If a window breaks the rule, every longer window with the same start breaks it too.'],
  hints: ['Checking every substring is O(n²) or worse. Two substrings that start next to each other share almost all their characters. Must you read those again?', 'Keep one window with no repeat. When the new character is already inside it, the start must move past that earlier copy.', 'Store the last index of every character in a map. If the new character was last seen inside the window, set left to that index plus 1. Then record the window length.'],
  idea: 'For each end index, the window is the longest repeat-free piece that ends there. Adding one character can break the rule in one way only: that character is already inside. Every start up to the earlier copy would hold both copies, in every longer piece too. So left moves just past that copy and never needs to go back.',
  steps: ['Set left = 0, best = 0 and an empty map from character to last index.', 'For each index i: if s[i] was last seen at or after left, set left to that index + 1.', 'Store i as the last index of s[i].', 'Set best to the larger of best and i − left + 1.', 'Return best.'],
  key: 'Grow the window to the right. When a letter repeats, jump the left side past its old copy.',
  recap: ['Remember the last place of every letter: use a map.', 'Add the next letter: check if it is already inside the window.', 'It is inside: move the left side to just after the old copy. Never move left backwards.', 'Measure the window: keep the longest.'],
  cx: 'O(n) time: each character is read once, and left only jumps forward. O(k) space for k different characters: the map has one entry for each.',
  traps: ['Jumping left without the check "last index ≥ left". An old copy from before the window would pull left backwards, as in "abba".', 'Recording the length before moving left. The window still holds the repeat then.', 'Computing the length as i − left. Both ends are inside the window, so it is i − left + 1.'],
  follow: 'A second version keeps a set and moves left one step at a time until the repeat is gone. It is also O(n). They may also ask for the substring itself: remember left when best improves.',
});
DSA.problem({
  num: 76, anim: 'minwin',
  full: {
    text: [
      'You get two strings called s and t. Find the shortest substring of s that contains every character of t, and return that substring.',
      ['A substring is one unbroken piece of s.', 'Copies count. If t holds a character twice, the piece must hold it at least twice.', 'The characters may stand in the piece in any order, and the piece may hold other characters too.', 'Uppercase and lowercase letters are different characters.', 'If no piece of s contains all of t, return the empty string "".', 'If an answer exists, it is the only shortest one. You never have to choose between two pieces.'],
    ],
    input: [['s', 'string', 'the text to search in'], ['t', 'string', 'the characters that must be in the piece']],
    output: ['string', 'the shortest piece of s that contains all of t, or ""'],
    limits: ['1 ≤ s.length, t.length ≤ 10⁵', 'Both strings use only English letters, uppercase or lowercase.', 'The shortest piece is unique, or there is none.'],
    fits: d => { const has = w => [...new Set(d.t)].every(c => w.split(c).length >= d.t.split(c).length); if (![d.s, d.t].every(w => w.length <= 1e5 && /^[A-Za-z]+$/.test(w))) return false; for (let n = 1; n <= d.s.length; n++) { let hits = 0; for (let i = 0; i + n <= d.s.length; i++) if (has(d.s.slice(i, i + n))) hits++; if (hits) return hits === 1; } return true; },
    notes: [
      '"BANC" holds an A, a B and a C. No shorter piece does. "ADOBEC" holds all three too, but it is longer.',
      'The last three letters, "cab", hold a, b and c, each once. No piece can be shorter than 3, because three letters are needed.',
      't needs two a, but s has only one. No piece can work, so the answer is the empty string.',
    ],
  },
  ask: 'Given strings s and t, find the shortest piece of s that holds every character of t, counting copies. Return that piece, or an empty string when none exists.',
  signals: ['The words "minimum window" or "shortest substring that contains all of".', 'A window that is valid stays valid when it grows, so the work is to shrink it.'],
  hints: ['A valid window stays valid when you add characters. So when is the right moment to try a shorter one?', 'Grow the right end until the window covers t. Then drop characters from the left for as long as it still covers t.', 'Keep a map of how many copies of each letter are still needed, and a number of letters not yet covered. When that number is 0, record the window and shrink from the left.'],
  idea: 'Take one start l. Its first complete window is its shortest one, because every later end only makes it longer. So once that window is recorded, start l is finished and may leave for good. The next start cannot be complete at an earlier end, so r never moves back. Each start that has a complete window gives its best one, so the shortest of all is among them.',
  steps: ['Count the letters of t in a map called need. Set missing to the number of different letters.', 'For each r: if s[r] is needed, lower its count. If the count reaches 0, lower missing.', 'While missing is 0: record the window [l, r] if it is the shortest so far.', 'Then give s[l] back: raise its count, and raise missing if the count goes above 0. Move l forward.', 'Return the recorded window, or an empty string if none was recorded.'],
  key: 'Grow until every needed letter is inside, then shrink as long as it stays complete.',
  recap: ['Count the needed letters: also keep how many different letters are still missing.', 'Grow to the right: lower the need of the new letter.', 'Nothing is missing: save the window if it is the shortest, then drop its left letter.', 'Repeat shrinking: until a letter is missing again, then grow again.'],
  cx: 'O(n + m) time for lengths n and m of s and t: t is counted once, and both ends of the window only move forward. O(m) space for the map.',
  traps: ['Recording a window only once, when it becomes complete, and not before every drop. In example 1 that gives "ADOBEC".', 'Lowering a count only while it is above 0. Extra copies are then forgotten, and dropping one of them looks like a loss. In example 1 this also gives "ADOBEC".', 'Comparing two whole maps at every step. That is one check for each different letter of t; the missing counter needs only one.'],
  follow: 'Shortest subarray with sum at least target (209) is the same loop with a sum in place of the map. They may also ask why it is O(n): l and r each move forward at most n times.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 424,
  full: {
    text: [
      'You get a string called s of uppercase letters and a number k. You may pick up to k positions of the string and change the letter at each of them into any other uppercase letter.',
      'After the changes, look for the longest substring in which all letters are equal. Return the greatest length you can reach.',
      ['A substring is one unbroken piece of the string.', 'You may use fewer than k changes.', 'You choose which letter the piece is made of.', 'If the string is empty, return 0.'],
    ],
    input: [['s', 'string', 'uppercase letters only'], ['k', 'number', 'how many letters you may change at most']],
    output: ['number', 'the greatest length of a piece with one repeated letter'],
    limits: ['0 ≤ s.length ≤ 10⁵', 's uses only the uppercase letters A to Z.', '0 ≤ k ≤ 10⁵. k may be larger than the length of s.'],
    fits: d => d.s.length <= 1e5 && /^[A-Z]*$/.test(d.s) && Number.isInteger(d.k) && d.k >= 0 && d.k <= 1e5,
    notes: [
      'Change the first B, and the string starts with "AAAA". That is length 4. A piece of length 5 always needs at least two changes.',
      'Change both B into A, or both A into B. The whole string then has one letter, so the answer is 4.',
      'All letters are different. One change can make two neighbours equal, such as "AA" at the start, but not three.',
    ],
  },
  ask: 'A string has capital letters only. You may change at most k letters into any other letter. Return the length of the longest piece that can become one repeated letter.',
  signals: ['The longest substring where at most k positions may be "wrong".', 'A window is valid when its length minus its most common letter count is at most k.'],
  hints: ['Take any window. Which letter would you keep, and how many letters must change then?', 'Keep the most common letter. The window is fine when its length minus that count is at most k.', 'Grow the right end each step and count letters. When length minus the highest count goes above k, drop letters from the left. Record the length each step.'],
  idea: 'The cheapest way to make a window one letter is to keep its most common letter and change the rest. So a window is valid when length − maxFreq ≤ k. When the first shrink comes, best is already maxFreq + k. After that, best grows only when maxFreq does, and at that moment maxFreq is a true count in the window. So an old maxFreq does no harm.',
  steps: ['Set left = 0, maxFreq = 0, best = 0 and an empty count table.', 'For each r: add 1 to the count of s[r] and raise maxFreq if this count is higher.', 'While (r − left + 1) − maxFreq > k: lower the count of s[left] and move left forward.', 'Set best to the larger of best and r − left + 1.', 'Return best.'],
  key: 'Keep the most common letter in the window and change the rest. That needs at most k changes.',
  recap: ['Grow the window: count the new letter and remember the highest count.', 'Count the changes needed: window length minus the highest count.', 'More than k changes: shrink from the left.', 'Measure the window: keep the longest.'],
  cx: 'O(n) time for n letters: each one enters the window once and leaves at most once. O(1) space: there are at most 26 counts.',
  traps: ['Forgetting to lower the count of the letter that leaves the window. Letters outside the window are then still counted.', 'Lowering maxFreq by 1 on every shrink. Length and maxFreq then fall together, the difference stays too big, and the loop never stops.', 'Measuring the window before the shrinking loop. It may still need k + 1 changes, so example 1 gives 5, not 4.'],
  follow: 'Max Consecutive Ones III (1004) is the same problem with two letters where only zeros may change. If the old maxFreq feels unsafe, search the 26 counts for the true maximum at each step. That is right too, and still O(n).',
  fn: 'characterReplacement',
  code: [
    'function characterReplacement(s, k) {',
    '  const count = {};',
    '  let left = 0, maxFreq = 0, best = 0;',
    '  for (let r = 0; r < s.length; r++) {',
    '    count[s[r]] = (count[s[r]] || 0) + 1;',
    '    maxFreq = Math.max(maxFreq, count[s[r]]);     // highest count seen so far',
    '    while (r - left + 1 - maxFreq > k) {          // more than k letters to change',
    '      count[s[left]]--;',
    '      left++;',
    '    }',
    '    best = Math.max(best, r - left + 1);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.s, d.k),
  presets: [{ s: 'AABABBA', k: 1 }, { s: 'ABAB', k: 2 }, { s: 'ABCDE', k: 1 }],
  gen: () => ({ s: R(3 + Math.floor(Math.random() * 6), 0, 2).map(x => 'ABC'[x]).join(''), k: Math.floor(Math.random() * 3) }),
  tests: [[{ s: 'ABAB', k: 2 }, 4], [{ s: 'AABABBA', k: 1 }, 4], [{ s: 'A', k: 0 }, 1], [{ s: 'ABCDE', k: 1 }, 2], [{ s: 'AAAB', k: 0 }, 3], [{ s: '', k: 2 }, 0], [{ s: 'AB', k: 5 }, 2], [{ s: 'BAAAB', k: 2 }, 5], [{ s: 'ABBBCA', k: 1 }, 4]],
  // Slow and independent: for every substring, count each letter from scratch and keep the best valid length.
  brute: d => { let best = 0; for (let i = 0; i < d.s.length; i++) for (let j = i; j < d.s.length; j++) { const part = d.s.slice(i, j + 1), top = Math.max(...[...new Set(part)].map(c => part.split(c).length - 1)); if (part.length - top <= d.k) best = Math.max(best, part.length); } return best; },
  run(d) {
    const str = d.s, k = d.k, n = str.length, F = [], s = rec(F), count = {}; let left = 0, maxFreq = 0, best = 0, bw = null;
    const show = r => [win('s', str.split(''), left, r, bw), L('count inside the window', Object.keys(count).filter(c => count[c] > 0).map(c => `${c} → ${count[c]}`))];
    const vars = r => [['left', left], ['r', r], ['maxFreq', maxFreq], ['k', k], ['best', best]];
    s(3, `The window is s[left..r]. It is valid when its length minus maxFreq is at most k = ${k}.`, [win('s', str.split(''), 0, -1, null), L('count inside the window', [])], [['left', 0], ['maxFreq', 0], ['k', k], ['best', 0]]);
    for (let r = 0; r < n; r++) {
      const c = str[r]; count[c] = (count[c] || 0) + 1; const old = maxFreq; maxFreq = Math.max(maxFreq, count[c]);
      s(6, `"${c}" at index ${r} enters. Its count is ${count[c]}. ${maxFreq > old ? 'That is a new highest count: maxFreq = ' + maxFreq + '.' : 'maxFreq stays ' + maxFreq + '.'}`, show(r), vars(r));
      const len = r - left + 1, over = len - maxFreq > k;
      let ask = len - maxFreq >= k && r <= 8 ? { ask: { q: `Length ${len}, maxFreq ${maxFreq}, k = ${k}. Is the window still allowed?`, right: over ? `No: ${len} − ${maxFreq} is more than ${k}, so shrink` : `Yes: ${len} − ${maxFreq} is at most ${k}`, wrong: [over ? `Yes: ${len} − ${maxFreq} is at most ${k}` : `No: ${len} − ${maxFreq} is more than ${k}, so shrink`] } } : {};
      while (r - left + 1 - maxFreq > k) {
        const need = r - left + 1 - maxFreq, out = str[left]; count[out]--; left++;
        s(9, `Length ${r - left + 2} − maxFreq ${maxFreq} = ${need}, more than k = ${k}. Drop "${out}" at index ${left - 1}: its count is now ${count[out]} and left = ${left}.`, show(r), vars(r), ask); ask = {};
      }
      const now = r - left + 1, isNew = now > best, real = Math.max(0, ...Object.values(count)); if (isNew) { best = now; bw = [left, r]; }
      // After a shrink maxFreq can be higher than any count in the window. Say so, or the arithmetic looks wrong.
      s(11, `Window "${str.slice(left, r + 1)}": length ${now} − maxFreq ${maxFreq} = ${now - maxFreq}, at most k = ${k}. ${isNew ? 'New best = ' + best + '.' : maxFreq > real ? `maxFreq is an old value here: the highest count is now ${real}. That is safe, because this window is not longer than best = ${best}.` : 'best stays ' + best + '.'}`, show(r), vars(r), ask);
    }
    s(13, n ? `Return ${best}. The piece "${str.slice(bw[0], bw[1] + 1)}" becomes one letter with at most ${plural(k, 'change')}.` : 'The string is empty, so the answer is 0.', [win('s', str.split(''), n, n, bw)], [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 713,
  full: {
    text: [
      'You get an array of positive whole numbers called nums and a number k. Count the subarrays whose product is smaller than k. The product is what you get when you multiply all values of the subarray.',
      ['A subarray is one unbroken piece of the array with at least one value.', 'The product must be strictly smaller than k. A product equal to k does not count.', 'The product of a single value is that value.', 'Two pieces are different when they start or end at a different index.', 'k may be 0 or 1. Then no piece can work, because every product is at least 1.'],
    ],
    input: [['nums', 'number[]', 'positive whole numbers'], ['k', 'number', 'every counted product must be below this number']],
    output: ['number', 'how many subarrays have a product smaller than k'],
    limits: ['1 ≤ nums.length ≤ 3 × 10⁴', '1 ≤ nums[i] ≤ 1000', '0 ≤ k ≤ 10⁶'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 3e4 && d.nums.every(v => Number.isInteger(v) && v >= 1 && v <= 1000) && Number.isInteger(d.k) && d.k >= 0 && d.k <= 1e6,
    notes: [
      'All 4 single values work. So do [10, 5], [5, 2], [2, 6] and [5, 2, 6], with the products 50, 10, 12 and 60. The piece [10, 5, 2] gives exactly 100, which is not smaller than k.',
      'All 5 single values work. So do [2, 3], [4, 1] and [1, 5], with the products 6, 4 and 5. The piece [3, 4] gives exactly 12, so it does not count.',
      'Every product of positive whole numbers is at least 1, so none is smaller than 0.',
    ],
  },
  ask: 'Given positive whole numbers and a number k, count the unbroken pieces of the array whose product is smaller than k.',
  signals: ['Count subarrays under a limit, and all values are positive.', 'With positive values, a longer window never has a smaller product.'],
  hints: ['All values are at least 1. What happens to a product when the window grows, and when it shrinks?', 'Fix the right end. Find the furthest left start that keeps the product below k. Every start after it works too.', 'Keep a running product. Multiply in nums[r], then divide out values from the left while the product is k or more. Add r − left + 1 to the count.'],
  idea: 'All values are at least 1, so a longer piece never has a smaller product. A start that is too early for the end r is then too early for every later end, and left never moves back. The window is the longest good piece that ends at r. Every later start gives a shorter piece, which is good too. So exactly r − left + 1 good pieces end at r.',
  steps: ['If k ≤ 1, return 0: no product of positive whole numbers is below 1.', 'Set left = 0, prod = 1 and count = 0.', 'For each r: multiply prod by nums[r].', 'While prod ≥ k: divide prod by nums[left] and move left forward.', 'Add r − left + 1 to count.', 'Return count.'],
  key: 'If a window is small enough, every shorter piece with the same end is small enough too.',
  recap: ['k is 0 or 1: return 0, because no product can be that small.', 'Grow to the right: multiply the product by the new value.', 'Product is k or more: divide out the left value until it is below k.', 'Count the pieces that end here: this is the length of the window. Add it.'],
  cx: 'O(n) time for n values: each one enters the window once and leaves at most once. O(1) space: only left, the product and the count are kept.',
  traps: ['No check for k ≤ 1. The shrinking loop then runs past r, because even an empty product of 1 is not below k.', 'Adding 1 per step instead of r − left + 1. That counts windows, not all the pieces that end at r.', 'Using this with zeros or negative numbers. A shorter piece can then have a bigger product. For [0, 9] with k = 5 the code gives 3, but only 2 pieces are good.'],
  follow: 'They may ask why prefix sums of logarithms with binary search also work: it is O(n log n) and has rounding problems. The same counting rule solves "subarrays with sum less than k" for positive numbers.',
  fn: 'numSubarrayProductLessThanK',
  code: [
    'function numSubarrayProductLessThanK(nums, k) {',
    '  if (k <= 1) return 0;                 // no product of positive numbers is below 1',
    '  let left = 0, prod = 1, count = 0;',
    '  for (let r = 0; r < nums.length; r++) {',
    '    prod *= nums[r];',
    '    while (prod >= k) {                 // too big: drop values from the left',
    '      prod /= nums[left];',
    '      left++;',
    '    }',
    '    count += r - left + 1;              // every start from left to r works',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [10, 5, 2, 6], k: 100 }, { nums: [2, 3, 4, 1, 5], k: 12 }, { nums: [1, 2, 3], k: 0 }],
  gen: () => ({ nums: R(3 + Math.floor(Math.random() * 5), 1, 6), k: Math.floor(Math.random() * 40) }),
  tests: [[{ nums: [10, 5, 2, 6], k: 100 }, 8], [{ nums: [1, 2, 3], k: 0 }, 0], [{ nums: [1, 1, 1], k: 1 }, 0], [{ nums: [5], k: 6 }, 1], [{ nums: [1, 1, 1], k: 2 }, 6], [{ nums: [7], k: 7 }, 0], [{ nums: [3, 9, 2], k: 5 }, 2]],
  // Slow and independent: multiply out every subarray from its start.
  brute: d => { let c = 0; for (let i = 0; i < d.nums.length; i++) for (let j = i; j < d.nums.length; j++) if (d.nums.slice(i, j + 1).reduce((p, v) => p * v, 1) < d.k) c++; return c; },
  run(d) {
    const a = d.nums, k = d.k, n = a.length, F = [], s = rec(F); let left = 0, prod = 1, count = 0;
    const pieces = r => { const out = []; for (let i = left; i <= r; i++) out.push(`[${a.slice(i, r + 1).join(', ')}]`); return out; };
    const show = (r, list) => [win('nums', a, left, r, null), L('pieces counted in this step', list || [])];
    const vars = r => [['left', left], ['r', r], ['prod', prod], ['k', k], ['count', count]];
    if (k <= 1) {
      s(2, `k is ${k}. Every product of positive whole numbers is at least 1, so no piece is below k. Return 0.`, [A('nums', a, { cls: () => 'out' })], [['k', k]], { end: true, ask: { q: `k = ${k} and every value is 1 or more. How many pieces have a product below k?`, right: '0', wrong: [String(n), String(n > 1 ? n * (n + 1) / 2 : 2)] } });
      F.res = 0; return F;
    }
    s(3, `The window is nums[left..r] and prod is its product. It is valid while prod is below k = ${k}.`, show(-1), [['left', 0], ['prod', 1], ['k', k], ['count', 0]]);
    for (let r = 0; r < n; r++) {
      const before = prod; prod *= a[r];
      s(5, `${a[r]} at index ${r} enters: prod = ${before} × ${a[r]} = ${prod}.`, show(r), vars(r));
      const shrink = prod >= k, yes = 'Divide out the value at left', no = `Add ${r - left + 1} to count`;
      let ask = r <= 6 ? { ask: { q: `prod is ${prod} and k is ${k}. What happens next?`, right: shrink ? yes : no, wrong: [shrink ? no : yes] } } : {};
      while (prod >= k) {
        const was = prod, out = a[left]; prod /= out; left++;
        s(8, `${was} is not below ${k}. Divide out ${out} at index ${left - 1}: prod = ${prod}, left = ${left}.`, show(r), vars(r), ask); ask = {};
      }
      const add = r - left + 1; count += add;
      s(10, add ? `Product ${prod} is below ${k}. ${add === 1 ? `Only the value at index ${r} itself is a good piece that ends there` : `Each start from ${left} to ${r} gives a good piece that ends at index ${r}`}: add ${add}. count = ${count}.` : `${a[r]} alone is not below ${k}, so the window is empty. Add 0. count = ${count}.`, show(r, pieces(r)), vars(r), ask);
    }
    s(12, `Return ${count}: that many pieces have a product below ${k}.`, [A('nums', a, { cls: () => 'pre' })], [['count', count]], { end: true });
    F.res = count; return F;
  },
});

DSA.problem({
  num: 1004,
  full: {
    text: [
      'You get an array called nums that holds only the values 0 and 1, and a number k. You may turn up to k of the zeros into ones.',
      'Return the length of the longest unbroken run of ones that you can get this way.',
      ['You choose which zeros to turn. They do not have to be next to each other.', 'You may turn fewer than k zeros.', 'The run must be one piece of neighbours, without a 0 left inside.', 'If there can be no 1 at all, return 0.'],
    ],
    input: [['nums', 'number[]', 'only zeros and ones'], ['k', 'number', 'how many zeros you may turn at most']],
    output: ['number', 'the length of the longest run of ones you can get'],
    limits: ['1 ≤ nums.length ≤ 10⁵', 'nums[i] is 0 or 1.', '0 ≤ k ≤ nums.length'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(v => v === 0 || v === 1) && Number.isInteger(d.k) && d.k >= 0 && d.k <= d.nums.length,
    notes: [
      'Turn the 0 at index 7. It joins the three ones before it with the last one, which gives a run of 5 from index 4 to 8.',
      'Turn the zeros at indexes 2 and 4. Then indexes 2 to 6 are all ones, a run of 5. A run of 6 would need at least three turns.',
      'k is 0, so nothing may be turned. The longest run is the two ones at the end.',
    ],
  },
  ask: 'An array holds only 0 and 1. You may turn at most k zeros into ones. Return the length of the longest run of ones you can get.',
  signals: ['Longest run after at most k changes.', 'Say it another way: the longest window that holds at most k zeros.'],
  hints: ['Do you need to choose which zeros to flip? Try to describe a good window without the word "flip".', 'A window can become all ones exactly when it holds at most k zeros. So count the zeros inside the window.', 'Grow the right end each step and count zeros. While the count is above k, move left forward and uncount a zero that leaves. Record the length.'],
  idea: 'Flipping is never done for real. A window can become all ones exactly when it holds at most k zeros. For each right end the loop keeps the longest such window, and left never needs to move back because a window that grows cannot lose zeros.',
  steps: ['Set left = 0, zeros = 0 and best = 0.', 'For each r: if nums[r] is 0, add 1 to zeros.', 'While zeros > k: if nums[left] is 0, subtract 1 from zeros. Move left forward.', 'Set best to the larger of best and r − left + 1.', 'Return best.'],
  key: 'Look for the longest window with at most k zeros. No real flipping is needed.',
  recap: ['Grow to the right: count the zeros inside.', 'More than k zeros: shrink from the left until it is k again.', 'Measure the window: keep the longest.'],
  cx: 'O(n) time for n values: each one enters the window once and leaves at most once. O(1) space: only the two ends, the count and best are kept.',
  traps: ['Moving left forward without checking whether the value that leaves is a zero. The count of zeros is then wrong.', 'Recording the length before the shrinking loop, while the window still has too many zeros.', 'Really writing a 1 over each zero that comes in. The code then never sees a zero leave, so zeros stays too high and the loop does not stop.'],
  follow: 'With k = 1 and one forced deletion it is 1493. For a stream too large to store, keep the indexes of the last k + 1 zeros in a queue instead of reading nums[left] again.',
  fn: 'longestOnes',
  code: [
    'function longestOnes(nums, k) {',
    '  let left = 0, zeros = 0, best = 0;',
    '  for (let r = 0; r < nums.length; r++) {',
    '    if (nums[r] === 0) zeros++;',
    '    while (zeros > k) {                   // too many zeros to flip',
    '      if (nums[left] === 0) zeros--;',
    '      left++;',
    '    }',
    '    best = Math.max(best, r - left + 1);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [1, 1, 0, 0, 1, 1, 1, 0, 1], k: 1 }, { nums: [1, 0, 0, 1, 0, 1, 1, 0], k: 2 }, { nums: [0, 0, 1, 1], k: 0 }],
  gen: () => ({ nums: R(3 + Math.floor(Math.random() * 7), 0, 1), k: Math.floor(Math.random() * 3) }),
  tests: [[{ nums: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k: 2 }, 6], [{ nums: [0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], k: 3 }, 10], [{ nums: [0], k: 0 }, 0], [{ nums: [1], k: 0 }, 1], [{ nums: [0, 0], k: 1 }, 1], [{ nums: [1, 1, 0, 0, 1, 1, 1, 0, 1], k: 1 }, 5]],
  // Slow and independent: try every start, walk right and stop when the zeros run out.
  brute: d => { let best = 0; for (let i = 0; i < d.nums.length; i++) { let left = d.k; for (let j = i; j < d.nums.length; j++) { if (d.nums[j] === 0 && left-- === 0) break; best = Math.max(best, j - i + 1); } } return best; },
  run(d) {
    const a = d.nums, k = d.k, n = a.length, F = [], s = rec(F); let left = 0, zeros = 0, best = 0, bw = null;
    const show = r => [win('nums', a, left, r, bw)];
    const vars = r => [['left', left], ['r', r], ['zeros', zeros], ['k', k], ['best', best]];
    s(2, `The window is nums[left..r]. It is valid while it holds at most k zeros, because those can all be flipped. Here k = ${k}.`, show(-1), [['left', 0], ['zeros', 0], ['k', k], ['best', 0]]);
    for (let r = 0; r < n; r++) {
      if (a[r] === 0) zeros++;
      s(4, a[r] === 0 ? `Index ${r} holds 0, so zeros goes up to ${zeros}.` : `Index ${r} holds 1. Nothing to flip: zeros stays ${zeros}.`, show(r), vars(r));
      const over = zeros > k, yes = 'Move left forward until a zero leaves', no = 'Keep the window and record its length';
      let ask = a[r] === 0 && r <= 9 ? { ask: { q: `The window now holds ${plural(zeros, 'zero')} and k = ${k}. What happens next?`, right: over ? yes : no, wrong: [over ? no : yes] } } : {};
      while (zeros > k) {
        const was = zeros, out = a[left]; if (out === 0) zeros--; left++;
        s(7, `${plural(was, 'zero')} ${was === 1 ? 'is' : 'are'} more than k = ${k}. Index ${left - 1} leaves. It holds ${out}, so zeros ${out === 0 ? 'drops to ' + zeros : 'stays ' + zeros}. left = ${left}.`, show(r), vars(r), ask); ask = {};
      }
      const len = r - left + 1; let isNew = false; if (len > best) { best = len; bw = [left, r]; isNew = true; }
      s(9, len ? `Window [${left}..${r}] has length ${len} and ${plural(zeros, 'zero')}, at most k = ${k}. ${isNew ? 'New best = ' + best + '.' : 'best stays ' + best + '.'}` : `The window is empty: with k = 0 a zero cannot stay. best stays ${best}.`, show(r), vars(r), ask);
    }
    s(11, bw ? `Return ${best}: the window from index ${bw[0]} to ${bw[1]} becomes all ones with at most ${plural(k, 'flip')}.` : 'No window could hold a single value, so the answer is 0.', [win('nums', a, n, n, bw)], [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 1493,
  full: {
    text: [
      'You get an array called nums that holds only the values 0 and 1. You must delete exactly one element. The values around the gap then become neighbours.',
      'After that, find the longest unbroken run of ones. Return the greatest length you can reach with the best choice.',
      ['You must delete an element even if all values are 1. In that case you lose one of them.', 'You may delete a 0 or a 1.', 'If no 1 is left after the deletion, the answer is 0.'],
    ],
    input: [['nums', 'number[]', 'only zeros and ones']],
    output: ['number', 'the length of the longest run of ones after one deletion'],
    limits: ['1 ≤ nums.length ≤ 10⁵', 'nums[i] is 0 or 1.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(v => v === 0 || v === 1),
    notes: [
      'Delete the 0 at index 4. The three ones before it and the two ones after it become one run of 5.',
      'Delete the only 0. All three ones then stand together.',
      'There is no 0 to delete, so one of the three ones must go. Two are left.',
    ],
  },
  ask: 'An array holds only 0 and 1. You must delete exactly one element. Return the length of the longest run of ones in what is left.',
  signals: ['Longest run of ones when one element may be skipped.', 'Say it another way: the longest window with at most one zero, minus the one deleted element.'],
  hints: ['Which element is best to delete: a zero between two runs of ones, or something else?', 'A window with at most one zero becomes a clean run of ones after one deletion. Its length drops by exactly 1.', 'Remember the index of the last zero. When a new zero arrives, move left to just after the older zero. Record r − left each step.'],
  idea: 'Delete the zero of a window with one zero, and all its other elements are ones. The longest window has no zero only when the whole array has none, and then a 1 must go. So the answer is always the longest window with at most one zero, minus 1. When a second zero arrives, the window must start right after the older zero, so left can jump there in one step.',
  steps: ['Set left = 0, lastZero = −1 and best = 0.', 'For each r: if nums[r] is 0, set left = lastZero + 1 and then lastZero = r.', 'Set best to the larger of best and r − left.', 'Return best.'],
  key: 'Find the longest window with at most one zero, then take 1 away for the deleted element.',
  recap: ['Remember the last zero: at first there is none.', 'A new zero comes: the window now starts right after the older zero.', 'Measure the window without one element: right end minus left end.', 'All ones: one element must still be deleted, and this formula already does it.'],
  cx: 'O(n) time: r visits each index once, and left jumps in one step. O(1) space: only the last zero and three numbers are kept.',
  traps: ['Returning the window length r − left + 1. One element is always deleted, so the count of ones is r − left.', 'Counting only the ones inside the window. For an array of n ones that gives n, but one of them must be deleted, so the answer is n − 1.', 'Updating lastZero before using it for the jump. Left then lands after the new zero and the window loses everything.'],
  follow: 'The usual template also works: count zeros and move left one step at a time while the count is above 1. With up to k deletions, use the window of 1004, but count only the ones inside it.',
  fn: 'longestSubarray',
  code: [
    'function longestSubarray(nums) {',
    '  let left = 0, lastZero = -1, best = 0;',
    '  for (let r = 0; r < nums.length; r++) {',
    '    if (nums[r] === 0) {',
    '      left = lastZero + 1;            // jump past the older zero',
    '      lastZero = r;                   // the window keeps this zero only',
    '    }',
    '    best = Math.max(best, r - left);  // window length minus the deleted element',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [0, 1, 1, 1, 0, 1, 1, 0, 1] }, { nums: [1, 1, 0, 1] }, { nums: [1, 1, 1] }],
  gen: () => ({ nums: R(2 + Math.floor(Math.random() * 8), 0, 3).map(x => (x ? 1 : 0)) }),
  tests: [[{ nums: [1, 1, 0, 1] }, 3], [{ nums: [0, 1, 1, 1, 0, 1, 1, 0, 1] }, 5], [{ nums: [1, 1, 1] }, 2], [{ nums: [0] }, 0], [{ nums: [1] }, 0], [{ nums: [0, 0] }, 0], [{ nums: [1, 0, 0, 1, 1] }, 2]],
  // Slow and independent: really delete each element in turn and measure the longest run of ones that is left.
  brute: d => { let best = 0; for (let i = 0; i < d.nums.length; i++) { const rest = d.nums.filter((v, x) => x !== i); best = Math.max(best, ...rest.join('').split('0').map(run => run.length)); } return best; },
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F); let left = 0, lastZero = -1, best = 0, bw = null;
    const show = r => [A('nums', a, { cls: x => (x === lastZero && x >= left && x <= r ? 'bad' : x >= left && x <= r ? 'sel' : bw && x >= bw[0] && x <= bw[1] ? 'hit' : x < left ? 'out' : ''), ptrs: [{ n: 'left', i: left, c: 'p1' }, { n: 'r', i: r, c: 'p2' }].filter(p => p.i >= 0 && p.i < n) })];
    const vars = r => [['left', left], ['r', r], ['lastZero', lastZero], ['best', best]];
    s(2, 'The window nums[left..r] may hold at most one zero. Delete this zero, or a 1 if there is none. Then r − left ones stay.', show(-1), [['left', 0], ['lastZero', -1], ['best', 0]]);
    for (let r = 0; r < n; r++) {
      if (a[r] === 0) {
        const old = lastZero, oldLeft = left, right = String(old + 1);
        left = lastZero + 1; lastZero = r;
        s(6, old === -1 ? `Index ${r} holds 0. It is the first zero, so left = −1 + 1 = 0 and the window keeps it. lastZero = ${r}.` : `Index ${r} holds 0. The older zero at index ${old} must leave, so left jumps to ${left}. lastZero = ${r}.`, show(r), vars(r),
          { ask: { q: `Index ${r} holds 0. ${old === -1 ? 'No zero was seen before' : 'The last zero was at index ' + old}, and left is ${oldLeft}. Where is left after this step?`, right, wrong: others(right, [String(r + 1), String(r), String(oldLeft + 1), String(Math.max(old, 0))]) } });
      }
      const len = r - left; let isNew = false; if (len > best) { best = len; bw = [left, r]; isNew = true; }
      s(8, `${a[r] === 1 ? 'Index ' + r + ' holds 1. ' : ''}Window [${left}..${r}] has ${r - left + 1} ${r === left ? 'element' : 'elements'}. One is deleted, so r − left = ${len} ${len === 1 ? 'one stays' : 'ones stay'}. ${isNew ? 'New best = ' + best + '.' : 'best stays ' + best + '.'}`, show(r), vars(r));
    }
    const z = bw ? a.slice(bw[0], bw[1] + 1).indexOf(0) : -1;
    s(10, bw ? `Return ${best}. The best window is indexes ${bw[0]} to ${bw[1]}. ${z >= 0 ? 'Delete its 0 at index ' + (bw[0] + z) : 'It has no zero, so delete a 1 at one end'} and ${best === 1 ? '1 one stays' : best + ' ones stay in a row'}.` : 'No window leaves a single 1 after the deletion, so the answer is 0.', [A('nums', a, { cls: x => (bw && x >= bw[0] && x <= bw[1] ? 'hit' : 'pre') })], [['best', best]], { end: true });
    F.res = best; return F;
  },
});
})();
