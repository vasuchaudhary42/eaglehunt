// Full lessons for js/problems/tp-1.js, second file: two pointers from both ends (125, 167, 15, 11).
(() => {
const two = (l, r) => (l === r ? [{ n: 'l, r', i: l, c: 'p1' }] : [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }]);
// A row with both pointers. cls: index -> colour for the cells that are not under a pointer.
const ends = (label, vals, l, r, cls = {}) => A(label, vals, { cls: i => cls[i] || (i === l || i === r ? 'on' : ''), ptrs: two(l, r) });
const mark = (c, ...is) => Object.fromEntries(is.map(i => [i, c]));

// 125: text as cells, with a visible space.
const text = (s, l, r, done, skip) => [ends('s', [...s].map(c => (c === ' ' ? '␣' : c)), l, r, { ...mark('hit', ...done), ...mark('out', ...skip) })];

DSA.lesson(125, {
  hand: {
    ask: 'Is this text a palindrome, by the rules of the task?',
    why: 'Only letters and digits count, and capitals do not matter. What is left is "nolemonnomelon". It reads the same from both sides, so the answer is true.',
    wrong: [
      [false, 'This compares spaces, the comma or the capital N too. By the rules, only letters and digits count, and N equals n.'],
      ['nolemonnomelon', 'This is the text that counts. But the task asks a yes or no question, so the output is true or false.'],
    ],
  },
  ideas: [
    {
      name: 'Clean and reverse', cx: ['O(n)', 'O(n)'],
      say: 'Make all letters small and remove everything that does not count. Then compare the clean text with its reverse.',
      code: ['function isPalindrome(s) {', '  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");', '  return clean === [...clean].reverse().join("");', '}'],
      extra: 'It is right and short. But it builds a clean copy, a list of letters and a reversed copy, only to compare them once.',
      learn: 'A palindrome only needs pairs: the first with the last, the second with the second last.',
    },
    {
      name: 'Same step on both sides', cx: ['O(n)', 'O(1)'],
      say: 'Compare index i with the index just as far from the end. If one of the two does not count, skip this pair.',
      code: ['function isPalindrome(s) {', '  const ok = c => /[a-z0-9]/i.test(c);', '  for (let i = 0; i < s.length / 2; i++) {', '    const a = s[i], b = s[s.length - 1 - i];', '    if (ok(a) && ok(b) && a.toLowerCase() !== b.toLowerCase()) return false;', '  }', '  return true;', '}'],
      fails: { d: { s: 'No lemon, no melon' }, why: 'Index 2 is a space and its partner is the l of "melon". The skip throws this l away. After that all pairs are shifted, and l is compared with e.' },
      learn: 'Each side must skip on its own, until both stand on a character that counts.',
    },
  ],
  best: { name: 'Two free pointers', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'l stands on A and r stands on "!". What is the right step?', right: 'Move only r', wrong: ['Move both pointers', 'Return false, they differ'], show: text('Ab, b.A!', 0, 7, [], []) },
      note: 'The "!" does not count, so r steps over it. The A has not found its partner yet, so l must wait. Now A stands opposite A.', panels: text('Ab, b.A!', 0, 6, [], [7]) },
    { note: 'A and A match. This pair is finished, so both pointers move. Now r stands on a dot and will step over it alone.', panels: text('Ab, b.A!', 1, 5, [0, 6], [7]) },
    { note: 'b stands opposite b. They match too. The dot stood only on the right side, and that is no problem, because r skipped it alone.', panels: text('Ab, b.A!', 1, 4, [0, 6], [5, 7]) },
    { ask: { q: 'Both b are finished. Only a comma and a space are left between them. Can they change the answer?', right: 'No, neither of them counts', wrong: ['Yes, they are two different characters', 'Yes, a palindrome needs a letter in the middle'] },
      note: 'l steps over the comma and meets r. No pair is left, and no pair was wrong. So the answer is true.', panels: text('Ab, b.A!', 3, 3, [0, 1, 4, 6], [2, 5, 7]) },
    { ask: { q: 'Another text: r, a and c have matched. Now l stands on e and r on a. May we move one pointer and look for a better partner?', right: 'No, these two are fixed partners', wrong: ['Yes, there may be an e further inside', 'Yes, as we did with the dot'], show: text('race a car', 3, 5, [0, 1, 2, 7, 8, 9], [6]) },
      note: 'Both are the fourth counted character from their side. Skipping is allowed only for characters that do not count. One wrong pair proves that the answer is false.', panels: text('race a car', 3, 5, [0, 1, 2, 7, 8, 9], [6]).map(p => ({ ...p, cells: p.cells.map((c, i) => (i === 3 || i === 5 ? { ...c, c: 'bad' } : c)) })) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'A small test for "does this character count", and one pointer at each end.', why: 'With the test in one place, both sides follow the same rule.' },
    { name: 'Skip', lines: [4, 6], what: 'If one pointer stands on a character that does not count, move only that one.', why: 'One step per round keeps the test l < r true for every move. The pointers cannot run out of the text.' },
    { name: 'Compare', lines: [7, 8], what: 'Now both characters count. If they differ, stop. If they match, move both.', why: 'They are equally far from their ends, counted in letters and digits. So they must be equal.' },
    { name: 'Answer', lines: [10, 10], what: 'Return true when the pointers have met.', why: 'Every pair was checked. A single character in the middle needs no partner.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which characters count?', wrong: ['const ok = c => /[a-z]/i.test(c);', 'const ok = c => /[a-z0-9]/.test(c);'], why: ['Digits count too. This version accepts "0P", because it skips the 0.', 'Without the i, capital letters are skipped as if they were commas.'] },
      { line: 5, q: 'l stands on a character that does not count. What now?', wrong: ['if (!ok(s[l])) { l++; r--; }', 'if (!ok(s[l])) return false;'], why: ['r may stand on a letter that has not been compared yet. Only l may move.', 'A comma is not a mistake in the text. The rules say to skip it.'] },
      { line: 6, q: 'r stands on a character that does not count. What now?', wrong: ['else if (!ok(s[r])) { l++; r--; }'], why: ['Here l already stands on a letter. It must wait for its partner.'] },
      { line: 7, q: 'Both characters count. When is the answer false?', wrong: ['else if (s[l] !== s[r]) return false;'], why: ['"N" and "n" are different characters for JavaScript, but equal by the rules.'] },
    ],
  },
  say: [
    'A palindrome is a mirror, so I compare pairs from the outside to the inside.',
    'A cleaned and reversed copy is the short solution, but it needs O(n) space.',
    'With two pointers I need no copy. A pointer on a comma or a space steps over it alone, while the other one waits.',
    'When both stand on letters or digits, I compare them without capitals. One wrong pair means false.',
    'Each character is passed once: O(n) time and O(1) space.',
  ],
});

