// Full lessons for js/problems/dp-6.js: cutting a text, growing from the middle, a circle, and jobs in time.
(() => {
// A plain table. cls(row, column) -> class.
const tab = (label, ch, rows, cls = () => '', rh) => G(label, rows.map((r, i) => r.map((v, j) => ({ v, c: cls(i, j) || '' }))), { ch, rh });
const at = m => (i, j) => m[`${i}${j}`] || '';   // { '02': 'on' } -> row 0, column 2
const from = (a, b, c) => i => (i >= a && i <= b ? c : '');
const lr = (l, r) => [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }];

// 139: "into" with the words int, in, to. One column for each front part of the text.
const FRONT = ['""', 'i', 'in', 'int', 'into'];
const dp139 = (dp, cls) => tab('dp for "into": can the first i letters be cut?', ['i = 0', '1', '2', '3', '4'], [FRONT, dp.concat(Array(5 - dp.length).fill('·'))], cls);
const words139 = L('words', ['int', 'in', 'to']);

DSA.lesson(139, {
  hand: {
    preset: 1,
    ask: 'Can the whole string be cut into words from the list?',
    why: 'Only "dog" can be the last word. In front of it stands "catsan". That part must be cut too, but no word of the list ends with n.',
    wrong: [[true, 'You can cut "cats" and "and", or "cat" and "sand". But then "og" is left, and it is not a word of the list. Every letter must be used.']],
  },
  ideas: [
    {
      name: 'First word that fits', cx: ['O(n × words)', 'O(1)'],
      say: 'Walk through the string. At each place, take the first word of the list that fits there, and jump behind it. If no word fits, return false.',
      code: ['function wordBreak(s, wordDict) {', '  let i = 0;', '  while (i < s.length) {', '    const w = wordDict.find(x => s.startsWith(x, i));', '    if (!w) return false;', '    i += w.length;', '  }', '  return true;', '}'],
      fails: { d: { s: 'into', words: ['int', 'in', 'to'] }, why: 'The code takes "int", and then only "o" is left. With "in" and "to" the cut works, but the code never goes back to try "in". Taking the shortest word first would fail on other lists.' },
      learn: 'A word that fits now may block the rest. So every word that fits must be tried.',
    },
    {
      name: 'Try every last word', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Look at the end of the string. Try each word that can be the last one, and ask the same question about the letters in front of it. With no letters left, the answer is yes.',
      code: ['function wordBreak(s, wordDict) {', '  const canCut = i => {              // can the first i letters be cut?', '    if (i === 0) return true;', '    for (const w of wordDict) {', '      if (s.slice(0, i).endsWith(w) && canCut(i - w.length)) return true;', '    }', '    return false;', '  };', '  return canCut(s.length);', '}'],
      slow: { steps: n => 2 ** (n - 1), why: 'Take "baaa…" with the words a, aa, aaa and so on. Many different cuts at the end leave the same letters in front. The code works out that same front again each time.' },
      learn: 'There are only n + 1 different fronts, from 0 to n letters. Answer each one once and store it.',
    },
  ],
  best: { name: 'One answer per front', cx: ['O(n³)', 'O(n)'], steps: n => n * n },
  sizes: { of: 'letters', n: [10, 15, 20] },
  see: () => [
    { note: 'We take another example: "into" with the words int, in and to. One stored value, dp[i], says yes or no: can the first i letters be cut into words? The start value is dp[0] = yes. With no letters, nothing is left over.', panels: [words139, dp139(['yes'], at({ '00': 'hit', '10': 'hit' }))] },
    { ask: { q: 'Suppose "into" can be cut. Its last word begins at some place j. What must be true about the letters before j?', right: 'They can be cut into words too', wrong: ['They are exactly one word of the list', 'They hold no word that is used again later'] },
      note: 'Each line splits "into" at one place j. A split is good when both sides are good: dp[j] is yes for the front, and the last word is in the list. How the front was cut does not matter.', panels: [words139, tab('all places j where the last word can begin', ['j', 'front', 'last word'], [[0, '""', 'into'], [1, 'i', 'nto'], [2, 'in', 'to'], [3, 'int', 'o']], (i, j) => ['', 'sel', 'r2'][j])] },
    { ask: { q: 'In which order can we fill dp, so that every value we read is ready?', right: 'From the shortest front to the longest', wrong: ['From the whole string back to the empty front', 'In any order, each front is its own question'] },
      note: 'dp[i] reads only dp[j] with j smaller than i. So i goes up from 1. "i" is not a word, so dp[1] is no. For dp[2], take j = 0: dp[0] is yes and "in" is a word. So dp[2] is yes.', panels: [words139, dp139(['yes', 'no', 'yes'], at({ '00': 'sel', '10': 'sel', '01': 'out', '11': 'out', '02': 'on', '12': 'on' }))] },
    { ask: { q: 'The front "int" can be cut as well, because it is a word. Which of the two fronts, "in" or "int", do we go on with?', right: 'With both, either one may lead to the end', wrong: ['With "int", because fewer letters are left after it', 'With "in", because it was found first'] },
      note: 'This is where the first idea went wrong: it kept only "int". The table keeps a yes for "in" and a yes for "int". Nothing is decided yet, so nothing can be blocked.', panels: [words139, dp139(['yes', 'no', 'yes', 'yes'], at({ '02': 'hit', '12': 'hit', '03': 'on', '13': 'on' }))] },
    { ask: { q: 'Now dp[4], the whole string. Which split makes it yes?', right: 'j = 2: "in", then "to"', wrong: ['j = 0: "into" in one piece', 'j = 3: "int", then "o"'] },
      note: 'j = 0 fails, because "into" is not in the list. j = 1 fails on both sides. j = 2 has a yes in front and the word "to" behind. One good split is enough, so j = 3 is not tried. The answer is dp[4] = yes.', panels: [tab('the splits for dp[4]', ['j', 'dp[j]', 'last word', 'word?'], [[0, 'yes', 'into', 'no'], [1, 'no', 'nto', 'no'], [2, 'yes', 'to', 'yes'], [3, 'yes', 'o', '–']], (i, j) => (i === 2 ? 'hit' : i === 3 ? 'out' : (i === 0 && j > 1) || (i === 1 && j > 0) ? 'bad' : '')), dp139(['yes', 'no', 'yes', 'yes', 'yes'], at({ '02': 'sel', '12': 'sel', '04': 'hit', '14': 'hit' }))] },
  ],
  parts: [
    { name: 'Words in a set', lines: [2, 2], what: 'Put all words into a Set.', why: 'We ask "is this piece a word?" many times. A set answers without walking through the list.' },
    { name: 'Start value', lines: [3, 4], what: 'Make n + 1 places, all false. Only dp[0] is true.', why: 'A word that begins at the first letter has the empty front before it. That front must count as good.' },
    { name: 'Every front, every split', lines: [5, 6], what: 'i is the length of the front, from short to long. j is the place where its last word begins.', why: 'All j are smaller than i, so every dp[j] is already final.' },
    { name: 'Test the split', lines: [7, 9], what: 'If the front of j letters is good and the letters from j to i − 1 are a word, dp[i] is true.', why: 'We only ask if a cut exists. After the first good split, the other places j cannot change the answer.' },
    { name: 'Answer', lines: [13, 13], what: 'Return dp[s.length].', why: 'It stands for the front that holds all letters, and that is the whole string.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What is known before the loops start?', wrong: ['dp[0] = words.has(s[0]);', 'dp[1] = true;'], why: ['dp[0] is about zero letters, not about the first letter. In "leetcode", "l" is no word, so no front ever becomes good.', 'This says that the first letter alone can always be cut. And dp[0] stays false, so no word can begin at the start.'] },
      { line: 7, q: 'When can the first i letters be cut?', wrong: ['if (dp[i - 1] && words.has(s.slice(j, i))) {', 'if (dp[j] && words.has(s.slice(0, i))) {'], why: ['The last word begins at j, so the front in question has j letters. If the word has two letters or more, dp[i − 1] is about a front that overlaps it.', 'This tests the whole front as one word. Two words in a row are never found.'] },
      { line: 13, q: 'Which value is the answer?', wrong: ['return dp[s.length - 1];', 'return dp.includes(true);'], why: ['dp counts letters. This value leaves out the last letter of the string.', 'dp[0] is always true, so this returns true for every string.'] },
    ],
  },
  say: [
    'Taking the first word that fits can block the rest, so I must keep every possibility.',
    'I store one yes or no for each front of the string: can its first i letters be cut into words? The empty front is yes.',
    'The last word of a front begins at some j. The front is good if dp[j] is yes and the piece from j to i is a word.',
    'I fill from short to long, because each value reads only shorter fronts. The last value is the answer.',
    'There are about n² pairs of i and j, and each piece is copied, so it is O(n³) time and O(n) space.',
  ],
});

