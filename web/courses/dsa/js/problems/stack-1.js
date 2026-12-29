// Stacks, part 1: matching with a stack, and one sorted (monotonic) stack.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/stack-1.js
(() => {
// Text in quotes for notes and chips, cut short when it is long.
const qt = t => (t.length > 22 ? `"${t.slice(0, 19)}…" (${t.length} letters)` : `"${t}"`);

// ---- A problem that reuses an existing animation: text only.
DSA.problem({
  num: 20, anim: 'parens',
  full: {
    text: [
      'You get a string s that holds only brackets: round ( ), square [ ] and curly { }. Decide if the string is valid.',
      'It is valid when all of these rules hold:',
      ['Every opening bracket is closed by a closing bracket of the same kind.', 'Brackets are closed in the right order: the one opened last is closed first.', 'Every closing bracket belongs to an opening bracket that stands before it.'],
      'So pairs may stand side by side, as in "()[]", or inside each other, as in "{[]}". They may not cross, as in "([)]".',
      'Return true if the string is valid, else false.',
    ],
    input: [['s', 'string', 'the brackets to test']],
    output: ['boolean', 'true if s is valid, else false'],
    limits: ['1 ≤ s.length ≤ 10⁴', 's holds only the characters ( ) [ ] { }.'],
    fits: d => /^[()[\]{}]{1,10000}$/.test(d.s),
    notes: [
      'The square pair stands inside the curly pair, and that one inside the round pair. The last square pair stands alone. Every bracket is closed in the right order.',
      'The square bracket was opened last, so it must be closed first. But the round one is closed before it.',
      'Three brackets are opened and only one is closed. Two stay open at the end.',
    ],
  },
  ask: 'A string holds only the brackets ( ) [ ] { }. Say whether it is valid: every opening bracket is closed by the same kind of bracket, and in the right order.',
  signals: ['Pairs that nest inside each other: brackets, tags, quotes.', 'The thing opened last must be closed first.'],
  hints: ['When you meet a closing bracket, which opening bracket must it belong to?', 'It must match the most recent opening bracket that is still open. Which data structure gives you the most recent item first?', 'Push every opening bracket on a stack. For a closing bracket, pop and compare. At the end the stack must be empty.'],
  idea: 'Brackets close in the opposite order to the one they opened in. A stack returns items in exactly that order. So the top of the stack is always the only bracket that may close next. If a closing bracket finds another kind there, or nothing, later brackets cannot repair it. An empty stack at the end means that every opening bracket was closed.',
  steps: ['Make an empty stack and a table from each closing bracket to its opening bracket.', 'For an opening bracket: push it.', 'For a closing bracket: pop the top. If it is not the matching opening bracket, return false.', 'After the last character, return true only if the stack is empty.'],
  key: 'The bracket opened last must be closed first. That is a stack.',
  recap: ['Opening bracket: put it on the stack.', 'Closing bracket: take the top off. It must be the matching opening bracket, otherwise return false.', 'At the end: the stack must be empty.'],
  cx: 'O(n) time: each bracket is pushed once and popped at most once. O(n) space for the stack, when every bracket opens.',
  traps: ['Returning true without checking that the stack is empty. "((" has no wrong pair but is not valid.', 'Skipping a closing bracket when the stack is empty. Then ")" ends with an empty stack and returns true. In this code pop gives undefined, which matches nothing. In many other languages popping an empty stack crashes.', 'Counting each kind of bracket. "([)]" has equal counts but the order is wrong.'],
  follow: 'With only one kind of bracket, a counter is enough: add 1 to open, subtract 1 to close. It may never go below 0, and it must be 0 at the end. That uses O(1) space.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 71,
  full: {
    text: [
      'You get path, a full path to a file or folder on a Unix system. It starts at the root folder, which is written "/". Write the same place in its shortest form.',
      'The parts between slashes mean:',
      ['"." is the folder where you are, so it changes nothing.', '".." goes up to the parent folder. At the root it changes nothing.', 'Any other text is a file or folder name. This is also true for "..." or longer rows of dots.', 'Several slashes in a row count as one slash.'],
      'The result must start with one slash and have exactly one slash between two names. It has no slash at the end, unless it is only the root "/". It has no "." and no ".." parts.',
    ],
    input: [['path', 'string', 'a path that starts with "/"']],
    output: ['string', 'the shortest form of the path'],
    limits: ['1 ≤ path.length ≤ 3000', 'path holds only English letters, digits, ".", "_" and "/".', 'path starts with "/".'],
    fits: d => /^\/[A-Za-z0-9._/]{0,2999}$/.test(d.path),
    notes: [
      '".." leaves the folder "user" again. "." changes nothing, the double slash counts as one, and the slash at the end is dropped.',
      'The first ".." is at the root and changes nothing. "..." is a folder name, so it stays. The last ".." leaves "y".',
      'Two of the ".." parts lead from b to a and from a to the root. The third one changes nothing.',
    ],
  },
  ask: 'Turn a Unix file path into its shortest form. A single dot means "this folder" and two dots mean "go up one folder". Repeated slashes count as one. The result starts with one slash and has no slash at the end.',
  signals: ['A later item ("..") cancels the most recent earlier item.', 'The input is a list of commands and only the final position matters.'],
  hints: ['Cut the path at every slash. What kinds of pieces can you get?', 'A name goes one folder deeper. Two dots undo the most recent name that is still there. Which structure gives you the most recent item?', 'Keep a stack of folder names. Push a name, pop on two dots, skip empty pieces and single dots. Join the stack with slashes.'],
  idea: 'The stack always holds the folders from the root down to where you are now. "Go up" removes the deepest folder, which is the one added last. So the stack is the answer, read from bottom to top.',
  steps: ['Split the path at "/".', 'Skip a piece that is empty or is ".".', 'For "..", pop the stack if it has anything.', 'Push any other piece: it is a folder name.', 'Return "/" followed by the stack joined with "/".'],
  key: 'Folder names go on a stack. Two dots take the last one off.',
  recap: ['Split the path at the slashes: look at each piece.', 'Empty piece or one dot: ignore it.', 'Two dots: go up, so take the top folder off, if there is one.', 'Any other piece: it is a folder, so push it. Join them all with slashes at the end.'],
  cx: 'O(n) time for a path of length n: cutting reads each character once, and each piece is pushed or popped at most once. O(n) space for the pieces and the stack.',
  traps: ['Treating "..." as a command. Only "." and ".." are special. Three dots are a normal name.', 'Pushing ".." when the stack is empty. "/../a" then stays "/../a", but it must become "/a". At the root, going up changes nothing.', 'Building the answer by writing a slash before each name. At the root there is no name, so the result is an empty string and not "/".'],
  follow: 'They may ask for a relative path, which does not start at the root. Then ".." must be pushed when the stack is empty or has ".." on top. An empty result is written as ".".',
  fn: 'simplifyPath',
  code: [
    'function simplifyPath(path) {',
    '  const st = [];',
    "  for (const part of path.split('/')) {",
    "    if (part === '' || part === '.') continue;   // nothing to do",
    "    if (part === '..') st.pop();                 // go up one folder",
    '    else st.push(part);                          // go into a folder',
    '  }',
    "  return '/' + st.join('/');",
    '}',
  ],
  call: (f, d) => f(d.path),
  presets: [{ path: '/home/user/../docs/./a//b/' }, { path: '/../x/.../y/..' }, { path: '/a/b/../../..' }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6); return { path: '/' + Array.from({ length: n }, () => pick(['a', 'b', 'src', '..', '..', '.', '', '...', 'x'])).join('/') + pick(['', '/']) }; },
  tests: [[{ path: '/home/' }, '/home'], [{ path: '/../' }, '/'], [{ path: '/home//foo/' }, '/home/foo'], [{ path: '/a/./b/../../c/' }, '/c'], [{ path: '/' }, '/'], [{ path: '/.../a/../b' }, '/.../b'], [{ path: '/a/../../b/..' }, '/']],
  // Slow and independent: rewrite the text itself, one small rule at a time, until nothing changes.
  brute: d => {
    let p = d.path + '/', before = '';
    while (p !== before) {
      before = p;
      p = p.replace(/\/\/+/g, '/');
      p = p.replace('/./', '/');
      const next = p.replace(/\/(?!\.\.?\/)[^/]+\/\.\.\//, '/');
      p = next !== p ? next : p.replace(/^\/\.\.\//, '/');
    }
    return p.length > 1 ? p.slice(0, -1) : p;
  },
  run(d) {
    const parts = d.path.split('/'), F = [], s = rec(F), st = []; let asked = 0, ups = 0, dots = 0;
    const cells = parts.map(p => (p === '' ? '""' : p));
    const show = i => [A('pieces of the path, cut at each "/"', cells, { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < parts.length ? [{ n: 'part', i, c: 'p1' }] : [] }), L('stack of folder names', st, 'stack')];
    s(2, `The path is "${d.path}". The stack will hold the folders from the root down to where we are.`, show(-1), []);
    s(3, `Cutting at each "/" gives ${parts.length} pieces. A piece is empty where two slashes touch, and at the start or the end.`, show(-1), []);
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part === '' || part === '.') { s(4, part === '' ? `Piece ${i} is empty. Skip it.` : `Piece ${i} is ".", which means "this folder". Skip it.`, show(i), [['part', cells[i]]], part === '.' && !dots++ ? { ask: { q: `The piece is ".". The top of the stack is ${st.length ? `"${st[st.length - 1]}"` : 'empty'}. What happens?`, right: 'Skip it', wrong: ['Pop the top folder', 'Push it as a folder name'] } } : {}); continue; }
      const opts = ['Push it as a folder name', 'Pop the top folder', 'Skip it'];
      if (part === '..') {
        const top = st.pop();
        s(5, top === undefined ? 'Piece ".." means go up, but we are at the root already. The stack stays empty.' : `Piece ".." means go up one folder. Pop "${top}".`, show(i), [['part', part]], top === undefined || !ups++ ? {} : { ask: { q: `The piece is "..". The top of the stack is "${top}". What happens?`, right: opts[1], wrong: [opts[0], opts[2]] } });
      } else {
        st.push(part);
        s(6, `"${part}" is a folder name${part === '...' ? ' (three dots are not special)' : ''}. Push it: we are one folder deeper.`, show(i), [['part', part]], asked++ < 1 ? { ask: { q: `The piece is "${part}". What happens?`, right: opts[0], wrong: [opts[1], opts[2]] } } : {});
      }
    }
    const res = '/' + st.join('/');
    s(8, st.length ? `Join the stack from bottom to top with "/": "${res}".` : 'The stack is empty, so we are at the root: "/".', show(parts.length), [['answer', res]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 394,
  full: {
    text: [
      'You get a string s in a short form. Write it out in full.',
      'The short form has one rule: k[text] means that the text inside the brackets is written k times in a row. Here k is a positive whole number, and it can have more than one digit.',
      'The text inside the brackets can hold such groups again, as deep as you like. Letters outside all brackets are written once.',
      'The input is always correct: every bracket is closed, and a number stands before every opening bracket. There are no spaces. Digits are used only for these counts, never as part of the text. An empty string gives an empty string.',
    ],
    input: [['s', 'string', 'the text in its short form']],
    output: ['string', 'the full text'],
    limits: ['0 ≤ s.length ≤ 30', 's holds only small English letters, digits and square brackets.', '1 ≤ k ≤ 300 for every count k', 'The full text has at most 10⁵ letters.'],
    fits: d => { if (!/^[a-z0-9[\]]{0,30}$/.test(d.s) || !(d.s.match(/\d+/g) || []).every(k => +k >= 1 && +k <= 300)) return false; let t = d.s; while (/\d/.test(t)) { const u = t.replace(/(\d+)\[([a-z]*)\]/, (_, k, x) => x.repeat(+k)); if (u === t || u.length > 200000) return false; t = u; } return /^[a-z]{0,100000}$/.test(t); },
    notes: [
      '2[c] is "cc", so the text in the outer brackets is "acc". Written 3 times, it is "accaccacc".',
      '2[ab] is "abab" and 3[c] is "ccc". The d stands outside the brackets and comes once at the end.',
      'The x stands outside the brackets, so it comes once. The count is 12, so 12 times y follows.',
    ],
  },
  ask: 'Decode a string written in a short form. A number followed by text in square brackets means: repeat that text this many times. Groups can sit inside other groups, as in 3[a2[c]].',
  signals: ['Brackets that nest, where the inner part must be finished before the outer part.', 'When a bracket closes, you need what you had before it opened.'],
  hints: ['In 3[a2[c]], which group can you decode first? What must you remember while you do it?', 'When a bracket opens, you start a new empty text. You must save the text built so far, and the number, to come back to them later.', 'Push the pair of text so far and number at each opening bracket. At each closing bracket, pop the pair and set the text to the saved text plus the current text repeated.'],
  idea: 'An opening bracket pauses the outer group and starts an inner one. The inner group always closes first, so the paused groups come back in last in, first out order. The stack stores exactly what each paused group needs: its text and its count.',
  steps: ['Keep cur (the text of the group being built), num (the number being read) and a stack.', 'Digit: num = num × 10 + digit.', 'Opening bracket: push [cur, num], then reset cur to empty and num to 0.', 'Closing bracket: pop [prev, k] and set cur = prev + cur repeated k times.', 'Letter: add it to cur.', 'At the end, cur is the answer.'],
  key: 'An opening bracket pauses the text you are building. The closing bracket brings it back.',
  recap: ['Digit: build the repeat number.', 'Opening bracket: push the text so far and the number, then start with an empty text.', 'Closing bracket: repeat the inner text, and put it behind the saved text.', 'Letter: add it to the current text.'],
  cx: 'About O(n + m) time for an input of length n and an answer of length m. Most of the work is writing the repeated text, and m can be much bigger than n. O(n + m) space for the text and the paused groups.',
  traps: ['Reading a number as one digit. "12[a]" needs num = num × 10 + digit.', 'Forgetting to reset num after the push. In 2[a]3[b], the second count would then be read as 23.', 'Saving only the count. The text before the bracket is lost when cur is reset.'],
  follow: 'The same answer can be written with recursion: a function decodes one group and calls itself at each opening bracket. The call stack then does the work of this stack.',
  fn: 'decodeString',
  code: [
    'function decodeString(s) {',
    '  const st = [];',
    "  let cur = '', num = 0;",
    '  for (const c of s) {',
    "    if (c >= '0' && c <= '9') num = num * 10 + Number(c);",
    "    else if (c === '[') {",
    '      st.push([cur, num]);            // save the outer text and its count',
    "      cur = ''; num = 0;              // start the inner group",
    "    } else if (c === ']') {",
    '      const [prev, k] = st.pop();',
    '      cur = prev + cur.repeat(k);     // the group is finished: attach it',
    '    } else cur += c;',
    '  }',
    '  return cur;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: '3[a2[c]]' }, { s: '2[ab]3[c]d' }, { s: 'x12[y]' }],
  gen: () => { const g = dep => { let o = ''; const n = 1 + Math.floor(Math.random() * 2); for (let i = 0; i < n; i++) o += dep < 2 && Math.random() < 0.45 ? (1 + Math.floor(Math.random() * 3)) + '[' + g(dep + 1) + ']' : pick(['a', 'b', 'c', 'xy']); return o; }; let s = g(0); while (s.length > 30) s = g(0); return { s }; },
  tests: [[{ s: '3[a]2[bc]' }, 'aaabcbc'], [{ s: '3[a2[c]]' }, 'accaccacc'], [{ s: '2[abc]3[cd]ef' }, 'abcabccdcdcdef'], [{ s: 'abc' }, 'abc'], [{ s: '10[a]' }, 'aaaaaaaaaa'], [{ s: '' }, '']],
  // Slow and independent: find a group with no bracket inside it, write it out, and scan again from the start.
  brute: d => { let t = d.s; const re = /(\d+)\[([a-z]*)\]/; while (re.test(t)) t = t.replace(re, (m, k, w) => w.repeat(Number(k))); return t; },
  run(d) {
    const str = d.s, F = [], s = rec(F), st = []; let cur = '', num = 0, shut = 0;
    const show = i => [A('s', str.split(''), { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < str.length ? [{ n: 'c', i, c: 'p1' }] : [] }), L('stack of paused groups (text before, count)', st.map(([p, k]) => `${qt(p)} × ${k}`), 'stack'), L('cur, the text of the open group', [qt(cur)])];
    const vars = () => [['cur', qt(cur)], ['num', num]];
    s(3, 'cur is the text being built. num is the number being read. The stack will hold the groups that are paused.', show(-1), vars());
    for (let i = 0; i < str.length; i++) {
      const c = str[i];
      if (c >= '0' && c <= '9') {
        const old = num; num = num * 10 + Number(c);
        s(5, old ? `Digit ${c} continues the number: ${old} × 10 + ${c} = ${num}.` : `Digit ${c}: num = ${num}. It is the count for the next group.`, show(i), vars());
      } else if (c === '[') {
        st.push([cur, num]); const sp = cur, sk = num; cur = ''; num = 0;
        s(8, `A group opens. Save the text so far, ${qt(sp)}, with the count ${sk}. Then start the inner group with empty text.`, show(i), vars(), sp ? { ask: { q: `A group opens. cur is ${qt(sp)} and num is ${sk}. What must be saved?`, right: 'Both, the text and the count', wrong: ['Only the count, the text stays in cur', 'Only the text, the count is used right away'] } } : {});
      } else if (c === ']') {
        const [prev, k] = st.pop(), inner = cur, done = prev + inner.repeat(k);
        const wrong = [...new Set([inner.repeat(k), prev + inner, inner, done + (inner || 'a')])].filter(w => w !== done).slice(0, 2).map(qt);
        s(10, `The group closes. Pop the top: ${prev ? 'the text before it was ' + qt(prev) : 'no text was before it'}, and its count is ${k}.`, show(i), vars().concat([['prev', qt(prev)], ['k', k]]));
        cur = done;
        s(11, `Repeat ${qt(inner)} ${k} time${k === 1 ? '' : 's'}${prev ? ' and put it after ' + qt(prev) : ''}. cur is now ${qt(cur)}.`, show(i), vars().concat([['prev', qt(prev)], ['k', k]]), done.length <= 22 && shut++ ? { ask: { q: `cur is ${qt(inner)}. The popped text is ${qt(prev)} and the count is ${k}. What is cur after the update?`, right: qt(done), wrong } } : {});
      } else {
        cur += c;
        s(12, `"${c}" is a letter. Add it to cur: ${qt(cur)}.`, show(i), vars());
      }
    }
    s(14, `Every group is closed and the stack is empty. The answer is ${qt(cur)}.`, show(str.length), [['answer', qt(cur)]], { end: true });
    F.res = cur; return F;
  },
});

DSA.problem({
  num: 735,
  full: {
    text: [
      'You get an array asteroids. It shows asteroids in a row in space, from left to right. For each number:',
      ['The value without its sign is the size.', 'A positive number moves right.', 'A negative number moves left.'],
      'All asteroids move at the same speed. So two asteroids can meet only when the left one moves right and the right one moves left.',
      'When two asteroids meet, the smaller one explodes and the bigger one goes on with its full size. If both have the same size, both explode. An asteroid that goes on can meet more of them.',
      'Return the asteroids that are left after all meetings, in their order in the row. If none is left, return an empty array.',
    ],
    input: [['asteroids', 'number[]', 'size and direction of each asteroid, from left to right']],
    output: ['number[]', 'the asteroids that are left, in the same order, with their signs'],
    limits: ['0 ≤ asteroids.length ≤ 10⁴', '−1000 ≤ asteroids[i] ≤ 1000', 'No asteroid is 0.'],
    fits: d => d.a.length <= 10000 && d.a.every(v => Number.isInteger(v) && v !== 0 && Math.abs(v) <= 1000),
    notes: [
      '−5 destroys the 2 and then explodes at the 10. −12 destroys the 10 and the 5. The 7 and the −7 have the same size, so both explode. Only −12 is left.',
      'The two on the left move left and the two on the right move right. They move apart, so nobody meets.',
      '−5 destroys the 2, because 5 is bigger than 2. Then it meets the 10 and explodes.',
    ],
  },
  ask: 'Asteroids sit in a row. The size is the absolute value. A positive one moves right and a negative one moves left, all at the same speed. When two meet, the smaller explodes; equal sizes both explode. Return what is left.',
  signals: ['A new item can destroy the most recent items before it, one after another.', 'Only neighbours interact, and the survivors keep their order.'],
  hints: ['Which pairs of asteroids can ever meet? Think about the two directions.', 'Only a right mover with a left mover somewhere after it. So a new left mover fights the nearest survivor before it, then the next nearest.', 'Keep the survivors on a stack. While the new one moves left and the top moves right, compare sizes: pop the top, or drop the new one, or both. Push the new one if it lives.'],
  idea: 'The stack holds the asteroids that are still alive, in row order. A new left mover can only hit the nearest right mover, which is the top. If it wins, the next top is its new neighbour. So all fights happen at the top of the stack. In space the crashes may come in another order, but the result is the same. Two pairs that face each other never share an asteroid, so one crash does not change the other.',
  steps: ['For each asteroid a, mark it alive.', 'While a is alive, a moves left, and the top of the stack moves right: they meet.', 'Top smaller than a: pop the top and look at the next one.', 'Same size: pop the top, and a is gone.', 'Top bigger: a is gone.', 'If a is still alive, push it.'],
  key: 'Only a right mover on the stack and a new left mover can crash.',
  recap: ['Keep the living asteroids on a stack: in row order.', 'A left mover meets a right mover on top: the smaller one explodes.', 'Top is smaller: take it off and fight the next one. Same size: both are gone.', 'The new one is still alive: put it on the stack.'],
  cx: 'O(n) time for n asteroids: each one is pushed at most once and popped at most once. O(n) space: when nobody meets, all of them stay on the stack.',
  traps: ['Fighting when the top moves left and the new one moves right. They move apart and never meet.', 'Using "if" where "while" is needed. One big left mover can destroy many asteroids.', 'On equal sizes, popping the top but still pushing the new one. Both must go.'],
  follow: 'They ask why it is O(n) with a loop inside a loop. Every pop removes an asteroid that was pushed once, so there are at most n pops in total.',
  fn: 'asteroidCollision',
  code: [
    'function asteroidCollision(asteroids) {',
    '  const st = [];',
    '  for (const a of asteroids) {',
    '    let alive = true;',
    '    while (alive && a < 0 && st.length && st[st.length - 1] > 0) {',
    '      const top = st[st.length - 1];       // they move towards each other',
    '      if (top < -a) st.pop();              // top is smaller: it explodes',
    '      else {',
    '        if (top === -a) st.pop();          // same size: both explode',
    '        alive = false;                     // a explodes',
    '      }',
    '    }',
    '    if (alive) st.push(a);',
    '  }',
    '  return st;',
    '}',
  ],
  call: (f, d) => f(d.a),
  presets: [{ a: [5, 10, 2, -5, -12, 7, -7] }, { a: [-2, -1, 1, 2] }, { a: [10, 2, -5] }],
  gen: () => ({ a: R(Math.floor(Math.random() * 8), 1, 9).map(v => (Math.random() < 0.5 ? v : -v)) }),
  tests: [[{ a: [5, 10, -5] }, [5, 10]], [{ a: [8, -8] }, []], [{ a: [10, 2, -5] }, [10]], [{ a: [-2, -1, 1, 2] }, [-2, -1, 1, 2]], [{ a: [] }, []], [{ a: [1, -2, -2, -2] }, [-2, -2, -2]], [{ a: [3] }, [3]]],
  // Slow and independent: find any neighbours that face each other, settle that one fight, and start again.
  brute: d => {
    const row = d.a.slice();
    for (;;) {
      const i = row.findIndex((v, x) => v > 0 && x + 1 < row.length && row[x + 1] < 0);
      if (i < 0) return row;
      const l = row[i], r = -row[i + 1];
      if (l === r) row.splice(i, 2); else if (l < r) row.splice(i, 1); else row.splice(i + 1, 1);
    }
  },
  run(d) {
    const as = d.a, F = [], s = rec(F), st = [], gone = {}; let calm = 0, wins = 0;
    const o = ['The top explodes', 'The new one explodes', 'Both explode', 'They never meet'];
    const dir = v => (v > 0 ? 'right' : 'left');
    const ask = (w, a, t) => ({ ask: { q: `The new one is ${a} and moves ${dir(a)}. The top of the stack is ${t} and moves ${dir(t)}. What happens?`, right: o[w], wrong: o.filter((x, k) => k !== w) } });
    const show = i => [A('asteroids (positive moves right, negative moves left)', as, { cls: x => (x === i ? 'on' : gone[x] ? 'bad' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < as.length ? [{ n: 'a', i, c: 'p1' }] : [] }), L('stack of asteroids still alive', st.map(x => as[x]), 'stack')];
    s(2, 'The stack holds the asteroids that are still alive, in row order. All fights happen at its top.', show(-1), []);
    for (let i = 0; i < as.length; i++) {
      const a = as[i]; let alive = true, fought = false;
      while (alive && a < 0 && st.length && as[st[st.length - 1]] > 0) {
        const ti = st[st.length - 1], top = as[ti]; fought = true;
        if (top < -a) { st.pop(); gone[ti] = 1; s(7, `They meet. Top ${top} is smaller than ${-a}, the size of ${a}. So ${top} explodes: pop it. ${a} keeps moving left.`, show(i), [['a', a], ['top', top], ['alive', alive]], wins++ ? ask(0, a, top) : {}); }
        else if (top === -a) { st.pop(); gone[ti] = 1; gone[i] = 1; alive = false; s(10, `They meet. ${top} and ${a} have the same size. Both explode: pop ${top}, and ${a} is not alive.`, show(i), [['a', a], ['top', top], ['alive', alive]], ask(2, a, top)); }
        else { gone[i] = 1; alive = false; s(10, `They meet. Top ${top} is bigger than ${-a}, the size of ${a}. So ${a} explodes. The stack does not change.`, show(i), [['a', a], ['top', top], ['alive', alive]], ask(1, a, top)); }
      }
      if (alive) {
        const t = st.length ? as[st[st.length - 1]] : null;
        const why = a > 0 ? (t === null ? `${a} moves right and the stack is empty.` : `${a} moves right. Everything on the stack is behind it, so it meets none of them.`) : t === null ? (fought ? `Nothing is left in front of ${a}.` : `${a} moves left and nothing is before it.`) : `The top ${t} also moves left, so ${a} never meets it.`;
        st.push(i);
        s(13, `${why} Push ${a}.`, show(i), [['a', a], ['alive', true]], t !== null && !fought && calm++ < 2 ? ask(3, a, t) : {});
      }
    }
    const res = st.map(x => as[x]);
    s(15, res.length ? `No more asteroids. The ones left are [${res.join(', ')}].` : 'No asteroid is left. Return an empty list.', show(as.length), [['answer', `[${res.join(', ')}]`]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 2390,
  full: {
    text: [
      'You get a string s made of small letters and stars "*". Every star removes one letter.',
      'A star removes the nearest letter on its left that has not been removed yet. The star itself disappears too. Do this for every star. The order in which you use the stars does not change the result.',
      'The input promises that every star finds a letter to remove.',
      'Return the letters that are left, in their old order. The result can be an empty string.',
    ],
    input: [['s', 'string', 'letters and stars']],
    output: ['string', 'the text after all stars have removed their letter'],
    limits: ['0 ≤ s.length ≤ 10⁵', 's holds only small English letters and stars.', 'Every star has a letter to remove.'],
    fits: d => { let n = 0; return /^[a-z*]{0,100000}$/.test(d.s) && d.s.split('').every(c => (n += c === '*' ? -1 : 1) >= 0); },
    notes: [
      'The first star removes the t and the second one the e before it, so "le" is left. The third star removes the d. Together that is "le", "co" and "e".',
      'The first star removes b. The next one removes c. The third one finds no c and no b any more, so it removes a. Only d is left.',
      'There are five letters and five stars, so every letter is removed.',
    ],
  },
  ask: 'A string has letters and stars. Each star removes itself and the nearest letter to its left that is still there. Return the string after all stars are used. Every star is sure to have such a letter.',
  signals: ['A special character deletes the most recent kept character, like a backspace key.', 'Only the final text matters.'],
  hints: ['When a star arrives, which of the letters read so far does it remove?', 'It removes the most recent letter that is still there. Earlier letters are not touched until that one is gone.', 'Push each letter on a stack. On a star, pop one letter. Join the stack at the end.'],
  idea: 'The nearest remaining letter to the left of a star is the letter added last and not yet removed. That is the top of a stack. So each star is one pop, and the letters left on the stack are the answer in order.',
  steps: ['Make an empty stack.', 'For a letter: push it.', 'For a star: pop the top.', 'Join the stack into a string.'],
  key: 'A star deletes the letter just before it. That is the top of a stack.',
  recap: ['Letter: put it on the stack.', 'Star: take the top letter off.', 'At the end: join the stack from bottom to top.'],
  cx: 'O(n) time: each letter is pushed once and popped at most once. O(n) space for the stack.',
  traps: ['Deleting every pair of a letter and a star in one pass, for example with one replace. In "ab**" that removes only "b*" and leaves "a*".', 'Deleting from the string itself at each star. Each delete copies the string, so the total is O(n²).', 'Scanning left from each star to find a letter. With many stars that is also O(n²).'],
  follow: 'Backspace String Compare (844) uses the same idea on two strings. For O(1) space there, read both from the right and count the backspaces to skip.',
  fn: 'removeStars',
  code: [
    'function removeStars(s) {',
    '  const st = [];',
    '  for (const c of s) {',
    "    if (c === '*') st.pop();      // the star removes the nearest letter",
    '    else st.push(c);',
    '  }',
    "  return st.join('');",
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'leet**cod*e' }, { s: 'ab*c**d' }, { s: 'erase*****' }],
  gen: () => { const n = Math.floor(Math.random() * 10); let s = '', open = 0; for (let i = 0; i < n; i++) { if (open > 0 && Math.random() < 0.4) { s += '*'; open--; } else { s += pick(['a', 'b', 'c', 'd']); open++; } } return { s }; },
  tests: [[{ s: 'leet**cod*e' }, 'lecoe'], [{ s: 'erase*****' }, ''], [{ s: 'a' }, 'a'], [{ s: 'ab*c' }, 'ac'], [{ s: '' }, ''], [{ s: 'abc***' }, '']],
  // Slow and independent: delete the first "letter then star" pair from the text, again and again.
  brute: d => { let t = d.s; const re = /[^*]\*/; while (re.test(t)) t = t.replace(re, ''); return t; },
  run(d) {
    const str = d.s, F = [], s = rec(F), st = [], gone = {}; let asked = 0;
    const show = i => [A('s', str.split(''), { cls: x => (x === i ? 'on' : gone[x] ? 'bad' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < str.length ? [{ n: 'c', i, c: 'p1' }] : [] }), L('stack of letters still kept', st.map(x => str[x]), 'stack')];
    s(2, 'The stack holds the letters that are still kept. Its top is the nearest letter to the left.', show(-1), []);
    for (let i = 0; i < str.length; i++) {
      const c = str[i];
      if (c === '*') {
        const ti = st.pop(), top = ti === undefined ? null : str[ti];
        if (ti !== undefined) { gone[ti] = 1; gone[i] = 1; }
        const wrong = ['Nothing is removed'].concat(st.length ? [`The bottom of the stack, "${str[st[0]]}" from index ${st[0]}`] : []);
        s(4, top === null ? 'A star, but no letter is left to remove.' : `A star. The nearest letter still kept is "${top}" from index ${ti}, the top of the stack. Pop it.`, show(i), [['c', c]], top === null || asked++ >= 3 ? {} : { ask: { q: `The star at index ${i} arrives. What does it remove?`, right: `The top of the stack, "${top}" from index ${ti}`, wrong } });
      } else {
        st.push(i);
        s(5, `"${c}" at index ${i} is a letter. Push it: the stack now spells "${st.map(x => str[x]).join('')}".`, show(i), [['i', i], ['c', c]]);
      }
    }
    const res = st.map(x => str[x]).join('');
    s(7, res ? `Join the stack from bottom to top: "${res}".` : 'The stack is empty, so the answer is the empty string.', show(str.length), [['answer', `"${res}"`]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 402,
  full: {
    text: [
      'You get a whole number num, written as a string of digits, and a number k. Remove exactly k digits from it. You choose which ones.',
      'The other digits keep their order. Read them as a new number. Find the smallest number that can be made this way.',
      'Return it as a string without zeros at the front: write "200", not "0200". Dropping such zeros does not count as removing a digit. If all digits are removed, or only zeros are left, return "0".',
    ],
    input: [['num', 'string', 'the number, as a string of digits'], ['k', 'number', 'how many digits must be removed']],
    output: ['string', 'the smallest possible number, without zeros at the front'],
    limits: ['1 ≤ k ≤ num.length ≤ 10⁵', 'num holds only digits.', 'num does not start with 0, unless it is "0" itself.'],
    fits: d => /^(0|[1-9]\d*)$/.test(d.num) && d.num.length <= 100000 && Number.isInteger(d.k) && d.k >= 1 && d.k <= d.num.length,
    notes: [
      'Without the 4, the 3 and one 2, the number is 1219. No other choice of three digits gives a smaller one.',
      'Without the 1, the digits are 0200. The zero at the front is dropped, so the answer is 200.',
      'Three digits must be left, and 123 is the smallest choice. So the 4 and the 5 are removed.',
    ],
  },
  ask: 'A number is given as a string of digits. Remove exactly k digits so that the number left is as small as possible. Return it as a string without leading zeros, or "0" if nothing is left.',
  signals: ['Remove items to make a sequence smallest or largest while keeping the order.', 'A digit should go when a smaller digit comes right after it.'],
  hints: ['Two numbers have the same length. Which digit decides which one is smaller?', 'The leftmost digit where they differ. So look for the first digit that is bigger than the digit after it. Removing it puts a smaller digit in an earlier place.', 'Keep the chosen digits on a stack. Before pushing a digit, pop every top that is bigger while k is above 0. If k is left at the end, cut from the end.'],
  idea: 'An earlier place counts more than a later one. Take the first digit that is bigger than the digit after it. Removing it puts a smaller digit in its place. Removing a later digit leaves the bigger one there. The digits before it never fall, so removing one of them gives no smaller number. With k removals it is still right. Take a plan that keeps this digit, and let it remove this digit in place of one of its others. A smaller or equal digit then stands in that place, so the number does not get bigger. The next removal follows the same rule. If k is still above 0 at the end, no such digit is left, and the biggest digits are at the end. Cut them there.',
  steps: ['For each digit c: while k > 0 and the top of the stack is bigger than c, pop and lower k.', 'Push c.', 'After the loop, if k is still above 0, pop k digits from the end.', 'Join the stack, drop leading zeros, and return "0" if nothing is left.'],
  key: 'A digit that is bigger than the next one should go. Earlier places matter most.',
  recap: ['Put the digits on a stack: one after the other.', 'Top is bigger than the new digit: take it off, as long as removals are left.', 'Removals left at the end: cut digits from the end, because they are the biggest.', 'Clean up: drop zeros in front. Return "0" if nothing is left.'],
  cx: 'O(n) time for n digits: each digit is pushed once and popped at most once. O(n) space: when the digits never fall, all of them are on the stack.',
  traps: ['Forgetting the leftover k. For "12345" nothing is popped in the loop, so the last k digits must be cut.', 'Leaving leading zeros: "10200" with k = 1 gives "0200", which must become "200".', 'Returning an empty string when every digit is removed. The answer is "0".', 'Popping equal digits. Use "bigger than", not "bigger than or equal": "112" with k = 1 would lose a 1 and give "12", but "11" is smaller.'],
  follow: 'The same stack with the test turned around keeps the largest number. Next Greater Element (496) and Daily Temperatures (739) are its relatives. There each pop means "the new value is my first bigger value".',
  fn: 'removeKdigits',
  code: [
    'function removeKdigits(num, k) {',
    '  const st = [];',
    '  for (const c of num) {',
    '    while (k > 0 && st.length && st[st.length - 1] > c) {',
    '      st.pop();            // a bigger digit before a smaller one: remove it',
    '      k--;',
    '    }',
    '    st.push(c);',
    '  }',
    '  while (k > 0) { st.pop(); k--; }     // digits never fall now: cut from the end',
    "  const res = st.join('').replace(/^0+/, '');",
    "  return res || '0';",
    '}',
  ],
  call: (f, d) => f(d.num, d.k),
  presets: [{ num: '1432219', k: 3 }, { num: '10200', k: 1 }, { num: '12345', k: 2 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7); const num = String(1 + Math.floor(Math.random() * 9)) + R(n - 1, 0, 9).join(''); return { num, k: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ num: '1432219', k: 3 }, '1219'], [{ num: '10200', k: 1 }, '200'], [{ num: '10', k: 2 }, '0'], [{ num: '9', k: 1 }, '0'], [{ num: '12345', k: 2 }, '123'], [{ num: '112', k: 1 }, '11'], [{ num: '100', k: 1 }, '0']],
  // Slow and independent: try every way to choose which digits stay, and keep the smallest number.
  brute: d => {
    const n = d.num.length; let best = null;
    for (let mask = 0; mask < (1 << n); mask++) {
      let kept = '', cnt = 0;
      for (let i = 0; i < n; i++) if (mask & (1 << i)) { kept += d.num[i]; cnt++; }
      if (cnt !== n - d.k) continue;
      const v = BigInt(kept || '0');
      if (best === null || v < best) best = v;
    }
    return String(best);
  },
  run(d) {
    const num = d.num, F = [], s = rec(F), st = [], gone = {}; let k = d.k, pops = 0;
    const show = i => [A('num', num.split(''), { cls: x => (x === i ? 'on' : gone[x] ? 'bad' : st.includes(x) ? 'sel' : ''), ptrs: i >= 0 && i < num.length ? [{ n: 'c', i, c: 'p1' }] : [] }), L('stack of digits kept so far', st.map(x => num[x]), 'stack')];
    s(2, `Remove ${k} digit${k === 1 ? '' : 's'} from "${num}". The stack holds the digits kept so far. A bigger digit before a smaller one should go.`, show(-1), [['k', k]]);
    for (let i = 0; i < num.length; i++) {
      const c = num[i]; let ask = {};
      if (st.length) {
        const t = num[st[st.length - 1]], pop = k > 0 && t > c;
        ask = { ask: { q: `Digit ${c} arrives. The top of the stack is ${t} and k = ${k}. What happens first?`, right: pop ? `Pop ${t}` : `Push ${c}, no pop`, wrong: [pop ? `Push ${c}, no pop` : `Pop ${t}`] } };
      }
      while (k > 0 && st.length && num[st[st.length - 1]] > c) {
        const ti = st.pop(), t = num[ti]; gone[ti] = 1; k--; if (!pops++) ask = {};
        s(6, `${t} at index ${ti} is bigger than ${c} and stands before it. Remove it, so a smaller digit takes an earlier place. k is now ${k}.`, show(i), [['c', c], ['k', k]], ask); ask = {};
      }
      const t = st.length ? num[st[st.length - 1]] : null;
      const why = t === null ? 'The stack is empty.' : t > c ? `${t} is bigger than ${c}, but k is 0: no removal is left.` : `The top ${t} is not bigger than ${c}, so nothing is popped.`;
      if (t !== null && t > c) ask = { ask: { q: `The top is ${t}, the new digit is ${c}, and k = 0. What happens?`, right: `Push ${c}: no removal is left`, wrong: [`Pop ${t}, because it is bigger`, 'Stop the loop, the other digits are not needed'] } };
      st.push(i);
      s(8, `${why} Push ${c}.`, show(i), [['c', c], ['k', k]], ask);
    }
    if (k > 0) {
      const k0 = k, cut = [];
      while (k > 0) { const ti = st.pop(); gone[ti] = 1; cut.unshift(num[ti]); k--; }
      s(10, `k is still ${k0}. The kept digits never fall from left to right, so the biggest are at the end. Cut the last ${k0}: ${cut.join(', ')}.`, show(num.length), [['k', k]]);
    }
    const joined = st.map(x => num[x]).join(''), res = joined.replace(/^0+/, '');
    s(11, joined === res ? `Join the stack: "${joined}". It has no leading zeros.` : `Join the stack: "${joined}". Drop the leading zeros: "${res}".`, show(num.length), [['res', `"${res}"`]]);
    s(12, res ? `The smallest number is "${res}".` : 'No digit is left, so return "0".', show(num.length), [['answer', `"${res || '0'}"`]], { end: true });
    F.res = res || '0'; return F;
  },
});
})();
