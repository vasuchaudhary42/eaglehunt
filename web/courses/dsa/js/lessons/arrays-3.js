// Full lessons for js/problems/arrays-3.js. See section 3d of the dsa-course skill.
(() => {
// A text as a row of cells, one per character. cls(i) colours a place; spaces are drawn as ␣.
const row = (label, text, cls = () => '', ptrs = []) => A(label, [...text].map(c => (c === ' ' ? '␣' : c)), { cls, ptrs });
const cell = (v, c = '') => ({ v, c });

// 271: the packed text of example 1. i is where the reader stands, j is the mark it found.
const PACK = '4#code3#a#b0#2#12';
const reader = (label, cls, i, j) => row(label, PACK, cls, [{ n: 'i', i, c: 'p1' }].concat(j === undefined ? [] : [{ n: 'j', i: j, c: 'p2' }]));

DSA.lesson(271, {
  hand: {
    ask: 'encode packs these four strings into one text. decode sees only that text. Which list must come back?',
    why: 'The same four strings in the same order. The "#" is a normal character of the second string, and the empty string counts too.',
    wrong: [
      [['code', 'a', 'b', '', '12'], 'Here the "#" was taken as the end of a string. But it belongs to the text "a#b".'],
      [['code', 'a#b', '12'], 'Here the empty string is lost. It has no characters, but it is still one item of the list.'],
    ],
  },
  ideas: [
    {
      name: 'Join with a mark', cx: ['O(n)', 'O(n)'],
      say: 'Put a "#" between the strings. To get the list back, split the text at every "#".',
      code: ['class Codec {', '  encode(strs) {', "    return strs.join('#');", '  }', '  decode(s) {', "    return s.split('#');", '  }', '}'],
      fails: { d: { strs: ['code', 'a#b', '', '12'] }, why: 'One string has a "#" of its own, so decode cuts there too. Another mark only moves the problem, because the strings can hold any character.' },
      learn: 'No character is free to mean "the string ends here". decode must know the end in another way.',
    },
    {
      name: 'Length in front', cx: ['O(n)', 'O(n)'],
      say: 'Write the length before each string. decode reads the number and takes that many characters. Now it needs no end mark.',
      code: ['class Codec {', '  encode(strs) {', "    return strs.map(s => s.length + s).join('');", '  }', '  decode(s) {', '    const out = [];', '    let i = 0;', '    while (i < s.length) {', '      const len = Number(s[i]);', '      out.push(s.slice(i + 1, i + 1 + len));', '      i += 1 + len;', '    }', '    return out;', '  }', '}'],
      fails: { d: { strs: ['hello#world!', '#'] }, why: 'The first string has 12 characters, so the text starts with "12hello". The code reads only the digit 1 and takes "2" as the first string. After that, everything is out of place.' },
      learn: 'The length is the right thing to write. Now decode must also see where the number ends.',
    },
  ],
  best: { name: 'Length, mark, text', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { note: 'One packed string has three pieces: its length, a mark, and its text. This is "a#b". The mark is there only to end the number.', panels: [row('"a#b" after encode', '3#a#b', i => (i === 0 ? 'on' : i === 1 ? 'r2' : 'sel'))] },
    { ask: { q: 'This is the whole packed text. The reader stands at place 6 and looks for the next "#". Which one does it find?', right: 'Our mark, just after the length', wrong: ['The "#" that belongs to "a#b"', 'That depends on the text of the string'], show: [reader('the packed text', i => (i < 6 ? 'pre' : ''), 6)] },
      note: 'The reader stands at the start of a number, and a number has only digits. So the first "#" after it is always ours. Here it is at place 7.', panels: [reader('from i to j: the length', i => (i < 6 ? 'pre' : i === 6 ? 'on' : i === 7 ? 'r2' : ''), 6, 7)] },
    { ask: { q: 'The length is 3. What does the reader do with the "#" at place 9?', right: 'It takes it as text, without checking it', wrong: ['It ends the string there', 'It checks if a digit stands before it'] },
      note: 'It counts three places after the mark: 8, 9 and 10. It never asks what is in them. So a string may hold any character, and the "#" does no harm.', panels: [reader('three places are taken by counting', i => (i < 8 ? 'pre' : i <= 10 ? 'sel' : ''), 6, 7)] },
    { ask: { q: 'The reader jumps to place 11 and reads the length 0. What does it add to the list?', right: 'An empty string', wrong: ['Nothing, because no text follows', 'The next text, which is "12"'] },
      note: 'The two characters "0#" say: here is a string, and it has no text. That is how an empty string stays in the list.', panels: [reader('"0#" is one whole string', i => (i < 11 ? 'pre' : i === 11 ? 'on' : i === 12 ? 'r2' : ''), 11, 12), L('list so far', ['"code"', '"a#b"', '""'])] },
    { note: 'The last string is "12". It looks like a length, but the reader only counts over it. The place of a character decides what it means, not how it looks.', panels: [reader('digits can be text too', i => (i < 13 ? 'pre' : i === 13 ? 'on' : i === 14 ? 'r2' : 'sel'), 13, 14), L('list so far', ['"code"', '"a#b"', '""', '"12"'])] },
  ],
  parts: [
    { name: 'Pack', lines: [2, 6], what: 'For each string, write its length, a "#" and the text itself.', why: 'An empty string becomes "0#", so it is not lost.' },
    { name: 'Start reading', lines: [7, 10], what: 'i stands at the start of a packed string. Go on until the text ends.', why: 'An empty list was packed as an empty text, so the loop does not run and the list stays empty.' },
    { name: 'Read the length', lines: [11, 13], what: 'Move j to the first "#" and turn the characters before it into a number.', why: 'The number can have more than one digit, so one step is not enough.' },
    { name: 'Take the text', lines: [14, 14], what: 'Take exactly len characters after the mark.', why: 'Counting never looks at the characters, so any text is safe.' },
    { name: 'Jump', lines: [15, 15], what: 'Move i behind this text.', why: 'i is again at the start of a length. Each round can trust that.' },
    { name: 'Answer', lines: [17, 17], what: 'Return the list.', why: 'The strings were added in the order in which they were packed.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What do we write for each string?', wrong: ["for (const s of strs) parts.push(s + '#');", "for (const s of strs) if (s) parts.push(s.length + '#' + s);"], why: ['Without the length, decode has no number to count with.', 'Empty strings are skipped, so decode returns too few strings.'] },
      { line: 12, q: 'How do we find the end of the length?', wrong: ['j = i + 1;', "j = s.lastIndexOf('#');"], why: ['This works only for one digit. A length of 12 has two.', 'The last "#" of the whole text belongs to a later string, or is part of a text.'] },
      { line: 14, q: 'Which characters are the string?', wrong: ["out.push(s.slice(j + 1, s.indexOf('#', j + 1)));", 'out.push(s.slice(j, j + len));'], why: ['This searches for a "#" again, but the next one may be part of the text. Use the length.', 'Place j holds the mark. The text starts one place later.'] },
      { line: 15, q: 'Where does the next round start?', wrong: ['i = j + len;'], why: ['This forgets the mark, so i stops one place too early and is not at the start of a length.'] },
    ],
  },
  say: [
    'A separator alone is not safe, because the strings can hold every character, also the separator.',
    'So I write the length in front of each string, and a "#" to end the number.',
    'decode reads digits up to the first "#". That one is always mine, because a length holds only digits.',
    'Then it takes exactly that many characters without looking at them, so the text can hold anything.',
    'Both methods touch each character a fixed number of times: O(n) time and O(n) space for n characters.',
  ],
});

// 12: how often each piece is taken for the digits 1 to 9 in the ones place, and the four pieces of each place.
const PIECES = [['IX', d => (d === 9 ? 1 : 0)], ['V', d => (d >= 5 && d < 9 ? 1 : 0)], ['IV', d => (d === 4 ? 1 : 0)], ['I', d => (d === 9 || d === 4 ? 0 : d % 5)]];
const digits = (label, cls) => G(label, PIECES.map(([, f], r) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => cell(f(d) || '', f(d) ? cls(r) : 'pre'))), { rh: PIECES.map(p => p[0]), ch: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] });
const PLACES = [['', '', '', 'M'], ['CM', 'D', 'CD', 'C'], ['XC', 'L', 'XL', 'X'], ['IX', 'V', 'IV', 'I']];
const places = (label, used) => G(label, PLACES.map(r => r.map(v => cell(v, v === '' ? 'out' : used.includes(v) ? 'hit' : ''))), { rh: ['thousands', 'hundreds', 'tens', 'ones'], ch: ['9', '5', '4', '1'] });

