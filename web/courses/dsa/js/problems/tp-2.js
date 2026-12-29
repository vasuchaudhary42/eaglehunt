// Two pointers, part 2: pointers that start at both ends and move towards each other.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/tp-2.js
(() => {
const chars = a => a.map(c => (c === ' ' ? '␣' : c));
const asc = a => a.slice().sort((x, y) => x - y);
// The l and r arrows, left out when a pointer has walked off the array.
const lr = (l, r, n) => [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }].filter(p => p.i >= 0 && p.i < n);
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2);
// Only the first `max` decisions of a run carry a question, so Predict mode does not ask the same thing forever.
const asker = max => { let used = 0; return ask => (used++ < max ? { ask } : {}); };

DSA.problem({
  num: 345,
  full: {
    text: [
      'You get a string s. Turn around the order of its vowels and leave everything else as it is.',
      ['The vowels are a, e, i, o and u, both small and capital. The letter y is not a vowel.', 'The places that hold a vowel stay the same. Only the order of the vowels in those places is turned around: the first place gets the last vowel, and so on.', 'A letter stays small or capital when it moves.', 'Every other character keeps its place.'],
      'Return the new string. If s has no vowel, or only one, the result is equal to s.',
    ],
    input: [['s', 'string', 'the text to change']],
    output: ['string', 'the text with its vowels in reversed order'],
    limits: ['0 ≤ s.length ≤ 3 × 10⁵', 's holds only printable ASCII characters.'],
    fits: d => d.s.length <= 3e5 && /^[ -~]*$/.test(d.s),
    notes: [
      'The vowels are I, e, e, A. Backwards they are A, e, e, I. The A and the I trade places and stay capital.',
      'The vowels are e, e, o, e. Backwards they are e, o, e, e. So the second vowel place gets the o, and the third gets an e.',
      'There is no a, e, i, o or u in this word, so nothing changes.',
    ],
  },
  ask: 'Reverse only the vowels of a string. The vowels are a, e, i, o, u in small and capital letters. Every other character stays where it is. Return the new string.',
  signals: ['Only some characters take part in a reversal; the rest keep their places.', 'A reversal is a set of swaps between the left side and the right side.'],
  hints: ['To reverse a whole string you swap the first and last characters, then move inward. What changes if only some characters count?', 'The first vowel from the left must swap with the first vowel from the right. Characters that are not vowels are stepped over.', 'Keep l at the start and r at the end. Move l right past non-vowels and r left past non-vowels. When both are on vowels, swap them and move both inward.'],
  idea: 'Reversing the vowels means the first vowel trades places with the last vowel, the second with the second last, and so on. The left pointer finds vowels in order from the front and the right pointer finds them in order from the back. So each swap joins exactly the right two vowels.',
  steps: ['Turn the string into an array of characters, because strings cannot be changed in place.', 'Set l = 0 and r = the last index.', 'If a[l] is not a vowel, move l right.', 'Otherwise, if a[r] is not a vowel, move r left.', 'Otherwise swap a[l] and a[r], then move both inward.', 'Stop when l meets r. Join the array and return it.'],
  key: 'Two pointers look for vowels from both ends and swap them.',
  recap: ['Turn the text into an array: strings cannot be changed.', 'Move the left pointer to a vowel: then move the right pointer to a vowel.', 'Swap them: then move both inward.', 'Pointers meet: join the array back into a text. Remember capital vowels.'],
  cx: 'O(n) time: every step moves a pointer inward. O(n) space for the character array, because a string cannot be changed in place.',
  traps: ['Forgetting capital vowels. "A" and "a" are both vowels, and each keeps its own case when it moves.', 'Swapping without moving the pointers after it. The next round swaps the same two vowels back, and the loop never ends.', 'Writing to s[i] on the string itself. A JavaScript string cannot be changed. The write is ignored, or it throws in strict mode.'],
  follow: 'A second way: collect all vowels in a list, then walk the string again and take vowels from the end of the list. It is also O(n) but needs two passes.',
  fn: 'reverseVowels',
  code: [
    'function reverseVowels(s) {',
    "  const vowels = new Set('aeiouAEIOU');",
    "  const a = s.split('');",
    '  let l = 0, r = a.length - 1;',
    '  while (l < r) {',
    '    if (!vowels.has(a[l])) l++;              // not a vowel: step over it',
    '    else if (!vowels.has(a[r])) r--;         // not a vowel: step over it',
    '    else {',
    '      [a[l], a[r]] = [a[r], a[l]];           // two vowels: swap them',
    '      l++; r--;',
    '    }',
    '  }',
    "  return a.join('');",
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'IceCreAm' }, { s: 'leetcode' }, { s: 'rhythm' }],
  gen: () => { const n = 2 + Math.floor(Math.random() * 7); let s = ''; for (let i = 0; i < n; i++) s += pick('aeiouAEOUbcdkmtxzR'.split('')); return { s }; },
  tests: [[{ s: 'IceCreAm' }, 'AceCreIm'], [{ s: 'leetcode' }, 'leotcede'], [{ s: 'hello' }, 'holle'], [{ s: 'xyz' }, 'xyz'], [{ s: 'a' }, 'a'], [{ s: '' }, ''], [{ s: 'aA' }, 'Aa'], [{ s: 'Ua,e!' }, 'ea,U!']],
  brute: d => { const v = d.s.match(/[aeiou]/gi) || []; return d.s.replace(/[aeiou]/gi, () => v.pop()); },
  run(d) {
    const a = d.s.split(''), n = a.length, F = [], s = rec(F), V = new Set('aeiouAEIOU'), q = asker(4);
    let l = 0, r = n - 1;
    const show = (hit = []) => [A('a', chars(a), { cls: i => (hit.includes(i) ? 'hit' : i < l || i > r ? 'pre' : V.has(a[i]) ? 'sel' : ''), ptrs: lr(l, r, n) })];
    const vars = () => [['l', l], ['r', r]];
    const opts = ['l moves right', 'r moves left', 'They swap'];
    s(4, 'l starts at the first character and r at the last. Vowels between them are marked.', show(), vars());
    while (l < r) {
      const ask = right => q({ q: `l is on "${a[l]}" and r is on "${a[r]}". What happens?`, right, wrong: opts.filter(o => o !== right) });
      if (!V.has(a[l])) {
        const e = ask(opts[0]), c = a[l]; l++;
        s(6, `"${c}" is not a vowel, so it stays. l moves right to index ${l}.`, show(), vars(), e);
      } else if (!V.has(a[r])) {
        const e = ask(opts[1]), c = a[r]; r--;
        s(7, `a[l] is the vowel "${a[l]}", but "${c}" at r is not a vowel. r moves left to index ${r}.`, show(), vars(), e);
      } else {
        const e = ask(opts[2]), x = a[l], y = a[r];
        a[l] = y; a[r] = x;
        s(9, `Both are vowels. Swap them: "${y}" goes to index ${l} and "${x}" goes to index ${r}.`, show([l, r]), vars(), e);
        l++; r--;
        s(10, `Both places are final. Move inward: l = ${l}, r = ${r}.`, show(), vars());
      }
    }
    const res = a.join('');
    s(13, `l is no longer left of r, so no pair of vowels is left. The answer is "${res}".`, [A('a', chars(a), { cls: i => (V.has(a[i]) ? 'hit' : 'pre') })], vars(), { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 611,
  full: {
    text: [
      'You get an array of whole numbers called nums. Each value is the length of a stick. Count in how many ways you can choose three sticks that form a triangle.',
      ['Three lengths form a triangle when each two of them together are longer than the third. Equal to the third is not enough, because then the triangle is flat.', 'The three sticks must stand at three different positions of the array.', 'Choices are counted by position. If two sticks have the same length, using one or the other gives two different choices.', 'The order in which you pick the three sticks does not matter.'],
      'Return the number of choices. If there are fewer than three sticks, return 0.',
    ],
    input: [['nums', 'number[]', 'the lengths, in any order; lengths may repeat and may be 0']],
    output: ['number', 'how many choices of three positions form a triangle'],
    limits: ['0 ≤ nums.length ≤ 1000', '0 ≤ nums[i] ≤ 1000'],
    fits: d => d.nums.length <= 1000 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 1000),
    notes: [
      '2, 2, 3 works. 2, 3, 4 works with the first 2 and with the second 2. That makes 3. The 7 is too long for any pair, because even 3 + 4 is only equal to 7.',
      'All four choices work: 2, 3, 4 with either 4, then 2, 4, 4 and 3, 4, 4.',
      '1 + 1 is shorter than 3. Any choice with the 5 also fails, because the largest other pair is 1 + 3 = 4.',
    ],
  },
  ask: 'You get a list of side lengths. Count how many groups of three of them can form a triangle. Three sides form a triangle when the two shorter ones together are longer than the longest one.',
  signals: ['You count groups of three that pass a "sum is greater than" test.', 'The order of the values does not matter, so you may sort first.'],
  hints: ['A triangle needs three checks. After sorting, which of them can fail at all?', 'With sorted sides a ≤ b ≤ c, only a + b > c matters. Fix the longest side c and look for pairs to its left.', 'For each longest side at index k, set l = 0 and r = k − 1. If the two values beat nums[k], add r − l and move r left. Otherwise move l right.'],
  idea: 'After sorting, fix the longest side nums[k]. If nums[l] + nums[r] is big enough, then every value between them is at least as big as nums[l], so it also works with nums[r]. That gives r − l triangles in one step. Now every pair with nums[r] is settled, so r moves on. If the sum is too small, nums[l] is too small for every r that is left, so l moves on.',
  steps: ['Sort the sides from small to large.', 'Take each index k from the end down to 2 as the longest side.', 'Set l = 0 and r = k − 1.', 'If nums[l] + nums[r] > nums[k], add r − l to the count and move r left.', 'Otherwise move l right.', 'Stop the inner loop when l meets r. Return the count.'],
  key: 'Fix the longest side. If the left and right side together beat it, every side between them also works with the right one.',
  recap: ['Sort the sides: take the longest side from the end.', 'Put two pointers on the rest: the smallest and the largest shorter side.', 'Sum is bigger than the longest side: every left side up to the right one works. Count them all, move right down.', 'Sum is too small: move left up.'],
  cx: 'O(n²) time: the sort is O(n log n) and each k costs one O(n) pass. O(1) extra space besides the sort.',
  traps: ['Fixing the shortest side instead of the longest. Then moving l up and moving r down both help the test, so no value can be ruled out.', 'Adding 1 instead of r − l. One comparison proves a whole block of pairs.', 'Using ≥ in the test. Then 1, 2, 3 counts, although it makes a flat line, and 0, 1, 1 counts too.'],
  follow: 'The other well-known way fixes two sides and binary searches for the last third side that fits. That is O(n² log n), so the two-pointer way is better.',
  fn: 'triangleNumber',
  code: [
    'function triangleNumber(nums) {',
    '  nums.sort((a, b) => a - b);',
    '  let count = 0;',
    '  for (let k = nums.length - 1; k >= 2; k--) {    // nums[k] is the longest side',
    '    let l = 0, r = k - 1;',
    '    while (l < r) {',
    '      if (nums[l] + nums[r] > nums[k]) {',
    '        count += r - l;                           // l, l + 1, ... r - 1 all work with r',
    '        r--;',
    '      } else {',
    '        l++;                                      // nums[l] is too short for any r',
    '      }',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [2, 2, 3, 4, 7] }, { nums: [4, 2, 3, 4] }, { nums: [1, 1, 3, 5] }],
  gen: () => ({ nums: R(3 + Math.floor(Math.random() * 4), 0, 9) }),
  tests: [[{ nums: [2, 2, 3, 4] }, 3], [{ nums: [4, 2, 3, 4] }, 4], [{ nums: [1, 2, 3] }, 0], [{ nums: [0, 1, 1] }, 0], [{ nums: [1, 1] }, 0], [{ nums: [] }, 0], [{ nums: [2, 2, 3, 4, 7] }, 3], [{ nums: [3, 3, 3, 3] }, 4]],
  brute: d => { const a = d.nums; let c = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) for (let m = j + 1; m < a.length; m++) if (a[i] + a[j] > a[m] && a[i] + a[m] > a[j] && a[j] + a[m] > a[i]) c++; return c; },
  run(d) {
    const nums = asc(d.nums), n = nums.length, F = [], s = rec(F), q = asker(3);
    let count = 0, k = n - 1, l = 0, r = -1;
    const show = (blockAll) => [A('nums (sorted)', nums, { cls: i => (i > k ? 'pre' : i === k ? 'hit' : blockAll && i >= l && i < r ? 'sel' : i === r && r >= 0 ? 'r2' : i === l && r >= 0 ? 'on' : ''), ptrs: lr(l, r, n).concat(k >= 0 && k < n ? [{ n: 'k', i: k, c: 'p3' }] : []) })];
    const vars = () => [['k', k], ['l', l], ['r', r], ['count', count]];
    s(2, 'Sort the sides. Now the longest side of any three is the one furthest right.', [A('nums (sorted)', nums)], []);
    s(3, 'count starts at 0.', [A('nums (sorted)', nums)], [['count', 0]]);
    for (k = n - 1; k >= 2; k--) {
      l = 0; r = k - 1;
      s(5, `Take nums[${k}] = ${nums[k]} as the longest side. l starts at 0 and r at ${r}, just left of k.`, show(false), vars());
      while (l < r) {
        const sum = nums[l] + nums[r];
        if (sum > nums[k]) {
          const add = r - l;
          s(7, `Indexes ${l} and ${r}: ${nums[l]} + ${nums[r]} = ${sum} is more than ${nums[k]}. ${add === 1 ? `Index ${l} is the only partner left of index ${r}.` : `So every index from ${l} to ${r - 1} also works with index ${r}.`}`, show(true), vars(),
            q({ q: `The longest side is ${nums[k]} at index ${k}. ${nums[l]} + ${nums[r]} is more than it, with l = ${l} and r = ${r}. How many triangles does this prove?`, right: String(add), wrong: others(add, [1, add + 1, add - 1, 0, 2]) }));
          count += add; r--;
          s(9, `Added r − l = ${add}, so count = ${count}. All pairs ending at index ${r + 1} are done, and r moves left to ${r}.`, show(false), vars());
        } else {
          s(7, `Indexes ${l} and ${r}: ${nums[l]} + ${nums[r]} = ${sum} is not more than ${nums[k]}. These two sides are too short for the longest side.`, show(false), vars());
          l++;
          s(11, `The value at index ${l - 1} is too short even with the largest r left. l moves right to ${l}.`, show(false), vars());
        }
      }
    }
    k = -1; r = -1;
    s(15, `Every longest side has been tried. ${count} group${count === 1 ? '' : 's'} of three can form a triangle.`, [A('nums (sorted)', nums, { cls: () => 'pre' })], [['count', count]], { end: true });
    F.res = count; return F;
  },
});

