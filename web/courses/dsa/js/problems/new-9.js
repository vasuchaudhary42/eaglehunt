// Problems interviewers ask often that no other page teaches: 8, 1249, 315, 460.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-9.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const minus = v => String(v).replace('-', '−');
const many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

// ---------- 8 ----------
const seen = c => (c === ' ' ? '␣' : c);   // a space must be visible in a cell

DSA.problem({
  num: 8,
  full: {
    text: [
      'You get a text called s. Read the whole number that stands at its front, and return it as a number. The old C function atoi does this job. Its name means "ASCII to integer", so "text to whole number".',
      'Read s from left to right, by these rules:',
      ['First there may be spaces. Skip them.', 'Then there may be one sign, + or −. Without a sign the number is positive.', 'Then come the digits 0 to 9. The number ends at the first other character, or at the end of s. What follows does not matter.', 'Zeros in front change nothing: "007" is 7.', 'If no digit stands at this place, the answer is 0. So "kg 5" gives 0.'],
      'The answer must fit into a signed 32-bit number. Anything below −2³¹ becomes −2³¹, and anything above 2³¹ − 1 becomes 2³¹ − 1.',
      'Do the reading yourself. Do not give the whole text to parseInt or Number.',
    ],
    input: [['s', 'string', 'the text to read']],
    output: ['number', 'the number at the front of s, or 0 if there is none'],
    limits: ['0 ≤ s.length ≤ 200', 's holds English letters, digits, spaces, "+", "-" and "."'],
    fits: d => typeof d.s === 'string' && d.s.length <= 200 && /^[A-Za-z0-9 +.-]*$/.test(d.s),
    notes: [
      'Two spaces, then a minus sign, then the digits 0250. The space after them ends the number, so the g is never read. The zero in front changes nothing: −250.',
      'The number is 21,474,836,460. That is above the largest allowed number, 2³¹ − 1 = 2,147,483,647. So the answer is this largest number.',
      'The + is the one allowed sign. After it a digit must come, but there is a second sign. So no number stands here, and the answer is 0.',
    ],
  },
  ask: 'Read the whole number at the front of a text: skip spaces, take one sign, then digits until something else comes. Limit the result to a signed 32-bit number. No number there means 0.',
  signals: ['A text must be read by a fixed format, one character at a time.', 'The task names a number range, so ask what happens at its border.'],
  hints: [
    'Look at the "-" in "-42" and in "4-2". Why does the same character mean two different things?',
    'The text has three parts in a fixed order: spaces, one sign, digits. Give each part its own step, and never go back to an earlier one. How does a number grow when one more digit follows?',
    'Use one index i for all three steps. For each digit, multiply the number by 10 and add the digit. Test the limit before you do that, so the number never gets too large.',
  ],
  idea: 'What a character means depends on its place. A "-" in front of the digits is the sign, but after a digit it ends the number. The parts come in a fixed order, so each part gets its own step. The index i only moves forward, so no step can take something that belongs to an earlier one. One more digit moves the others one place to the left: that is times 10, plus the digit.',
  steps: [
    'Start at i = 0 with sign = 1 and num = 0.',
    'While s[i] is a space, move i on.',
    'If s[i] is + or −, note the sign and move i on once.',
    'While s[i] is a digit: test if num × 10 + digit would be above the limit. If so, return the limit for this sign.',
    'Otherwise set num = num × 10 + digit and move i on.',
    'Return num with its sign.',
  ],
  key: 'Three parts in a fixed order: spaces, one sign, digits. One index walks through them and never goes back.',
  recap: [
    'Spaces: skip all of them, but only at the front.',
    'Sign: take one at most, and remember it.',
    'Digits: multiply by ten and add, until something else comes.',
    'Limit: test before each step, so the number never gets too large.',
  ],
  cx: 'O(n) time: the index only moves forward, so each character is read once. O(1) space: two numbers and an index, whatever the length of the text.',
  traps: [
    'Skipping spaces and signs everywhere, in one loop with many ifs. Then "4-2" gives −42 and "+-12" gives −12. The right answers are 4 and 0.',
    'Testing for a digit with !isNaN(s[i]). In JavaScript, isNaN(" ") is false, because Number(" ") is 0. So a space counts as the digit 0, and "4 2" becomes 402.',
    'Cutting to 32 bits with num | 0. That does not stop at the limit, it wraps around: 2147483648 becomes −2147483648.',
    'In Java or C++: testing the limit after the multiplication. An int has wrapped around by then, so the test compares a wrong number.',
    'Returning sign * num for "-0". In JavaScript that is −0. It equals 0 with ===, but Object.is(-0, 0) is false, and so a test with toBe(0) in Jest fails.',
  ],
  follow: 'May you test the limit only once, at the end? In JavaScript yes: a number can hold 200 digits, not exactly, but still far above the limit. In a language with 32-bit numbers it is not possible, so the test inside the loop is the safer habit. A regular expression also works: /^ *([+-]?\\d+)/ finds the part to read. It is good for daily work, but an interviewer wants to see the reading.',
  fn: 'myAtoi',
  code: [
    'function myAtoi(s) {',
    '  const MAX = 2 ** 31 - 1, MIN = -(2 ** 31);',
    '  let i = 0, sign = 1, num = 0;',
    "  while (s[i] === ' ') i++;                  // step 1: spaces",
    "  if (s[i] === '+' || s[i] === '-') {        // step 2: one sign, if there is one",
    "    if (s[i] === '-') sign = -1;",
    '    i++;',
    '  }',
    "  while (s[i] >= '0' && s[i] <= '9') {       // step 3: digits",
    '    const digit = Number(s[i]);',
    '    if (num > (MAX - digit) / 10) return sign === 1 ? MAX : MIN;   // too large',
    '    num = num * 10 + digit;',
    '    i++;',
    '  }',
    '  return num === 0 ? 0 : sign * num;         // never -0',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: '  -0250 g' }, { s: '21474836460' }, { s: '+-12' }],
  gen: () => {
    const some = (n, abc) => Array.from({ length: n }, () => pick([...abc])).join('');
    return { s: some(pick([0, 0, 1, 2]), ' ') + pick(['', '', '-', '+', '-', '+-', '- ', 'a', '--']) + pick([some(rnd(5), '0123456789'), some(1 + rnd(3), '0123456789'), pick(['2147483647', '2147483648', '2147483649', '214748364', '99999999999', '0002147483646'])]) + pick(['', '', ' ', 'x', '-7', '.5', ' 3', '+', '0']) };
  },
  tests: [
    [{ s: '' }, 0], [{ s: ' ' }, 0], [{ s: '42' }, 42], [{ s: '+7' }, 7], [{ s: '-0' }, 0], [{ s: '4-2' }, 4], [{ s: '4 2' }, 4], [{ s: '0-5' }, 0], [{ s: '+-12' }, 0], [{ s: '- 5' }, 0], [{ s: 'kg 5' }, 0], [{ s: '3.9' }, 3],
    [{ s: '2147483647' }, 2147483647], [{ s: '2147483648' }, 2147483647], [{ s: '-2147483647' }, -2147483647], [{ s: '-2147483648' }, -2147483648], [{ s: '-2147483649' }, -2147483648], [{ s: '-99999999999' }, -2147483648], [{ s: '00000000000012' }, 12], [{ s: '  -0250 g' }, -250],
  ],
  // Independent: a pattern finds the number, BigInt holds it exactly, then it is cut to the limits.
  brute: d => { const m = /^ *([+-]?)(\d+)/.exec(d.s); if (!m) return 0; const v = BigInt(m[1] === '-' ? '-' + m[2] : m[2]), lo = -(2n ** 31n), hi = 2n ** 31n - 1n; return Number(v < lo ? lo : v > hi ? hi : v); },
  run(d) {
    const t = d.s, n = t.length, MAX = 2 ** 31 - 1, MIN = -(2 ** 31), F = [], s = rec(F), part = Array(n).fill(''); let i = 0, sign = 1, num = 0;
    const took = p => [...t].filter((_, k) => part[k] === p).map(seen).join('') || '–';
    const show = step => [A('s (␣ = a space)', [...t].map(seen), { cls: k => (part[k] === 'cut' ? 'out' : k === i && step ? 'on' : part[k] ? 'pre' : ''), ptrs: i < n && step ? [{ n: 'i', i, c: 'p1' }] : [] }), G('what each step has read', [['a', 'b', 'c'].map((p, k) => ({ v: took(p), c: step === k + 1 ? 'on' : step > k + 1 || !step ? 'pre' : '' }))], { ch: ['1: spaces', '2: sign', '3: digits'] })];
    const vars = () => [['i', i], ['sign', minus(sign)], ['num', num]], name = k => (k >= n ? 'the end of the text' : t[k] === ' ' ? 'a space' : `"${t[k]}"`);
    s(3, `We read the text in three steps: spaces, one sign, digits. The index i starts at 0 and only moves forward.`, show(1), vars());
    while (t[i] === ' ') { part[i] = 'a'; i++; s(4, `Step 1: index ${i - 1} is a space at the front. Skip it. i = ${i}.`, show(1), vars()); }
    if (t[i] === '+' || t[i] === '-') {
      if (t[i] === '-') sign = -1; part[i] = 'b'; i++;
      s(7, `Step 2: index ${i - 1} is "${t[i - 1]}", so the number is ${sign < 0 ? 'negative: sign = −1' : 'positive: sign stays 1'}. Only one sign is allowed, so i moves on to ${i}, and step 2 is over.`, show(2), vars());
    } else s(5, `Step 2: at index ${i} stands ${name(i)}. That is no sign, so the number is positive.`, show(2), vars());
    while (t[i] >= '0' && t[i] <= '9') {
      const digit = Number(t[i]), was = num, room = `(${MAX} − ${digit}) ÷ 10 = ${(MAX - digit) / 10}`;
      if (num > (MAX - digit) / 10) {
        const end = sign === 1 ? MAX : MIN;
        s(11, `The next digit is ${digit}, and ${room}. num = ${num} is above that, so one more digit would be too much. Return the limit, ${minus(end)}.`, show(3), vars(), { end: true, ask: { q: `num is ${num}, and the next digit is ${digit}. The largest allowed number is ${MAX}. What happens?`, right: `Return ${minus(end)} at once`, wrong: ['Take the digit, then go on', 'Leave this digit out and return num'] } });
        F.res = end; return F;
      }
      num = num * 10 + digit; part[i] = 'c'; i++;
      s(12, num > 1e8 ? `Digit ${digit}: ${room}, and ${was} is not above it, so the digit still fits. num = ${was} × 10 + ${digit} = ${num}.` : was === 0 && digit === 0 ? `Digit 0: num = 0 × 10 + 0 = 0. A zero in front changes nothing.` : `Digit ${digit}: num = ${was} × 10 + ${digit} = ${num}.`, show(3), vars(),
        was > 0 && num < 1e8 ? { ask: { q: `num is ${was}, and the next character is the digit ${digit}. What is num after this step?`, right: String(num), wrong: [String(was + digit), String(digit * 10 ** String(was).length + was)].filter((x, k, all) => x !== String(num) && all.indexOf(x) === k) } } : {});
    }
    const none = !part.includes('c');
    s(9, i >= n ? `i = ${i} is behind the last character, so ${none ? 'there is no digit' : 'the number is complete'}. In JavaScript s[${i}] is undefined there, and the test for a digit is false.` : `Index ${i} holds ${name(i)}. That is no digit, so ${none ? 'no number stands here, and num stays 0' : 'the number ends here'}.${i < n - 1 ? ' The rest is never read.' : ''}`, show(3), vars(),
      i < n ? { ask: { q: `Step 3 wants digits, but index ${i} holds ${name(i)}. What does the code do?`, right: 'It stops reading here', wrong: ['It skips this character and reads on', 'It goes back to step 2'] } } : {});
    for (let k = i; k < n; k++) part[k] = 'cut';
    const res = num === 0 ? 0 : sign * num;
    s(15, num === 0 ? 'num is 0, so return 0.' : `Return sign × num = ${minus(sign)} × ${num} = ${minus(res)}.`, show(0), vars(), { end: true });
    F.res = res; return F;
  },
});