// 167: the numbers, and what the dropped value gives with every partner that is still in play.
const S = [1, 3, 4, 6, 8, 11];
const sums = (x, others) => G(`${x} with each value still in play`, [others.map(o => ({ v: x + o, c: x + o === 10 ? 'hit' : 'bad' }))], { rh: ['sum'], ch: others.map(String) });

DSA.lesson(167, {
  hand: {
    ask: 'Which two positions hold values that add up to 10?',
    why: '4 + 6 = 10. The 4 is the third value and the 6 is the fourth. Positions count from 1, so the output is [3, 4].',
    wrong: [
      [[2, 3], 'These are the indexes in JavaScript, which start at 0. In this task the first value has position 1.'],
      [[4, 6], 'These are the two values. The task asks where they stand.'],
    ],
  },
  ideas: [
    {
      name: 'Try all pairs', cx: ['O(n²)', 'O(1)'],
      say: 'Take each value and add it to every value after it. Return the pair that gives the target.',
      code: ['function twoSum(numbers, target) {', '  for (let i = 0; i < numbers.length; i++)', '    for (let j = i + 1; j < numbers.length; j++)', '      if (numbers[i] + numbers[j] === target) return [i + 1, j + 1];', '  return [];', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'A wrong sum teaches this code nothing. It only goes on to the next pair, even when the sum was already far too big.' },
      learn: 'Each value has only one possible partner: the target minus the value.',
    },
    {
      name: 'Remember in a map', cx: ['O(n)', 'O(n)'],
      say: 'This is the answer to the first Two Sum. Store each value with its position. For each new value, ask if its partner is stored.',
      code: ['function twoSum(numbers, target) {', '  const seen = new Map();', '  for (let i = 0; i < numbers.length; i++) {', '    const partner = target - numbers[i];', '    if (seen.has(partner)) return [seen.get(partner) + 1, i + 1];', '    seen.set(numbers[i], i);', '  }', '  return [];', '}'],
      extra: 'It is fast, but the map can hold nearly all values. The task allows only O(1) extra space, and we have not used that the array is sorted.',
      learn: 'In a sorted array, a wrong sum tells us something: too small or too big says which way to go.',
    },
  ],
  best: { name: 'Two pointers', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'numbers', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: 'Smallest plus largest: 1 + 11 = 12. We need 10. Which value can never be in the answer?', right: 'The 11', wrong: ['The 1', 'Both of them'], show: [ends('target 10', S, 0, 5)] },
      note: '11 already had the smallest partner there is. Every other partner makes the sum even bigger. So one look settles all pairs with 11, and it goes out.', panels: [ends('11 is out', S, 0, 4, mark('out', 5)), sums(11, [1, 3, 4, 6, 8])] },
    { ask: { q: 'Now 1 + 8 = 9, and that is too small. What does this prove?', right: 'The 1 has no partner', wrong: ['The 8 is too small', 'The target needs the 11 after all'] },
      note: '8 is the largest value still in play, and even 8 is not enough for the 1. All its other partners give less. So the 1 goes out.', panels: [ends('1 is out', S, 1, 4, mark('out', 0, 5)), sums(1, [3, 4, 6, 8])] },
    { ask: { q: '3 + 8 = 11 is too big, so r moves away from 8. But we never tried 4 + 8. Is that a risk?', right: 'No, 4 + 8 is even bigger', wrong: ['Yes, we must come back to it later', 'No, because 4 was ruled out before'] },
      note: 'The values between the pointers are at least as big as the 3. With 8 they all give 11 or more. We do not have to look at them.', panels: [ends('8 is out', S, 1, 3, mark('out', 0, 4, 5)), sums(8, [3, 4, 6])] },
    { note: '3 + 6 = 9 is too small, so the 3 goes out. Then 4 + 6 = 10 is the pair. The answer is positions 3 and 4.', panels: [ends('4 + 6 = 10', S, 2, 3, mark('out', 0, 1, 4, 5))] },
    { note: 'Here are all 15 sums. Each wrong look removed a whole line: column 11, row 1, column 8, row 3. Five looks were enough.', panels: [G('every pair and its sum', [1, 3, 4, 6, 8].map(a => [3, 4, 6, 8, 11].map(b => (a < b ? { v: a + b, c: a + b === 10 ? 'hit' : a === 1 && b === 11 || a === 1 && b === 8 || a === 3 && b === 8 || a === 3 && b === 6 ? 'on' : 'pre' } : { v: '', c: 'out' }))), { rh: ['1', '3', '4', '6', '8'], ch: ['3', '4', '6', '8', '11'] })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'One pointer on the smallest value, one on the largest.', why: 'From here each direction has one meaning: l can only raise the sum, r can only lower it.' },
    { name: 'Look at one pair', lines: [3, 4], what: 'While two values are left, add them.', why: 'The two pointers must stand on different positions.' },
    { name: 'Found', lines: [5, 5], what: 'If the sum is the target, return both positions, each plus 1.', why: 'The task counts from 1, but indexes start at 0.' },
    { name: 'Drop one value', lines: [6, 7], what: 'If the sum is too small, drop the left value. If it is too big, drop the right one.', why: 'The dropped value has just failed with its best possible partner.' },
    { name: 'No pair', lines: [9, 9], what: 'Return an empty array.', why: 'The task promises a pair, so this line is only a safe end.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the pointers start?', wrong: ['let l = 0, r = 1;'], why: ['When both start on the left, a sum that is too small could move either one. Then no step is certain.'] },
      { line: 5, q: 'What do we return for the right pair?', wrong: ['if (sum === target) return [l, r];', 'if (sum === target) return [numbers[l], numbers[r]];'], why: ['These are indexes from 0. The task counts positions from 1.', 'These are the values. The task asks for their positions.'] },
      { line: 6, q: 'When does the left pointer move?', wrong: ['if (sum > target) l++;', 'if (numbers[l] < numbers[r]) l++;'], why: ['The sum is already too big, and a step of l can only make it bigger.', 'The left value is nearly always the smaller one. Compare the sum with the target instead.'] },
    ],
  },
  say: [
    'The hash map from Two Sum works, but it needs O(n) space and does not use the sorted order.',
    'I add the smallest and the largest value that are left. If the sum is too small, the small value has just met its best partner. So it can go.',
    'If the sum is too big, the large value can go for the same reason.',
    'Each step removes one value for good. That is O(n) time and O(1) space.',
    'At the end I add 1 to both indexes, because positions count from 1.',
  ],
});

