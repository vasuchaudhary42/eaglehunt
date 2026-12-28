// Full lessons for js/problems/sw-2.js: windows that slide over text and arrays (567, 209, 30, 438).
(() => {
const count = (t, c) => [...t].filter(x => x === c).length;
// A row of cells: the window from..to is marked, everything before it is finished.
const row = (label, vals, from, to, ptrs = [], extra = {}) => A(label, [...vals], { cls: i => extra[i] || (i < from ? 'pre' : i <= to ? 'sel' : ''), ptrs });

// 567: the window of s2 and the two rows of counts. Letters that are not shown are 0 in both rows, so they are equal.
const perm = (s1, s2, from, to, letters) => {
  const w = s2.slice(from, to + 1), same = c => count(s1, c) === count(w, c), off = letters.filter(c => !same(c)).length;
  return [row(`s2, the window is "${w}"`, s2, from, to), G(`letter counts: ${26 - off} of 26 letters are equal`, [letters.map(c => ({ v: count(s1, c), c: '' })), letters.map(c => ({ v: count(w, c), c: same(c) ? 'hit' : 'bad' }))], { rh: ['s1', 'window'], ch: letters })];
};
const L1 = ['a', 'b', 'd', 'e', 'i', 'o'];

DSA.lesson(567, {
  hand: {
    ask: 'Does s2 hold the letters of s1, in any order, side by side?',
    why: 'At index 3 of s2 stands "ba". It has one a and one b, just like "ab". One such piece is enough, so the answer is true.',
    wrong: [
      [false, 'This looks only for "ab" itself. The letters may come in any order, so "ba" counts too.'],
    ],
  },
  ideas: [
    {
      name: 'Sort every piece', cx: ['O(n × k log k)', 'O(k)'],
      say: 'Sort the letters of s1. Then take each piece of s2 with the same length, sort it too, and compare. Here n and k are the lengths of s2 and s1.',
      code: ['function checkInclusion(s1, s2) {', '  const k = s1.length, sort = t => [...t].sort().join("");', '  const goal = sort(s1);', '  for (let i = 0; i + k <= s2.length; i++)', '    if (sort(s2.slice(i, i + k)) === goal) return true;', '  return false;', '}'],
      slow: { steps: n => (n / 2) * (n / 2), why: 'Each piece is read and sorted from zero. These steps count only the reading, for an s1 half as long as s2.' },
      learn: 'The order does not matter. Only how often each letter occurs matters.',
    },
    {
      name: 'Compare all counts', cx: ['O(26 × n)', 'O(1)'],
      say: 'Keep 26 counts for s1 and 26 for the window. When the window moves, add one letter and take one away. Then compare all 26 pairs.',
      code: ['function checkInclusion(s1, s2) {', '  const k = s1.length, want = Array(26).fill(0), have = Array(26).fill(0);', '  for (const c of s1) want[c.charCodeAt(0) - 97]++;', '  for (let i = 0; i < s2.length; i++) {', '    have[s2.charCodeAt(i) - 97]++;', '    if (i >= k) have[s2.charCodeAt(i - k) - 97]--;', '    if (want.every((n, c) => n === have[c])) return true;', '  }', '  return false;', '}'],
      slow: { steps: n => 26 * n, why: 'This is good enough for many interviews. But after each move it compares 26 pairs, and at least 24 of them did not change.' },
      learn: 'One move changes at most two counts. So remember how many letters are equal, and correct only that number.',
    },
  ],
  best: { name: 'Count the equal letters', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'letters in s2', n: [10, 1000, 10000] },
  see: () => [
    { note: 's1 is "ab" and the first window is "ei". Four letters differ: a and b are missing, e and i are too many. The other 22 letters are equal. Most of them are 0 in both rows. We call the number of equal letters matches. It starts at 22.', panels: perm('ab', 'eidbaooo', 0, 1, L1) },
    { ask: { q: 'The window moves by one: d enters and e leaves. What happens to matches?', right: 'One pair breaks and one is repaired, so it stays 22', wrong: ['It goes up, because one wrong letter left the window', 'We must compare all 26 pairs again to know'] },
      note: 'd was equal at 0 and is now 1, so that pair breaks: 21. e falls back to 0, so its pair is equal again: 22. The other counts did not move.', panels: perm('ab', 'eidbaooo', 1, 2, L1) },
    { note: 'b enters and i leaves. Both pairs become equal, so matches goes up by two, to 24. Only a and d still differ.', panels: perm('ab', 'eidbaooo', 2, 3, L1) },
    { ask: { q: 'a enters and d leaves. Now matches is 26. What do we know about the window?', right: 'It is a rearrangement of s1', wrong: ['It has the right letters, but the order must still be checked', 'It has all letters of s1 and maybe some others'] },
      note: 'All 26 counts agree. So the window has the letters of s1, each as often as s1 does, and nothing else. We can return true.', panels: perm('ab', 'eidbaooo', 3, 4, L1) },
    { ask: { q: 'Another text: the window is "ao" and one more o enters. The count of o goes from 1 to 2, but s1 has no o. What does this o do to matches?', right: 'Nothing', wrong: ['It lowers matches by 1', 'It raises matches by 1'], show: perm('ab', 'eidboaoo', 5, 6, L1) },
      note: 'The o pair was already broken at 1, and it is still broken at 2. matches falls only when a count leaves the equal value. Here it falls from 24 to 23 because a left.', panels: perm('ab', 'eidboaoo', 6, 7, L1) },
  ],
  parts: [
    { name: 'Too long', lines: [2, 2], what: 'Return false if s1 is longer than s2.', why: 'No window fits, and the first loop would read past the end of s2.' },
    { name: 'First window', lines: [3, 8], what: 'Count the letters of s1 and of the first k letters of s2.', why: 'The window always has k letters, so one loop can fill both lists.' },
    { name: 'Count the equal pairs', lines: [9, 10], what: 'Compare all 26 pairs once and store how many agree.', why: 'This full comparison is needed only here. After it, small corrections are enough.' },
    { name: 'Check and name the two', lines: [11, 13], what: 'Return true if the window fits. Otherwise find the letter that enters and the one that leaves.', why: 'The window ends before index i, so the letter at i − k is its oldest one.' },
    { name: 'A letter enters', lines: [14, 16], what: 'Raise its count. Add a match if the pair is equal now, or remove one if it was equal just before.', why: 'One above the wanted count means that the pair was equal a moment ago.' },
    { name: 'A letter leaves', lines: [17, 19], what: 'Lower its count and correct matches in the same way.', why: 'Now the count comes from above, so "just broken" means one below.' },
    { name: 'Last window', lines: [21, 21], what: 'Check matches one more time.', why: 'The loop checks a window before it moves on. The last window is never checked inside.' },
  ],
  build: {
    gaps: [
      { line: 13, q: 'Which letters enter and leave?', wrong: ['const add = s2.charCodeAt(i) - A, drop = s2.charCodeAt(i - k + 1) - A;'], why: ['The window covers i − k to i − 1 before the move. Its first letter stands at i − k.'] },
      { line: 16, q: 'A letter came in and its pair is not equal. When does matches fall?', wrong: ['else matches--;', 'else if (have[add] > want[add]) matches--;'], why: ['The pair may have been unequal before too. Then there is no match to take away.', 'A second or third extra copy lowers matches again, but the pair can break only once.'] },
      { line: 19, q: 'A letter left and its pair is not equal. When does matches fall?', wrong: ['else matches--;', 'else if (have[drop] === want[drop] + 1) matches--;'], why: ['If the pair was already unequal, nothing is lost by this step.', 'The count goes down here. One above the goal means that it was two above just before. That pair was not equal, so nothing breaks.'] },
      { line: 21, q: 'What do we return after the loop?', wrong: ['return false;'], why: ['The last window was completed in the last round, and nobody has checked it yet.'] },
    ],
  },
  say: [
    'A piece of s2 is a rearrangement of s1 when both have the same letter counts. So I need a window as long as s1.',
    'I could compare all 26 counts after each move. But a move changes only two of them.',
    'So I keep the number of letters whose counts agree. I correct it for the letter that enters and the letter that leaves.',
    'When it is 26, the window fits. That is O(n) time and O(1) space, because there are always 26 counts.',
  ],
});

// 209: the numbers with the window and its sum.
const N = [2, 3, 1, 2, 4, 3];
const win = (from, to) => { const w = N.slice(from, to + 1), t = w.reduce((a, b) => a + b, 0); return [row(`${w.join(' + ')} = ${t}, ${t >= 7 ? 'enough for' : 'below'} 7`, N, from, to, [{ n: 'left', i: from, c: 'p1' }, { n: 'right', i: to, c: 'p2' }])]; };

DSA.lesson(209, {
  hand: {
    ask: 'How long is the shortest unbroken piece with a sum of 7 or more?',
    why: 'No single value reaches 7. The last two values make 4 + 3 = 7, so a piece of length 2 is enough.',
    wrong: [
      [4, 'This is the first piece that reaches 7 from the left: 2 + 3 + 1 + 2 = 8. A later piece is shorter.'],
      [3, '1 + 2 + 4 is exactly 7. But an exact sum does not make it the shortest piece: 4 + 3 needs only two values.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Take each index as a start. Add values until the sum reaches the target. Note the length and go to the next start.',
      code: ['function minSubArrayLen(target, nums) {', '  let best = Infinity;', '  for (let i = 0; i < nums.length; i++) {', '    let sum = 0;', '    for (let j = i; j < nums.length; j++) {', '      sum += nums[j];', '      if (sum >= target) { best = Math.min(best, j - i + 1); break; }', '    }', '  }', '  return best === Infinity ? 0 : best;', '}'],
      slow: { steps: n => n * n / 2, why: 'Each start throws the sum away and begins at 0. If the target is large, nearly the whole rest of the array is added again for each start.' },
      learn: 'A start needs only the first end that works. The next start can keep the sum, minus one value.',
    },
  ],
  best: { name: 'Grow and shrink', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'From index 0 we first reach 7 at index 3, with length 4. Can a later end give this start a shorter piece?', right: 'No, a later end only makes it longer', wrong: ['Yes, if the next values are large', 'Yes, if the sum then becomes exactly 7'], show: win(0, 3) },
      note: 'So the start at index 0 is finished with length 4. Its value 2 leaves the window and never comes back. The sum falls to 6.', panels: win(1, 3) },
    { ask: { q: 'The new start is index 1. Must right go back and try the ends 1 and 2 for it?', right: 'No, those pieces are below 7', wrong: ['Yes, a new start needs all its ends', 'Yes, one of them may give a length below 4'] },
      note: 'With the extra 2 in front, the ends 1 and 2 gave only 5 and 6. Without the 2 they give even less, because all values are positive. So right only goes forward. It takes in the 4.', panels: win(1, 4) },
    { note: 'The sum 10 is enough, so this piece of length 4 is noted. Then 3 leaves. The sum is 7, and that is still enough.', panels: win(2, 4) },
    { ask: { q: 'We just removed one value, and 1 + 2 + 4 still reaches 7. What comes next?', right: 'Note length 3 and remove one more', wrong: ['Take in the next value on the right', 'Stop, because the sum is exactly 7'] },
      note: 'One new value on the right can allow several steps on the left. We shrink until the sum is below 7. Now it is 6, and the best length is 3.', panels: win(3, 4) },
    { note: 'The last value 3 comes in and the sum is 9. The length is 3 again. Then 2 leaves, and 4 + 3 is still 7. The best length is now 2.', panels: win(4, 5) },
    { ask: { q: 'The shrinking loop stands inside the loop over right. How many values can it remove in the whole run, for 6 values?', right: '6 at most', wrong: ['36 at most, 6 in each round', '21 at most, one for each possible piece'] },
      note: 'A value enters once and leaves at most once. Here 6 values entered. 5 left, because the 4 also goes out after length 2 is noted. That makes 11 steps, not 6 × 6. The time is O(n).', panels: [A('steps over each value: entered + left', [2, 2, 2, 2, 2, 1], { cls: i => (i < 5 ? 'pre' : 'sel') })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'An empty window with sum 0, and no best length yet.', why: 'Infinity is larger than any real length, so the first good window always replaces it.' },
    { name: 'Grow', lines: [3, 4], what: 'Take in one value on the right.', why: 'Only growing can raise the sum, because every value is positive.' },
    { name: 'Note and shrink', lines: [5, 9], what: 'While the sum is enough: note the length, then drop the left value.', why: 'This start has met its first good end. Longer pieces from it are of no use.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the best length, or 0 if no window was good.', why: 'If the whole array is below the target, best is still Infinity.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When do we shrink?', wrong: ['if (sum >= target) {', 'while (sum > target) {'], why: ['One large value can make several left values useless. One removal per round is not enough.', 'A sum equal to the target is good too. This version never notes it.'] },
      { line: 6, q: 'What do we note about a good window?', wrong: ['best = Math.min(best, right - left);', 'best = right - left + 1;'], why: ['From index 4 to index 5 there are two values, not one. Both ends count.', 'A later good window can be longer than an earlier one. Keep the smaller length.'] },
      { line: 11, q: 'What do we return?', wrong: ['return best;'], why: ['If no window was good, the caller gets Infinity. The task asks for 0.'] },
    ],
  },
  say: [
    'All values are positive. So a longer window has a larger sum, and a shorter window has a smaller one.',
    'I move the right end until the sum reaches the target. Then I note the length and drop values from the left while it is still enough.',
    'A dropped start is finished: any later end would only give a longer piece.',
    'Each value enters once and leaves at most once. So it is O(n) time and O(1) space.',
  ],
});

// 30: the text in pieces of one word length, and the words the window holds.
const T30 = 'barfoothefoobarman';
const cuts = (label, cls = () => '') => G(label, [0, 1, 2].map(c => Array.from({ length: 6 }, (_, j) => { const w = T30.slice(c + 3 * j, c + 3 * j + 3); return w.length === 3 ? { v: w, c: cls(c, j) } : { v: '', c: 'out' }; })), { rh: ['from 0', 'from 1', 'from 2'] });
const pieces = (label, vals, from, to, words, extra) => [row(label, vals, from, to, [], extra), G('copies in the window', [words.map(w => ({ v: vals.slice(from, to + 1).filter(x => x === w).length, c: '' })), words.map(() => ({ v: 1, c: '' }))], { rh: ['window', 'list'], ch: words })];
const P1 = ['bar', 'foo', 'the', 'foo', 'bar', 'man'], P2 = ['cd', 'ab', 'ef', 'ab', 'cd'], W2 = ['ab', 'cd', 'ef'];

DSA.lesson(30, {
  hand: {
    ask: 'Where do "foo" and "bar" stand directly one after another, in any order?',
    why: '"barfoo" starts at index 0 and "foobar" starts at index 9. Both use each word once, with nothing in between.',
    wrong: [
      [[9], 'This finds only "foobar", the order of the list. The words may come in any order.'],
      [[0, 3, 9, 12], 'These are all the places where one word starts. We need the places where a chain of both words starts.'],
    ],
  },
  ideas: [
    {
      name: 'Check every start', cx: ['O(n × m × L)', 'O(m × L)'],
      say: 'Go to each index of s. Read one word after another and count the copies. Here s has n letters, and the list has m words of L letters.',
      code: ['function findSubstring(s, words) {', '  const len = words[0].length, k = words.length, out = [], need = new Map();', '  for (const w of words) need.set(w, (need.get(w) || 0) + 1);', '  for (let i = 0; i + k * len <= s.length; i++) {', '    const have = new Map();', '    let used = 0;', '    while (used < k) {', '      const w = s.slice(i + used * len, i + (used + 1) * len);', '      have.set(w, (have.get(w) || 0) + 1);', '      if (have.get(w) > (need.get(w) || 0)) break;', '      used++;', '    }', '    if (used === k) out.push(i);', '  }', '  return out;', '}'],
      slow: { steps: n => (n / 2) * (n / 2), why: 'Start 0 and start 3 read mostly the same words, and each start counts them again. The steps are for words of 3 letters that fill half of s.' },
      learn: 'Cut the text into words once. Then slide over whole words instead of single letters.',
    },
    {
      name: 'Cut once from index 0', cx: ['O(n × m log m)', 'O(n)'],
      say: 'Cut s into pieces of one word length. Then look at each group of neighbouring pieces, sort it and compare it with the sorted list.',
      code: ['function findSubstring(s, words) {', '  const len = words[0].length, k = words.length, out = [], pieces = [];', '  for (let i = 0; i + len <= s.length; i += len) pieces.push(s.slice(i, i + len));', '  const goal = [...words].sort().join();', '  for (let i = 0; i + k <= pieces.length; i++)', '    if (pieces.slice(i, i + k).sort().join() === goal) out.push(i * len);', '  return out;', '}'],
      fails: { d: { s: 'xfoobar', words: ['foo', 'bar'] }, why: 'The pieces are "xfo" and "oba". The match starts at index 1, so the cut goes through the middle of both words.' },
      learn: 'A match can start at any index, so we need more than one cut. How many cuts are really different?',
    },
  ],
  best: { name: 'One window per cut', cx: ['O(n × L)', 'O(m × L)'], steps: n => 3 * n },
  sizes: { of: 'letters in s', n: [20, 1000, 10000] },
  see: () => [
    { ask: { q: 'All words have 3 letters. We cut the text from index 0, from index 1, and so on. How many different cuts are there?', right: '3', wrong: ['18, one for each letter of s', '6, one for each piece'], show: [A('s', [...T30])] },
      note: 'A cut from index 3 gives the same pieces as the cut from 0, only without the first one. So three cuts cover every possible start. In each row we can now slide a window over whole pieces.', panels: [cuts('the same text, cut in three ways')] },
    { note: 'Look at the first row. The list is "foo", "bar". The window takes in "bar" and "foo". It holds two pieces, as many as the list, so index 0 is an answer.', panels: pieces('cut from 0', P1, 0, 1, ['foo', 'bar']) },
    { ask: { q: 'The next piece is "the". It is not in the list. Where can the next match in this row start?', right: 'After "the"', wrong: ['At "foo", one piece further', 'Inside "the", one letter further'] },
      note: 'Every window that contains "the" is wrong. So the window is emptied and begins again behind it. That is piece 3, or index 9 in the text. Starts inside a piece belong to the other two rows.', panels: pieces('the window begins after "the"', P1, 3, 3, ['foo', 'bar'], { 2: 'bad' }) },
    { ask: { q: 'A new list: "ab", "cd", "ef". This window is a match. The next piece is "ab" again. What must leave?', right: '"cd" and the first "ab"', wrong: ['Only the first "ab"', 'The whole window, as with "the"'], show: pieces('text "cdabefabcd", cut from 0', P2, 0, 2, W2) },
      note: 'The list has one "ab", so no window may hold two. A window has no holes, so we drop pieces from the left until one "ab" is gone. "cd" stands before it and goes too. "ef" can stay: it may still be in a match with the new "ab".', panels: pieces('two pieces were dropped on the left', P2, 2, 3, W2) },
    { ask: { q: '"cd" comes in. The window holds 3 pieces and the list has 3 words. Must we still compare the copies of each word?', right: 'No, the number 3 is enough', wrong: ['Yes, a word may be there twice', 'Yes, a word may still be missing'] },
      note: 'We never allow more copies than the list has. So 3 allowed pieces can only be the whole list. The window starts at piece 2, and that is index 4 in the text.', panels: pieces('all three words', P2, 2, 4, W2) },
  ],
  parts: [
    { name: 'Count the list', lines: [2, 4], what: 'Store how often each word is in the list.', why: 'The same word can be in the list twice, so a set is not enough.' },
    { name: 'One round per cut', lines: [5, 7], what: 'For each start below the word length, begin with an empty window.', why: 'From one word length on, the same pieces come again.' },
    { name: 'Read one piece', lines: [8, 13], what: 'Cut out the next piece. If it is not a word of the list, empty the window and go on behind it.', why: 'No match can contain this piece.' },
    { name: 'Not too many copies', lines: [14, 18], what: 'Count the piece. While it has too many copies, drop pieces from the left.', why: 'After this, no word in the window has more copies than the list allows.' },
    { name: 'Record', lines: [19, 22], what: 'If the window holds k pieces, note its start.', why: 'k allowed pieces must be exactly the list. No second comparison is needed.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which starts do we need for the cuts?', wrong: ['for (let start = 0; start < s.length; start++) {', 'for (let start = 0; start < k; start++) {'], why: ['From index len on, the pieces of an earlier cut come again. The same answers are found several times.', 'k is the number of words. The number of different cuts depends on the length of one word.'] },
      { line: 11, q: 'The piece is not in the list. What do we do with the window?', wrong: ['have.clear(); used = 0; left = r;', 'left = r + len;'], why: ['Now the window begins with the wrong piece. It must begin after it.', 'left has moved, but the old copies are still counted. The counts and the window no longer agree.'] },
      { line: 15, q: 'When do we drop pieces on the left?', wrong: ['if (have.get(w) > need.get(w)) {', 'while (used > k) {'], why: ['The leftmost piece may be another word. Then the extra copy is still inside after one drop.', 'The window can hold two copies of one word long before it has more than k pieces.'] },
    ],
  },
  say: [
    'All words have the same length L, so I read the text in pieces of L letters.',
    'There are only L different ways to cut the text. I slide one window over the pieces of each cut.',
    'If a piece is not in the list, I start again after it. If a word has too many copies, I drop pieces from the left until it fits.',
    'So the window never has more copies than allowed. When it has as many pieces as the list has words, it is a match.',
    'Each piece enters and leaves at most once. With L cuts and slices of L letters, that is O(n × L).',
  ],
});

