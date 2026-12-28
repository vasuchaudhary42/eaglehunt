// Full lessons for js/problems/stack-1.js: a stack that keeps what is still open, still alive or still wanted.
(() => {
// at({ 3: 'on' }): colours cells by place. row: characters with one pointer (none when i is -1). st: the stack of the code.
const at = map => i => map[i] || '';
const row = (label, items, i, name, map = {}) => A(label, [...items], { cls: at({ ...(i >= 0 ? { [i]: 'on' } : {}), ...map }), ptrs: i >= 0 ? [{ n: name, i, c: 'p1' }] : [] });
const st = (items, what) => L(`st (${what})`, items, 'stack');
// One row of variables: vars([name, value], ...)
const vars = (...list) => G('variables', [list.map(([, v]) => ({ v, c: '' }))], { ch: list.map(([n]) => n) });

// 20
const open = items => st(items, 'brackets still open');

DSA.lesson(20, {
  call: (f, d) => f(d.s),
  hand: {
    ask: 'Is this text valid? What does the function return?',
    why: 'Inside the round pair stands a curly pair, and inside that a square pair. The last square pair stands alone. No pair crosses another one, so the answer is true.',
    wrong: [
      [false, 'You may have expected each bracket right beside its partner. Pairs may also stand inside each other.'],
    ],
  },
  ideas: [
    {
      name: 'Count each kind', cx: ['O(n)', 'O(1)'],
      say: 'Every bracket needs a partner. So count all six characters. For each kind, there must be as many closing brackets as opening ones.',
      code: ['function isValid(s) {', '  const count = {};', '  for (const c of s) count[c] = (count[c] || 0) + 1;', "  return ['()', '[]', '{}'].every(p => (count[p[0]] || 0) === (count[p[1]] || 0));", '}'],
      fails: { d: { s: '([)]' }, why: 'There is one of each character, so all counts fit. But the round bracket closes while the square one inside it is still open. The two pairs cross, and a count cannot see that.' },
      learn: 'The order matters, not only the number of brackets.',
    },
    {
      name: 'Delete finished pairs', cx: ['O(n²)', 'O(n)'],
      say: 'An opening bracket with its partner right behind it is a finished pair. Delete all such pairs and look again. A valid text ends up empty.',
      code: ['function isValid(s) {', "  let before = '';", '  while (s !== before) {', '    before = s;', "    s = s.replace(/\\(\\)|\\[\\]|\\{\\}/g, '');", '  }', "  return s === '';", '}'],
      slow: { steps: n => n * n / 4, why: 'In "(((…)))" only the pair in the middle can go in each round. Then the whole rest is read and copied again.' },
      learn: 'With finished pairs gone, a closing bracket must fit the opening bracket right before it.',
    },
  ],
  best: { name: 'Stack of open brackets', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'brackets', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'We have read three opening brackets. The next one is a closing bracket. Which one is allowed?', right: 'Only )', wrong: ['Any of ) ] }', 'Only }'], show: [A('text 1 (another input), read so far', ['{', '[', '(', '?'], { cls: at({ 3: 'on' }) })] },
      note: 'If ] came now, the ( would still be open inside a closed pair. It could only close outside, and then the pairs cross. So the bracket opened last closes first. We keep the open ones on a stack, and the top is the one we need.', panels: [row('text 1 (another input)', '{[(', 2, 'c'), open(['{', '[', '('])] },
    { ask: { q: 'The ) arrives and fits. Now the pair ( ) is finished. Which closing bracket is allowed after that?', right: ']', wrong: [')', '}'] },
      note: 'We pop the ( because it is finished. Now [ is on top again, as it was before the ( came. The stack remembers this for us, however deep the brackets go.', panels: [row('text 1 (another input)', '{[()', 3, 'c'), open(['{', '['])] },
    { ask: { q: 'Text 1 goes on with }. A { is open, but it is not on top. What do we do?', right: 'Return false at once', wrong: ['Take the { out of the stack and go on', 'Go on, a ] may still come later'] },
      note: 'The [ was opened inside the { and is still open. If } closes now, a later ] stands outside. The pairs cross, and nothing that comes later can change that.', panels: [row('text 1 (another input)', '{[()}', 4, 'c', { 4: 'bad' }), open(['{', '['])] },
    { ask: { q: 'Text 2 is "{[()" and it ends here. No closing bracket was wrong. What is the answer?', right: 'false, two brackets never closed', wrong: ['true, no pair crosses another', 'false, the ( ) stands in the wrong place'], show: [row('text 2 (another input), read to its end', '{[()', -1), open(['{', '['])] },
      note: 'Each bracket on the stack still waits for its partner. So at the end the stack must be empty. If something is left on it, the text is not valid.', panels: [row('text 2 (another input)', '{[()', -1, '', { 0: 'bad', 1: 'bad', 2: 'pre', 3: 'pre' }), open(['{', '['])] },
    { note: 'One case is left: a closing bracket comes and the stack is empty, as in ")(". Then no opening bracket stands before it. In JavaScript, pop gives undefined here. That is not equal to any bracket, so the same test returns false.', panels: [row('text 3 (another input)', ')(', 0, 'c', { 0: 'bad' }), open([])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Make an empty stack, and a table that gives the opening bracket for each closing one.', why: 'With the table, one line of code can test all three kinds.' },
    { name: 'Opening bracket', lines: [3, 4], what: 'If c is not in the table, it is an opening bracket. Push it.', why: 'It must wait until everything opened after it is closed.' },
    { name: 'Closing bracket', lines: [5, 5], what: 'Pop the top and compare it with the partner of c. If they differ, return false.', why: 'The pop does two jobs: it gives the bracket to test, and it removes a finished pair.' },
    { name: 'Answer', lines: [7, 7], what: 'Return true only if the stack is empty.', why: 'This finds texts with too many opening brackets. The loop alone cannot see them.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which table do we need?', wrong: ['const st = [], pair = { "(": ")", "[": "]", "{": "}" };'], why: ['Now the opening brackets are in the table. Line 4 pushes only what is not in it, so an opening bracket is never pushed. Even "()" gives false.'] },
      { line: 5, q: 'How do we test a closing bracket?', wrong: ['else if (st.shift() !== pair[c]) return false;', 'else if (!st.includes(pair[c])) return false;'], why: ['shift takes the bracket opened first. In "([])" the ] is then compared with the (.', 'This accepts a partner at any depth, and never removes it. So the stack is not empty at the end, even for "()".'] },
      { line: 7, q: 'What do we return after the loop?', wrong: ['return true;'], why: ['"((()" has no wrong closing bracket, but two brackets are still open.'] },
    ],
  },
  say: [
    'Counting is not enough, because the pairs may not cross. The bracket opened last must close first.',
    'So I push every opening bracket on a stack. For a closing bracket I pop the top and check that it is the same kind.',
    'If it does not fit, or the stack is empty, I return false at once. At the end the stack must be empty.',
    'Each bracket is pushed and popped at most once. That is O(n) time and O(n) space.',
  ],
});

// 71: the pieces of the path. An empty piece is drawn as "".
const pieces = (list, i, map) => row('another path, cut into pieces', list.map(x => x || '""'), i, 'part', map);
const folders = items => st(items, 'folders from the root to here');
const PATH = ['', 'a', 'b', '..', '..', '..', 'c', '...'];

DSA.lesson(71, {
  hand: {
    ask: 'Follow this path from the root. What is its shortest form?',
    why: 'We go into home and user, and ".." leads back to home. Then come docs, a and b. The "." and the extra slashes change nothing.',
    wrong: [
      ['/home/user/docs/a/b', 'Here ".." is only dropped. But it means "go up", so the folder user must go too.'],
      ['/docs/a/b', 'Here ".." goes back to the root. It goes up only one folder, from user to home.'],
      ['/home/docs/a/b/', 'The folders are right. But the short form has no slash at the end.'],
    ],
  },
  ideas: [
    {
      name: 'Look at the next piece', cx: ['O(n)', 'O(n)'],
      say: 'Cut the path at the slashes and drop the empty pieces and the "." pieces. Then keep each name, but skip it when ".." comes next.',
      code: ['function simplifyPath(path) {', "  const parts = path.split('/').filter(p => p !== '' && p !== '.');", '  const keep = [];', '  for (let i = 0; i < parts.length; i++) {', "    if (parts[i] === '..' || parts[i + 1] === '..') continue;", '    keep.push(parts[i]);', '  }', "  return '/' + keep.join('/');", '}'],
      fails: { d: { path: '/a/b/../../..' }, why: 'The b is skipped, because ".." comes next. The second ".." should remove the a. But the piece after a is b, so the code keeps the a.' },
      learn: 'A ".." removes the last folder that is still there. In the text it can stand far away.',
    },
  ],
  best: { name: 'Stack of folders', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'We cut "/a//b" at every slash. Which pieces does split give?', right: '"", "a", "", "b"', wrong: ['"a", "b"', '"/a", "", "/b"'], show: [row('another path', '/a//b', -1)] },
      note: 'split gives what stands between two slashes, even when that is nothing. Nothing stands before the first slash, and nothing between the two in the middle. So an empty piece is no folder, and we skip it. A "." is skipped too.', panels: [A('pieces of "/a//b"', ['""', 'a', '""', 'b'], { cls: at({ 0: 'out', 2: 'out' }) })] },
    { note: 'Now a harder path: "/a/b/../../../c/...". The pieces a and b are names, so we go into these folders and push them on st. Read from bottom to top, st is the place where we are: /a/b.', panels: [pieces(PATH, 2, { 0: 'out', 1: 'pre' }), folders(['a', 'b'])] },
    { ask: { q: 'Next come two ".." pieces. What does the second one do?', right: 'It removes a', wrong: ['It removes b', 'Nothing, because no name stands right before it'] },
      note: 'The first ".." pops b. Now a is on top, so the second ".." pops a. In the text, b still stands between a and this "..". On the stack it is gone, so we never have to search.', panels: [pieces(PATH, 4, { 0: 'out', 1: 'bad', 2: 'bad', 3: 'pre' }), folders([])] },
    { ask: { q: 'The stack is empty, and a third ".." comes. Where are we after it?', right: 'Still at the root', wrong: ['Above the root, so we must store the ".."', 'Nowhere, the path is not valid'] },
      note: 'The task says that ".." changes nothing at the root. In JavaScript, pop on an empty array changes nothing either. So we need no extra test.', panels: [pieces(PATH, 5, { 0: 'out', 1: 'bad', 2: 'bad', 3: 'pre', 4: 'pre' }), folders([])] },
    { ask: { q: 'We go into c. The last piece is "...". What does it do?', right: 'It goes into a folder with that name', wrong: ['It goes up two folders', 'It changes nothing, like "."'] },
      note: 'Only "", "." and ".." are special. Every other piece is a name, and so is "...". At the end we join st with slashes and put one in front: "/c/...". For an empty stack this gives "/", the root.', panels: [pieces(PATH, 7, { 0: 'out', 1: 'bad', 2: 'bad', 3: 'pre', 4: 'pre', 5: 'pre', 6: 'pre' }), folders(['c', '...'])] },
  ],
  parts: [
    { name: 'Cut the path', lines: [2, 3], what: 'Start with an empty stack. Cut the path at each slash and take one piece after the other.', why: 'After the cut, each piece is one step: stay, go up, or go in.' },
    { name: 'Stay', lines: [4, 4], what: 'Skip an empty piece and a single dot.', why: 'Empty pieces come from double slashes, and from a slash at the start or the end.' },
    { name: 'Go up', lines: [5, 5], what: 'For two dots, pop the last folder.', why: 'The top is the folder we are in, so this is the one we leave.' },
    { name: 'Go in', lines: [6, 6], what: 'Push every other piece as a folder name.', why: 'We do not test how a name looks. Whatever is not special is a name.' },
    { name: 'Answer', lines: [8, 8], what: 'Join the names with slashes and put one slash in front.', why: 'join writes slashes only between the names, so the first one is ours.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which pieces change nothing?', wrong: ["if (part === '.') continue;", "if (part === '' || part.startsWith('.')) continue;"], why: ['Empty pieces are now pushed as names. Even the slash at the start makes one, so the result begins with two slashes.', 'This also skips "..", so we never go up. A folder named "..." is lost too.'] },
      { line: 5, q: 'How do we go up one folder?', wrong: ["if (part === '..') st.shift();", "if (part.startsWith('..')) st.pop();"], why: ['shift removes the folder next to the root. We must leave the deepest one.', 'The name "..." also starts with two dots. The code goes up there, but it should go in.'] },
      { line: 8, q: 'How does the stack become a path?', wrong: ["return st.join('/');", "return '/' + st.map(name => name + '/').join('');"], why: ['The slash at the start is missing. For the root the result is even empty.', 'This writes a slash after every name, so the path ends with one.'] },
    ],
  },
  say: [
    'I cut the path at the slashes and read it as steps: stay, go up, or go into a folder.',
    'Two dots remove the last folder that is still there. That is always the top of a stack.',
    'Empty pieces and single dots are skipped. At the root, going up changes nothing. Three dots are a normal name.',
    'At the end the stack from bottom to top is the short path. It is O(n) time and O(n) space.',
  ],
});