DSA.problem({
  num: 881,
  full: {
    text: [
      'A group of people must cross the water in boats. The value people[i] is the weight of person i, and limit is the most weight one boat can carry.',
      ['A boat carries one person or two people, never more. This holds even if a third person would fit by weight.', 'The weights in one boat together may be equal to limit, but not above it.', 'There are as many boats as you need, and all have the same limit.', 'Each person travels once. You decide who shares a boat.'],
      'Nobody is heavier than limit, so everyone can travel. Return the smallest number of boats that carries all the people.',
    ],
    input: [['people', 'number[]', 'the weight of each person, in any order'], ['limit', 'number', 'the most weight one boat can carry']],
    output: ['number', 'the smallest number of boats'],
    limits: ['1 ≤ people.length ≤ 5 × 10⁴', '1 ≤ people[i] ≤ limit ≤ 3 × 10⁴'],
    fits: d => d.people.length >= 1 && d.people.length <= 5e4 && d.limit <= 3e4 && d.people.every(v => Number.isInteger(v) && v >= 1 && v <= d.limit),
    notes: [
      'One way is 5 alone, 4 with 1, 3 with 2, and 3 alone. The weights add up to 18, and three boats carry at most 15, so 4 boats is the smallest number.',
      'The 3 fills a boat alone. Two people of weight 2 are too heavy for one boat, so one of them travels with the 1 and the other alone.',
      'Two people together weigh 8, which is above 7. So nobody can share, and each of the three needs a separate boat.',
    ],
  },
  ask: 'Each person has a weight. A boat carries at most two people, and their total weight must not pass the limit. Nobody is heavier than the limit. Return the smallest number of boats that carries everyone.',
  signals: ['Items are packed in groups of at most two under a weight limit.', 'The order of the input does not matter, so sorting is allowed.'],
  hints: ['Think about the heaviest person. They must go on some boat. Who is the best partner to try for them?', 'If the heaviest person cannot share with the lightest person, they cannot share with anyone. If they can, pairing these two costs nothing.', 'Sort the weights. Put l on the lightest and r on the heaviest. Each boat takes the person at r. It also takes the person at l when the two weights fit. Count the boats until the pointers cross.'],
  idea: 'The heaviest person needs a boat anyway. If even the lightest does not fit next to them, nobody does, so the heaviest goes alone. If the lightest fits, take them, because any plan can be changed to do this. If the heaviest went alone, the lightest moves over to that boat. If the heaviest had another partner, this partner and the lightest change places. A partner who fits next to the heaviest fits next to anyone. So the plan never needs more boats.',
  steps: ['Sort the weights.', 'Set l = 0, r = the last index and boats = 0.', 'While l ≤ r: if people[l] + people[r] ≤ limit, the lightest person shares the boat, so move l right.', 'The heaviest person leaves in every round: move r left and add one boat.', 'Return boats.'],
  key: 'The heaviest person always takes a boat. Let the lightest one join if they fit.',
  recap: ['Sort by weight: put one pointer on the lightest and one on the heaviest.', 'Both fit: they leave together, so move both pointers.', 'They do not fit: the heaviest leaves alone.', 'Count one boat each time: until nobody is left.'],
  cx: 'O(n log n) time for the sort, then one O(n) pass. O(1) extra space besides the sort.',
  traps: ['Writing while l < r. The last person in the middle is then left without a boat.', 'Pairing neighbours after sorting, such as the two lightest. That wastes the light people who could have helped the heavy ones.', 'Trying to fit three people when there is room. A boat holds at most two.'],
  follow: 'If weights are small whole numbers, count how many people have each weight and skip the sort. That is O(n + limit) time, but the counts need O(limit) space.',
  fn: 'numRescueBoats',
  code: [
    'function numRescueBoats(people, limit) {',
    '  people.sort((a, b) => a - b);',
    '  let l = 0, r = people.length - 1, boats = 0;',
    '  while (l <= r) {',
    '    if (people[l] + people[r] <= limit) l++;    // the lightest shares this boat',
    '    r--;                                        // the heaviest always leaves',
    '    boats++;',
    '  }',
    '  return boats;',
    '}',
  ],
  call: (f, d) => f(d.people, d.limit),
  presets: [{ people: [3, 5, 3, 4, 1, 2], limit: 5 }, { people: [3, 2, 2, 1], limit: 3 }, { people: [4, 4, 4], limit: 7 }],
  gen: () => { const limit = 3 + Math.floor(Math.random() * 6); return { people: R(1 + Math.floor(Math.random() * 7), 1, limit), limit }; },
  tests: [[{ people: [1, 2], limit: 3 }, 1], [{ people: [3, 2, 2, 1], limit: 3 }, 3], [{ people: [3, 5, 3, 4], limit: 5 }, 4], [{ people: [2, 2, 2], limit: 4 }, 2], [{ people: [1], limit: 1 }, 1], [{ people: [5, 1, 4, 2], limit: 6 }, 2], [{ people: [3, 3, 3, 3], limit: 5 }, 4]],
  // Tries every way to fill boats: the first waiting person goes alone or with any partner that fits.
  brute: d => { const go = rest => { if (!rest.length) return 0; const first = rest[0], tail = rest.slice(1); let best = 1 + go(tail); tail.forEach((w, i) => { if (first + w <= d.limit) best = Math.min(best, 1 + go(tail.filter((_, j) => j !== i))); }); return best; }; return go(d.people); },
  run(d) {
    const p = asc(d.people), n = p.length, limit = d.limit, F = [], s = rec(F), q = asker(3), log = [];
    let l = 0, r = n - 1, boats = 0;
    const show = (hit = []) => [A('people (sorted)', p, { cls: i => (hit.includes(i) ? 'hit' : i < l || i > r ? 'pre' : i === l ? 'on' : i === r ? 'r2' : ''), ptrs: lr(l, r, n) }), L('boats sent', log)];
    const vars = () => [['limit', limit], ['l', l], ['r', r], ['boats', boats]];
    s(2, 'Sort the weights. The lightest person is on the left and the heaviest on the right.', [A('people (sorted)', p), L('boats sent', log)], [['limit', limit]]);
    s(3, `l points at the lightest person and r at the heaviest. No boats yet.`, show(), vars());
    while (l <= r) {
      const a = p[l], b = p[r], l0 = l, r0 = r, sum = a + b, fits = sum <= limit, solo = l === r;
      if (fits) l++;
      const e = solo ? {} : q({ q: `The lightest person left weighs ${a} and the heaviest weighs ${b}. The limit is ${limit}. Who is on the next boat?`, right: fits ? 'Both of them' : 'Only the heaviest', wrong: [fits ? 'Only the heaviest' : 'Both of them', 'Only the lightest'] });
      const note = solo ? `l and r are on the same person, weight ${b}. Nobody is left to share with, so this person takes one boat. The result of the check does not matter here.`
        : fits ? `${a} + ${b} = ${sum} fits in the limit ${limit}. The lightest person shares the boat, so l moves to ${l}.`
          : `${a} + ${b} = ${sum} is more than ${limit}. Even the lightest person does not fit, so ${b} must go alone.`;
      s(5, note, [A('people (sorted)', p, { cls: i => (i < l0 || i > r0 ? 'pre' : i === r0 || (fits && i === l0) ? 'sel' : i === l ? 'on' : ''), ptrs: lr(l, r, n) }), L('boats sent', log)], vars(), e);
      r--; boats++;
      log.push(fits && !solo ? `${a} + ${b}` : `${b}`);
      s(7, `The person of weight ${b} leaves${fits && !solo ? ` together with ${a}` : ' alone'}. r moves left and boats = ${boats}.`, show(fits && !solo ? [l0, r0] : [r0]), vars());
    }
    s(9, `l has passed r, so everyone is on a boat. The answer is ${boats}.`, [A('people (sorted)', p, { cls: () => 'pre' }), L('boats sent', log)], [['boats', boats]], { end: true });
    F.res = boats; return F;
  },
});