// 5: "babbad". The best palindrome is "abba" at places 1 to 4; "bab" at places 0 to 2 has a letter in its middle.
const T5 = ['b', 'a', 'b', 'b', 'a', 'd'];
const s5 = (label, cls, ptrs) => A(label, T5, { cls, ptrs });

DSA.lesson(5, {
  hand: {
    preset: 1,
    ask: 'Which is the longest piece that reads the same in both directions?',
    why: '"bb" reads the same in both directions. The longer pieces are "cbb", "bbd" and "cbbd", and each of them has two different ends.',
    wrong: [
      ['b', 'One letter is a palindrome, but not the longest one. The middle may also lie between two equal letters.'],
      ['cbbd', 'The inside "bb" is fine, but the ends are c and d. Read backwards, it is "dbbc".'],
    ],
  },
  ideas: [
    {
      name: 'Test every piece', cx: ['O(n³)', 'O(n)'],
      say: 'Take every start and every end. Turn the piece around and compare. Keep the longest piece that is equal to its reverse.',
      code: ['function longestPalindrome(s) {', "  let best = '';", '  for (let i = 0; i < s.length; i++) {', '    for (let j = i; j < s.length; j++) {', '      const piece = s.slice(i, j + 1);', "      const back = piece.split('').reverse().join('');", '      if (piece === back && piece.length > best.length) best = piece;', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * n * n, why: 'There are about n² / 2 pieces, and each one is read from end to end. The inside of a long piece is read again, although it was tested before.' },
      learn: 'Take both outer letters off a palindrome, and a palindrome is left. So grow outwards from the middle.',
    },
    {
      name: 'Grow from each letter', cx: ['O(n²)', 'O(1)'],
      say: 'Start with l and r on the same letter. While both letters are equal, move l one to the left and r one to the right. Do this for every letter and keep the longest piece.',
      code: ['function longestPalindrome(s) {', '  let start = 0, len = 0;', '  for (let i = 0; i < s.length; i++) {', '    let l = i, r = i;', '    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }', '    if (r - l - 1 > len) { start = l + 1; len = r - l - 1; }', '  }', '  return s.slice(start, start + len);', '}'],
      fails: { d: { s: 'cbbd' }, why: 'From one letter, the piece grows by two each time: 1, 3, 5 and so on. "bb" has two letters, so no letter stands in its middle. The code never sees it.' },
      learn: 'There are two kinds of middle: a letter, and the gap between two letters.',
    },
  ],
  best: { name: 'Grow from every middle', cx: ['O(n²)', 'O(1)'], steps: n => n * n },
  sizes: { of: 'letters', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'In this string we know that "bb" at places 2 and 3 is a palindrome. What must we compare to find out if "abba" is one too?', right: 'Only the letters at places 1 and 4', wrong: ['All four letters, from both ends', 'Nothing, the piece around a palindrome is always one'], show: [s5('another string: "babbad"', from(2, 3, 'sel'))] },
      note: 'The inside already reads the same in both directions. So only the two new letters must be equal. Both are a, so "abba" is a palindrome. One comparison was enough for a piece of four letters.', panels: [s5('another string, "babbad": "bb" grows to "abba"', i => (i === 1 || i === 4 ? 'on' : i === 2 || i === 3 ? 'sel' : ''), lr(1, 4))] },
    { note: 'l and r move on to b and d. They are different, so growing stops. Every longer piece around this middle holds this pair too, so none of them can be a palindrome.', panels: [s5('b and d are different', i => (i === 0 || i === 5 ? 'bad' : 'sel'), lr(0, 5))] },
    { ask: { q: 'Growing stopped with l = 0 and r = 5. The code knows only these two numbers. How does it get the length of the palindrome?', right: 'r − l − 1', wrong: ['r − l + 1', 'r − l'] },
      note: 'l and r stand on the pair that failed, one step outside on each side. So the palindrome begins at l + 1 = 1, and its length is 5 − 0 − 1 = 4. The code stores these two numbers as start and len.', panels: [s5('start = 1, len = 4', i => (i === 0 || i === 5 ? 'out' : 'hit'), lr(0, 5))] },
    { ask: { q: '"abba" grew from the gap between places 2 and 3. The string also holds "bab" at places 0 to 2. With which l and r does growing towards "bab" begin?', right: 'l = 1 and r = 1', wrong: ['l = 0 and r = 1', 'l = 1 and r = 2'] },
      note: 'An odd length has a letter in its middle, so l and r begin on the same letter. An even length has a gap in its middle, so they begin on the two letters beside it. After this start, both cases grow in the same way.', panels: [s5('odd: begin at 1 and 1', i => (i === 1 ? 'on' : i === 0 || i === 2 ? 'sel' : ''), lr(1, 1)), s5('even: begin at 2 and 3', i => (i === 2 || i === 3 ? 'on' : i === 1 || i === 4 ? 'sel' : ''), lr(2, 3))] },
    { ask: { q: 'For each i we grow from letter i, and then from the gap after it. After the last letter, i = 5, there is no gap: l = 5 and r = 6. What happens?', right: 'The loop does not run, and the length is 0', wrong: ['The code finds the last letter as a palindrome', 'The code compares d with a missing letter and grows'] },
      note: 'r is outside, so the loop stops before it compares. The length is 6 − 5 − 1 = 0, and that never wins. The table shows what each middle gives. All middles were tried, so the 4 is the longest.', panels: [tab('"babbad": length found from letter i (above) and from the gap after it (below)', T5, [[1, 3, 1, 1, 1, 1], [0, 0, 4, 0, 0, 0]], at({ '01': 'sel', '12': 'hit' }))] },
  ],
  parts: [
    { name: 'Best so far', lines: [2, 2], what: 'Remember where the longest palindrome begins and how long it is.', why: 'Two numbers are enough. The text itself is cut out only once, at the end.' },
    { name: 'Grow', lines: [3, 4], what: 'While l and r are inside and their letters are equal, move both one step outwards.', why: 'Each equal pair makes the palindrome two letters longer. The first unequal pair ends it.' },
    { name: 'Keep the longer one', lines: [5, 5], what: 'The piece goes from l + 1 to r − 1. If it is longer than len, store it.', why: 'After the loop, l and r have gone one step too far.' },
    { name: 'All middles', lines: [7, 10], what: 'For each i, grow from the letter and then from the gap to its right.', why: 'Every palindrome has one of these middles, so the longest one is found too.' },
    { name: 'Answer', lines: [11, 11], what: 'Cut the piece out of s.', why: 'slice does not include its end place, so start + len is the right end.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How long do both ends move outwards?', wrong: ['while (l > 0 && r < s.length && s[l] === s[r]) { l--; r++; }', 'while (s[l] === s[r]) { l--; r++; }'], why: ['Place 0 is a real letter. This stops before it is compared, so a palindrome at the start of the string is cut short.', 'When the whole string is a palindrome, both ends leave it together. Then undefined equals undefined, and the loop never ends.'] },
      { line: 5, q: 'What do we store after growing?', wrong: ['if (r - l + 1 > len) { start = l; len = r - l + 1; }', 'if (r - l > len) { start = l; len = r - l; }'], why: ['This counts the pair that failed as part of the palindrome. Both ends are one step too far out.', 'Only r is seen as one step too far. But l has gone too far as well, so the piece has one wrong letter in front.'] },
      { line: 9, q: 'Where does the second growth begin?', wrong: ['grow(i - 1, i + 1);', 'grow(i + 1, i + 1);'], why: ['The middle is still the letter i. So "bb" and every other palindrome of even length is missed.', 'This is the next letter, and the next round begins there anyway. The gaps are never a middle.'] },
    ],
  },
  say: [
    'Testing every piece is O(n³), because the inside of each piece is read again and again.',
    'A palindrome without its two outer letters is still a palindrome. So I start in the middle and compare only one new pair per step.',
    'There are two kinds of middle: a letter for odd lengths, and the gap between two letters for even lengths.',
    'When the loop stops, both ends are one step too far, so the length is r − l − 1.',
    'There are 2n − 1 middles with at most n steps each: O(n²) time and O(1) extra space.',
  ],
});