// ---------- 1249 ----------
const valid = t => { let open = 0; for (const c of t) { if (c === '(') open++; if (c === ')' && --open < 0) return false; } return open === 0; };
const inside = (small, big) => { let k = 0; for (const c of big) if (c === small[k]) k++; return k === small.length; };

DSA.problem({
  num: 1249,
  full: {
    text: [
      'You get a text s with small letters and the brackets "(" and ")". Some brackets may have no partner. Delete as few brackets as possible, so that the rest is valid. Return the text that is left.',
      'A text is valid when each bracket has its partner:',
      ['Each "(" is closed by a ")" that stands somewhere after it.', 'Each ")" closes a "(" that stands somewhere before it.', 'A bracket has only one partner.', 'Letters may stand anywhere. A text without brackets is valid, and so is an empty text.'],
      'You may only delete. Letters stay, and the order of all characters stays the same. Sometimes different deletions are equally short. Then any of these results is right.',
    ],
    input: [['s', 'string', 'the text with letters and brackets']],
    output: ['string', 'a valid text, made with the fewest deletions'],
    limits: ['1 ≤ s.length ≤ 10⁵', 'Each character is "(", ")" or a small English letter.'],
    fits: d => d.s.length >= 1 && d.s.length <= 1e5 && /^[a-z()]+$/.test(d.s),
    notes: [
      'The ")" at index 1 has no "(" before it, so it must go. After that come two "(" but only one ")", so one "(" must go too. That makes two deletions.',
      'The first two ")" have no "(" before them, and the two "(" have no ")" after them. No pair is possible, so nothing is left.',
      'Each bracket has a partner already: the outer pair and the inner pair. Nothing is deleted.',
    ],
  },
  ask: 'A text has letters and round brackets. Delete as few brackets as possible, so that each "(" is closed later and each ")" closes an earlier "(". Return the text that is left.',
  signals: ['Brackets must be repaired, not only checked: you need to know which ones are wrong.', 'Something that opens waits for something that closes it later.'],
  hints: [
    'Read from left to right. At a ")", which brackets can be its partner: those before it or those after it?',
    'A ")" can be judged at once. A "(" must wait, because its partner may still come. What do you have to remember about the waiting ones, so that you can delete them at the end?',
    'Put the position of each "(" on a stack. A ")" takes the top position off. If the stack is empty, delete this ")". At the end, delete the "(" at each position that is still on the stack.',
  ],
  idea: 'A ")" needs a "(" before it. All characters before it have been read, so with no "(" waiting it can never get a partner: it must go. A "(" that still waits at the end of the text has no ")" left for it, so it must go as well. All other brackets are in pairs. So each deletion is forced, and there cannot be fewer.',
  steps: [
    'Split the text into a list of characters. Make an empty stack for positions.',
    'At a "(", push its position.',
    'At a ")" with positions on the stack, pop one: these two are a pair.',
    'At a ")" with an empty stack, delete this character.',
    'At the end, delete the character at each position that is still on the stack.',
    'Join the list to a text.',
  ],
  key: 'Each "(" waits on a stack with its position. A ")" with nobody waiting goes at once, and whoever still waits at the end goes too.',
  recap: [
    'Opening bracket: put its position on the stack, because its partner may still come.',
    'Closing bracket: take one position off, and the two are a pair.',
    'Closing bracket with an empty stack: delete it, since no later bracket can help.',
    'End of the text: delete the brackets at all positions that still wait.',
  ],
  cx: 'O(n) time: one pass over the text, and each position is pushed and popped at most once. O(n) space: the list of characters, and up to n waiting positions.',
  traps: [
    'Forgetting the second part. After the loop, "(" brackets can still wait. For "((a)" the first loop deletes nothing, but one "(" is too many.',
    'Keeping only a count of the waiting "(", and deleting the first ones at the end. For "()(" the count is 1. Without the first "(", the text is ")(", which is not valid.',
    'Cutting characters out while the loop runs, for example with splice. All later characters move one place, so the stored positions are wrong, and the loop jumps over a character.',
    'Writing s[i] = "" on the text itself. A string in JavaScript cannot be changed: nothing happens, or in strict mode you get a TypeError. Use a list of characters.',
  ],
  follow: 'Can you do it without the stack? Yes, with two passes and a counter. The first pass goes from the left and drops each ")" with no open "(". The second goes from the right and drops each "(" with no ")" after it. With several kinds of brackets a counter is not enough, and even the fewest deletions are harder to find: that needs DP over ranges.',
  fn: 'minRemoveToMakeValid',
  code: [
    'function minRemoveToMakeValid(s) {',
    "  const chars = s.split('');",
    '  const open = [];                         // positions of "(" that still wait',
    '  for (let i = 0; i < chars.length; i++) {',
    "    if (chars[i] === '(') open.push(i);",
    "    else if (chars[i] === ')') {",
    '      if (open.length > 0) open.pop();     // a pair: the last "(" gets this ")"',
    "      else chars[i] = '';                  // nobody waits: delete it",
    '    }',
    '  }',
    "  for (const i of open) chars[i] = '';     // these never got a partner",
    "  return chars.join('');",
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'a)b((c)d' }, { s: '))((' }, { s: '(a(b)c)' }],
  gen: () => ({ s: Array.from({ length: 1 + rnd(9) }, () => pick(['(', '(', '(', ')', ')', ')', 'a', 'b'])).join('') }),
  tests: [
    [{ s: 'a' }, 'a'], [{ s: '(' }, ''], [{ s: ')' }, ''], [{ s: '()(' }, '()'], [{ s: '((a)' }, '(a)'], [{ s: '))' }, ''], [{ s: 'a)b(c' }, 'abc'], [{ s: '())(b)' }, '()(b)'], [{ s: '(()' }, '()'], [{ s: '))a()((' }, 'a()'], [{ s: '(a(b)c)' }, '(a(b)c)'], [{ s: 'a)b((c)d' }, 'ab(c)d'],
  ],
  // Any valid rest of the text is right when it is as long as the longest one.
  same: (got, want, d) => typeof got === 'string' && typeof want === 'string' && got.length === want.length && valid(got) && inside(got, d.s),
  // Slow and independent: delete nothing, then every single character, then every two, until something valid is left.
  brute: d => { let level = new Set([d.s]); for (;;) { for (const t of level) if (valid(t)) return t; level = new Set([...level].flatMap(t => [...t].map((c, i) => (/[()]/.test(c) ? t.slice(0, i) + t.slice(i + 1) : null)).filter(x => x !== null))); } },
  run(d) {
    const src = [...d.s], n = src.length, F = [], s = rec(F), open = [], state = Array(n).fill(''); let now = -1;
    const show = () => [A('s (red = deleted, green = in a pair, violet = waits)', src, { cls: k => state[k] || (k === now ? 'on' : k < now ? 'pre' : ''), ptrs: now >= 0 ? [{ n: 'i', i: now, c: 'p1' }] : [] }), L('open: positions of "(" that wait', open, 'stack')];
    const vars = () => [['i', now < 0 ? '–' : now], ['waiting', open.length], ['deleted', state.filter(x => x === 'bad').length]];
    s(3, `Read the text from left to right. open will hold the position of each "(" that has no partner yet.`, show(), vars());
    for (let i = 0; i < n; i++) {
      now = i; const c = src[i];
      if (c === '(') { open.push(i); state[i] = 'sel'; s(5, `Index ${i} is "(". Its partner can only come later, so we cannot judge it yet. Push the position ${i}.`, show(), vars()); }
      else if (c === ')') {
        const ask = { ask: { q: `Index ${i} is ")". ${open.length ? `The position${open.length === 1 ? '' : 's'} ${open.join(', ')} wait${open.length === 1 ? 's' : ''} on the stack.` : 'The stack is empty.'} What now?`, right: open.length ? `Pop ${open[open.length - 1]}: the two are a pair` : `Delete the ")" at index ${i}`, wrong: open.length ? [`Delete the ")" at index ${i}`, 'Empty the whole stack'] : ['Push its position and decide later', 'Leave it, a "(" may still come'] } };
        if (open.length) { const p = open.pop(); state[p] = state[i] = 'hit'; s(7, `Index ${i} is ")", and the last "(" that waits is at index ${p}. They are a pair, so pop ${p}.${open.length ? ` Still waiting: ${open.join(', ')}.` : ' Nobody waits any more.'}`, show(), vars(), ask); }
        else { state[i] = 'bad'; s(8, `Index ${i} is ")", but no "(" waits. A later "(" cannot be its partner, so delete this ")" now.`, show(), vars(), ask); }
      } else s(6, `Index ${i} is the letter "${c}". A letter needs no partner, so it stays.`, show(), vars());
    }
    now = -1; const left = open.slice();
    left.forEach(i => { state[i] = 'bad'; });
    s(11, left.length ? `The text is over, and ${left.length === 1 ? `the "(" at index ${left[0]} still waits. No ")" is left for it, so delete it.` : `the "(" at the indexes ${left.join(', ')} still wait. No ")" is left for them, so delete them.`}` : 'The text is over, and nobody waits. So there is nothing more to delete.', show(), vars());
    const res = src.filter((_, i) => state[i] !== 'bad').join('');
    s(12, res ? `Join the characters that are left: "${res}". We deleted ${many(n - res.length, 'bracket')}.` : 'Every character was deleted, so the answer is an empty text.', [A('s (red = deleted, green = in a pair)', src, { cls: k => state[k] || 'pre' }), A('the answer', [...res], { cls: () => 'hit' })], vars(), { end: true });
    F.res = res; return F;
  },
});