// 394: "x2[a3[b]c]" is xabbbcabbbc.
const CODED = 'x2[a3[b]c]', before = i => Object.fromEntries(Array.from({ length: i }, (_, x) => [x, 'pre']));
const deco = (i, stack, cur, num) => [row('s (another input)', CODED, i, 'c', before(i)), st(stack, 'text before the group × count'), vars(['cur', `"${cur}"`], ['num', num])];

DSA.lesson(394, {
  hand: {
    ask: 'Write this text out in full. What is the result?',
    why: '2[c] is "cc", so the outer brackets hold "acc". Three times "acc" is "accaccacc".',
    wrong: [
      ['aaacccccc', 'The number of letters is right, but the order is not. The 3 repeats the whole text "acc", not each letter alone.'],
      ['acacacacacac', 'Here the 2 repeats the a as well. The 2 belongs only to the text in its own brackets.'],
      ['aaacc', 'Here the 3 repeats only the a. It must repeat everything up to its closing bracket.'],
    ],
  },
  ideas: [
    {
      name: 'Save the outer text once', cx: ['O(n + m)', 'O(n + m)'],
      say: 'Build the text in cur. At "[", save cur and the count in two variables and start again. At "]", repeat cur and put the saved text in front.',
      code: ['function decodeString(s) {', "  let prev = '', k = 0;", "  let cur = '', num = 0;", '  for (const c of s) {', "    if (c >= '0' && c <= '9') num = num * 10 + Number(c);", "    else if (c === '[') {", '      prev = cur; k = num;', "      cur = ''; num = 0;", "    } else if (c === ']') cur = prev + cur.repeat(k);", '    else cur += c;', '  }', '  return cur;', '}'],
      fails: { d: { s: '3[a2[c]]' }, why: 'The second "[" writes "a" and 2 over the empty text and the 3. The first "]" is still right and gives "acc". But the last "]" uses "a" and 2 again, and the 3 is lost.' },
      learn: 'Every open group needs its own saved text and count. The group opened last needs them back first.',
    },
  ],
  best: { name: 'Stack of paused groups', cx: ['O(n + m)', 'O(n + m)'] },
  see: () => [
    { note: 'We read "x2[a3[b]c]". cur is the text of the group we are in, and num is the count we have just read. The x stands outside all brackets. We have read x and 2, and a bracket comes next.', panels: deco(1, [], 'x', 2) },
    { ask: { q: 'Now "[" starts a group with its own text. What do we need again when this group closes?', right: 'The text "x" and the count 2', wrong: ['Only the count 2', 'Only the text "x"'] },
      note: 'The 2 says how often the group is repeated, and the x must stand in front of it. We push both as one pair. Then cur and num start again for the text inside.', panels: deco(2, ['"x" × 2'], '', 0) },
    { ask: { q: 'We read a and 3, and the next "[" comes. The first group is still open. What happens to its pair "x" × 2?', right: 'It stays, and the new pair goes on top', wrong: ['The new pair "a" × 3 replaces it', 'We take it off and add the a to it: "xa" × 2'] },
      note: 'Two groups are open now, and each has its own pair. The inner group closes first, so its pair is needed first. It is on top, so a pop will give exactly this one.', panels: deco(5, ['"x" × 2', '"a" × 3'], '', 0) },
    { ask: { q: 'We read b, and then the first "]". What is cur after it?', right: '"abbb"', wrong: ['"ababab"', '"bbb"'] },
      note: 'The pop gives "a" and 3. Only the text inside the brackets is repeated: "bbb". The a stood before the 3, so it comes once, in front. Now cur is the text of the outer group again.', panels: deco(7, ['"x" × 2'], 'abbb', 0) },
    { note: 'So we go on as if there had been no inner group. The c is added to cur. It belongs to the same text as the a.', panels: deco(8, ['"x" × 2'], 'abbbc', 0) },
    { note: 'The last "]" pops "x" and 2. cur becomes x + abbbc + abbbc. The stack is empty, so no group is open, and cur is the whole answer.', panels: deco(9, [], 'xabbbcabbbc', 0) },
    { ask: { q: 'One detail is left. In "12[y]", num is 1 after the first digit. Now the 2 comes. How do we get the new num?', right: '1 × 10 + 2', wrong: ['1 + 2', 'Replace the 1 by the 2'], show: [row('s (a third input)', '12[y]', 1, 'c', { 0: 'pre' }), vars(['num', 1])] },
      note: 'We read one character at a time, but a count can have more digits. Each new digit moves the old ones one place to the left. That is times 10, and then we add the digit.', panels: [row('s (a third input)', '12[y]', 1, 'c', { 0: 'pre' }), vars(['num', 12])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'st holds the paused groups. cur and num belong to the group we are in now.', why: 'At the start we are outside all brackets. That is a group too, and it is never closed.' },
    { name: 'Read a count', lines: [4, 5], what: 'Take one character. A digit is added at the end of num.', why: 'The count is complete only when the bracket comes.' },
    { name: 'Open a group', lines: [6, 8], what: 'Push cur and num as one pair. Then make both empty.', why: 'The outer text must wait, and the inner text must not mix with it.' },
    { name: 'Close a group', lines: [9, 11], what: 'Pop the pair. Repeat cur, and put the older text in front.', why: 'The result is part of the outer group, so cur is that group again.' },
    { name: 'Letter and answer', lines: [12, 14], what: 'Add a letter to cur. After the last character, return cur.', why: 'All brackets are closed at the end, so nothing waits on the stack.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we do with a digit?', wrong: ["if (c >= '0' && c <= '9') num = Number(c);", "if (c >= '0' && c <= '9') num += Number(c);"], why: ['Only the last digit is kept. "12[y]" gives two y, not twelve.', 'The digits are added up. "12[y]" gives 1 + 2 = 3 times y.'] },
      { line: 7, q: 'What do we save when a group opens?', wrong: ["st.push(['', num]);", 'st[0] = [cur, num];'], why: ['The text before the bracket is lost. "x12[y]" comes back without its x.', 'There is only one place now. A group inside a group writes over the pair of the outer one.'] },
      { line: 8, q: 'How does the inner group start?', wrong: ["cur = '';", 'num = 0;'], why: ['num keeps the old count. In "3[a2[c]]" the inner count becomes 32.', 'The outer text stays in cur. It is repeated with the group, and is then put in front once more.'] },
      { line: 11, q: 'What is cur when the group closes?', wrong: ['cur = (prev + cur).repeat(k);', 'cur = cur.repeat(k) + prev;'], why: ['The count belongs only to the text inside the brackets. Here the text before it is repeated too.', 'The older text was read first, so it must stand in front.'] },
    ],
  },
  say: [
    'I read the text once and build the group I am in now.',
    'An opening bracket pauses this group. I push its text and the count on a stack and start with an empty text.',
    'A closing bracket pops that pair. I repeat the inner text and add it behind the outer text.',
    'It must be a stack, because groups can stand inside groups, and the last one opened closes first.',
    'The time is O(n + m), for an input of length n and an answer of length m. The space is the same.',
  ],
});

