// Full lessons for js/problems/sw-1.js.
(() => {
// The window from l to r. Places before l are ruled out as starts. o.at gives single cells another colour, o.n names the pointers.
const win = (label, vals, l, r, o = {}) => A(label, [...vals], {
  cls: i => (o.at && o.at[i]) || (i < l ? 'out' : i <= r ? 'sel' : ''),
  ptrs: [{ n: (o.n || ['left', 'r'])[0], i: l, c: 'p1' }, { n: (o.n || ['left', 'r'])[1], i: r, c: 'p2' }],
});

// 3: one string for the whole lesson. It has a real repeat (b) and an old copy that no longer matters (a).
const S3 = 'abcdbea', w3 = (label, l, i, at) => win(label, S3, l, i, { at, n: ['left', 'i'] });
const seen3 = (...x) => L('last seen', x);

DSA.lesson(3, {
  call: (f, d) => f(d.s),
  hand: {
    preset: 1,
    ask: 'How long is the longest piece of this string in which no letter appears twice?',
    why: 'The piece "wke" has three different letters. "kew" has three too. Each piece of length 4 holds w twice.',
    wrong: [
      [4, 'This is "pwke". It skips the second w, so it is not one unbroken piece.'],
      [2, 'This is "pw", and then it stops at the first repeat. A longer piece starts later.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n × m)', 'O(m)'],
      say: 'Take each index as a start. Read to the right and put the letters into a set, until one is already there.',
      code: ['function lengthOfLongestSubstring(s) {', '  let best = 0;', '  for (let i = 0; i < s.length; i++) {', '    const seen = new Set();', '    for (let j = i; j < s.length && !seen.has(s[j]); j++) {', '      seen.add(s[j]);', '      best = Math.max(best, seen.size);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * Math.min(n, 95), why: 'Here m is the number of different characters, up to 95 on a keyboard. Each start can read that many, and the start before it has already read most of them.' },
      learn: 'Do not read letters again. Keep what we know about them and walk only once.',
    },
    {
      name: 'Empty the set', cx: ['O(n)', 'O(m)'],
      say: 'Walk once with one set. When a letter is already in the set, empty the set and start a new piece at this letter.',
      code: ['function lengthOfLongestSubstring(s) {', '  let seen = new Set(), best = 0;', '  for (const c of s) {', '    if (seen.has(c)) seen = new Set();', '    seen.add(c);', '    best = Math.max(best, seen.size);', '  }', '  return best;', '}'],
      fails: { d: { s: S3 }, why: 'At the second b the set is emptied. That also throws away c and d, which stand between the two b and are still good. The best piece is "cdbea", and it needs them.' },
      learn: 'After a repeat, throw away only what must go.',
    },
  ],
  best: { name: 'Window with a jump', cx: ['O(n)', 'O(m)'], steps: n => n }, sizes: { of: 'characters', n: [10, 1000, 50000] },
  see: () => [
    { note: 'The window is "abcd". It has no repeat, and its length is 4. The next letter is a second b, at index 4. What exactly must go?', panels: [w3('the b at index 4 wants to come in', 0, 4, { 1: 'on', 4: 'on' })] },
    { ask: { q: 'The window must now end at this new b. What is the first start that works?', right: 'Index 2, just after the old b', wrong: ['Index 1, at the old b', 'Index 4, at the new b'] },
      note: 'A piece that starts at 0 or 1 holds both b. Every longer piece from there holds both too, so these starts are out for good. The letters c and d stay.', panels: [w3('left jumps past the old b', 2, 4)] },
    { note: 'To jump in one step, we must know where the old b stands. So a map keeps the last index of each letter. It said b → 1, so left became 1 + 1. Now b gets its new index, 4.', panels: [w3('the map gave the jump', 2, 4, { 4: 'on' }), seen3('a → 0', 'b → 4', 'c → 2', 'd → 3')] },
    { ask: { q: 'The e came in. Now a comes, and the map says a → 0. left is 2. What does left do?', right: 'It stays at 2', wrong: ['It goes to 1, just after the old a', 'It jumps to 6, the new a'], show: [w3('the a at index 6 wants to come in', 2, 6, { 0: 'on', 6: 'on' }), seen3('a → 0', 'b → 4', 'c → 2', 'd → 3', 'e → 5')] },
      note: 'The old a is not in the window, so it is no repeat. The window grows to "cdbea", with length 5. This is the best one.', panels: [w3('the old a is outside', 2, 6, { 2: 'hit', 3: 'hit', 4: 'hit', 5: 'hit', 6: 'hit' }), seen3('a → 6', 'b → 4', 'c → 2', 'd → 3', 'e → 5')] },
    { note: 'This is the bug to avoid. If left follows the map without a check, it goes back to 1. Then both b are inside again. So we jump only when the old copy stands at left or after it.', panels: [w3('wrong: left went back to 1', 1, 6, { 1: 'bad', 4: 'bad' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Make a map from letter to last index, and an empty window. Then let i take in one letter at a time.', why: 'The map answers "where is the old copy?" without a search.' },
    { name: 'Repair', lines: [4, 5], what: 'If this letter is already inside the window, move left to the place after the old copy.', why: 'Only the new letter can be a repeat, so one jump makes the window good again.' },
    { name: 'Remember', lines: [6, 6], what: 'Save the index of this letter.', why: 'This must come after the check. Else the letter would find itself as the old copy.' },
    { name: 'Measure', lines: [7, 9], what: 'Compare the window length with the best one. At the end, return the best.', why: 'The window is already repaired here, so its length may count.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When must left jump?', wrong: ['if (last.has(s[i]))', 'if (last.has(s[i]) && last.get(s[i]) > left)'], why: ['A copy from before the window pulls left backwards. In "abba" the last a does this.', 'The old copy can stand exactly at left. Then it is inside the window too.'] },
      { line: 5, q: 'Where does left go?', wrong: ['left++;', 'left = i;'], why: ['One place may not be enough. The old copy can stand deeper in the window.', 'This throws away the good letters between the two copies.'] },
      { line: 7, q: 'How long is the window now?', wrong: ['best = Math.max(best, i - left);', 'best = Math.max(best, last.size);'], why: ['Both ends belong to the window, so one letter is missing here.', 'The map also keeps letters that have left the window.'] },
    ],
  },
  say: [
    'I keep a window without repeats and take in one character at a time.',
    'Only the new character can break the rule. If its old copy is inside, left jumps to the place after it.',
    'A map gives me the last index of each character. I ignore a copy that stands before left, so left never goes back.',
    'Each character is read once, so it is O(n) time. The map holds one entry per different character.',
  ],
});

// 424: the window with its letter counts.
const S424 = 'AABABBA', w424 = (label, l, r, a, b, at) => [win(label, S424, l, r, { at }), L('count inside the window', [`A → ${a}`, `B → ${b}`])];

DSA.lesson(424, {
  hand: {
    ask: 'You may change one letter. How long can a piece of equal letters get?',
    why: 'Change the B at index 2. Then the string starts with "AAAA". Each piece of length 5 needs two changes or more.',
    wrong: [
      [5, 'This takes "AABAB". It holds two B, so it needs two changes, and k is 1.'],
      [3, 'This changes the B at index 2 and stops there. The next letter is an A already, so the piece goes on for free.'],
    ],
  },
  ideas: [
    {
      name: 'Keep the first letter', cx: ['O(n²)', 'O(1)'],
      say: 'Take each index as a start. Keep the letter that stands there, and change the others until k changes are used.',
      code: ['function characterReplacement(s, k) {', '  let best = 0;', '  for (let i = 0; i < s.length; i++) {', '    let j = i, changes = 0;', '    while (j < s.length && (s[j] === s[i] || changes < k)) {', '      if (s[j] !== s[i]) changes++;', '      j++;', '    }', '    best = Math.max(best, j - i);', '  }', '  return best;', '}'],
      fails: { d: { s: 'ABBB', k: 1 }, why: 'The best piece is the whole string: change the A into B. But the code keeps the A at the start and never changes it. From index 1 it finds only three B.' },
      learn: 'The letter to keep is the most common one in the piece, not the first one.',
    },
    {
      name: 'Count from every start', cx: ['O(n²)', 'O(1)'],
      say: 'From each start, read to the right and count the letters. The changes needed are the length minus the highest count.',
      code: ['function characterReplacement(s, k) {', '  let best = 0;', '  for (let i = 0; i < s.length; i++) {', '    const count = {};', '    let top = 0;', '    for (let j = i; j < s.length; j++) {', '      count[s[j]] = (count[s[j]] || 0) + 1;', '      top = Math.max(top, count[s[j]]);', '      if (j - i + 1 - top <= k) best = Math.max(best, j - i + 1);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'Each start counts from zero again. But the counts from start 1 are the counts from start 0 with one letter less.' },
      learn: 'A piece works when its length minus its highest count is at most k. Keep these counts while the piece moves.',
    },
  ],
  best: { name: 'Window with counts', cx: ['O(n)', 'O(1)'], steps: n => 2 * n }, sizes: { of: 'letters', n: [10, 1000, 100000] },
  see: () => [
    { note: 'k is 1. The window "AABA" has length 4, and its highest count is 3, for A. So it needs 4 − 3 = 1 change. It works. We save two records: maxFreq = 3 and best = 4.', panels: [...w424('one letter to change', 0, 3, 3, 1, { 2: 'on' }), L('saved highest count', ['maxFreq = 3', 'best = 4'])] },
    { ask: { q: 'A second B comes in, so the window needs 5 − 3 = 2 changes. Can a longer piece from index 0 work again?', right: 'No, more letters never lower the need', wrong: ['Yes, if many A follow, because A then wins', 'Yes, if many B follow, because B then wins'], show: w424('two letters to change', 0, 4, 3, 2, { 2: 'on', 4: 'on' }) },
      note: 'A new letter adds 1 to the length and at most 1 to the highest count. So the need stays or grows. Start 0 is out for good, and left moves to 1.', panels: w424('start 0 is out', 1, 4, 2, 2) },
    { ask: { q: 'An A has left, so the highest count is now 2, not 3. What if we do not correct our saved 3?', right: 'Nothing bad: length 4 was really reached', wrong: ['best can become too large', 'The next windows are cut too short'] },
      note: 'With the old 3, the code accepts "ABAB", which really needs 2 changes. But its length is only 4, and "AABA" gave us 4 honestly. So best stays correct.', panels: [...w424('accepted with the old count', 1, 4, 2, 2), L('saved highest count', ['maxFreq = 3', 'best = 4'])] },
    { ask: { q: 'What must happen before best can become 5?', right: 'Some letter must stand 4 times in the window', wrong: ['maxFreq must first go down to its true value', 'The window must first shrink below 4'] },
      note: 'Length 5 with one change needs a count of 4. That is a new highest count, and it would be a true one. Until then the window only slides: one letter in, one letter out.', panels: [...w424('the window slides at length 4', 2, 5, 1, 3), L('saved highest count', ['maxFreq = 3', 'best = 4'])] },
    { note: 'The last A comes in and one B leaves. No letter ever reached 4, so the answer stays 4. We never had to search the counts for the highest one.', panels: [...w424('the end of the string', 3, 6, 2, 2), L('saved highest count', ['maxFreq = 3', 'best = 4'])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Start with no counts, an empty window, and both records at 0.', why: 'maxFreq is a record like best. It never goes down.' },
    { name: 'Take in a letter', lines: [4, 6], what: 'Count the new letter and raise maxFreq if this count is a new high.', why: 'Only the count of the new letter grew, so only that one can set a new high.' },
    { name: 'Repair', lines: [7, 10], what: 'While more than k letters need a change, take letters out on the left and lower their counts.', why: 'Such a start needs too many changes for each later end too. One letter came in, so one drop is enough here: if would also work.' },
    { name: 'Measure', lines: [11, 13], what: 'Keep the longest length. Return it at the end.', why: 'An old maxFreq can only let a window pass that is no longer than best.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'How do we keep the highest count?', wrong: ['maxFreq = count[s[r]];', 'maxFreq++;'], why: ['The new letter may be a rare one. In "AAB" the B would set it to 1, but A stands twice.', 'Not each letter makes a new high. The code would then think that every letter is the same.'] },
      { line: 7, q: 'When is the window too expensive?', wrong: ['while (r - left + 1 - maxFreq >= k) {', 'while (r - left + 1 > k) {'], why: ['Exactly k changes are allowed. Only more than k is too many.', 'This compares the whole length with k. The letters we keep cost nothing.'] },
      { line: 8, q: 'The letter at left goes out. What must we correct?', wrong: ['count[s[r]]--;', 'maxFreq = Math.max(...Object.values(count));'], why: ['The letter at r has just come in. The one that leaves stands at left.', 'This searches the counts, but the letter that left is still in them. So letters outside the window are counted too.'] },
    ],
  },
  say: [
    'To make a window one letter, I keep its most common letter and change the rest. The cost is length minus highest count.',
    'I grow the window to the right. When the cost is above k, I move the left side, because that start can never work again.',
    'I do not lower the highest count when a letter leaves. Only a new high can give a longer answer, so an old value does no harm.',
    'Each letter comes in once and leaves at most once: O(n) time. There are 26 counts, so O(1) space.',
  ],
});

// 76: the window with the needed letters. "B → −1" means one copy more than needed.
const S76 = 'ADOBECODEBANC', w76 = (label, l, r, a, b, c, at) => [win(label, S76, l, r, { at, n: ['l', 'r'] }), L('still needed', [`A → ${a}`, `B → ${b < 0 ? '−' + -b : b}`, `C → ${c}`]), L('letters with a count above 0', [`missing = ${[a, b, c].filter(x => x > 0).length}`])];

DSA.lesson(76, {
  call: (f, d) => f(d.s, d.t),
  hand: {
    ask: 'Which is the shortest piece of s that holds an A, a B and a C?',
    why: '"BANC" holds all three letters in 4 places. The N is extra, and that is allowed. No piece of length 3 holds all three.',
    wrong: [
      ['ADOBEC', 'This is the first piece that holds all three. The task asks for the shortest one, and a shorter one comes later.'],
      ['ABC', 'These letters never stand side by side in s. The answer must be one unbroken piece of s.'],
      ['', 'This looks for the exact text "ABC". The letters may stand in any order, with others between them.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n × (n + m))', 'O(m)'],
      say: 'Take each index as a start. Read to the right until all letters of t are covered, and note the piece.',
      code: ['function minWindow(s, t) {', '  let best = "";', '  for (let i = 0; i < s.length; i++) {', '    const need = {};', '    for (const c of t) need[c] = (need[c] || 0) + 1;', '    let open = t.length;                    // letters not covered yet', '    for (let j = i; j < s.length && open > 0; j++) {', '      if (need[s[j]] > 0) { need[s[j]]--; open--; }', '      if (open === 0 && (best === "" || j - i + 1 < best.length)) best = s.slice(i, j + 1);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'Each start reads almost the same letters again. When one letter leaves on the left, the rest of the piece is still known.' },
      learn: 'For one start, only the first complete piece counts. Every later end makes it longer.',
    },
    {
      name: 'Move both ends', cx: ['O(n + m)', 'O(m)'],
      say: 'Keep one window. Grow it until it is complete. Then drop letters on the left, and a needed letter becomes open again.',
      code: ['function minWindow(s, t) {', '  const need = {};', '  for (const c of t) need[c] = (need[c] || 0) + 1;', '  let open = t.length, l = 0, from = 0, len = Infinity;', '  for (let r = 0; r < s.length; r++) {', '    if (need[s[r]] > 0) { need[s[r]]--; open--; }', '    while (open === 0) {', '      if (r - l + 1 < len) { from = l; len = r - l + 1; }', '      if (s[l] in need) { need[s[l]]++; open++; }', '      l++;', '    }', '  }', '  return len === Infinity ? "" : s.slice(from, from + len);', '}'],
      fails: { d: { s: S76, t: 'ABC' }, why: 'The window holds two B at one moment, but the count stops at 0 and forgets the second one. When the first B leaves, the code thinks that no B is left. It stops shrinking too early.' },
      learn: 'Extra copies must be counted too. A needed count may go below 0.',
    },
  ],
  best: { name: 'Window with need counts', cx: ['O(n + m)', 'O(m)'], steps: n => 2 * n }, sizes: { of: 'letters in s', n: [10, 1000, 100000] },
  see: () => [
    { note: 'The window has grown to "ADOBEC". No count is above 0, so missing is 0. This one number tells us that the window is complete. Its length is 6.', panels: w76('first complete window', 0, 5, 0, 0, 0) },
    { ask: { q: 'We noted this window. May start 0 leave now, and never come back?', right: 'Yes, a later end only makes it longer', wrong: ['No, a shorter piece may still start at 0', 'Only when the first letter is not needed'] },
      note: 'Start 0 has given its best piece, so it is finished. The A leaves, and we need one A again. The window is not complete now, so the right side must grow.', panels: w76('start 0 is finished', 1, 5, 1, 0, 0) },
    { ask: { q: 'The window grows and meets a second B at index 9. What should the count of B say?', right: '−1, one copy too many', wrong: ['0, because B is already covered', '1, because the new B must be paid for'] },
      note: 'Below 0 means "we have extra". This is the fact that the last idea forgot. The window still needs an A.', panels: w76('two B inside', 1, 9, 1, -1, 0, { 3: 'on', 9: 'on' }) },
    { ask: { q: 'An A came in at index 10, so the window is complete again. We drop D and O, and then the B at index 3. Is it still complete?', right: 'Yes, B only goes from −1 to 0', wrong: ['No, a needed letter has left', 'No, the order of the letters is broken'] },
      note: 'The B at index 9 takes over. The window breaks only when a count goes above 0. So we can go on and drop more letters.', panels: w76('the extra B paid for it', 4, 10, 0, 0, 0, { 9: 'on' }) },
    { ask: { q: 'The last C makes "ODEBANC" complete. We compare its length, 7, with the best one. Is one comparison enough for this end?', right: 'No, a later start may work too', wrong: ['Yes, one comparison for each end is enough', 'Yes, dropping a letter always breaks the window'], show: w76('complete again', 6, 12, 0, 0, 0) },
      note: 'The window shrinks from 7 to 6, 5 and 4 letters, and it is complete each time. So we compare before each drop. The last one is "BANC". Then the B leaves, and the window is broken.', panels: w76('the shortest complete window', 9, 12, 0, 0, 0, { 9: 'hit', 10: 'hit', 11: 'hit', 12: 'hit' }) },
  ],
  parts: [
    { name: 'Count the need', lines: [2, 2], what: 'Count the letters of t. missing says how many different letters are not covered yet.', why: 'One number tells us if the window is complete. We never compare whole maps.' },
    { name: 'Grow', lines: [3, 4], what: 'Take in one letter and lower its need. If the need is now exactly 0, one letter less is missing.', why: 'The need reaches 0 when the last needed copy comes in. An extra copy goes to −1, and missing stays the same.' },
    { name: 'Note while complete', lines: [5, 6], what: 'As long as nothing is missing, compare this window with the best one.', why: 'The comparison stands before the drop, so each complete window is seen.' },
    { name: 'Drop the start', lines: [7, 8], what: 'Give back the left letter. If its need goes above 0, the window has lost a letter it needs.', why: 'Its best piece is noted, so this start has nothing more to give.' },
    { name: 'Answer', lines: [11, 11], what: 'Cut the best piece out of s, or return the empty string.', why: 'We saved only two indexes, so the string is copied once and not at each new best.' },
    { name: 'Helper', lines: [13, 14], what: 'Count how often each letter stands in a string.', why: 'Copies matter: "aa" needs two a.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What happens when a letter comes in?', wrong: ['if (need.get(s[r]) > 0) { need.set(s[r], need.get(s[r]) - 1); if (need.get(s[r]) === 0) missing--; }', 'if (need.has(s[r])) { need.set(s[r], need.get(s[r]) - 1); if (need.get(s[r]) <= 0) missing--; }'], why: ['The count stops at 0, so extra copies are forgotten. Dropping one of them then looks like a loss.', 'An extra copy lowers missing again. Then the window looks complete while another letter is still open.'] },
      { line: 5, q: 'When do we shrink the window?', wrong: ['if (missing === 0) {', 'while (r - l + 1 > t.length) {'], why: ['This drops only one letter for each new end. The window stays longer than it must be.', 'Length says nothing about what is inside. Windows without all letters would be noted.'] },
      { line: 7, q: 'What happens when a letter leaves?', wrong: ['if (need.has(s[l])) { need.set(s[l], need.get(s[l]) + 1); if (need.get(s[l]) >= 0) missing++; }', 'if (need.has(s[l])) { need.set(s[l], need.get(s[l]) + 1); missing++; }'], why: ['A count of 0 means exactly enough. The window is still complete then.', 'If an extra copy leaves, nothing is lost.'] },
    ],
  },
  say: [
    'I grow a window until it holds all letters of t. Then I shrink it from the left while it stays complete.',
    'Once a start has its first complete window, it is finished, because a later end only makes it longer.',
    'I count what is still needed. A count below 0 means extra copies, so I know when a letter may leave for free.',
    'I note the window inside the shrinking loop. That way I see the shortest one for each start.',
    'Both ends only move forward, so the time is O(n + m). The map takes O(m) space.',
  ],
});

// 1004: one array for the pictures, the same as example 1.
const N1004 = [1, 1, 0, 0, 1, 1, 1, 0, 1], w1004 = (label, l, r, at) => win(label, N1004, l, r, { at });

DSA.lesson(1004, {
  hand: {
    ask: 'You may turn one 0 into a 1. How long can a run of ones get?',
    why: 'Turn the 0 at index 7. It joins the three ones before it with the last one: 3 + 1 + 1 = 5.',
    wrong: [
      [4, 'This turns the 0 at index 3. It adds one place to the three ones, but there are no ones on its other side.'],
      [6, 'This counts all ones of the array. The two zeros at indexes 2 and 3 keep them apart, and we may turn only one.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Take each index as a start. Read to the right and turn each 0 you meet, until one more would be too many.',
      code: ['function longestOnes(nums, k) {', '  let best = 0;', '  for (let i = 0; i < nums.length; i++) {', '    let zeros = 0;', '    for (let j = i; j < nums.length; j++) {', '      if (nums[j] === 0) zeros++;', '      if (zeros > k) break;', '      best = Math.max(best, j - i + 1);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'With many ones, each start reads almost to the end of the array. It counts the same zeros again and again.' },
      learn: 'Nothing has to be turned for real. A piece works when it holds at most k zeros.',
    },
    {
      name: 'List the zeros', cx: ['O(n)', 'O(n)'],
      say: 'Only zeros can stop a run. Write down their indexes. A best run stands between two zeros, with k zeros inside.',
      code: ['function longestOnes(nums, k) {', '  const wall = [-1];                        // the zeros, with a wall at both ends', '  nums.forEach((v, i) => { if (v === 0) wall.push(i); });', '  wall.push(nums.length);', '  if (wall.length - 2 <= k) return nums.length;', '  let best = 0;', '  for (let i = k + 1; i < wall.length; i++)', '    best = Math.max(best, wall[i] - wall[i - k - 1] - 1);', '  return best;', '}'],
      extra: 'It is right and fast. But it stores the index of each zero, and it must read the whole array before it can start.',
      learn: 'When one zero too many comes in, the oldest zero must go out.',
    },
  ],
  best: { name: 'Window of k zeros', cx: ['O(n)', 'O(1)'], steps: n => 2 * n }, sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'k is 1. This window holds one 0, so it can become three ones. We only count the 0. The array stays as it is.', panels: [w1004('zeros = 1', 0, 2, { 2: 'on' })] },
    { ask: { q: 'The next value is a 0 too. Now two zeros are inside, and only one is allowed. How far must left go until the window is good again?', right: 'Just past the 0 at index 2', wrong: ['One place, to index 1', 'Past both zeros, to index 4'], show: [w1004('zeros = 2, one too many', 0, 3, { 2: 'bad', 3: 'bad' })] },
      note: 'Dropping a 1 does not lower the number of zeros. So left goes on until the oldest 0 is out. The new 0 may stay.', panels: [w1004('zeros = 1 again', 3, 3, { 3: 'on' })] },
    { ask: { q: 'We threw away the starts 0, 1 and 2. Could one of them still win with a later end?', right: 'No, a longer piece never holds fewer zeros', wrong: ['Yes, if a long run of ones follows', 'Yes, if best is still small at the end'] },
      note: 'From these starts, both zeros are inside for every later end. So left never has to go back. The window grows over three ones, and its length is 4.', panels: [w1004('starts 0 to 2 are out for good', 3, 6, { 3: 'on' })] },
    { note: 'The 0 at index 7 comes in. It is the second one again, so the 0 at index 3 must leave. This time left moves only one place.', panels: [w1004('one 0 in, one 0 out', 4, 7, { 7: 'on' })] },
    { note: 'The last 1 comes in. The window has length 5 and holds one 0, so it is the answer. Each index came in once and left at most once.', panels: [w1004('the longest window', 4, 8, { 4: 'hit', 5: 'hit', 6: 'hit', 7: 'on', 8: 'hit' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Start with an empty window, no zeros in it, and best at 0.', why: 'One number is enough. We do not need to know where the zeros stand.' },
    { name: 'Take in a value', lines: [3, 4], what: 'Move r one place and count the value if it is a 0.', why: 'A 1 never makes a window bad.' },
    { name: 'Repair', lines: [5, 8], what: 'While there are too many zeros, move left. Lower the count only if a 0 leaves.', why: 'The loop ends when the oldest 0 is out, however many ones stand before it.' },
    { name: 'Measure', lines: [9, 11], what: 'Compare the window length with best, and return best at the end.', why: 'After the repair, this is the longest good window that ends at r.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When must the window shrink?', wrong: ['while (zeros >= k) {', 'while (r - left + 1 > k) {'], why: ['Exactly k zeros are allowed. Only more than k is too many.', 'This limits the length of the window. The ones are free, only the zeros cost a turn.'] },
      { line: 6, q: 'What changes when the left value goes out?', wrong: ['zeros--;', 'if (nums[r] === 0) zeros--;'], why: ['The value that leaves may be a 1. Then no 0 has left the window.', 'The value at r stays inside. The one that leaves stands at left.'] },
      { line: 9, q: 'Which length do we compare?', wrong: ['best = Math.max(best, r - left);', 'best = Math.max(best, r - left + 1 - zeros);'], why: ['Both ends are inside the window, so this is one too short.', 'The zeros inside are turned into ones, so they count too.'] },
    ],
  },
  say: [
    'I do not turn anything. A piece can become all ones exactly when it holds at most k zeros.',
    'So I look for the longest window with at most k zeros. The right side takes in one value at a time.',
    'With one zero too many, I move the left side until a zero has left. Those starts can never work again.',
    'Both ends only move forward, so it is O(n) time and O(1) space.',
  ],
});

// 1493: the window that keeps one zero.
const N1493 = [0, 1, 1, 1, 0, 1, 1, 0, 1], w1493 = (label, l, r, at) => win(label, N1493, l, r, { at });
const vars1493 = (last, best) => L('saved', [`lastZero = ${last}`, `best = ${best}`]);

DSA.lesson(1493, {
  hand: {
    ask: 'You must delete one value. How long can the longest run of ones be after that?',
    why: 'Delete the 0 at index 4. The three ones before it and the two ones after it become neighbours: 3 + 2 = 5.',
    wrong: [
      [3, 'This is the longest run before the deletion. A deleted 0 can join two runs.'],
      [6, 'This counts the piece from index 1 to 6 with the 0 in it. That 0 is deleted, so it does not count.'],
    ],
  },
  ideas: [
    {
      name: 'Delete each one', cx: ['O(n²)', 'O(1)'],
      say: 'Try each index as the deleted one. Walk over the rest and find the longest run of ones.',
      code: ['function longestSubarray(nums) {', '  let best = 0;', '  for (let gone = 0; gone < nums.length; gone++) {', '    let run = 0;', '    for (let i = 0; i < nums.length; i++) {', '      if (i === gone) continue;', '      run = nums[i] === 1 ? run + 1 : 0;', '      best = Math.max(best, run);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'One deletion changes only the place around it. But the code walks over the whole array for each one.' },
      learn: 'A deleted 0 joins the ones before it with the ones after it.',
    },
    {
      name: 'Add two runs', cx: ['O(n)', 'O(1)'],
      say: 'Walk once. Keep the run before the last 0 and the run after it. Their sum is what a deletion can give.',
      code: ['function longestSubarray(nums) {', '  let before = 0, run = 0, best = 0;', '  for (const v of nums) {', '    if (v === 1) run++;', '    else { before = run; run = 0; }', '    best = Math.max(best, before + run);', '  }', '  return best;', '}'],
      fails: { d: { nums: [1, 1, 1] }, why: 'There is no 0 here, so the code deletes nothing and counts all three ones. But the task says that one value must go, even a 1.' },
      learn: 'One value always goes. So look at the whole piece, and take 1 away from its length.',
    },
  ],
  best: { name: 'Window with one zero', cx: ['O(n)', 'O(1)'], steps: n => n }, sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'This piece has length 6 and holds one 0. Delete the 0, and 6 − 1 = 5 ones stand together.', panels: [w1493('a piece with one 0', 1, 6, { 4: 'bad' })] },
    { ask: { q: 'This piece has no 0. Its length minus one is 2. But we can delete a 0 beside it and keep all 3 ones. Do we lose an answer?', right: 'No, the piece with that 0 gives 3', wrong: ['Yes, a piece without a 0 must count in full', 'Yes, such pieces need a second rule'], show: [w1493('a piece with no 0', 1, 3)] },
      note: 'With the 0 beside it, the piece has length 4, and 4 − 1 = 3. If the array has no 0 at all, a 1 must go, so minus one is right there too. We look for the longest window with at most one 0.', panels: [w1493('the same ones with a 0 beside them', 0, 3, { 0: 'bad' })] },
    { ask: { q: 'The window is 0, 1, 1, 1, and a second 0 comes at index 4. What is the first start that works now?', right: 'Index 1, just after the older 0', wrong: ['Index 4, at the new 0', 'Index 5, just after the new 0'], show: [w1493('a second 0 comes in', 0, 4, { 0: 'bad', 4: 'bad' }), vars1493(0, 3)] },
      note: 'The older 0 must go, and the ones after it may stay. We had saved its index as lastZero, so left jumps there without a loop. Now lastZero is 4, the only 0 in the window.', panels: [w1493('left = 0 + 1', 1, 4, { 4: 'on' }), vars1493(4, 3)] },
    { note: 'Two more ones come in. The window goes from 1 to 6, and 6 − 1 gives 5. The length minus one is r − left, so the code needs no extra step for the deletion.', panels: [w1493('6 − 1 = 5', 1, 6, { 4: 'on' }), vars1493(4, 5)] },
    { ask: { q: 'The next 0 comes at index 7. We must move left, and we must save the 7 in lastZero. What comes first?', right: 'Moving left', wrong: ['Saving the 7', 'Either one, the result is the same'] },
      note: 'left needs the older index: lastZero is still 4, so left jumps to 5. Then we save 7. In the other order, the 4 is lost and left lands at 8, outside the window.', panels: [w1493('left = 4 + 1', 5, 7, { 7: 'on' }), vars1493(7, 5)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Start at index 0. There was no 0 yet, so lastZero is −1.', why: 'With −1, the first 0 sends left to −1 + 1 = 0. So nothing is lost.' },
    { name: 'Jump at a zero', lines: [3, 5], what: 'When a 0 comes in, move left to the place after the zero before it.', why: 'The window may keep one 0 only, and the older one must leave.' },
    { name: 'Save the zero', lines: [6, 6], what: 'Remember this 0 for the next jump.', why: 'Only the newest 0 matters from here on. All older ones have left the window.' },
    { name: 'Measure', lines: [8, 10], what: 'Compare r − left with best. Return best at the end.', why: 'The window length is r − left + 1. One value is deleted, so the + 1 falls away.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which values do we start with?', wrong: ['let left = 0, lastZero = 0, best = 0;', 'let left = -1, lastZero = -1, best = 0;'], why: ['This says that a 0 stands at index 0. The first real 0 would then push left to 1 and lose a value.', 'The window starts at index 0. From −1 it is one place too long, and [1, 1, 1] gives 3.'] },
      { line: 5, q: 'A 0 has come in. Where does the window start now?', wrong: ['left = r;', 'left = lastZero;'], why: ['This throws away the ones before the new 0. They are the first half of the joined run.', 'The older 0 is still inside then, so the window holds two zeros.'] },
      { line: 8, q: 'How many ones does this window give?', wrong: ['best = Math.max(best, r - left + 1);', 'best = Math.max(best, r - lastZero);'], why: ['This counts the deleted value too.', 'This counts only the ones after the last 0. The ones before it belong to the run too.'] },
    ],
  },
  say: [
    'One value must be deleted. So a window with at most one 0 gives its length minus one.',
    'I look for the longest such window. I remember the index of the last 0.',
    'When a new 0 comes in, left jumps to the place after the older one. The new 0 is then the only one inside.',
    'It is one walk with three numbers: O(n) time and O(1) space. An array of only ones needs no special case.',
  ],
});

// 713: the window with its product, and the pieces that are counted in this step.
const k1 = (label, left, prod) => [A(label, [10, 5, 2, 6], { cls: i => (i < left ? 'out' : ''), ptrs: [{ n: 'r', i: 0, c: 'p2' }, { n: 'left', i: left, c: 'p1' }] }), L('product of the window', [prod])];
const w713 = (label, l, r, prod, at) => [win(label, [10, 5, 2, 6], l, r, { at }), L('product of the window', [prod])];

DSA.lesson(713, {
  hand: {
    ask: 'How many pieces of this array have a product smaller than 100?',
    why: 'Four single values work. So do [10, 5], [5, 2], [2, 6] and [5, 2, 6]. Together that is 8.',
    wrong: [
      [9, 'This counts [10, 5, 2] too. Its product is exactly 100, and 100 is not smaller than 100.'],
      [7, 'This stops at pieces of two values. The piece [5, 2, 6] has the product 60, so it counts too.'],
    ],
  },
  ideas: [
    {
      name: 'Multiply from each start', cx: ['O(n²)', 'O(1)'],
      say: 'Take each index as a start. Multiply to the right and count each piece, until the product is too big.',
      code: ['function numSubarrayProductLessThanK(nums, k) {', '  let count = 0;', '  for (let i = 0; i < nums.length; i++) {', '    let prod = 1;', '    for (let j = i; j < nums.length; j++) {', '      prod *= nums[j];', '      if (prod >= k) break;', '      count++;', '    }', '  }', '  return count;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'It adds 1 for each good piece. With small values nearly every piece is good, and there are about n² / 2 of them.' },
      learn: 'Counting one by one is too slow. We must count many pieces in one step.',
    },
    {
      name: 'Count the windows', cx: ['O(n)', 'O(1)'],
      say: 'Keep one window. Multiply the new value in, and divide old values out while the product is too big. Then count the window.',
      code: ['function numSubarrayProductLessThanK(nums, k) {', '  let left = 0, prod = 1, count = 0;', '  for (let r = 0; r < nums.length; r++) {', '    prod *= nums[r];', '    while (left <= r && prod >= k) {', '      prod /= nums[left];', '      left++;', '    }', '    if (left <= r) count++;', '  }', '  return count;', '}'],
      fails: { d: { nums: [10, 5, 2, 6], k: 100 }, why: 'It counts one piece for each end: [10], [10, 5], [5, 2] and [5, 2, 6]. These are the longest ones. The shorter pieces inside them, such as [2, 6], are never counted.' },
      learn: 'The window is only the longest good piece that ends at r. The shorter ones with the same end count too.',
    },
  ],
  best: { name: 'Count all starts', cx: ['O(n)', 'O(1)'], steps: n => 2 * n }, sizes: { of: 'values', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: 'k is 100. The window [10, 5] has the product 50, so it is good. Must we also test [5] alone?', right: 'No, a shorter piece cannot be bigger', wrong: ['Yes, each piece has its own product', 'No, [5] is not a piece of the array'], show: w713('the window is good', 0, 1, 50) },
      note: 'All values are 1 or more. So a piece never gets a bigger product when a value leaves. Each start in the window works: 2 pieces end at index 1.', panels: [...w713('2 starts, 2 pieces', 0, 1, 50), L('pieces that end at index 1', ['[10, 5] = 50', '[5] = 5'])] },
    { ask: { q: 'The 2 comes in, and the product is exactly 100. What must happen?', right: 'The 10 leaves', wrong: ['Nothing, 100 is still allowed', 'The new 2 leaves'], show: w713('the product is 100', 0, 2, 100) },
      note: 'The product must be smaller than 100. We divide the 10 out and get 10. Start 0 is out for good, because each longer piece from there has a product of 100 or more.', panels: w713('100 / 10 = 10', 1, 2, 10) },
    { ask: { q: 'The window is now [5, 2]. How many pieces do we add in this step?', right: '2, one for each start in the window', wrong: ['1, only the window itself', '3, one for each value we have read'] },
      note: 'The starts are index 1 and index 2. That is r − left + 1 = 2 − 1 + 1 = 2. We add them without testing them.', panels: [...w713('2 starts, 2 pieces', 1, 2, 10), L('pieces that end at index 2', ['[5, 2] = 10', '[2] = 2'])] },
    { ask: { q: 'The 6 comes in, and nothing leaves. [5, 2] is still inside the window. Is it counted a second time?', right: 'No, we count only pieces that end at the 6', wrong: ['Yes, so we must subtract the old pieces', 'Yes, but only when nothing leaves the window'] },
      note: 'Each piece has one last index, so it is counted in one step only. The steps gave 1 + 2 + 2 + 3 = 8.', panels: [...w713('3 starts, 3 pieces', 1, 3, 60), L('pieces that end at index 3', ['[5, 2, 6] = 60', '[2, 6] = 12', '[6] = 6'])] },
    { ask: { q: 'Now let k be 1. The 10 came in and went out again, so the window is empty and the product is 1. Does the shrinking loop stop?', right: 'No, 1 is not smaller than 1', wrong: ['Yes, an empty window is always good', 'Yes, the product is back at its start value'], show: k1('k = 1: left has passed r', 1, 1) },
      note: 'The loop divides by a 5 that never came in. Now left is 2, and this step adds 0 − 2 + 1 = −1 pieces. No product of these values is below 1. So for k of 1 or 0, we return 0 before the loop.', panels: k1('left has gone too far', 2, 0.2) },
  ],
  parts: [
    { name: 'Guard', lines: [2, 2], what: 'Return 0 at once when k is 1 or 0.', why: 'An empty window has the product 1. For such a k even that is too big, and the loop below would not stop in time.' },
    { name: 'Take in a value', lines: [3, 5], what: 'Start with the product 1 and multiply each new value in.', why: 'Multiplying by 1 changes nothing, so 1 is the right start. A 0 would stay 0.' },
    { name: 'Repair', lines: [6, 9], what: 'While the product is not below k, divide the left value out and move left.', why: 'A longer piece never has a smaller product, so this start is finished.' },
    { name: 'Count', lines: [10, 12], what: 'Add the number of starts in the window. Return the total at the end.', why: 'If the longest piece is good, each shorter one with the same end is good too.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'For which k is the answer 0 at once?', wrong: ['if (k === 0) return 0;'], why: ['For k = 1 the product 1 of an empty window is still too big. The loop runs past r and the count goes wrong.'] },
      { line: 6, q: 'When must values leave?', wrong: ['while (prod > k) {', 'if (prod >= k) {'], why: ['A product equal to k does not count, so it must be repaired too.', 'One value may not be enough. After a big new value, several small ones must leave.'] },
      { line: 10, q: 'How many new pieces does this step add?', wrong: ['count += r - left;', 'count += nums.length - r;'], why: ['This forgets one start. Both left and r are starts of a good piece.', 'This counts the pieces that start at r. Nobody has tested their products.'] },
    ],
  },
  say: [
    'I count the good pieces by their last index. So no piece is counted twice.',
    'For each end r, I keep the longest window with a product below k. I divide values out on the left when it is too big.',
    'All values are positive whole numbers, so each shorter piece with the same end is good too. That gives r − left + 1 new pieces.',
    'If k is 1 or 0, I return 0 first. Each value comes in once and leaves at most once: O(n) time and O(1) space.',
  ],
});
})();