// ---------- 315 ----------
// One sorted half: its values, with the index of each value as the heading.
const half = (label, idx, nums, cls = () => '') => (idx.length ? G(label, [idx.map((i, p) => ({ v: minus(nums[i]), c: cls(p) }))], { rh: ['value'], ch: idx.map(i => `at ${i}`) }) : L(label, []));

DSA.problem({
  num: 315,
  full: {
    text: [
      'You get a row of whole numbers called nums. For each number, count how many numbers on its right are smaller than it.',
      ['Only numbers that stand after it count, however far away they are.', 'A number counts only when it is strictly smaller. An equal number does not count.', 'Each copy counts on its own: two smaller numbers with the same value count as 2.', 'Nothing stands after the last number, so its count is 0.'],
      'Return a new list. The entry at index i is the count for nums[i]. The row can have 100,000 numbers, so comparing every number with every later one is too slow.',
    ],
    input: [['nums', 'number[]', 'the row of numbers; they may be negative and may repeat']],
    output: ['number[]', 'for each index, how many later numbers are smaller'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(x => Number.isInteger(x) && Math.abs(x) <= 1e4),
    notes: [
      'After the 4 come 2, 2 and 3, which are smaller, so its count is 3. After the 7 all four numbers are smaller. For the first 2, the later 2 is equal, so it does not count.',
      'The row falls all the way, so every later number is smaller. The counts are 4, 3, 2, 1 and 0.',
      'Equal numbers do not count, and −1 has nothing smaller behind it. Only the two 5s have a smaller number on their right: the −1.',
    ],
  },
  ask: 'For each number in a row, count the numbers that stand after it and are strictly smaller. Return the counts in the same order. The row can have 100,000 numbers.',
  signals: ['Count pairs where a larger value stands before a smaller one. Such a pair is called an inversion.', 'A question about "after it" and "smaller" at the same time, for every element.'],
  hints: [
    'Cut the row in the middle. For a number in the left half, which of its smaller numbers can you count without looking at the order inside the right half?',
    'Every number of the right half stands after every number of the left half. So only the values matter there. If both halves were sorted, how could one walk count for all left numbers?',
    'Do a merge sort of the indexes. When a number of the left half is taken, add the count of right numbers that were taken before it. The merges deeper down count the pairs inside a half.',
  ],
  idea: 'Take two positions i < j. Merge sort puts them into different halves exactly once. In that merge both halves are sorted, and j is still in the right half. The merge takes smaller values first. So when nums[i] is taken, the right values already taken are exactly the smaller ones. Adding their number counts each pair once, in the merge where its two sides meet.',
  steps: [
    'Make a list of the indexes 0 to n − 1, and a list of counts with zeros.',
    'Cut the list of indexes in the middle, and sort both halves by value with the same function.',
    'Merge: before you take an index i from the left, take all right indexes with a smaller value.',
    'Add the number of right indexes taken so far to count[i]. Then take i.',
    'When the left half is used up, add the rest of the right half and return the merged list.',
  ],
  key: 'Merge sort with a counter: when a left value is taken, the right values that went before it are the smaller ones after it.',
  recap: [
    'Sort the places, not the values: so each count can be written where its value stands.',
    'Cut in the middle and sort both halves: pairs inside a half are counted there.',
    'Merge: let all smaller values of the right half go first.',
    'Take a left value: add how many right values are gone already.',
  ],
  cx: 'O(n log n) time: about log n levels of halves, and each level moves n indexes once. O(n) space: the merged lists of one level, the counts, and log n open calls.',
  traps: [
    'Using <= in the merge. Then an equal right value goes first and is counted, so [2, 2] gives [1, 0]. It must be [0, 0].',
    'Sorting the values and not the indexes. After the first merge a value stands at another place, and you no longer know where its count belongs.',
    'Writing count[i] = r in place of adding. Each level finds other pairs, and this throws away what the deeper merges have found.',
    'Adding 1 to every waiting left value each time a right value is taken. The result is right, but it is O(n²) again. Add r once, when the left value is taken.',
  ],
  follow: 'Another way is a Fenwick tree, as in 307. Walk from the right and keep, for each value, how often you have seen it. Ask for the total of all smaller values, then add 1 for this one. Both steps take O(log m), where m is the number of possible values. Add 10,001 to each value first, because the tree counts its places from 1.',
  fn: 'countSmaller',
  code: [
    'function countSmaller(nums) {',
    '  const count = new Array(nums.length).fill(0);',
    '  const sort = idx => {                      // returns the indexes sorted by value',
    '    if (idx.length < 2) return idx;',
    '    const mid = idx.length >> 1;',
    '    const left = sort(idx.slice(0, mid)), right = sort(idx.slice(mid));',
    '    const merged = [];',
    '    let r = 0;                               // how many right ones are taken',
    '    for (const i of left) {',
    '      while (r < right.length && nums[right[r]] < nums[i]) merged.push(right[r++]);',
    '      count[i] += r;                         // these r are smaller and stand after i',
    '      merged.push(i);',
    '    }',
    '    return merged.concat(right.slice(r));    // the rest of the right half',
    '  };',
    '  sort(nums.map((_, i) => i));',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [4, 7, 2, 5, 2, 3] }, { nums: [9, 7, 6, 3, 1] }, { nums: [5, 5, -1, -1] }],
  gen: () => ({ nums: R(1 + rnd(9), -3, 9) }),
  tests: [
    [{ nums: [3] }, [0]], [{ nums: [2, 1] }, [1, 0]], [{ nums: [2, 2] }, [0, 0]], [{ nums: [1, 2, 3] }, [0, 0, 0]], [{ nums: [5, 1, 1, 4] }, [3, 0, 0, 0]], [{ nums: [3, 8, 1, 6, 2] }, [2, 3, 0, 1, 0]], [{ nums: [9, 7, 6, 3, 1] }, [4, 3, 2, 1, 0]], [{ nums: [4, 7, 2, 5, 2, 3] }, [3, 4, 0, 2, 0, 0]],
  ],
  // Slow and independent: look at every later number.
  brute: d => d.nums.map((x, i) => d.nums.slice(i + 1).filter(y => y < x).length),
  run(d) {
    const { nums } = d, n = nums.length, F = [], s = rec(F), count = Array(n).fill(0), list = x => x.map(i => minus(nums[i])).join(', ');
    const row = (a, b, on) => [A('nums (coloured = the part we work on)', nums.map(minus), { cls: k => (k === on ? 'on' : a.includes(k) ? 'sel' : b.includes(k) ? 'r2' : '') }), A('count', count, { cls: k => (k === on ? 'on' : '') })];
    s(2, n === 1 ? 'There is one number, and nothing stands after it. Its count is 0.' : `All counts start at 0. We sort the indexes 0 to ${n - 1} by their value with merge sort, and count during each merge.`, row([], []), [['n', n]]);
    const sort = idx => {
      if (idx.length < 2) return idx;
      const mid = idx.length >> 1, l0 = idx.slice(0, mid), r0 = idx.slice(mid);
      s(5, `Cut ${list(idx)} in the middle: ${list(l0)} on the left, ${list(r0)} on the right. ${idx.length === 2 ? 'Each side has one value, so it is sorted.' : 'Sort both sides first.'}`, row(l0, r0), [['length', idx.length], ['mid', mid]]);
      const left = sort(l0), right = sort(r0), merged = []; let r = 0;
      const show = on => [...row(l0, r0, on), half('left half, sorted', left, nums, p => (left[p] === on ? 'on' : merged.includes(left[p]) ? 'out' : 'sel')), half('right half, sorted (grey = taken)', right, nums, p => (p < r ? 'out' : 'r2')), half('merged so far', merged, nums, () => 'pre')];
      for (const i of left) {
        const from = r, was = count[i]; while (r < right.length && nums[right[r]] < nums[i]) merged.push(right[r++]);
        const took = right.slice(from, r), next = r < right.length ? minus(nums[right[r]]) : ''; count[i] += r; merged.push(i);
        s(11, `Left value ${minus(nums[i])} (index ${i}). ${took.length ? `First the smaller right value${took.length === 1 ? '' : 's'} ${list(took)} go${took.length === 1 ? 'es' : ''}.` : next ? `The next right value, ${next}, is not smaller, so none goes first.` : 'No right value is left.'} Taken so far: r = ${r}. Its count is ${was} + ${r} = ${count[i]}.`, show(i), [['i', i], ['nums[i]', minus(nums[i])], ['r', r], ['count[i]', count[i]]],
          left.length > 1 ? { ask: { q: `Left: ${list(left)}. Right: ${list(right)}. Now the left ${minus(nums[i])} (index ${i}) is taken. How much does its count grow in this merge?`, right: String(r), wrong: [...new Set([r + 1, r ? r - 1 : 2, right.length].filter(x => x !== r))].slice(0, 2).map(String) } } : {});
      }
      const rest = right.slice(r); r = right.length; merged.push(...rest);
      s(14, `The left half is used up. ${rest.length ? `Add the rest of the right half: ${list(rest)}. ` : ''}This part is now sorted: ${list(merged)}.`, [...row(l0, r0), half('merged', merged, nums, () => 'hit')], [['length', merged.length]]);
      return merged;
    };
    sort(nums.map((_, i) => i));
    s(17, `Every pair was counted in exactly one merge. The answer is ${count.join(', ')}.`, [A('nums', nums.map(minus)), A('count', count, { cls: () => 'hit' })], [['n', n]], { end: true });
    F.res = count; return F;
  },
});