DSA.problem({
  num: 977,
  full: {
    text: [
      'You get an array of whole numbers called nums, sorted from small to large. It may hold negative values and zero.',
      'Square every value: multiply it by itself. Return a new array with all these squares, sorted from small to large.',
      ['Equal squares all stay in the result. It has as many values as nums.', 'An empty array gives an empty array.'],
      'Aim for O(n) time. Sorting the squares from scratch takes longer than that.',
    ],
    input: [['nums', 'number[]', 'the values, sorted from small to large; a value may repeat']],
    output: ['number[]', 'the squares of all values, sorted from small to large'],
    limits: ['0 ≤ nums.length ≤ 10⁴', '−10⁴ ≤ nums[i] ≤ 10⁴', 'nums is sorted from small to large.'],
    fits: d => d.nums.length <= 1e4 && d.nums.every((v, i, a) => Number.isInteger(v) && Math.abs(v) <= 1e4 && (!i || a[i - 1] <= v)),
    notes: [
      'The squares are 16, 1, 0, 9 and 100. In sorted order that is 0, 1, 9, 16, 100.',
      'The squares are 49, 9, 4, 9 and 121. The 9 comes from −3 and from 3, so it stands in the result twice.',
      'All values are negative. Their squares are 25, 9, 4 and 1, so the sorted result is in the opposite order.',
    ],
  },
  ask: 'An array of whole numbers is sorted from small to large and may hold negative values. Return a new array with the square of every value, also sorted from small to large.',
  signals: ['The input is sorted, but the thing you need is sorted by distance from zero.', 'The largest result always sits at one of the two ends of the input.'],
  hints: ['Squaring a negative value makes it positive. Where in the sorted input can the largest square be?', 'A value in the middle never has a larger square than both ends. So compare the two ends and you know the largest square.', 'Keep l at the start and r at the end. Fill the answer from its last place backwards. Each time write the square of the end with the larger absolute value, and move that pointer inward.'],
  idea: 'Every value between l and r is at least nums[l] and at most nums[r]. So it cannot be further from zero than both ends, and the largest square that is left is at l or at r. Taking it and moving inward gives the squares from largest to smallest, which fills the answer from back to front.',
  steps: ['Make an output array of the same length.', 'Set l = 0 and r = the last index.', 'For k from the last index down to 0: compare the absolute values at l and r.', 'Write the square of the larger one at out[k] and move that pointer inward.', 'Return out.'],
  key: 'The largest square is always at one of the two ends, so fill the answer from the back.',
  recap: ['Put one pointer at each end: big negative values are left, big positive ones right.', 'Compare without the sign: the larger one has the larger square.', 'Write that square at the last free place: move its pointer inward.', 'Repeat: until every place is filled.'],
  cx: 'O(n) time: each step writes one square and moves one pointer. O(n) space, but only for the answer itself.',
  traps: ['Filling the answer from the front. The smallest square can be anywhere, so the ends cannot give it.', 'Writing the loop as while l < r. The last value, where l equals r, must be written too.', 'Squaring and then sorting. The result is right, but it takes O(n log n) time and the task asks for O(n).'],
  follow: 'They may ask you to start from the middle: find the first non-negative value and merge outward like two sorted lists. It is also O(n), but has more edge cases.',
  fn: 'sortedSquares',
  code: [
    'function sortedSquares(nums) {',
    '  const n = nums.length, out = new Array(n);',
    '  let l = 0, r = n - 1;',
    '  for (let k = n - 1; k >= 0; k--) {             // fill out from the back',
    '    if (Math.abs(nums[l]) > Math.abs(nums[r])) {',
    '      out[k] = nums[l] * nums[l];',
    '      l++;',
    '    } else {',
    '      out[k] = nums[r] * nums[r];',
    '      r--;',
    '    }',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [-4, -1, 0, 3, 10] }, { nums: [-7, -3, 2, 3, 11] }, { nums: [-5, -3, -2, -1] }],
  gen: () => ({ nums: asc(R(1 + Math.floor(Math.random() * 7), -9, 9)) }),
  tests: [[{ nums: [-4, -1, 0, 3, 10] }, [0, 1, 9, 16, 100]], [{ nums: [-7, -3, 2, 3, 11] }, [4, 9, 9, 49, 121]], [{ nums: [-3, -2] }, [4, 9]], [{ nums: [5] }, [25]], [{ nums: [-2, -2, 0, 2] }, [0, 4, 4, 4]], [{ nums: [0] }, [0]], [{ nums: [] }, []], [{ nums: [-3, 3] }, [9, 9]]],
  brute: d => d.nums.map(x => x * x).sort((a, b) => a - b),
  run(d) {
    const nums = d.nums.slice(), n = nums.length, F = [], s = rec(F), q = asker(3), out = new Array(n).fill('·');
    let l = 0, r = n - 1, k = n - 1;
    const show = (took = -1, wrote = -1) => [
      A('nums', nums, { cls: i => (i === took ? 'hit' : i < l || i > r ? 'pre' : i === l ? 'on' : i === r ? 'r2' : ''), ptrs: lr(l, r, n) }),
      A('out', out, { cls: i => (i === wrote ? 'hit' : out[i] !== '·' ? 'pre' : ''), ptrs: k >= 0 && k < n ? [{ n: 'k', i: k, c: 'p3' }] : [] }),
    ];
    const vars = () => [['l', l], ['r', r], ['k', k]];
    s(3, n ? 'out is empty. l starts on the first value and r on the last. k is the place that is filled next, and it starts at the end.' : 'nums is empty, so there is nothing to fill.', show(), vars());
    for (k = n - 1; k >= 0; k--) {
      const x = nums[l], y = nums[r], left = Math.abs(x) > Math.abs(y);
      const e = l === r ? {} : q({ q: `Left end is ${x}, right end is ${y}. Which square goes into out[${k}]?`, right: String(left ? x * x : y * y), wrong: others(left ? x * x : y * y, [left ? y * y : x * x, Math.abs(left ? x : y), x * y, 0, 1]) });
      s(5, l === r ? `Only ${x} is left, at index ${l}. The test is false, so the code takes it from r.`
        : `Compare |${x}| = ${Math.abs(x)} with |${y}| = ${Math.abs(y)}. ${left ? 'The left end is further from zero.' : Math.abs(x) === Math.abs(y) ? 'Both ends are equally far from zero. The test is false, so the code takes the right end.' : 'The right end is further from zero.'}`, show(), vars(), e);
      if (left) {
        out[k] = x * x; l++;
        s(7, `Write ${x} × ${x} = ${x * x} at out[${k}]. l moves right to ${l}.`, show(l - 1, k), vars());
      } else {
        out[k] = y * y; r--;
        s(10, `Write ${y} × ${y} = ${y * y} at out[${k}]. r moves left to ${r}.`, show(r + 1, k), vars());
      }
    }
    s(13, `Every place of out is filled, from the largest square down to the smallest. The answer is [${out.join(', ')}].`, [A('nums', nums, { cls: () => 'pre' }), A('out', out, { cls: () => 'hit' })], [], { end: true });
    F.res = out.slice(); return F;
  },
});