// 15: the sorted numbers with the anchor i and the pair l, r. done: anchors that are finished.
const Q = [-4, -1, -1, 0, 1, 2], Z = [-2, 0, 0, 2, 2], m = v => String(v).replace('-', '−');
const trio = (label, nums, i, l, r, cls = {}) => A(label, nums.map(m), { cls: k => cls[k] || (k === i ? 'on' : k === l || k === r ? 'sel' : k < i ? 'pre' : ''), ptrs: [{ n: 'i', i, c: 'p3' }, ...(l === undefined ? [] : two(l, r))] });
const groups = (...g) => L('groups', g);

DSA.lesson(15, {
  hand: {
    ask: 'Which groups of three values add up to 0?',
    why: '−1 + 0 + 1 = 0 and −1 + −1 + 2 = 0. The second group uses both copies of −1. No other three values give 0.',
    wrong: [
      [[[-1, 0, 1], [-1, -1, 2], [-1, 0, 1]], 'There are two copies of −1, so −1, 0, 1 can be made twice. But it is the same group, and it may appear only once.'],
      [[[-1, 0, 1]], 'One group is missing. Equal values may be used together if they stand at different positions. So −1, −1, 2 is allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Three loops', cx: ['O(n³)', 'O(n²)'],
      say: 'Try every choice of three positions. Sort each group that gives 0, and keep it only if we do not have it yet.',
      code: ['function threeSum(nums) {', '  const found = new Map();', '  for (let i = 0; i < nums.length; i++)', '    for (let j = i + 1; j < nums.length; j++)', '      for (let k = j + 1; k < nums.length; k++)', '        if (nums[i] + nums[j] + nums[k] === 0) {', '          const g = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);', '          found.set(g.join(), g);', '        }', '  return [...found.values()];', '}'],
      slow: { steps: n => n * (n - 1) * (n - 2) / 6, why: 'For 3000 numbers these are more than 4 billion groups. And once two values are chosen, the third is already fixed. We should not search for it in a loop.' },
      learn: 'Fix one value. The other two must add up to its opposite, and that is Two Sum.',
    },
    {
      name: 'Two Sum for each value', cx: ['O(n²)', 'O(n)'],
      say: 'For each value, walk over the values after it. Keep them in a set and ask if the third value is already there.',
      code: ['function threeSum(nums) {', '  const res = [];', '  for (let i = 0; i < nums.length; i++) {', '    const seen = new Set();', '    for (let j = i + 1; j < nums.length; j++) {', '      const third = -nums[i] - nums[j];', '      if (seen.has(third)) res.push([nums[i], third, nums[j]]);', '      seen.add(nums[j]);', '    }', '  }', '  return res;', '}'],
      fails: { d: { nums: [-1, 0, 1, 2, -1, -4] }, why: 'It is fast enough now. But the first −1 finds the group −1, 0, 1, and later the 0 finds it again with the second −1.' },
      learn: 'Sort first. Then equal values stand side by side, and each group is built only from small to large.',
    },
  ],
  best: { name: 'Sort, fix one, two ends', cx: ['O(n²)', 'O(1)'], steps: n => n * (n - 1) / 2 },
  sizes: { of: 'numbers', n: [10, 100, 3000] },
  see: () => [
    { ask: { q: 'The numbers are sorted. We fix −4 as the smallest value of a group. The sum −4 − 1 + 2 is −3. How can it get bigger?', right: 'Move l to the right', wrong: ['Move r to the left', 'Take the next fixed value'], show: [trio('fixed: −4', Q, 0, 1, 5)] },
      note: 'Sorted order lets us use two pointers from both ends. l moves right step by step, but even −4 + 1 + 2 is only −1. So −4 is in no group.', panels: [trio('the best that −4 can do: −1', Q, 0, 4, 5), groups()] },
    { note: 'Now −1 is fixed. We search only to its right, so the fixed value is always the smallest one in its group. −1 − 1 + 2 = 0, so we have the first group.', panels: [trio('fixed: the first −1', Q, 1, 2, 5, mark('hit', 2, 5)), groups('−1, −1, 2')] },
    { ask: { q: 'We found a group. Is this fixed value finished now?', right: 'No, it can have another pair inside', wrong: ['Yes, each value belongs to one group', 'Yes, the other sums can only be bigger'] },
      note: 'Both pointers move in. A bigger left value now needs a smaller right value. −1 + 0 + 1 = 0 is the second group.', panels: [trio('the same −1, the next pair', Q, 1, 3, 4, mark('hit', 3, 4)), groups('−1, −1, 2', '−1, 0, 1')] },
    { ask: { q: 'The next value to fix is −1 again. What would a search from here find?', right: 'Only groups we already have', wrong: ['New groups, it is another position', 'The group −1, −1, 2 once more'] },
      note: 'The first −1 searched all these values and one more. So the second −1 can find nothing new, and we skip it as a fixed value. As a partner it was still useful.', panels: [trio('skip the second −1', Q, 2, undefined, undefined, mark('bad', 2)), groups('−1, −1, 2', '−1, 0, 1')] },
    { ask: { q: 'Other numbers: −2 is fixed and −2, 0, 2 is found. Both pointers move one place. What do they find?', right: 'The same group again', wrong: ['A new group', 'A sum that is not 0'], show: [trio('fixed: −2', Z, 0, 1, 4, mark('hit', 1, 4)), groups('−2, 0, 2')] },
      note: 'There is a second 0 and a second 2. So after a group, l must also step over equal values. If l has a new value, the sum with an old 2 is too big, and r moves by itself.', panels: [trio('l jumps over the second 0', Z, 0, 3, 3, mark('bad', 2)), groups('−2, 0, 2')] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 3], what: 'Sort the numbers by value.', why: 'Sorting helps twice: two pointers work, and equal values stand together.' },
    { name: 'Fix the smallest', lines: [4, 6], what: 'Fix one value per round. Stop when it is above 0, and skip it if the value before was equal.', why: 'If the smallest value is above 0, the sum is too. An equal value has already been searched.' },
    { name: 'Search the pair', lines: [7, 11], what: 'Put pointers at both ends of the rest. Move l if the sum is too small, r if it is too big.', why: 'This is Two Sum in a sorted array. Each move drops a value that cannot fit.' },
    { name: 'Save and go on', lines: [12, 15], what: 'Save the group, move both pointers, and step over equal values on the left.', why: 'There can be more pairs for this fixed value, but not with the same left value.' },
    { name: 'Answer', lines: [19, 19], what: 'Return all groups.', why: 'No repeat was ever saved, so nothing has to be removed here.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'When do we skip a value that we want to fix?', wrong: ['if (nums[i] === nums[i + 1]) continue;', 'if (i > 0 && nums[i] === nums[i - 1]) break;'], why: ['This skips the first copy, not the second. Then −1, −1, 2 is lost, because it needs both.', 'Only this one round is useless. Larger values may still have their own groups.'] },
      { line: 7, q: 'Where do the two pointers start?', wrong: ['let l = 0, r = nums.length - 1;', 'let l = i, r = nums.length - 1;'], why: ['Now l also visits values before i, and even i itself. Groups come again or use one position twice.', 'l starts on the fixed value, so one position is used twice.'] },
      { line: 15, q: 'l has just moved. When must it move again?', wrong: ['while (l < r && nums[l] === nums[l + 1]) l++;', 'while (l < r && nums[l] === nums[i]) l++;'], why: ['This compares with the next value. The last copy still stands under l, and it makes the same group.', 'The fixed value may come again in the pair. It is the left value of the last group that must change.'] },
    ],
  },
  say: [
    'I sort the array and fix one value as the smallest of the group. The other two must add up to its opposite.',
    'Because the rest is sorted, I find them with two pointers. A small sum moves the left one, a big sum moves the right one.',
    'To avoid repeats, I skip a fixed value that equals the one before. After a group, I also skip equal values on the left.',
    'Sorting is O(n log n), and one walk for each fixed value makes O(n²) in total. Apart from the sort and the answer, the space is O(1).',
  ],
});