// 647: "abba". The seven middles with their first l and r.
const T647 = ['a', 'b', 'b', 'a'];
const s647 = (label, cls, ptrs) => A(label, T647, { cls, ptrs });
const MID = [[0, 0, 1], [0, 1, 0], [1, 1, 1], [1, 2, 2], [2, 2, 1], [2, 3, 0], [3, 3, 1]];

DSA.lesson(647, {
  hand: {
    preset: 1,
    ask: 'How many pieces of this string are palindromes?',
    why: 'Three pieces have one letter, two have two letters, and one has three. All of them are palindromes: 3 + 2 + 1 = 6.',
    wrong: [
      [3, 'This counts the different texts "a", "aa" and "aaa". Here each position counts on its own, so "a" counts three times.'],
      [4, 'This counts only odd lengths: three times "a" and once "aaa". The two pieces "aa" are palindromes as well.'],
    ],
  },
  ideas: [
    {
      name: 'Test every piece', cx: ['O(n³)', 'O(1)'],
      say: 'Take every start and every end. Compare the letters from both ends inwards. If all pairs are equal, add 1.',
      code: ['function countSubstrings(s) {', '  let count = 0;', '  for (let i = 0; i < s.length; i++) {', '    for (let j = i; j < s.length; j++) {', '      let l = i, r = j;', '      while (l < r && s[l] === s[r]) { l++; r--; }', '      if (l >= r) count++;', '    }', '  }', '  return count;', '}'],
      slow: { steps: n => n * n * n, why: 'With equal letters, as in "aaaa…", every piece is compared up to its middle. The same inner pairs are compared again for each longer piece.' },
      learn: 'Go the other way, as in problem 5: start in a middle and grow while the two letters are equal.',
    },
    {
      name: 'One for each middle', cx: ['O(n²)', 'O(1)'],
      say: 'Take the code of problem 5. Grow from each letter and from each gap. When a middle gives a palindrome, add 1.',
      code: ['function countSubstrings(s) {', '  let count = 0;', '  const grow = (l, r) => {', '    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }', '    if (r - l - 1 > 0) count++;', '  };', '  for (let i = 0; i < s.length; i++) {', '    grow(i, i);', '    grow(i, i + 1);', '  }', '  return count;', '}'],
      fails: { d: { s: 'aaa' }, why: 'Three letters and two gaps give 5. But the letter in the middle gives two palindromes: "a", and then "aaa" around it. The code adds 1 only after growing has stopped.' },
      learn: 'One middle can give many palindromes. Look at what each single step of growing finds.',
    },
  ],
  best: { name: 'Count every step', cx: ['O(n²)', 'O(1)'], steps: n => n * n },
  sizes: { of: 'letters', n: [10, 100, 1000] },
  see: () => [
    { note: 'We grow from the gap between the two b in "abba". l = 1 and r = 2 hold equal letters. So the piece from l to r, "bb", is a palindrome. We add 1 now, before l and r move on.', panels: [s647('count = 1', from(1, 2, 'hit'), lr(1, 2))] },
    { ask: { q: 'l moves to 0 and r to 3. The letters are equal again, so "abba" counts too. We went from 2 letters straight to 4. Why did we not miss a piece of 3 letters?', right: 'Such a piece has another middle', wrong: ['No piece of 3 letters is a palindrome', 'It was counted together with "bb"'] },
      note: 'Around this gap, every piece has an even length. So each equal pair stands for exactly one more palindrome. Then l becomes −1, which is outside, and growing stops. This gap added 2.', panels: [s647('count = 2', i => (i === 0 || i === 3 ? 'on' : 'hit'), lr(0, 3))] },
    { ask: { q: 'Take the piece "abb", from place 0 to place 2. From which middle would growing reach it?', right: 'From the letter at place 1', wrong: ['From the gap between places 0 and 1', 'From the gap between places 1 and 2'] },
      note: 'The middle lies exactly halfway between the two ends. So each piece has one middle, never two. If we use each middle once, no palindrome is counted twice. Here a and b differ, so this piece is not counted at all.', panels: [s647('"abb" and its middle', i => (i === 1 ? 'on' : i === 0 || i === 2 ? 'r2' : ''), lr(0, 2))] },
    { ask: { q: 'How many middles does a string of 4 letters have, letters and gaps together?', right: '7', wrong: ['4', '8'] },
      note: 'There are 4 letters and 3 gaps between them, so 7 middles. In general it is n + (n − 1) = 2n − 1. We give them the numbers c = 0 to 6, from left to right. Even numbers are letters, and odd numbers are gaps.', panels: [tab('the middles of "abba", with c on top', [0, 1, 2, 3, 4, 5, 6], [['a', 'gap', 'b', 'gap', 'b', 'gap', 'a']], (i, j) => (j % 2 ? 'r2' : 'sel'))] },
    { ask: { q: 'c = 1 is the gap between the first a and the first b. How much does this middle add to count?', right: '0, the first pair is already unequal', wrong: ['1, each middle has at least one palindrome', '2, one for each letter beside the gap'] },
      note: 'Each letter takes two numbers: one for itself, one for the gap behind it. So l is c / 2, rounded down. r is l for a letter and l + 1 for a gap. A gap may add 0. All together they add 6.', panels: [tab('where growing begins, and what it adds', ['c', 'l', 'r', 'adds'], MID.map(([l, r, n], c) => [c, l, r, n]), (i, j) => (j === 3 ? (MID[i][2] ? 'hit' : 'out') : i % 2 ? 'r2' : 'sel'))] },
  ],
  parts: [
    { name: 'Counter', lines: [2, 2], what: 'count begins at 0.', why: 'We only need a number. No list of palindromes is kept.' },
    { name: 'All middles', lines: [3, 3], what: 'c goes over 2n − 1 middles: n letters and n − 1 gaps.', why: 'One loop handles both kinds, so the growing code stands here only once.' },
    { name: 'Place the ends', lines: [4, 4], what: 'l is c / 2 rounded down. r is l for a letter, or l + 1 for a gap.', why: 'c % 2 is 0 for even c and 1 for odd c. That is exactly the distance between the two ends.' },
    { name: 'Count while growing', lines: [5, 8], what: 'While both ends are inside and equal, add 1 and move both outwards.', why: 'At this moment the piece from l to r is a palindrome that was not seen before.' },
    { name: 'Answer', lines: [10, 10], what: 'Return count.', why: 'Every palindrome was reached from its own middle, in its own step.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which numbers does c take?', wrong: ['for (let c = 0; c < s.length; c++) {', 'for (let c = 0; c < 2 * s.length - 2; c++) {'], why: ['c counts letters and gaps together. This loop covers only the middles in the left half of the string.', 'The last middle is missing. It is the last letter, so the answer is always 1 too small.'] },
      { line: 4, q: 'Where do l and r begin for middle c?', wrong: ['let l = c, r = c + (c % 2);', 'let l = Math.floor(c / 2), r = l + 1;'], why: ['c counts gaps too, so it grows twice as fast as the places. Soon l stands outside the string.', 'Now every middle is a gap. The single letters and all other odd lengths are never counted.'] },
      { line: 6, q: 'What do we do with each equal pair?', wrong: ['count += r - l + 1;', 'count = Math.max(count, r - l + 1);'], why: ['This adds the number of letters in the palindrome. The palindrome itself counts only once.', 'This finds the length of the longest palindrome. That is the question of problem 5.'] },
    ],
  },
  say: [
    'I grow from every middle, as in Longest Palindromic Substring. But here every step matters, not only the last one.',
    'When s[l] equals s[r], the piece from l to r is a palindrome, so I add 1 and then grow on.',
    'Each palindrome has exactly one middle, so nothing is counted twice and I need no set.',
    'There are 2n − 1 middles. Even numbers are letters, odd numbers are gaps.',
    'That is O(n²) time and O(1) space.',
  ],
});