DSA.problem({
  num: 1679,
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. In one move, you choose two numbers of the array whose sum is exactly k and remove both.',
      ['The two numbers must stand at different positions. They may be equal.', 'A removed number is gone and cannot be used again.', 'You go on as long as some two numbers that are left add up to k.'],
      'Return the largest number of moves you can make. If no two numbers add up to k, return 0.',
    ],
    input: [['nums', 'number[]', 'the numbers, in any order; a number may repeat'], ['k', 'number', 'the sum that a removed pair must have']],
    output: ['number', 'the largest possible number of moves'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '1 ≤ nums[i] ≤ 10⁹', '1 ≤ k ≤ 10⁹'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.k >= 1 && d.k <= 1e9 && d.nums.every(v => Number.isInteger(v) && v >= 1 && v <= 1e9),
    notes: [
      'Remove 6 and 1, then 3 and 4. The numbers 2, 6 and 3 are left, and no two of them add up to 7.',
      'Remove 1 and 4, then 2 and 3. Nothing is left after 2 moves.',
      'Each move removes two of the five 2s. After 2 moves only one 2 is left, and it has no partner.',
    ],
  },
  ask: 'You get an array of numbers and a number k. In one move you remove two numbers that add up to k. Return the largest number of moves you can make.',
  signals: ['You pair up values by their sum, and each value is used at most once.', 'Only the count of pairs is asked, so the original order is free to change.'],
  hints: ['If the array were sorted, what would the sum of the smallest and the largest value tell you?', 'If that sum is too small, the smallest value cannot pair with anything. If it is too big, the largest value cannot pair with anything.', 'Sort. Put l at the start and r at the end. If the sum equals k, count one and move both inward. If the sum is smaller, move l right. If it is bigger, move r left.'],
  idea: 'In a sorted array, nums[r] is the largest partner nums[l] can get. If even that sum is below k, nums[l] has no partner and can be dropped. In the same way a sum above k drops nums[r]. When the sum is k, pairing these two is safe: any other partner for nums[l] would have the same value as nums[r].',
  steps: ['Sort the array.', 'Set l = 0, r = the last index and count = 0.', 'While l < r, compute sum = nums[l] + nums[r].', 'If sum equals k: add 1 to count and move both pointers inward.', 'If sum is smaller than k, move l right. If it is bigger, move r left.', 'Return count.'],
  key: 'Sort, then add both ends: a sum that misses k shows which end has no partner.',
  recap: ['Sort the numbers: put one pointer at each end.', 'Sum is k: count one pair and move both inward.', 'Sum is too small: move left up. Sum is too big: move right down.', 'Pointers meet: return the count.'],
  cx: 'O(n log n) time for the sort, then one O(n) pass. O(1) extra space besides the sort.',
  traps: ['Moving only one pointer after a match. The other value can then count in two pairs.', 'Writing while l ≤ r. The last single value is then added to itself: [4] with k = 8 gives 1.', 'Skipping equal values after a match, as in 3Sum. Here duplicates are real numbers to remove, so every pair counts.'],
  follow: 'The other standard answer is a hash map of counts in one pass. For each x, if k − x is waiting in the map, use it and count one. Otherwise store x. That is O(n) time and O(n) space.',
  fn: 'maxOperations',
  code: [
    'function maxOperations(nums, k) {',
    '  nums.sort((a, b) => a - b);',
    '  let l = 0, r = nums.length - 1, count = 0;',
    '  while (l < r) {',
    '    const sum = nums[l] + nums[r];',
    '    if (sum === k) { count++; l++; r--; }    // a pair: both values are used up',
    '    else if (sum < k) l++;                   // too small: nums[l] has no partner',
    '    else r--;                                // too big: nums[r] has no partner',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [2, 6, 3, 4, 1, 6, 3], k: 7 }, { nums: [1, 2, 3, 4], k: 5 }, { nums: [2, 2, 2, 2, 2], k: 4 }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 8), 1, 7), k: 3 + Math.floor(Math.random() * 8) }),
  tests: [[{ nums: [1, 2, 3, 4], k: 5 }, 2], [{ nums: [3, 1, 3, 4, 3], k: 6 }, 1], [{ nums: [2, 2, 2, 2], k: 4 }, 2], [{ nums: [1, 5], k: 7 }, 0], [{ nums: [1], k: 2 }, 0], [{ nums: [3, 3, 3], k: 6 }, 1], [{ nums: [1, 1, 1, 1, 5], k: 2 }, 2]],
  // Counts each value, then pairs value v with value k − v. No sorting and no pointers.
  brute: d => { const c = {}; d.nums.forEach(x => { c[x] = (c[x] || 0) + 1; }); let total = 0; Object.keys(c).map(Number).forEach(v => { const w = d.k - v; if (v < w && c[w]) total += Math.min(c[v], c[w]); else if (v === w) total += Math.floor(c[v] / 2); }); return total; },
  run(d) {
    const nums = asc(d.nums), n = nums.length, k = d.k, F = [], s = rec(F), q = asker(4), used = new Set(), log = [];
    let l = 0, r = n - 1, count = 0;
    const show = () => [A('nums (sorted)', nums, { cls: i => (used.has(i) ? 'hit' : i < l || i > r ? 'out' : i === l ? 'on' : i === r ? 'r2' : ''), ptrs: lr(l, r, n) }), L('pairs removed', log)];
    const vars = sum => [['k', k], ['l', l], ['r', r]].concat(sum === undefined ? [] : [['sum', sum]], [['count', count]]);
    const opts = ['Count a pair, move both', 'Move l right', 'Move r left'];
    s(2, 'Sort the values. Now the smallest is on the left and the largest on the right.', [A('nums (sorted)', nums), L('pairs removed', log)], [['k', k]]);
    s(3, 'l starts on the smallest value and r on the largest. No pairs yet.', show(), vars());
    while (l < r) {
      const x = nums[l], y = nums[r], sum = x + y;
      s(5, `sum = ${x} + ${y} = ${sum}. The target k is ${k}.`, show(), vars(sum));
      const e = right => q({ q: `The sum is ${sum} and k is ${k}. What does the code do?`, right, wrong: opts.filter(o => o !== right) });
      if (sum === k) {
        const ex = e(opts[0]); used.add(l); used.add(r); log.push(`${x} + ${y}`); count++; l++; r--;
        s(6, `${sum} equals k. Remove ${x} and ${y} as a pair: count = ${count}. Both pointers move inward.`, show(), vars(sum), ex);
      } else if (sum < k) {
        const ex = e(opts[1]); l++;
        s(7, `${sum} is less than ${k}. ${x} is too small even with the largest value left, so drop it. l moves to ${l}.`, show(), vars(sum), ex);
      } else {
        const ex = e(opts[2]); r--;
        s(8, `${sum} is more than ${k}. ${y} is too big even with the smallest value left, so drop it. r moves to ${r}.`, show(), vars(sum), ex);
      }
    }
    s(10, `l is no longer left of r, so no two values are left to pair. The answer is ${count}.`, [A('nums (sorted)', nums, { cls: i => (used.has(i) ? 'hit' : 'out') }), L('pairs removed', log)], [['count', count]], { end: true });
    F.res = count; return F;
  },
});