// 11: the walls, and what one wall holds with every partner that is still in play.
const H = [1, 8, 6, 2, 5, 4, 8, 3, 7];
const walls = (label, l, r, out = []) => B(label, H, { cls: i => (out.includes(i) ? 'out' : i === l || i === r ? 'on' : ''), ptrs: two(l, r) });
const holds = (w, partners, top) => G(`water of the wall at index ${w} with the wall at each other index`, [partners.map(p => ({ v: Math.min(H[w], H[p]) * Math.abs(w - p), c: p === top ? 'hit' : 'pre' }))], { rh: ['water'], ch: partners.map(String) });

DSA.lesson(11, {
  pic: d => [B('the walls from the side', d.height)],
  hand: {
    ask: 'Choose two walls. What is the most water they can hold?',
    why: 'The walls 8 (index 1) and 7 (index 8) are 7 apart. The water reaches the top of the 7, so they hold 7 × 7 = 49.',
    wrong: [
      [40, 'These are the two highest walls, 8 and 8. But they are only 5 apart, so they hold 8 × 5 = 40.'],
      [56, 'This is 8 × 7, with the water at the higher wall. But the water runs over the lower one, so the level is 7.'],
    ],
  },
  ideas: [
    {
      name: 'Try all pairs', cx: ['O(n²)', 'O(1)'],
      say: 'Take every pair of walls. The water is the lower wall times the distance. Keep the largest result.',
      code: ['function maxArea(height) {', '  let best = 0;', '  for (let i = 0; i < height.length; i++)', '    for (let j = i + 1; j < height.length; j++)', '      best = Math.max(best, Math.min(height[i], height[j]) * (j - i));', '  return best;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'With 100,000 walls there are about 5 billion pairs. Most of them have no chance: they are close together, or one wall is very low.' },
      learn: 'Start with the widest pair. Every other pair is narrower, so it can win only with a higher water level.',
    },
  ],
  best: { name: 'Two pointers', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'walls', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'The outer walls are 1 and 7, and they hold 1 × 8 = 8. Keep the wall 1 and take any other partner. Can that pair hold more?', right: 'No, it always holds less', wrong: ['Yes, if the partner is an 8', 'Never more, but some hold 8 too'], show: [walls('the widest pair', 0, 8)] },
      note: 'The water can never stand higher than the wall 1, and each other partner is closer. So the best pair of this wall is already counted. The wall is finished.', panels: [walls('wall 1 is out', 1, 8, [0]), holds(0, [1, 2, 3, 4, 5, 6, 7, 8], 8)] },
    { ask: { q: 'Now the walls are 8 and 7: 7 × 7 = 49. Suppose we move away from the higher wall, the 8. What is the most the next pair can hold?', right: '42, which is 7 × 6', wrong: ['48, which is 8 × 6', 'More than 49, if a high wall comes'] },
      note: 'The 7 stays, so the level is 7 at most, and the width is now 6. No wall can change that. Here the next wall is 6, and the pair holds only 36. This was the wrong move.', panels: [walls('the wrong move: 6 × 6 = 36', 2, 8, [0])] },
    { ask: { q: 'We go back to 8 and 7. Which wall is finished?', right: 'The 7', wrong: ['The 8', 'Neither, this pair is the best so far'], show: [walls('back to 7 × 7 = 49', 1, 8, [0])] },
      note: 'The 7 is the lower wall, and the 8 was its farthest partner. All its other pairs are worse. We keep the 49 in best and let the wall go.', panels: [walls('wall 7 is out', 1, 7, [0, 8]), holds(8, [1, 2, 3, 4, 5, 6, 7], 1)] },
    { ask: { q: 'The 3 goes out in the same way. Now both walls are 8 high and hold 8 × 5 = 40. Which one may we drop?', right: 'Either one', wrong: ['Neither, both are high', 'Only the left one'], show: [walls('two equal walls', 1, 6, [0, 7, 8])] },
      note: 'Each of them has just met its farthest partner, and the level cannot rise above 8. So both are finished, and it does not matter which one goes first. The code drops the right one.', panels: [walls('the right 8 is out', 1, 5, [0, 6, 7, 8])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'One pointer at each end, and no water yet.', why: 'This is the widest pair. From here the width can only shrink.' },
    { name: 'Measure the pair', lines: [3, 5], what: 'Lower wall times distance. Keep it if it is the largest so far.', why: 'We measure before we move, because the finished wall never comes back.' },
    { name: 'Drop the lower wall', lines: [6, 7], what: 'Move the pointer that stands on the lower wall. If both are equal, move the right one.', why: 'The lower wall sets the level, and its partner was the farthest one left.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the largest amount when the pointers meet.', why: 'Each dropped wall was measured in its best pair, so no better pair was missed.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the pointers start?', wrong: ['let l = 0, r = 1, best = 0;'], why: ['We must begin with the widest pair. Only then is the partner of a wall the farthest one.'] },
      { line: 4, q: 'How much water does this pair hold?', wrong: ['const area = Math.max(height[l], height[r]) * (r - l);', 'const area = Math.min(height[l], height[r]) * (r - l + 1);'], why: ['The water runs over the lower wall, so the lower wall sets the level.', 'The width is the distance between the walls. Walls at 1 and 8 are 7 apart, not 8.'] },
      { line: 6, q: 'When does the left wall go?', wrong: ['if (height[l] > height[r]) l++;', 'if (height[l] < height[l + 1]) l++;'], why: ['This drops the higher wall. The lower one stays and still holds the level down.', 'The neighbour does not matter. Compare the two walls that hold the water.'] },
    ],
  },
  say: [
    'The water between two walls is the lower wall times the distance.',
    'I start with the two outer walls, because no other pair is wider.',
    'The lower wall can go. The water cannot rise above it, and every other partner is closer, so its best pair is already measured.',
    'Each step drops one wall, so it is O(n) time. I keep only two pointers and the best amount, so it is O(1) space.',
  ],
});
})();