// 918: the circle 4, -3, 1, -2, 3. The best run is 3 + 4 round the end; the smallest middle run is -3, 1, -2 = -4.
const C918 = [4, -3, 1, -2, 3];
const c918 = (label, cls, ptrs) => A(label, C918, { cls, ptrs });

DSA.lesson(918, {
  hand: {
    ask: 'The last value touches the first one. What is the largest sum of a run on this circle?',
    why: 'Take the last 5 and go on to the first 5. They are neighbours on the circle, and 5 + 5 = 10.',
    wrong: [
      [7, 'This is 5 − 3 + 5, the best run without going round the end. On the circle you can leave out the −3.'],
      [12, 'This is 5 − 3 + 5 + 5. The run goes round and uses the first 5 twice. Each position may be used only once.'],
    ],
  },
  ideas: [
    {
      name: 'Write it twice', cx: ['O(n)', 'O(n)'],
      say: 'Put a second copy of the array behind the first one. Now a run that goes round the end is a normal run. Then use the code of Maximum Subarray (53).',
      code: ['function maxSubarraySumCircular(nums) {', '  const twice = nums.concat(nums);', '  let cur = 0, best = nums[0];', '  for (const x of twice) {', '    cur = Math.max(cur + x, x);', '    best = Math.max(best, cur);', '  }', '  return best;', '}'],
      fails: { d: { nums: [5, -3, 5] }, why: 'The best run in 5, −3, 5, 5, −3, 5 is the whole row, with the sum 14. It uses every value twice. The loop does not know how long its run is.' },
      learn: 'A run on the circle may have at most n values.',
    },
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Begin at each position and walk at most n steps. After the last position, go on at position 0. Keep the largest sum seen.',
      code: ['function maxSubarraySumCircular(nums) {', '  const n = nums.length;', '  let best = nums[0];', '  for (let i = 0; i < n; i++) {', '    let sum = 0;', '    for (let k = 0; k < n; k++) {', '      sum += nums[(i + k) % n];', '      best = Math.max(best, sum);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'Each of the n starts walks once around the whole circle. For 30,000 values that is 900 million steps.' },
      learn: 'Only runs that go round the end are new, compared with problem 53. So look closely at those, also at what they leave out.',
    },
  ],
  best: { name: 'Largest and smallest', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'values', n: [10, 1000, 30000] },
  see: () => [
    { note: 'This run goes round the end: 3, then 4. Such a run holds the last and the first value. So what it leaves out is one piece in the middle, here −3, 1, −2. That piece has the sum −4. Both parts together are the total: 7 + (−4) = 3.', panels: [c918('another circle: the run (green) and the rest', i => (i === 0 || i === 4 ? 'hit' : 'out'))] },
    { ask: { q: 'The total is always 3. Which middle piece should we leave out, so that the two ends have the largest sum?', right: 'The piece with the smallest sum', wrong: ['The longest piece', 'Only the smallest single value'] },
      note: 'The ends are the total minus the middle. So the smaller the middle, the larger the ends. Without the −3 alone, 3 − (−3) = 6 is left. Without −3, 1, −2 it is 3 − (−4) = 7. The 1 is lost too, but that is worth it.', panels: [c918('leave out −3: the rest is 6', i => (i === 1 ? 'bad' : 'sel')), c918('leave out −3, 1, −2: the rest is 7', i => (i > 0 && i < 4 ? 'bad' : 'hit'))] },
    { ask: { q: 'We find the smallest run as in problem 53, but with min. curMin is the smallest sum of a run that ends at the current value. At −3 it is −3. What is it at the next value, 1?', right: '−2, because the run goes on', wrong: ['1, because a new run begins', '−3, because the old run was smaller'] },
      note: 'A run that ends at x is x alone, or x joined to a run that ends just before it. curMin keeps the smaller sum of the two. The smallest curMin is worst = −4. curMax works the same way with max, and its largest value is best = 4.', panels: [tab('each column uses the column to its left', C918, [[4, 1, 2, 0, 3], [4, -3, -2, -4, -1]], at({ '00': 'hit', '13': 'bad' }), ['curMax', 'curMin'])] },
    { ask: { q: 'Here is another circle: 1, −2, 3, −2. The total is 0 and worst is −2. So a run round the end gives at most 0 − (−2) = 2. What is the answer for this circle?', right: '3, the value 3 alone', wrong: ['2, on a circle the run goes round the end', '4, both positive values without the −2 values'], show: [A('another circle', [1, -2, 3, -2])] },
      note: 'A run stays inside the array or goes round the end. best covers the first kind, total − worst the second. If the smallest piece touches an end of the array, the rest is a normal run, and that is allowed too. So we compare both: max(3, 2) = 3.', panels: [A('best = 3', [1, -2, 3, -2], { cls: i => (i === 2 ? 'hit' : '') })] },
    { ask: { q: 'Now all values are negative: −3, −2, −3. The total is −8. What does total − worst give?', right: '0', wrong: ['−2', '−3'], show: [A('all values are negative', [-3, -2, -3])] },
      note: 'The smallest run is the whole array, so worst is −8 too. If we leave it out, no value is left, and 0 is the sum of nothing. But a run needs at least one value. So when best is below 0, we return best. Here that is −2.', panels: [A('worst takes everything', [-3, -2, -3], { cls: () => 'bad' }), A('the answer is best = −2', [-3, -2, -3], { cls: i => (i === 1 ? 'hit' : '') })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 4], what: 'total, curMax and curMin begin at 0. best and worst begin with the first value.', why: 'No run has begun yet, so its sum is 0. But an answer needs at least one value, so best cannot begin at 0.' },
    { name: 'Largest run', lines: [5, 7], what: 'Extend the run by x or begin again at x. Keep the larger one, and store the record in best.', why: 'If the sum before x is negative, it only pulls x down.' },
    { name: 'Smallest run', lines: [8, 10], what: 'The same step with min, and the record goes into worst. Then x is added to the total.', why: 'worst is the middle piece that is best to lose. The total is needed to work out what stays.' },
    { name: 'All negative', lines: [12, 12], what: 'If best is below 0, return it.', why: 'best is below 0 only if every value is negative. Then total − worst would stand for an empty run.' },
    { name: 'Compare both kinds', lines: [13, 13], what: 'Return the larger of best and total − worst.', why: 'The best run either stays inside the array or goes round its end. There is no third kind.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'How does curMin change at x?', wrong: ['curMin = Math.min(curMin, curMin + x);', 'curMin = Math.max(curMin + x, x);'], why: ['This jumps over positive values and goes on adding. The piece would have holes, but a run has none.', 'This is the line for curMax again, a common copy mistake. It keeps the larger sum, so worst is not the smallest run.'] },
      { line: 12, q: 'When is total − worst not allowed?', wrong: ['if (best < 0) return 0;', 'if (worst < 0) return best;'], why: ['0 is the sum of an empty run. The task asks for at least one value, so the answer must be the largest single value.', 'A worst below 0 is exactly the case where leaving it out helps. This never lets a run go round the end when it is useful.'] },
      { line: 13, q: 'What is the answer in all other cases?', wrong: ['return total - worst;', 'return Math.max(best, total + worst);'], why: ['The best run may stay inside the array, as the 3 in 1, −2, 3, −2. Then best is larger.', 'The middle piece must go out of the total. Adding it counts it a second time.'] },
    ],
  },
  say: [
    'There are two kinds of runs: one stays inside the array, the other goes round the end.',
    'The first kind is Maximum Subarray. The second kind is everything except one piece in the middle.',
    'So its sum is the total minus that piece, and I want the piece with the smallest sum. The same walk finds it with min.',
    'If all values are negative, the smallest piece is the whole array and nothing is left. Then I return the largest single value.',
    'It is one walk with five numbers: O(n) time and O(1) space.',
  ],
});