// 735: -4, 5 and 2 wait. -7 wins twice. -3 loses. -6 and 6 both explode.
const SKY = [-4, 5, 2, -7, 6, -3, -6];
const sky = (i, stack, alive, map = {}) => [row('another input (− moves left, + moves right)', SKY, i, 'a', map), st(stack, 'asteroids still alive'), vars(['a', SKY[i]], ['alive', String(alive)])];

DSA.lesson(735, {
  hand: {
    ask: 'Let these asteroids fly. Which ones are left at the end?',
    why: '−5 destroys the 2 and explodes at the 10. −12 destroys the 10 and the 5. The 7 and the −7 destroy each other. Only −12 is left.',
    wrong: [
      [[], 'Here the winner loses size in each crash, and at the end nothing is left. But the bigger one goes on with its full size.'],
      [[-12, 7, -7], 'The 7 moves right and the −7 moves left, so they meet. They have the same size, so both explode.'],
    ],
  },
  ideas: [
    {
      name: 'Play it on the array', cx: ['O(n²)', 'O(n)'],
      say: 'Look for two neighbours that move towards each other. Take out the loser, or both. Then start again from the left, until nobody meets.',
      code: ['function asteroidCollision(asteroids) {', '  const row = [...asteroids];', '  let i = 0;', '  while (i < row.length - 1) {', '    if (row[i] > 0 && row[i + 1] < 0) {', '      const sum = row[i] + row[i + 1];', '      if (sum > 0) row.splice(i + 1, 1);', '      else if (sum < 0) row.splice(i, 1);', '      else row.splice(i, 2);', '      i = 0;', '    } else i++;', '  }', '  return row;', '}'],
      slow: { steps: n => n * n / 2, why: 'Think of many small right movers and one big left mover at the end. After each crash, the code walks from the front to the same place again.' },
      learn: 'Left of a crash all is quiet. Only the two that now stand side by side can meet. So never return to the front.',
    },
  ],
  best: { name: 'Stack of survivors', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'asteroids', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Look only at the first three: −4, 5, 2. Who meets whom?', right: 'Nobody meets', wrong: ['−4 and 5, their signs differ', '5 and 2, the bigger one catches up'], show: [row('another input (− moves left, + moves right)', SKY, -1, '', { 0: 'sel', 1: 'sel', 2: 'sel' })] },
      note: '−4 flies away from the 5. The 5 and the 2 fly the same way at the same speed. So all three stay alive and wait on st. Two asteroids can crash only if the left one is positive and the right one is negative.', panels: [row('another input (− moves left, + moves right)', SKY, 2, 'a', { 0: 'pre', 1: 'pre' }), st([-4, 5, 2], 'asteroids still alive')] },
    { ask: { q: 'Now a is −7. Which asteroid does it hit first?', right: 'The 2', wrong: ['The 5', 'The −4'] },
      note: 'Nobody can jump over a neighbour. The nearest one still alive is the top of the stack. The 2 is smaller than 7, so it is popped. alive says if a itself still flies, and it does.', panels: sky(3, [-4, 5], true, { 0: 'pre', 1: 'pre', 2: 'bad' }) },
    { ask: { q: 'The −7 has won this crash. What happens to it next?', right: 'It hits the 5', wrong: ['It goes on the stack', 'It is only −5 now, and hits the 5'] },
      note: 'After the pop, the 5 is its new neighbour. It has the full size 7, so the 5 explodes too. One new asteroid can crash many times. So the crash stands in a loop.', panels: sky(3, [-4], true, { 0: 'pre', 1: 'bad', 2: 'bad' }) },
    { ask: { q: 'Now the −4 is on top, and a is still −7. What happens?', right: '−7 goes on the stack', wrong: ['−4 explodes, because 4 is smaller', '−7 flies on alone and is removed'] },
      note: 'Both move left at the same speed, so they never meet. The loop needs a right mover on top. There is none, so a has survived and is pushed.', panels: sky(3, [-4, -7], true, { 0: 'pre', 1: 'bad', 2: 'bad' }) },
    { note: 'Now a is 6. It moves right, so it runs away from everything on its left. A right mover is always pushed without a crash. Only a later left mover can still hit it.', panels: sky(4, [-4, -7, 6], true, { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'pre' }) },
    { ask: { q: 'Now a is −3, and the 6 is on top. What is true after this crash?', right: 'The 6 stays as it is, and a is gone', wrong: ['The 6 stays, but it has only size 3 left', 'Both are gone, because they met'] },
      note: 'The bigger one keeps its full size, so the stack does not change. alive becomes false. That ends the loop, and it also says: do not push a.', panels: sky(5, [-4, -7, 6], false, { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'pre', 4: 'pre', 5: 'bad' }) },
    { ask: { q: 'The last one is −6, and a 6 is on top. What is on the stack after this crash?', right: '−4 and −7', wrong: ['−4, −7 and −6', '−4, −7 and 6'] },
      note: 'Same size, so both explode. This needs two actions: pop the 6, and set alive to false for −6. The stack holds the survivors in row order, so it is the answer.', panels: sky(6, [-4, -7], false, { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'pre', 4: 'bad', 5: 'bad', 6: 'bad' }) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'st holds the survivors so far. Each new asteroid a starts alive.', why: 'Nobody on the stack can crash with another one there. Only a can start a crash.' },
    { name: 'Is there a crash?', lines: [5, 6], what: 'Go on while a is alive, moves left, and a right mover is on top.', why: 'If one of these is false, a meets nobody any more.' },
    { name: 'The top is smaller', lines: [7, 7], what: 'Pop the top. The loop then looks at the next one.', why: 'a goes on with its full size. −a is that size without the minus.' },
    { name: 'a explodes', lines: [8, 11], what: 'If the sizes are equal, pop the top as well. In both cases a is not alive any more.', why: 'A bigger top stays on the stack without any change.' },
    { name: 'Keep a survivor', lines: [13, 15], what: 'Push a if it is still alive. At the end, return the stack.', why: 'This covers every right mover, and each left mover that won all its crashes.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When does a crash with the top?', wrong: ['while (alive && st.length && st[st.length - 1] > 0) {', 'if (alive && a < 0 && st.length && st[st.length - 1] > 0) {'], why: ['Here a right mover also starts a crash. In [1, 2] both fly the same way, but the 2 is removed.', 'Now a has only one crash. In [10, 2, −5] the −5 destroys the 2 and is then kept, with the 10 still in front of it.'] },
      { line: 7, q: 'When does the top explode while a goes on?', wrong: ['if (top < a) st.pop();'], why: ['a is negative and top is positive, so this is never true. We must compare the sizes. Here a explodes in every crash.'] },
      { line: 9, q: 'The top is not smaller. When must it go as well?', wrong: ['st.pop();'], why: ['A top that is bigger than a wins the crash. Here it is removed too, so the 10 in [10, −5] is lost.'] },
      { line: 13, q: 'Which asteroids go on the stack?', wrong: ['st.push(a);', 'if (a > 0) st.push(a);'], why: ['An asteroid that has exploded comes back.', 'A left mover that wins all its crashes, or meets nobody, is lost.'] },
    ],
  },
  say: [
    'Two asteroids crash only if the left one moves right and the right one moves left.',
    'I keep the survivors on a stack. A new left mover can only hit the nearest one, which is the top.',
    'If the top is smaller, I pop it and look at the next one. If the sizes are equal, both go. If the top is bigger, only the new one goes.',
    'There is a loop inside a loop, but each asteroid is pushed once and popped at most once. So it is O(n) time and O(n) space.',
  ],
});