DSA.problem({
  num: 2824,
  full: {
    text: [
      'You get an array of whole numbers called nums and a number target. Count the pairs of positions whose two values have a sum below target.',
      ['A pair is two different positions i and j with i < j. So each pair is counted once.', 'The sum nums[i] + nums[j] must be strictly less than target. A sum equal to target does not count.', 'Pairs are counted by position. Equal values at different positions give different pairs.'],
      'Return the number of such pairs. If there are none, or fewer than two values, return 0.',
    ],
    input: [['nums', 'number[]', 'the values, in any order; they may be negative and may repeat'], ['target', 'number', 'the sum that a pair must stay below']],
    output: ['number', 'how many pairs have a sum below target'],
    limits: ['0 ≤ nums.length ≤ 50', '−50 ≤ nums[i] ≤ 50', '−50 ≤ target ≤ 50'],
    fits: d => d.nums.length <= 50 && Math.abs(d.target) <= 50 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 50),
    notes: [
      'The −1 makes a sum below 2 with the first 1, with the 2 and with the second 1. Its sum with 3 is 2, which is not below 2. No pair without the −1 is small enough.',
      'The −7 has 5 partners: −6, −2, −1, 2 and 3. The −6 has 4 more: −2, −1, 2 and 3. The last pair is −2 and −1, with the sum −3. Together 10.',
      'The smallest sum is 4 + 5 = 9, which is far above 3. No pair counts.',
    ],
  },
  ask: 'Count the pairs of positions i < j in an array whose two values add up to less than a target. Return that count.',
  signals: ['You count pairs that pass a "sum is less than" test; you do not list them.', 'A pair is two positions, but the count does not change if the array is sorted first.'],
  hints: ['Checking every pair is O(n²). That is fine for 50 values, but not for a long list. Would the count change if you sorted the array first?', 'In a sorted array, if the smallest value plus the largest value is below the target, the smallest value works with everything between them too.', 'Sort. Put l at the start and r at the end. If the two values add up to less than target, add r − l to the count and move l right. Otherwise move r left.'],
  idea: 'Sorting keeps the set of pairs the same, only their order changes. Say nums[l] + nums[r] is below target. Every index between l and r holds a value no larger than nums[r], so all r − l pairs with l pass. If the sum is not below target, nums[r] fails with the smallest value left, so it fails with all of them.',
  steps: ['Sort the array.', 'Set l = 0, r = the last index and count = 0.', 'While l < r: if nums[l] + nums[r] < target, add r − l to count and move l right.', 'Otherwise move r left.', 'Return count.'],
  key: 'If the smallest and the largest fit, then the smallest fits with everyone between them.',
  recap: ['Sort the numbers: put one pointer at each end.', 'Sum is below the target: count all pairs of the left value at once, right minus left. Move left up.', 'Sum is not below the target: the right value is too big, so move right down.'],
  cx: 'O(n log n) time for the sort, then one O(n) pass. O(1) extra space besides the sort.',
  traps: ['Adding 1 for each passing test instead of r − l. One test proves a whole block of pairs.', 'Moving both pointers after a test that passes. The value at r may also pass with the next l, and those pairs are lost.', 'Using ≤ in the test. The sum must be strictly less than target.'],
  follow: 'The same counting step solves 3Sum Smaller: fix one value, then count pairs to its right this way. Counting pairs with a sum inside a range uses two such counts and a subtraction.',
  fn: 'countPairs',
  code: [
    'function countPairs(nums, target) {',
    '  nums.sort((a, b) => a - b);',
    '  let l = 0, r = nums.length - 1, count = 0;',
    '  while (l < r) {',
    '    if (nums[l] + nums[r] < target) {',
    '      count += r - l;      // nums[l] works with every index from l + 1 to r',
    '      l++;',
    '    } else {',
    '      r--;                 // nums[r] is too big for every l that is left',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.target),
  presets: [{ nums: [-1, 1, 2, 3, 1], target: 2 }, { nums: [-6, 2, 5, -2, -7, -1, 3], target: -2 }, { nums: [4, 5, 6], target: 3 }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), -6, 6), target: Math.floor(Math.random() * 13) - 6 }),
  tests: [[{ nums: [-1, 1, 2, 3, 1], target: 2 }, 3], [{ nums: [-6, 2, 5, -2, -7, -1, 3], target: -2 }, 10], [{ nums: [3, 3], target: 6 }, 0], [{ nums: [1, 2], target: 4 }, 1], [{ nums: [1], target: 5 }, 0], [{ nums: [1, 1, 1], target: 3 }, 3], [{ nums: [-2, -2], target: -4 }, 0], [{ nums: [], target: 1 }, 0], [{ nums: [-3, -1, 0, 4], target: 1 }, 3]],
  brute: d => { let c = 0; d.nums.forEach((x, i) => d.nums.forEach((y, j) => { if (i < j && x + y < d.target) c++; })); return c; },
  run(d) {
    const nums = asc(d.nums), n = nums.length, target = d.target, F = [], s = rec(F), q = asker(3);
    let l = 0, r = n - 1, count = 0;
    const show = block => [A('nums (sorted)', nums, { cls: i => (i < l || i > r ? 'pre' : i === l ? 'on' : block ? 'sel' : i === r ? 'r2' : ''), ptrs: lr(l, r, n) })];
    const vars = () => [['target', target], ['l', l], ['r', r], ['count', count]];
    s(2, 'Sort the values. The count of pairs stays the same, because a pair is two positions in any order.', [A('nums (sorted)', nums)], [['target', target]]);
    s(3, 'l starts on the smallest value and r on the largest. count = 0.', show(false), vars());
    while (l < r) {
      const x = nums[l], y = nums[r], sum = x + y;
      if (sum < target) {
        const add = r - l;
        s(5, `${x} + ${y} = ${sum} is less than ${target}. ${add === 1 ? `Index ${r} is the only partner left for index ${l}.` : `Every value from index ${l + 1} to ${r} is at most ${y}, so each one works with ${x}.`}`, show(true), vars(),
          q({ q: `${x} + ${y} is less than ${target}, with l = ${l} and r = ${r}. How many pairs does this prove?`, right: String(add), wrong: others(add, [1, add + 1, add - 1, 0, 2]) }));
        count += add; l++;
        s(7, `Added r − l = ${add}, so count = ${count}. All pairs with index ${l - 1} are counted, and l moves right to ${l}.`, show(false), vars());
      } else {
        s(5, `${x} + ${y} = ${sum} is not less than ${target}. The ${x} at l is the smallest value left, so the ${y} at index ${r} fails with every partner that is left.`, show(false), vars());
        r--;
        s(9, `The value at index ${r + 1} can be in no more pairs. r moves left to ${r}.`, show(false), vars());
      }
    }
    s(12, `l is no longer left of r, so no pair is left to test. ${count} pair${count === 1 ? ' adds' : 's add'} up to less than ${target}.`, [A('nums (sorted)', nums, { cls: () => 'pre' })], [['count', count]], { end: true });
    F.res = count; return F;
  },
});
})();