// ---------- 460 ----------
const shown = ([m, ...x]) => `${m}(${x.join(', ')})`;

DSA.problem({
  num: 460,
  full: {
    text: [
      'Build a small store with limited room, called LFUCache. It holds pairs of a key and a value. When it is full and a new key comes, one old key must leave. LFU means "least frequently used": the key with the fewest uses goes.',
      ['A new key starts with 1 use.', 'Each get of a stored key adds 1 use. So does each put of a key that is stored already.', 'A get of a missing key returns −1 and changes nothing.', 'When a key must leave, take the one with the fewest uses. If several keys have the same number of uses, take the one whose last use is the longest time ago.', 'A key that has left is forgotten, with its number of uses. If it comes back, it starts with 1 again.'],
      'Both get and put must run in O(1) time on average, however many keys are stored.',
    ],
    methods: [
      ['LFUCache(capacity)', 'creates an empty store with room for this many keys'],
      ['get(key)', 'returns the value of the key, or −1 if it is not stored; a hit counts as a use'],
      ['put(key, value)', 'stores the value; a known key gets the new value and one more use; for a new key in a full store, one old key leaves first'],
    ],
    limits: ['1 ≤ capacity ≤ 10⁴', '0 ≤ key ≤ 10⁵', '0 ≤ value ≤ 10⁹', 'At most 2 × 10⁵ calls are made in total.'],
    fits: d => d.init.length === 1 && d.init[0] >= 1 && d.init[0] <= 1e4 && d.ops.length <= 2e5 && d.ops.every(([m, k, v]) => Number.isInteger(k) && k >= 0 && k <= 1e5 && (m === 'get' ? v === undefined : m === 'put' && Number.isInteger(v) && v >= 0 && v <= 1e9)),
    notes: [
      'Before put(4, 40), key 1 has 2 uses, and the keys 2 and 3 have 1 use. Key 2 was used before key 3, so 2 leaves. Before put(5, 50) all keys have 2 uses. The last use of key 1 is the oldest, so 1 leaves.',
      'put(1, 7) changes the value and is also a use. So key 1 has 2 uses, and key 2 has 1. That is why key 2 leaves when key 3 comes.',
      'There is room for one key only. So each new key pushes out the old one, even if the old one was used often.',
    ],
  },
  ask: 'Build a cache with fixed room. When it is full, the key with the fewest uses leaves. In a tie, the one not used for the longest time goes. get and put must be O(1).',
  signals: ['A cache that removes by how often a key was used, not by when.', 'Every operation must be O(1), and a tie is broken by the time of the last use.'],
  hints: [
    'A search for the key with the fewest uses looks at all keys. By how much can the count of a key change in one call?',
    'Put all keys with the same number of uses into one group. A use moves a key into the next group. If new keys always join at the end, what do you know about the first key of a group?',
    'Keep the smallest count in a variable. A new key sets it to 1. When the last key of the smallest group moves on, it grows by 1. The key to remove is the first one of that group.',
  ],
  idea: 'A use raises a count by exactly 1, so a key moves only into the next group. It joins at the end, so each group is sorted by the time of the last use, and its first key is the oldest one. The key to remove is then the first key of the group with the smallest count. This smallest count needs no search. A new key makes it 1. When the last key of the smallest group moves on, the key itself is in the next group, so the smallest count grows by 1.',
  steps: [
    'Keep items (key to value and uses), groups (number of uses to a set of keys) and least, the smallest number of uses.',
    'touch: take the key out of its group. If this was the last key of the group least, add 1 to least.',
    'touch, second part: add 1 to its uses and put it at the end of the next group.',
    'get: a missing key gives −1. Otherwise touch the key and return its value.',
    'put with a known key: write the new value and touch the key.',
    'put with a new key: if the store is full, remove the first key of the group least. Then store the new key in group 1 and set least to 1.',
  ],
  key: 'One group of keys per number of uses, in order of last use. The first key of the lowest group is the one to go.',
  recap: [
    'Three notes: value and count for each key, one group for each count, and the lowest count.',
    'Use a key: move it to the end of the next group.',
    'Lowest group is empty after a move: the lowest count goes up by one.',
    'Full: remove the first key of the lowest group, because its last use is the oldest.',
    'New key: it starts in group one, so the lowest count is one again.',
  ],
  cx: 'O(1) time for each call on average: a fixed number of map and set steps, and no search. O(capacity + c) space, where c is the highest count: the stored keys, and one set for each count that was reached.',
  traps: [
    'Forgetting that put on a known key is a use. It must move to the next group, not only get a new value.',
    'Adding 1 to least each time any group becomes empty. Only the group least matters. If another group is empty, least points to a group without keys, and nobody can be removed.',
    'Setting least to 1 before the old key is removed. Group 1 can be empty or missing at that moment, so the wrong place is searched.',
    'Removing the key with the fewest uses only after the new one is stored. The new key has just 1 use, so it can be the one that leaves again.',
  ],
  follow: 'Is the Set really O(1)? Not quite: to find its first key, Node steps over the places of keys that were deleted. We tested 200,000 puts of new keys with room for 10,000: about 2 seconds. With a doubly linked list for each group, as in LRU Cache (146), it was less than 0.1 seconds. LFU also has a weak point: a key that was popular last week keeps its high count. Redis lets the counts fall with time, by its setting lfu-decay-time.',
  fn: 'LFUCache',
  code: [
    'class LFUCache {',
    '  constructor(capacity) {',
    '    this.capacity = capacity;',
    '    this.items = new Map();                  // key -> { value, uses }',
    '    this.groups = new Map();                 // uses -> Set of keys, oldest use first',
    '    this.least = 0;                          // the smallest number of uses',
    '  }',
    '  get(key) {',
    '    if (!this.items.has(key)) return -1;',
    '    this.touch(key);',
    '    return this.items.get(key).value;',
    '  }',
    '  put(key, value) {',
    '    if (this.items.has(key)) {               // a known key: this is also a use',
    '      this.items.get(key).value = value;',
    '      this.touch(key);',
    '      return;',
    '    }',
    '    if (this.items.size === this.capacity) {',
    '      const group = this.groups.get(this.least);',
    '      const old = group.values().next().value;   // the first key of the Set',
    '      group.delete(old);',
    '      this.items.delete(old);',
    '    }',
    '    this.items.set(key, { value, uses: 1 });',
    '    this.join(key, 1);',
    '    this.least = 1;                          // no key can have fewer uses',
    '  }',
    '  touch(key) {                               // one more use: go to the next group',
    '    const item = this.items.get(key), group = this.groups.get(item.uses);',
    '    group.delete(key);',
    '    if (group.size === 0 && this.least === item.uses) this.least++;',
    '    item.uses++;',
    '    this.join(key, item.uses);',
    '  }',
    '  join(key, uses) {                          // the end of a Set = the newest use',
    '    if (!this.groups.has(uses)) this.groups.set(uses, new Set());',
    '    this.groups.get(uses).add(key);',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [3], ops: [['put', 1, 10], ['put', 2, 20], ['put', 3, 30], ['get', 1], ['put', 4, 40], ['get', 2], ['get', 3], ['get', 4], ['put', 5, 50], ['get', 1]] },
    { init: [2], ops: [['put', 1, 5], ['put', 2, 6], ['put', 1, 7], ['put', 3, 8], ['get', 2], ['get', 1]] },
    { init: [1], ops: [['put', 1, 1], ['get', 1], ['put', 2, 2], ['get', 1], ['get', 2]] },
  ],
  gen: () => ({ init: [1 + rnd(3)], ops: Array.from({ length: 5 + rnd(10) }, () => (Math.random() < 0.5 ? ['get', 1 + rnd(4)] : ['put', 1 + rnd(4), rnd(90)])) }),
  tests: [
    [{ init: [1], ops: [['get', 0]] }, [-1]],
    [{ init: [2], ops: [['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['get', 1]] }, [null, null, 1, null, -1, 1]],
    [{ init: [2], ops: [['put', 1, 1], ['put', 2, 2], ['put', 3, 3], ['get', 1], ['get', 2], ['get', 3]] }, [null, null, null, -1, 2, 3]],
    [{ init: [2], ops: [['put', 1, 5], ['put', 1, 6], ['put', 2, 7], ['put', 3, 8], ['get', 1], ['get', 2]] }, [null, null, null, null, 6, -1]],
    [{ init: [2], ops: [['put', 1, 1], ['get', 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['get', 3], ['get', 1]] }, [null, 1, null, 1, null, -1, 3, 1]],
    [{ init: [3], ops: [['put', 1, 1], ['put', 2, 2], ['get', 2], ['get', 2], ['put', 3, 3], ['get', 1], ['put', 4, 4], ['get', 3], ['get', 1]] }, [null, null, 2, 2, null, 1, null, -1, 1]],
    [{ init: [1], ops: [['put', 1, 1], ['get', 1], ['put', 2, 2], ['put', 1, 3], ['get', 2], ['get', 1]] }, [null, 1, null, null, -1, 3]],
  ],
  // Slow and independent: a plain list with the uses and the time of the last use. Sort it to find who leaves.
  brute: d => { let a = [], now = 0; const use = e => { e.n++; e.at = ++now; }; return d.ops.map(([m, k, v]) => { const e = a.find(x => x.k === k); if (m === 'get') { if (!e) return -1; use(e); return e.v; } if (e) { e.v = v; use(e); return null; } if (a.length === d.init[0]) a = a.sort((x, y) => x.n - y.n || x.at - y.at).slice(1); a.push({ k, v, n: 1, at: ++now }); return null; }); },
  run(d) {
    const cap = d.init[0], F = [], s = rec(F), items = new Map(), groups = new Map(), res = [], log = []; let least = 0, call = 'new', line = 6;   // line: where the last call ended
    const show = (on, cls = 'on') => {
      const counts = [...groups.keys()].filter(c => groups.get(c).length).sort((a, b) => a - b), wide = Math.max(1, ...counts.map(c => groups.get(c).length));
      const keys = [...items.keys()].sort((a, b) => a - b);
      return [keys.length ? G('items', [keys.map(k => ({ v: items.get(k).v, c: k === on ? cls : '' })), keys.map(k => ({ v: items.get(k).n, c: k === on ? cls : '' }))], { rh: ['value', 'uses'], ch: keys.map(k => `key ${k}`) }) : L('items', []),
        counts.length ? G('groups of keys (left = last used the longest time ago)', counts.map(c => Array.from({ length: wide }, (_, i) => (i < groups.get(c).length ? { v: groups.get(c)[i], c: groups.get(c)[i] === on ? cls : c === least && i === 0 ? 'sel' : '' } : { v: '', c: 'none' }))), { rh: counts.map(c => many(c, 'use')) }) : L('groups of keys', [])].concat(log.length ? [L('returned', log)] : []);
    };
    const vars = () => [['call', call], ['least', least], ['stored', `${items.size} of ${cap}`]];
    const join = (k, c) => { if (!groups.has(c)) groups.set(c, []); groups.get(c).push(k); };
    s(6, `The store is empty and has room for ${many(cap, 'key')}. least will be the smallest number of uses of a stored key.`, show(), vars());
    const touch = (k, why) => {
      const e = items.get(k), g = groups.get(e.n), was = least, from = e.n; g.splice(g.indexOf(k), 1); const up = g.length === 0 && least === e.n; if (up) least++; e.n++; join(k, e.n);
      s(34, `${why} Key ${k} moves from group ${from} to the end of group ${e.n}. ${up ? `Group ${from} is empty now, and it was the lowest one. So least grows from ${was} to ${least}.` : g.length === 0 ? `Group ${from} is empty now, but least is ${least}, so it stays.` : from === least ? `Group ${from} still has ${g.length === 1 ? 'a key' : 'keys'}, so least stays ${least}.` : `least stays ${least}.`}`, show(k), vars(),
        { ask: { q: `Key ${k} has ${many(from, 'use')} and is used once more. ${g.length === 0 ? 'It is the only key' : 'It is not the only key'} of its group, and least is ${was}. What is least after this?`, right: String(least), wrong: [String(up ? was : was + 1), String(up ? was + 2 : was + 2)] } });
    };
    for (const op of d.ops) {
      const [m, k, v] = op; call = shown(op); line = m === 'get' ? (items.has(k) ? 11 : 9) : 17;
      if (m === 'get') {
        if (!items.has(k)) { res.push(-1); log.push(`${call} → −1`); s(9, `${call}: key ${k} is not stored. Return −1. Nothing else changes.`, show(), vars()); continue; }
        res.push(items.get(k).v); log.push(`${call} → ${items.get(k).v}`); touch(k, `${call} finds the value ${items.get(k).v}, and that is a use.`); continue;
      }
      res.push(null);
      if (items.has(k)) { const was = items.get(k).v; items.get(k).v = v; touch(k, `${call}: key ${k} is stored already. Its value changes from ${was} to ${v}, and that is also a use.`); continue; }
      if (items.size === cap) {
        const g = groups.get(least), old = g[0], other = [...items.keys()].filter(x => x !== old);
        const ask = other.length ? { ask: { q: `${call}: the store is full, and least is ${least}. Group ${least} holds, from left to right: ${g.join(', ')}. Which key leaves?`, right: `Key ${old}`, wrong: other.slice(0, 2).map(x => `Key ${x}`) } } : {};
        const seenKeys = show(old, 'bad'); const left = g.length; g.shift(); items.delete(old);
        s(23, `${call}: the store is full, so one key must leave. The lowest group is ${least}. ${left > 1 ? `Its first key, ${old}, was used the longest time ago.` : `Its only key is ${old}.`} Remove key ${old}.`, seenKeys, [['call', call], ['least', least], ['leaves', `key ${old}`]], ask);
      }
      const before = least; items.set(k, { v, n: 1 }); join(k, 1); least = 1; line = 27;
      s(27, `${call}: store key ${k} with the value ${v}. A new key has 1 use, so it joins the end of group 1. ${before === 1 ? 'least stays 1.' : `least goes from ${before} to 1, because no key can have fewer uses.`}`, show(k, 'hit'), vars());
    }
    s(line, `All calls are done. The gets returned ${res.filter(x => x !== null).map(minus).join(', ') || 'nothing'}. No call had to search through the keys.`, show(), vars(), { end: true });
    F.res = res; return F;
  },
});
})();