// 438: the window of s, and for each letter how many copies the window lacks (below 0: extra copies).
const S4 = 'cbaebabacd';
const need = (from, to, mark = '') => {
  const w = S4.slice(from, to + 1), ls = ['a', 'b', 'c', 'e'], v = ls.map(c => count('abc', c) - count(w, c)), miss = v.reduce((t, x) => t + Math.max(x, 0), 0);
  return [row(`s, the window is "${w}"`, S4, from, to), G(`need for p = "abc": missing = ${miss}`, [v.map((x, i) => ({ v: x < 0 ? '−' + -x : x, c: ls[i] === mark ? 'on' : x > 0 ? 'bad' : x < 0 ? 'r2' : '' }))], { rh: ['need'], ch: ls })];
};

DSA.lesson(438, {
  hand: {
    ask: 'At which indexes of s does a piece with the letters a, b and c start?',
    why: '"cba" starts at index 0 and "bac" starts at index 6. Every other piece of three letters has a wrong letter or one letter twice.',
    wrong: [
      [[0, 4, 5, 6], 'At index 4 stands "bab" and at index 5 "aba". All their letters are in p, but one letter is there twice and c is missing.'],
      [[2, 8], 'These are the indexes where the pieces end. The task asks where they start.'],
    ],
  },
  ideas: [
    {
      name: 'Count every piece', cx: ['O(n × k)', 'O(1)'],
      say: 'Take each piece of s that is as long as p. Copy the counts of p and take away each letter of the piece. Here k is the length of p.',
      code: ['function findAnagrams(s, p) {', '  const goal = {}, out = [];', '  for (const c of p) goal[c] = (goal[c] || 0) + 1;', '  for (let i = 0; i + p.length <= s.length; i++) {', '    const left = { ...goal };', '    let ok = true;', '    for (let j = i; j < i + p.length && ok; j++) {', '      if (left[s[j]] > 0) left[s[j]]--;', '      else ok = false;', '    }', '    if (ok) out.push(i);', '  }', '  return out;', '}'],
      slow: { steps: n => (n / 2) * (n / 2), why: 'Two neighbouring pieces share all letters but one at each end. Yet each piece is counted from zero. The steps are for a p half as long as s.' },
      learn: 'When the window moves, one letter enters and one leaves. Correct the old count, do not start again.',
    },
    {
      name: 'One simple counter', cx: ['O(n)', 'O(1)'],
      say: 'missing starts at the length of p. A letter of p that enters lowers it. A letter of p that leaves raises it. At 0 we have a match.',
      code: ['function findAnagrams(s, p) {', '  const letters = new Set(p), out = [];', '  let missing = p.length;', '  for (let i = 0; i < s.length; i++) {', '    if (letters.has(s[i])) missing--;', '    if (i >= p.length && letters.has(s[i - p.length])) missing++;', '    if (missing === 0) out.push(i - p.length + 1);', '  }', '  return out;', '}'],
      fails: { d: { s: 'aab', p: 'ab' }, why: 'The window "aa" lowers the counter twice, so it looks complete. But the second a did not help: b is still missing.' },
      learn: 'A letter helps only if the window still needs it. So we need one number per letter.',
    },
  ],
  best: { name: 'Need per letter', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'letters in s', n: [10, 1000, 30000] },
  see: () => [
    { note: 'need starts as the counts of p: 1 for a, b and c. Each letter that enters takes 1 away. After c, b and a all are 0 and nothing is missing. Index 0 is an answer.', panels: need(0, 2) },
    { ask: { q: 'Next, e enters. p has no e, so need of e falls from 0 to −1. What happens to missing?', right: 'Nothing, because e was not needed', wrong: ['It falls to −1, one letter more came in', 'It rises to 1, because e is a wrong letter'] },
      note: 'Below 0 means: the window has more copies than p uses. An extra letter does not fill a gap, so missing stays as it is.', panels: need(0, 3, 'e') },
    { ask: { q: 'The window has 4 letters now, one too many. So c leaves on the left, and need of c rises from 0 to 1. What happens to missing?', right: 'It rises to 1', wrong: ['It stays 0, because e took the place of c', 'It falls, because the window got shorter'] },
      note: 'A need above 0 is a real gap: the window has no c any more. missing is always the sum of the numbers above 0.', panels: need(1, 3, 'c') },
    { note: 'Three moves later the window is "bab". The second b is an extra copy, so need of b is −1. Only c is still missing.', panels: need(4, 6, 'b') },
    { ask: { q: 'Now a enters and the left b leaves. That b belongs to p, and its need rises from −1 to 0. Does missing rise too?', right: 'No, one b is still in the window', wrong: ['Yes, a letter of p has left the window', 'Yes, because need of b went up'] },
      note: 'Only an extra copy left. missing rises only when need gets above 0. The simple counter would raise missing here, because it cannot see the second b.', panels: need(5, 7, 'b') },
    { note: 'c enters and was needed, so missing falls to 0. The left a leaves, but it was an extra copy. Three needed letters fill all three places, so index 6 is an answer.', panels: need(6, 8, 'c') },
  ],
  parts: [
    { name: 'What p needs', lines: [2, 4], what: 'Count the letters of p. At the start, all of them are missing.', why: 'need tells us about each letter. missing tells us in one number if we are done.' },
    { name: 'A letter enters', lines: [5, 8], what: 'If it was still needed, lower missing. Then lower its need in every case.', why: 'The test must come before the change, while need still shows the old state.' },
    { name: 'A letter leaves', lines: [9, 13], what: 'If the window is too long, give the left letter back. If its need is above 0 now, raise missing.', why: 'Here the test comes after the change: a need above 0 means that no extra copy was left.' },
    { name: 'Record', lines: [14, 16], what: 'If nothing is missing, note where the window starts.', why: 'The window is as long as p. When all letters of p are inside, there is no place for another one.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'A letter enters. When does it lower missing?', wrong: ['if (need.has(enter)) missing--;', 'if ((need.get(enter) || 0) >= 0) missing--;'], why: ['A second copy of a letter also lowers missing here, even when p uses only one.', 'A need of 0 means that the window has enough of this letter. One more does not help.'] },
      { line: 12, q: 'A letter left and its need went up. When does missing rise?', wrong: ['missing++;', 'if (need.get(leave) >= 0) missing++;'], why: ['If an extra copy or a wrong letter leaves, the window has lost nothing.', 'A need of 0 means that exactly enough copies are still inside. Nothing is missing.'] },
      { line: 14, q: 'What do we record for a match?', wrong: ['if (missing === 0) out.push(i);', 'if (missing === 0) out.push(i - p.length);'], why: ['i is the last index of the window. The task asks for the first one.', 'This is the letter just before the window. The window starts one place later.'] },
    ],
  },
  say: [
    'An anagram of p has the length of p, so I slide a window of that length over s.',
    'For each letter I keep how many copies the window still needs. Below 0 means that it has extra copies.',
    'missing is the number of letters the window still lacks. It falls only when a needed letter enters, and rises only when a needed letter leaves.',
    'When missing is 0, I note the start. Each letter enters and leaves once: O(n) time and O(1) space.',
  ],
});
})();