DSA.lesson(12, {
  hand: {
    ask: 'Write 1994 as a Roman numeral.',
    why: 'Go place by place: 1000 is M, 900 is CM, 90 is XC and 4 is IV.',
    wrong: [
      ['MDCCCCLXXXXIIII', 'The sum is right, but C, X and I stand four times in a row. Three is the most, so 900, 90 and 4 need their pairs.'],
      ['MXMIV', 'Here 990 is written as 1000 minus 10. But XM is not one of the six pairs. 900 and 90 are written one after the other.'],
    ],
  },
  ideas: [
    {
      name: 'Seven letters', cx: ['O(1)', 'O(1)'],
      say: 'Go through the letters from large to small. Take each letter as long as it fits.',
      code: ['function intToRoman(num) {', "  const table = [[1000, 'M'], [500, 'D'], [100, 'C'], [50, 'L'], [10, 'X'], [5, 'V'], [1, 'I']];", "  let out = '';", '  for (const [value, symbol] of table)', '    while (num >= value) {', '      out += symbol;', '      num -= value;', '    }', '  return out;', '}'],
      fails: { d: { num: 49 }, why: 'The 40 is written as four X, and the 9 as V and four I. The code only knows how to add, so it never writes a pair such as XL or IX.' },
      learn: 'Taking the largest first gives the right order. Only the numerals with a 4 or a 9 are wrong.',
    },
    {
      name: 'Repair it at the end', cx: ['O(1)', 'O(1)'],
      say: 'Keep that code. At the end, replace four equal letters by the right pair.',
      code: ['function intToRoman(num) {', "  const table = [[1000, 'M'], [500, 'D'], [100, 'C'], [50, 'L'], [10, 'X'], [5, 'V'], [1, 'I']];", "  let out = '';", '  for (const [value, symbol] of table)', '    while (num >= value) {', '      out += symbol;', '      num -= value;', '    }', "  return out.replace('CCCC', 'CD').replace('XXXX', 'XL').replace('IIII', 'IV');", '}'],
      fails: { d: { num: 49 }, why: 'The 40 is right now, but 9 was already split into V and IIII. The repair turns IIII into IV and leaves the V in front of it.' },
      learn: 'A 9 must be taken in one piece, before the 5 gets its turn.',
    },
  ],
  best: { name: 'Pairs in the table', cx: ['O(1)', 'O(1)'] },
  see: () => [
    { note: 'Put the pairs into the table as pieces of their own: IX is worth 9 and IV is worth 4. Each column shows which pieces build one digit. Read it from top to bottom: 8 is V, I, I, I.', panels: [digits('how often each piece is taken in the ones place', () => 'sel')] },
    { ask: { q: 'The table goes from large to small. What would the loop write for 9 if V stood before IX?', right: 'VIV', wrong: ['IX, the order does not matter', 'VIIII, with four times I'] },
      note: 'V takes 5, and the rest 4 becomes IV. IX never gets a turn. So each pair must stand before the smaller letters: 9, 5, 4, 1.', panels: [G('the number 9 in two tables', [[cell('IX first'), cell('IX', 'hit'), cell('', 'pre'), cell('IX', 'hit')], [cell('V first'), cell('V', 'bad'), cell('IV', 'bad'), cell('VIV', 'bad')]], { ch: ['table', 'takes', 'then takes', 'result'] })] },
    { ask: { q: 'Which of the four pieces can be needed more than once for one digit?', right: 'Only I', wrong: ['I and V', 'All four of them'], show: [G('the four pieces of the ones place', [[cell(9), cell(5), cell(4), cell(1)]], { ch: ['IX', 'V', 'IV', 'I'] })] },
      note: 'Two V would be 10, and that is an X, which was tried earlier. In the same way IX and IV fit once at most. For I we need "take it as long as it fits", and it stops at three.', panels: [digits('only the last row has a 2 or a 3', r => (r === 3 ? 'hit' : 'sel'))] },
    { note: 'The tens and the hundreds have the same four pieces, with other letters. The thousands need only M, because num is at most 3999. That makes 13 pieces in one list.', panels: [places('all 13 pieces, row by row from large to small', [])] },
    { ask: { q: 'num was 1994. M and CM are taken, and 94 is left. Can a piece of the hundreds still fit?', right: 'No, they are all worth 100 or more', wrong: ['Yes, a C may follow after CM', 'Only if the tens digit is a 9'] },
      note: 'Each row leaves a rest that is too small for that row. So the places are finished one by one, from the left. We can add each piece at the end of the answer: M, CM, XC, IV.', panels: [places('the pieces of 1994', ['M', 'CM', 'XC', 'IV']), L('answer', ['M', 'CM', 'XC', 'IV'])] },
  ],
  parts: [
    { name: 'Table', lines: [2, 5], what: 'All 13 pieces with their values, from large to small.', why: 'The six pairs are normal entries here, so the loop needs no special case for 4 and 9.' },
    { name: 'Walk', lines: [6, 7], what: 'Visit each piece once, starting with the largest.', why: 'What is left is always smaller than the pieces behind us, so we never go back.' },
    { name: 'Take', lines: [8, 11], what: 'While the piece fits, write it and subtract its value.', why: 'M, C, X and I can be needed up to three times.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the text.', why: 'The last piece is worth 1, so nothing of num is left.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'When do we take the current piece?', wrong: ['if (num >= value) {', 'while (num > value) {'], why: ['An "if" takes the piece once at most. 3000 needs M three times.', 'A piece that fits exactly must be taken too. With ">", the number 1 gives an empty text.'] },
      { line: 9, q: 'Where does the new piece go?', wrong: ['out = symbol + out;'], why: ['The largest piece comes first in the numeral and is found first. So new pieces go at the end.'] },
      { line: 10, q: 'What is left of num after one piece?', wrong: ['num %= value;', 'num -= 1;'], why: ['The remainder removes all copies of the piece at once, but only one was written.', 'The piece is worth value, not 1. The same piece would be written far too often.'] },
    ],
  },
  say: [
    'I build the numeral from large pieces to small ones and take each piece as long as it fits.',
    'With only seven letters, 4 and 9 come out wrong. So I add the six pairs, such as CM and IV, as normal table entries.',
    'The pairs stand in order of value. So 900 is tried before 500, and a 9 is never split.',
    'The table has 13 entries and a numeral has at most 15 letters, so time and space are O(1).',
  ],
});

// 68: a line of text as 16 cells, with the spaces coloured.
const text = (label, s, c = 'sel') => row(label, s, i => (s[i] === ' ' ? c : ''));

DSA.lesson(68, {
  hand: {
    ask: 'Set these words as lines of 16 characters. Which output is right?',
    why: 'Line 1 has 8 spaces for 2 gaps: 4 and 4. Line 2 has 3 spaces for 2 gaps: 2 on the left, 1 on the right. The last line has its spaces at the end.',
    wrong: [
      [['This    is    an', 'example of  text', 'justification.  '], 'Look at line 2. The gap that gets one space more must be on the left, not on the right.'],
      [['This is an      ', 'example of text ', 'justification.  '], 'This puts the free spaces at the end of every line. Only the last line, or a line with one word, looks like that.'],
    ],
  },
  ideas: [
    {
      name: 'Divide the spaces', cx: ['O(lines × width)', 'O(width)'],
      say: 'Collect words until the next one does not fit. Then divide the spaces by the number of gaps, and put that many in each gap.',
      code: ['function fullJustify(words, maxWidth) {', '  const out = [];', '  let line = [], len = 0;          // len: letters on this line', '  for (const w of words) {', '    if (len + w.length + line.length > maxWidth) {', '      const pad = Math.floor((maxWidth - len) / (line.length - 1));', "      out.push(line.join(' '.repeat(pad)));", '      line = []; len = 0;', '    }', '    line.push(w); len += w.length;', '  }', "  out.push(line.join(' ').padEnd(maxWidth));", '  return out;', '}'],
      fails: { d: { words: ['This', 'is', 'an', 'example', 'of', 'text', 'justification.'], maxWidth: 16 }, why: 'Line 2 has 3 spaces and 2 gaps. 3 divided by 2 is 1, and the space left over is forgotten. So the line has only 15 characters.' },
      learn: 'The words are chosen correctly. But the spaces that are left over must go somewhere too.',
    },
    {
      name: 'Deal them out', cx: ['O(lines × width)', 'O(width)'],
      say: 'Deal the spaces out like cards. Give one to each gap from left to right, and start again until none is left.',
      code: ['function fullJustify(words, maxWidth) {', '  const out = [];', '  let line = [], len = 0;', '  const close = () => {', '    const gaps = Math.max(1, line.length - 1);', "    for (let k = 0; k < maxWidth - len; k++) line[k % gaps] += ' ';", "    out.push(line.join(''));", '    line = []; len = 0;', '  };', '  for (const w of words) {', '    if (len + w.length + line.length > maxWidth) close();', '    line.push(w); len += w.length;', '  }', '  close();', '  return out;', '}'],
      fails: { d: { words: ['What', 'must', 'be', 'acknowledgment', 'shall', 'be'], maxWidth: 16 }, why: 'The first two lines are right now. But the last line is spread as well. It must keep one space between "shall" and "be", and have the other spaces at the end.' },
      learn: 'First choose the words, then place the spaces. The last line needs its own way to place them.',
    },
  ],
  best: { name: 'Pack, then spread', cx: ['O(lines × width)', 'O(width)'] },
  see: () => [
    { ask: { q: '"example" and "of" are on the line, and "text" comes next. They have 7, 2 and 4 letters. Which number do we compare with the width 16?', right: '15, the letters and one space per gap', wrong: ['13, because only the letters count for now', '16, because the spaces will fill the line'], show: [text('may "text" join this line?', 'example of      ')] },
      note: 'Each gap needs at least one space. So the smallest width is 7 + 2 + 4 letters and 2 spaces, which is 15. "text" fits. The next word has 14 letters and does not.', panels: [text('the words, set as tight as possible', 'example of text ')] },
    { ask: { q: 'No more words come onto this line. How many spaces must the finished line hold?', right: '3', wrong: ['2, one for each gap', '1, the free place at the end'] },
      note: 'The line has 16 places and 13 letters, so 3 places are spaces. This number cannot change any more. We only decide where they stand.', panels: [text('13 letters and 3 spaces to place', 'exampleoftext   ', 'on')] },
    { ask: { q: 'There are 3 spaces and 2 gaps. How do we place them?', right: '2 in the left gap, 1 in the right gap', wrong: ['1 in the left gap, 2 in the right gap', '1 in each gap, and 1 after the last word'] },
      note: '3 divided by 2 is 1, and 1 is left over. Each gap gets 1, and the first gap gets the one left over. This is what dealing them out does, but in one step.', panels: [text('line 2 is finished', 'example  of text')] },
    { ask: { q: 'Another line has 8 spaces and 3 gaps. Each gap gets 2, and 2 are left over. Who gets them?', right: 'Gap 1 and gap 2 get one each', wrong: ['Gap 1 gets both of them', 'Gap 2 and gap 3 get one each'], show: [G('8 spaces for 3 gaps', [[cell(2, 'sel'), cell(2, 'sel'), cell(2, 'sel')]], { rh: ['each'], ch: ['gap 1', 'gap 2', 'gap 3'] })] },
      note: 'The spaces left over are always fewer than the gaps, so no gap gets two of them. The rule is: gap number k gets one more when k is at most the number left over.', panels: [G('8 spaces for 3 gaps', [[cell(2, 'sel'), cell(2, 'sel'), cell(2, 'sel')], [cell('+1', 'hit'), cell('+1', 'hit'), cell(0, 'pre')], [cell(3), cell(3), cell(2)]], { rh: ['each', 'left over', 'together'], ch: ['gap 1', 'gap 2', 'gap 3'] })] },
    { ask: { q: 'A line holds only "acknowledgment", and it is not the last line. Where do its 2 spaces go?', right: 'Both go after the word', wrong: ['One goes on each side of the word', 'Both go before the word'] },
      note: 'There is no gap, so we cannot divide by the number of gaps. The last line is not spread either. Both kinds are built in one way: one space between words, then fill the right end.', panels: [text('one word on the line', 'acknowledgment  '), text('the last line', 'shall be        ')] },
  ],
  parts: [
    { name: 'Start a line', lines: [2, 5], what: 'i is the first word of the line. j will stop at the first word that does not fit.', why: 'The words of the line must be known before any space can be placed.' },
    { name: 'Choose the words', lines: [6, 9], what: 'Take the next word while the letters and one space per gap fit.', why: 'j - i words are already on the line. One more word makes exactly j - i gaps.' },
    { name: 'Count', lines: [10, 11], what: 'Count the gaps and the spaces, and start the text with the first word.', why: 'spaces means every place that is not a letter, also the one space each gap must have.' },
    { name: 'Line at the left', lines: [12, 14], what: 'For the last line or a single word: one space between words, then fill the end.', why: 'It also catches gaps = 0 before we divide.' },
    { name: 'Spread line', lines: [15, 21], what: 'Divide the spaces by the gaps. The first gaps get one more.', why: 'k - i is the number of the gap before words[k], counted from 1.' },
    { name: 'Next line', lines: [22, 23], what: 'Save the line and go on with the word that did not fit.', why: 'That word is at j, so no word is lost or used twice.' },
    { name: 'Answer', lines: [25, 25], what: 'Return all lines.', why: 'The loop ended because every word stands on a line.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'When may words[j] join the line?', wrong: ['while (j < words.length && len + words[j].length <= maxWidth) {', 'while (j < words.length && len + words[j].length + (j - i) < maxWidth) {'], why: ['The spaces between the words need places too, at least one per gap.', 'A line that is exactly full is allowed. With "<", its last word moves down for no reason.'] },
      { line: 12, q: 'Which lines are not spread?', wrong: ['if (j === words.length) {', 'if (gaps === 0) {'], why: ['A single word in the middle of the text has no gap. Nobody adds its spaces at the end.', 'The last line can have many words. It must not be spread.'] },
      { line: 18, q: 'How many spaces go before words[k]?', wrong: ['const pad = each + (k - i < extra ? 1 : 0);', 'const pad = each + (k - i > gaps - extra ? 1 : 0);'], why: ['The gaps are counted from 1 here. With "<", one space left over is never placed.', 'This gives the spaces left over to the right gaps. The task wants them on the left.'] },
    ],
  },
  say: [
    'I build one line at a time, in two steps: first choose the words, then place the spaces.',
    'A word fits if all letters plus one space per gap are at most the width.',
    'The number of spaces is then fixed. I divide it by the gaps, and the first gaps get one more until nothing is left over.',
    'The last line and a line with one word are not spread. They get single spaces and are filled at the right end.',
    'The time is the size of the output, lines times width. Apart from the output, I hold only one line.',
  ],
});

// 1071: two texts of blocks; every second block has another colour, so the eye can count them.
const blocks = (label, s, len) => row(label, s, i => (Math.floor(i / len) % 2 ? 'r2' : 'sel'));
const S1 = 'ABABABABAB', S2 = 'ABABAB', REST = S1.slice(S2.length);
// Several strings behind each other in one row, each [text, colour].
const joined = (label, ...parts) => { const cls = parts.flatMap(([t, c]) => [...t].map(() => c)); return row(label, parts.map(p => p[0]).join(''), i => cls[i]); };

DSA.lesson(1071, {
  hand: {
    ask: 'Which is the longest string that builds both str1 and str2 when you repeat it?',
    why: '"AB" written 5 times is str1, and written 3 times it is str2. No longer string fills both without a rest.',
    wrong: [
      ['ABABAB', 'This is the longest start that both share. But str1 has 10 letters. After one "ABABAB", 4 letters are left over.'],
      ['', 'It is true that str2 does not build str1. But a shorter string can still build both of them.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n²)', 'O(n)'],
      say: 'The answer is a start of both strings. Try the longest start first. Repeat it, and check if it gives both strings.',
      code: ['function gcdOfStrings(str1, str2) {', '  for (let len = Math.min(str1.length, str2.length); len > 0; len--) {', '    const t = str1.slice(0, len);', '    const one = t.repeat(Math.floor(str1.length / len));', '    const two = t.repeat(Math.floor(str2.length / len));', '    if (one === str1 && two === str2) return t;', '  }', "  return '';", '}'],
      slow: { steps: n => 2 * n * n, why: 'For each length, two texts of up to n letters are built. Most of these lengths cannot work at all, because letters are left over. With 1000 letters it is still fast, but the work grows with n².' },
      learn: 'Only a length that divides both lengths can work.',
    },
    {
      name: 'Only the gcd length', cx: ['O(n)', 'O(n)'],
      say: 'The largest number that divides both lengths is their gcd. So take that many letters from the start.',
      code: ['function gcdOfStrings(str1, str2) {', '  let a = str1.length, b = str2.length;', '  while (b !== 0) [a, b] = [b, a % b];', '  return str1.slice(0, a);', '}'],
      fails: { d: { str1: 'ABABAB', str2: 'ABAA' }, why: 'The lengths 6 and 4 have the gcd 2, and both strings even start with "AB". But "AB" does not build "ABAA". The code looked only at the lengths.' },
      learn: 'The gcd says how long the block is. We still must prove that a shared block exists.',
    },
  ],
  best: { name: 'Join test and gcd', cx: ['O(n)', 'O(n)'], steps: n => 4 * n }, sizes: { of: 'letters in each string', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'Take two strings of 10 and 6 letters. The gcd is 2. Say a shorter block, of length 1, builds both. Does a block of length 2 build both as well?', right: 'Yes, always', wrong: ['No, there is only one block length', 'That depends on the letters'], show: [row('10 letters, built from "A"', 'AAAAAAAAAA'), row('6 letters, built from "A"', 'AAAAAA')] },
      note: 'Put two short blocks together, and you have one block of length 2. This always works, because a shared length divides the gcd. So if the gcd length fails, every other length fails too.', panels: [blocks('10 letters, seen as blocks of 2', 'AAAAAAAAAA', 2), blocks('6 letters, seen as blocks of 2', 'AAAAAA', 2)] },
    { ask: { q: 'Now we look for a test that a shared block exists. Say "AB" builds both strings. We join them in both orders. What do we get?', right: 'The same text twice', wrong: ['Two texts of different length', 'The same letters, but in another order'], show: [blocks('str1: 5 blocks', S1, 2), blocks('str2: 3 blocks', S2, 2)] },
      note: '5 blocks and 3 blocks, or 3 blocks and 5 blocks: both are 8 blocks in a row. So if the two joined texts are different, no shared block exists.', panels: [blocks('str1 + str2', S1 + S2, 2), blocks('str2 + str1', S2 + S1, 2)] },
    { ask: { q: 'Now the other way round. We know only that both joined texts are equal, place by place. What must the first 6 letters of str1 be?', right: 'Exactly str2', wrong: ['Any 6 letters, because only the lengths matter', 'The first half of str2, written twice'], show: [joined('str1 + str2', [S1, 'sel'], [S2, 'r2']), joined('str2 + str1', [S2, 'r2'], [S1, 'sel'])] },
      note: 'Look at places 0 to 5. In the upper text they are the start of str1. In the lower text they are str2. The texts are equal, so str1 is str2 and then a rest of 4 letters.', panels: [joined('str1 + str2', [S2, 'hit'], [REST, 'sel'], [S2, 'r2']), joined('str2 + str1', [S2, 'hit'], [S1, 'sel'])] },
    { ask: { q: 'Cut these first 6 letters off both joined texts. What is left?', right: 'Above: rest + str2. Below: str2 + rest', wrong: ['Above and below: rest + rest', 'Above: str2 + str2. Below: only the rest'] },
      note: 'We cut the same letters off equal texts, so what is left is equal too. It is the same puzzle with smaller strings: the rest "ABAB" and str2. So we may cut again: the shorter string always stands at the start of the longer one.', panels: [joined('rest + str2', [REST, 'sel'], [S2, 'r2']), joined('str2 + rest', [S2, 'r2'], [REST, 'sel'])] },
    { ask: { q: 'We go on and cut the shorter string off the longer one each time. The lengths were 10 and 6, now they are 4 and 6. Where does it end?', right: 'At 2 and 0', wrong: ['At 4 and 2', 'At 1 and 0'] },
      note: 'Now "AB" is left. Read the table from the bottom up: the longer string of a row is made of the two strings in the row below. So "AB" builds all of them. The last length is the gcd. In the code, a % b does all cuts by the same length at once.', panels: [G('the lengths after each cut', [[cell(10), cell(6)], [cell(4, 'on'), cell(6)], [cell(4), cell(2, 'on')], [cell(2, 'on'), cell(2)], [cell(2, 'hit'), cell(0, 'out')]], { rh: ['start', 'cut 6', 'cut 4', 'cut 2', 'cut 2'], ch: ['from str1', 'from str2'] })] },
  ],
  parts: [
    { name: 'Does a block exist?', lines: [2, 2], what: 'Join the strings in both orders. If the texts differ, return an empty string.', why: 'Equal texts prove a shared block, and different texts rule it out. So one test is enough.' },
    { name: 'How long is it?', lines: [3, 4], what: 'Find the gcd of the two lengths. Replace the pair by the smaller number and the remainder, until the remainder is 0.', why: 'The gcd is the longest length that can fill both strings.' },
    { name: 'Cut it out', lines: [5, 5], what: 'Return the first a letters.', why: 'Every block has the same letters, so the first one is the answer.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How do we see that no shared block exists?', wrong: ["if (str1[0] !== str2[0]) return '';", "if (!str1.startsWith(str2) && !str2.startsWith(str1)) return '';"], why: ['The same first letter proves very little. "ABAB" and "ABA" both start with A but share no block.', '"ABAB" starts with "ABA", but one letter is left over. A shared start is not a shared block.'] },
      { line: 4, q: 'How do we get the length of the block?', wrong: ['a = Math.min(a, b);', 'a = a % b;'], why: ['The shorter length does not always divide the longer one. 4 does not divide 6.', 'One remainder is not the gcd yet. For 6 and 3 it is 0, but the gcd is 3.'] },
      { line: 5, q: 'What do we return?', wrong: ['return str1.slice(0, b);', 'return str1.slice(a);'], why: ['When the loop ends, b is 0. The gcd is in a.', 'This returns everything after the first block. We want the block itself.'] },
    ],
  },
  say: [
    'If one block builds both strings, joining them in either order gives the same row of blocks.',
    'It works the other way too. If the joined texts are equal, I can cut the shorter string off the longer one again and again, until one block is left. So I test that first.',
    'The block must divide both lengths, and I want the longest. So its length is the gcd of the two lengths.',
    'I find the gcd with remainders and return that many letters. Joining and comparing is O(m + n) time and space.',
  ],
});
})();