// 2390: "abc**d*e" leaves "ae".
const STARS = 'abc**d*e', kept = items => st(items, 'letters still kept');

DSA.lesson(2390, {
  hand: {
    ask: 'Let every star remove one letter. Which string is left?',
    why: 'The first star removes the t, and the second one the e before it. The third star removes the d. "le", "co" and "e" are left.',
    wrong: [
      ['leetcode', 'Here only the stars are gone. Each star also takes one letter with it.'],
      ['leetd', 'Here each star takes the next letter on its right. It must take the nearest one on its left.'],
    ],
  },
  ideas: [
    {
      name: 'Cut the string', cx: ['O(n²)', 'O(n)'],
      say: 'Find the first star. Cut out the star and the letter before it. Repeat this until no star is left.',
      code: ['function removeStars(s) {', "  let i = s.indexOf('*');", '  while (i >= 0) {', '    s = s.slice(0, i - 1) + s.slice(i + 1);', "    i = s.indexOf('*');", '  }', '  return s;', '}'],
      slow: { steps: n => n * n / 4, why: 'Up to half of the characters are stars. For each one the code searches from the front and builds the string again, only to remove two characters.' },
      learn: 'Everything before the first star is letters only. A star changes just the end of that part.',
    },
  ],
  best: { name: 'Stack of letters', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'characters', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'We have read a, b and c, but not the rest. Which of them can a later star still remove?', right: 'Each of them', wrong: ['Only the c', 'None, they come before the stars'], show: [A('s (another input), read so far', ['a', 'b', 'c', '?'], { cls: at({ 0: 'sel', 1: 'sel', 2: 'sel' }) })] },
      note: 'One star takes the c, a second one the b, a third one the a. So no letter is safe yet. But they can only go in this order, from the back. A list that changes only at its end is a stack: st.', panels: [row('s (another input)', STARS, 2, 'c', { 0: 'pre', 1: 'pre' }), kept(['a', 'b', 'c'])] },
    { ask: { q: 'Now two stars come, one after the other. What is on the stack after them?', right: 'a', wrong: ['a, b', 'c'] },
      note: 'The first star pops c. That puts b on top, so the second star pops b. In the text, the second star stands right after a star, not after a letter. Only the stack shows which letter is nearest.', panels: [row('s (another input)', STARS, 4, 'c', { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'bad' }), kept(['a'])] },
    { note: 'The d is a letter, so it is pushed. In the text, four characters stand between a and d. On the stack they are neighbours, because everything between them is gone.', panels: [row('s (another input)', STARS, 5, 'c', { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'bad', 4: 'bad' }), kept(['a', 'd'])] },
    { ask: { q: 'The next star removes the d. Suppose one more star stood right behind it. Which letter would that one take?', right: 'The a', wrong: ['The c', 'The d'] },
      note: 'With d gone, a is on top. We find it in one step and never walk back over b and c. That is why each star costs only one pop.', panels: [row('s (another input)', STARS, 6, 'c', { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'bad', 4: 'bad', 5: 'bad' }), kept(['a'])] },
    { note: 'There is no such star here. The e comes and is pushed, and the text ends. Now no star can come any more, so the letters on the stack are safe. From bottom to top they are the answer: "ae".', panels: [row('s (another input)', STARS, 7, 'c', { 0: 'hit', 1: 'bad', 2: 'bad', 3: 'bad', 4: 'bad', 5: 'bad', 6: 'bad', 7: 'hit' }), kept(['a', 'e'])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Start with an empty stack and read the text one character at a time.', why: 'One walk is enough, because a star only looks back.' },
    { name: 'A star', lines: [4, 4], what: 'Pop the top letter.', why: 'The task promises a letter for every star, so the stack is never empty here.' },
    { name: 'A letter', lines: [5, 5], what: 'Push it. It is kept until a star takes it.', why: 'The star itself is never pushed, so it disappears without extra work.' },
    { name: 'Answer', lines: [7, 7], what: 'Join the letters to one string.', why: 'Joining once at the end is cheap. Building a new string at each star was the slow part.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What does a star do?', wrong: ["if (c === '*') st.shift();", "if (c === '*') continue;"], why: ['shift removes the first letter of the text, not the one nearest to the star.', 'The star disappears, but it takes no letter with it.'] },
      { line: 5, q: 'What happens with a letter?', wrong: ['st.push(c);', 'else st.unshift(c);'], why: ['Without else, the star is pushed too. It stays in the result, and the next star removes a star, not a letter.', 'New letters go to the bottom now. So a star removes the oldest letter, and the text comes out backward.'] },
      { line: 7, q: 'How do we get the answer from the stack?', wrong: ["return st.reverse().join('');"], why: ['We do not pop the letters one by one. The array already begins with the first letter, so reverse turns the text around.'] },
    ],
  },
  say: [
    'A star removes the nearest letter that is still there. That is the letter I kept last.',
    'So I push letters on a stack, and each star pops one.',
    'Cutting the string at each star would copy it every time, which is O(n²).',
    'With the stack, each character is handled once. At the end I join the letters. That is O(n) time and O(n) space.',
  ],
});