// 1235: example 2, sorted by end time. [start, end, profit]
const J = [[1, 3, 20], [2, 5, 20], [4, 6, 70], [6, 9, 60], [3, 10, 100]];
const jobs = (label, cls, mark) => TM(label, J.map(([a, b, p], i) => ({ a, b, c: cls(i) || '', lab: `#${i} +${p}` })), 1, 10, mark);
const dp1235 = (dp, cls) => tab('dp[i]: best with the first i jobs', ['i = 0', '1', '2', '3', '4', '5'], [dp.concat(Array(6 - dp.length).fill('·'))], (i, j) => cls[j]);
const ends = (label, cls, ptrs) => A(label, [3, 5, 6, 9], { cls, ptrs });

DSA.lesson(1235, {
  pic: d => [TM('the jobs in time, with their profit', d.start.map((a, i) => ({ a, b: d.end[i], c: '', lab: `+${d.profit[i]}` })), Math.min(...d.start), Math.max(...d.end))],
  hand: {
    ask: 'You can do only one job at a time. What is the largest total profit?',
    why: 'Take the job from 1 to 3 and the job from 3 to 6. One ends exactly when the other begins, and that is allowed: 50 + 70 = 120.',
    wrong: [
      [70, 'This takes only the best paid job. The job from 1 to 3 ends at 3, exactly when that one begins, so both are allowed.'],
      [160, 'This is 50 + 40 + 70. The jobs from 3 to 5 and from 3 to 6 run at the same time, so only one of them is allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Best paid first', cx: ['O(n²)', 'O(n)'],
      say: 'Sort the jobs by profit, the largest first. Take each job that does not overlap with the jobs taken before.',
      code: ['function jobScheduling(startTime, endTime, profit) {', '  const jobs = startTime.map((s, i) => [s, endTime[i], profit[i]]);', '  jobs.sort((a, b) => b[2] - a[2]);', '  const taken = [];', '  let sum = 0;', '  for (const [s, e, p] of jobs) {', '    if (taken.every(([a, b]) => e <= a || b <= s)) {', '      taken.push([s, e]);', '      sum += p;', '    }', '  }', '  return sum;', '}'],
      fails: { d: { start: [1, 2, 3, 4, 6], end: [3, 5, 10, 6, 9], profit: [20, 20, 100, 70, 60] }, why: 'The job from 3 to 10 pays 100, so it is taken first. It blocks the jobs that pay 70 and 60. Together these two pay 130, more than the one large job.' },
      learn: 'No simple rule picks the right jobs. For each job, compare two plans: with it and without it.',
    },
    {
      name: 'Walk back to find k', cx: ['O(n²)', 'O(n)'],
      say: 'Sort by end time. dp[i] is the best profit with the first i jobs. Leave the last of them out, or take it and add dp[k], where k jobs are over in time. Walk back to find k.',
      code: ['function jobScheduling(startTime, endTime, profit) {', '  const jobs = startTime.map((s, i) => [s, endTime[i], profit[i]]);', '  jobs.sort((a, b) => a[1] - b[1]);', '  const dp = [0];', '  for (let i = 1; i <= jobs.length; i++) {', '    const [start, , gain] = jobs[i - 1];', '    let k = i - 1;', '    while (k > 0 && jobs[k - 1][1] > start) k--;', '    dp[i] = Math.max(dp[i - 1], dp[k] + gain);', '  }', '  return dp[jobs.length];', '}'],
      slow: { steps: n => n * n, why: 'When many jobs overlap, each job walks back over almost all jobs before it. With 50,000 jobs that is far too much.' },
      learn: 'The rule is right. Only the search for k is slow, and the end times it looks through are sorted.',
    },
  ],
  best: { name: 'Binary search for k', cx: ['O(n log n)', 'O(n)'], steps: n => Math.round(n * Math.log2(n)) },
  sizes: { of: 'jobs', n: [10, 1000, 50000] },
  see: () => [
    { note: 'Here are the jobs of example 2, sorted by end time and numbered from #0. One stored value, dp[i], is the largest profit when only the first i jobs may be used. The start value is dp[0] = 0: no jobs, no profit.', panels: [jobs('sorted by end time', () => ''), dp1235([0], { 0: 'hit' })] },
    { ask: { q: 'Say we take job #3, which starts at 6. Which of the jobs #0, #1 and #2 are over in time?', right: 'All three, because #2 ends exactly at 6', wrong: ['#0 and #1, because #2 still touches it', 'Only #2, because it ends last'] },
      note: 'The line marks time 6. The jobs that are over by then always stand first in the list, because it is sorted by end time. So one number describes them: k = 3 jobs. #0 and #1 overlap each other, but dp[3] already holds the best choice among these three.', panels: [jobs('which jobs end at 6 or before?', i => (i < 3 ? 'hit' : i === 3 ? 'on' : 'pre'), 6)] },
    { ask: { q: 'We fill dp from left to right and have dp[1] = 20 and dp[2] = 20. Next is job #2, from 4 to 6, with +70. If we take it, to which value do we add 70?', right: 'To dp[1], only #0 is over at time 4', wrong: ['To dp[2], the value just before', 'To dp[0], a new plan begins here'] },
      note: 'dp[3] is about #0, #1 and #2. dp[2] may contain #1, which runs until 5. So k = 1, and taking gives dp[1] + 70 = 90. Leaving the job out gives dp[2] = 20. The larger one wins: dp[3] = 90. Both older values are ready, because we go from left to right.', panels: [jobs('job #2 starts at 4', i => (i === 0 ? 'hit' : i === 1 ? 'bad' : i === 2 ? 'on' : 'pre'), 4), dp1235([0, 20, 20, 90], { 1: 'sel', 2: 'r2', 3: 'on' })] },
    { ask: { q: 'For job #3, k is 3, so dp[4] = 90 + 60 = 150. The last job, #4, runs from 3 to 10 and pays 100. What is dp[5]?', right: '150', wrong: ['120', '250'] },
      note: 'Only #0 is over at time 3, so k = 1. Taking #4 gives dp[1] + 100 = 120. Leaving it out keeps dp[4] = 150. So the best paid job is not in the best plan. dp[5] holds the answer, 150.', panels: [jobs('job #4 starts at 3', i => (i === 0 ? 'hit' : i === 4 ? 'on' : 'bad'), 3), dp1235([0, 20, 20, 90, 150, 150], { 1: 'sel', 4: 'r2', 5: 'hit' })] },
    { ask: { q: 'How do we find k = 1 for job #4 fast? It starts at 3. We look at a job in the middle first: #2 ends at 6, too late. Which jobs are ruled out by this one look?', right: '#2 and #3', wrong: ['Only #2', '#0, #1 and #2'], show: [ends('end times of #0 to #3', i => (i === 2 ? 'on' : ''), [{ n: 'mid', i: 2, c: 'p3' }])] },
      note: 'After #2, the end times only get larger, so #3 is too late as well. In the code, lo and hi are the smallest and the largest count that is still possible. They were 0 and 4. Now hi = 2: at most two jobs are over in time.', panels: [ends('lo = 0, hi = 2', i => (i > 1 ? 'out' : ''), [{ n: 'lo', i: 0, c: 'p1' }, { n: 'hi', i: 2, c: 'p2' }])] },
    { note: 'Next, mid = 1: #1 ends at 5, too late, so hi = 1. Then mid = 0: #0 ends at 3, just in time. So at least one job is over, and lo = mid + 1 = 1. Now lo equals hi, and this is our k. It is a count, so we add to dp[lo].', panels: [ends('lo = hi = 1: one job is over at time 3', i => (i === 0 ? 'hit' : 'out'), [{ n: 'lo', i: 1, c: 'p1' }, { n: 'hi', i: 1, c: 'p2' }])] },
  ],
  parts: [
    { name: 'Sort by end', lines: [2, 3], what: 'Put start, end and profit of each job together. Then sort by end time.', why: 'The three values must move together. After sorting, the jobs that are over in time stand at the front.' },
    { name: 'Table', lines: [4, 5], what: 'dp has n + 1 places, all 0. dp[i] is the best profit with the first i jobs.', why: 'dp[0] is the plan without any job. A job with nothing before it adds its profit to this 0.' },
    { name: 'Next job', lines: [6, 8], what: 'For dp[i], the new job is jobs[i − 1]. The count of jobs that are over lies between 0 and i − 1.', why: 'dp counts jobs from 1, but the array counts from 0. Before the new job stand i − 1 jobs.' },
    { name: 'Count the jobs that fit', lines: [9, 13], what: 'If job mid is over in time, the count is at least mid + 1. If not, it is at most mid.', why: 'The end times are sorted. One look decides for all jobs on one side of mid.' },
    { name: 'Leave or take', lines: [14, 14], what: 'Leave: dp[i − 1]. Take: dp[lo] + gain. Keep the larger one.', why: 'These are the only two choices for this job, and both older values are final.' },
    { name: 'Answer', lines: [16, 16], what: 'Return dp[n].', why: 'Here all n jobs may be used.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'In which order do we put the jobs?', wrong: ['jobs.sort((a, b) => a[0] - b[0]);', 'jobs.sort((a, b) => b[2] - a[2]);'], why: ['A long job can start early and end late. Then the end times are not in order, and the binary search counts the wrong jobs.', 'Ordered by profit, the end times are mixed. The jobs that are over in time no longer stand at the front.'] },
      { line: 11, q: 'When does job mid fit in front of the new job?', wrong: ['if (jobs[mid][1] < start) lo = mid + 1;', 'if (jobs[mid][0] <= start) lo = mid + 1;'], why: ['A job that ends exactly at the start is allowed. This treats it as an overlap.', 'This asks when job mid starts. It may start early and still be running when the new job begins.'] },
      { line: 14, q: 'What is the best profit with the first i jobs?', wrong: ['dp[i] = Math.max(dp[i - 1], dp[i - 1] + gain);', 'dp[i] = dp[lo] + gain;'], why: ['The best plan before may use a job that overlaps with this one. This adds up all profits.', 'This takes every job, even when leaving it out pays more.'] },
    ],
  },
  say: [
    'For each job there are two choices: leave it out or take it. I sort by end time, so that the jobs that fit in front come first.',
    'dp[i] is the best profit with the first i jobs, and dp[0] is 0.',
    'If I leave the job out, I keep dp[i − 1]. If I take it, I add its profit to dp[k], where k jobs are over when it starts.',
    'The end times are sorted, so binary search finds k. A job that ends exactly at the start counts as over.',
    'Sorting and n searches take O(n log n) time. The table takes O(n) space.',
  ],
});
})();