// 402: "13527" with k = 3 gives "12". The table shows what is left when one digit goes.
const digits = (num, i, stack, k, map) => [row(`num = "${num}" (another input)`, num, i, 'c', map), st(stack, 'digits kept so far'), vars(['k (still to remove)', k])];
const lose = () => G('one digit removed from 13527', [['1', '3527'], ['3', '1527'], ['5', '1327'], ['2', '1357'], ['7', '1352']].map(([, left], r) => [...left].map(v => ({ v, c: r === 2 ? 'hit' : '' }))), { rh: ['without 1', 'without 3', 'without 5', 'without 2', 'without 7'], ch: ['1st', '2nd', '3rd', '4th'] });

DSA.lesson(402, {
  hand: {
    ask: 'Remove 3 digits so that the number left is as small as possible. Which number is it?',
    why: 'Four digits must stay. The first can be 1 and the second 2, when 4, 3 and one 2 go. That leaves 1219.',
    wrong: [
      ['1122', 'These are the four smallest digits, but sorted. The digits must keep their order.'],
      ['1432', 'Here the last three digits are removed. The big 4 stays in second place, where it counts much more.'],
    ],
  },
  ideas: [
    {
      name: 'Remove the biggest', cx: ['O(n × k)', 'O(n)'],
      say: 'We want a small number, so the big digits should go. Find the biggest digit and remove it. Do this k times.',
      code: ['function removeKdigits(num, k) {', '  const digits = [...num];', '  for (; k > 0; k--) {', '    const biggest = digits.reduce((a, b) => (a > b ? a : b));', '    digits.splice(digits.indexOf(biggest), 1);', '  }', "  return digits.join('').replace(/^0+/, '') || '0';", '}'],
      fails: { d: { num: '1432219', k: 3 }, why: 'It removes 9, 4 and 3. The 9 is the biggest digit, but it stands in the last place, where it does little harm. That removal is now missing for one of the two 2s. Without that 2, a 1 would move up to third place.' },
      learn: 'The place counts more than the digit. The first places must become as small as possible.',
    },
    {
      name: 'First drop, k times', cx: ['O(n × k)', 'O(n)'],
      say: 'Walk from the left to the first digit that is bigger than the next one, and remove it. If there is none, remove the last digit. Do this k times.',
      code: ['function removeKdigits(num, k) {', '  for (; k > 0; k--) {', '    let i = 0;', '    while (i < num.length - 1 && num[i] <= num[i + 1]) i++;', '    num = num.slice(0, i) + num.slice(i + 1);', '  }', "  return num.replace(/^0+/, '') || '0';", '}'],
      slow: { steps: n => n * n / 2, why: 'The steps here are for k = n / 2. Each removal copies the number, and then walks from the front again over digits that did not change.' },
      learn: 'After a removal, only one new pair of neighbours appears. We can compare just that pair and go on.',
    },
  ],
  best: { name: 'Stack of kept digits', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'digits', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'First only one removal. Which digit of 13527 must go?', right: 'The 5', wrong: ['The 7', 'The 1'], show: [row('num = "13527" (another input)', '13527', -1)] },
      note: 'All results have four digits, so the first different place decides. Without the 5, the smaller 2 moves into its place. If a later digit goes, the 5 stays there. If 1 or 3 goes, a bigger digit takes an earlier place.', panels: [lose()] },
    { note: 'So we look for a digit with a smaller one right behind it. Now let k be 3. We read from the left and keep the digits on st. 1, 3, 5 only go up, so there is no reason yet to remove one.', panels: digits('13527', 2, ['1', '3', '5'], 3, { 0: 'sel', 1: 'sel' }) },
    { ask: { q: 'Now the 2 comes, and k is 3. Which digits does it push out?', right: 'The 5 and the 3', wrong: ['Only the 5', 'The 5, the 3 and the 1'] },
      note: 'The 5 goes, and now the 3 stands right before the 2. It is bigger too, so it goes as well. The 1 is smaller, so it stays. The new pair is always the top and c, so we never walk back to the front.', panels: digits('13527', 3, ['1', '2'], 1, { 0: 'sel', 1: 'bad', 2: 'bad' }) },
    { note: 'The 7 is bigger than the 2, so it is pushed. All digits are read. But we must remove exactly 3 digits, and k is still 1.', panels: digits('13527', 4, ['1', '2', '7'], 1, { 0: 'sel', 1: 'bad', 2: 'bad', 3: 'sel' }) },
    { ask: { q: 'Which digit do we use the last removal for?', right: 'The 7', wrong: ['The 1', 'The 2'] },
      note: 'The digits on the stack never go down. So removing an earlier one only moves an equal or bigger digit forward. The last one is the safe one to cut. The answer is 12.', panels: digits('13527', -1, ['1', '2'], 0, { 0: 'hit', 1: 'bad', 2: 'bad', 3: 'hit', 4: 'bad' }) },
    { ask: { q: 'Another number: 5413 with k = 1. The 4 has pushed out the 5. Now the 1 comes. What happens?', right: 'The 1 is pushed behind the 4', wrong: ['The 4 goes, because 1 is smaller', 'The 5 comes back, and the 4 goes'], show: digits('5413', 2, ['4'], 0, { 0: 'bad', 1: 'sel' }) },
      note: 'No removal is left, so every other digit stays. The result is 413. Saving the removal for the 4 would give 513, which is bigger. The earlier place was the right one to use it for.', panels: digits('5413', 3, ['4', '1', '3'], 0, { 0: 'bad', 1: 'sel', 2: 'sel' }) },
    { note: 'Last detail: in 10200 with k = 1, the 0 pushes out the 1. The stack holds 0200. We drop the zeros at the front and return 200. If nothing is left after that, the answer is "0".', panels: digits('10200', -1, ['0', '2', '0', '0'], 0, { 0: 'bad', 1: 'out', 2: 'hit', 3: 'hit', 4: 'hit' }) },
  ],
  parts: [
    { name: 'Read the digits', lines: [2, 3], what: 'st holds the digits we keep so far. Take the next digit c.', why: 'The digits are characters. Comparing "3" and "5" as characters gives the same order as the numbers.' },
    { name: 'Push out bigger digits', lines: [4, 7], what: 'While a removal is left and the top is bigger than c, pop it and lower k.', why: 'Each pop moves the smaller c one place to the front.' },
    { name: 'Keep c', lines: [8, 8], what: 'Push the new digit.', why: 'It may still be popped later, when a smaller digit follows.' },
    { name: 'Use the rest of k', lines: [10, 10], what: 'Cut the removals that are left from the end.', why: 'k is above 0 only if every drop was already used. Then the end holds the biggest digits.' },
    { name: 'Clean the result', lines: [11, 12], what: 'Join the digits, drop zeros at the front, and return "0" if nothing is left.', why: 'An empty string is not a number.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When do we remove the top?', wrong: ['while (k > 0 && st.length && st[st.length - 1] >= c) {', 'while (st.length && st[st.length - 1] > c) {'], why: ['Removing an equal digit gains nothing and wastes a removal. "112" with k = 1 gives 12, not 11.', 'Nothing stops the removals at k. In "10200" with k = 1 the 2 goes as well, and the answer becomes 0.'] },
      { line: 10, q: 'All digits are read and k is not 0. What now?', wrong: ['while (k > 0) { st.shift(); k--; }', 'k = 0;'], why: ['shift removes the smallest digits, at the front. "12345" with k = 2 gives 345, not 123.', 'Then too few digits are removed. "12345" with k = 2 stays as it is.'] },
      { line: 11, q: 'How do we make the result?', wrong: ["const res = st.join('');", "const res = st.join('').replace(/0/g, '');"], why: ['"10200" with k = 1 gives 0200. The zero at the front must go.', 'This removes every zero, also the ones that count. 0200 becomes 2.'] },
    ],
  },
  say: [
    'The first places matter most. So I remove a digit when a smaller one comes right behind it.',
    'I keep the digits on a stack. While I may still remove digits and the top is bigger than the new digit, I pop.',
    'If removals are left at the end, the digits never go down, so I cut from the end.',
    'Then I drop zeros at the front, and return "0" if nothing is left.',
    'Each digit is pushed once and popped at most once. That is O(n) time and O(n) space.',
  ],
});
})();
