// Stacks and queues, part 3: an expression with brackets, a stack that carries its minimum, and two queues.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/stack-3.js
(() => {
const chars = s => s.split('').map(c => (c === ' ' ? '␣' : c));
const P = v => (v < 0 ? '−' + -v : String(v));            // a number with a real minus sign
const SG = v => (v === 1 ? '+' : '−');                     // a sign of 1 or −1 as a symbol
// Wrong options for a Predict question: different from the right one and from each other.
const others = (right, cands) => { const out = []; cands.concat([right + 1, right - 1]).forEach(c => { if (c !== right && !out.includes(c)) out.push(c); }); return out.slice(0, 2).map(P); };

DSA.problem({
  num: 224,
  full: {
    text: [
      'You get a string s that holds a calculation. Work out its value.',
      'It is built from these parts:',
      ['whole numbers with one or more digits, never with a sign inside', '"+" and "-" between two values', 'round brackets, which may stand inside each other; the part inside is worked out first', 'a "-" before the first value of the whole string, or before the first value inside a bracket. It turns the sign of that value. The value can be a number or a bracket', 'spaces between the parts, which mean nothing'],
      'There is no multiplication and no division. Without brackets, work from left to right.',
      'The calculation is always correct, and two operators never follow each other directly. You may not use a ready-made function that runs text as code, such as eval.',
    ],
    input: [['s', 'string', 'the calculation']],
    output: ['number', 'the value of the calculation'],
    limits: ['1 ≤ s.length ≤ 3 × 10⁵', 's holds only digits, "+", "-", "(", ")" and spaces.', 'The answer and every number on the way fit in 32 bits with a sign.'],
    fits: d => { const s = d.s; if (s.length < 1 || s.length > 300000 || !/^[\d+\-() ]+$/.test(s) || /\d +\d/.test(s)) return false; let t = s.replace(/ /g, ''), u; if (/[+-][+-]|\(\+|^\+|\d\(|\)[\d(]/.test(t)) return false; do { u = t; t = t.replace(/\(-?\d+([+-]\d+)*\)/g, '1'); } while (t !== u); return /^-?\d+([+-]\d+)*$/.test(t) && (s.match(/\d+/g) || []).reduce((x, y) => x + +y, 0) <= 2147483647; },
    notes: [
      'The bracket is 2 + 3 = 5. Then 7 − 5 = 2, and 2 + 10 = 12.',
      '4 + 5 + 2 is 11, so the first bracket is 1 + 11 − 3 = 9. The second bracket is 6 + 8 = 14. Together that is 23.',
      'The bracket is 3 − 12 = −9. The minus in front of it turns the sign, so the answer is 9.',
    ],
  },
  ask: 'Work out the value of a string such as "1 - (2 + 3)". It holds whole numbers, plus, minus, round brackets and spaces. A minus can also stand in front of a number or a bracket. Do not use eval.',
  signals: ['An expression must be worked out by hand, and it has brackets inside brackets.', 'Only plus and minus appear, so each number is added or subtracted once.'],
  hints: ['Without brackets you need only a running result and the sign in front of the next number. What do brackets add?', 'A bracket is a smaller expression of the same kind. Before you start it, you must remember the result so far and the sign in front of the bracket.', 'At an opening bracket, push result and sign on a stack and start again from 0. At a closing bracket, pop them: multiply by the sign, then add the old result.'],
  idea: 'Each number is added with its sign as soon as it is complete. So inside one bracket, a result and a sign say everything about the part already read. A finished bracket with the value v counts like one number: old result + sign × v. So "(" saves result and sign, and ")" uses them. The last bracket opened closes first, which is why a stack fits.',
  steps: ['Keep result = 0, num = 0 and sign = +1.', 'Digit: num = num × 10 + digit.', 'Plus or minus: add sign × num to result, set num to 0, and set sign from the symbol.', 'Opening bracket: push result and sign. Reset result to 0 and sign to +1.', 'Closing bracket: add sign × num to result and set num to 0. Multiply by the popped sign, then add the popped result.', 'At the end, add the last sign × num.'],
  key: 'Keep a running result and a sign. A bracket saves both on a stack for later.',
  recap: ['Digit: build the number, because it can have several digits.', 'Plus or minus: add the finished number with its sign, then remember the new sign.', 'Opening bracket: push the result and the sign, then start again from 0.', 'Closing bracket: finish the inside, multiply by the saved sign, add the saved result.', 'End of the text: add the last number.'],
  cx: 'O(n) time: each character is read once and does a fixed amount of work. O(n) space: each open bracket keeps two numbers on the stack, and up to n / 2 brackets can be open.',
  traps: ['Forgetting the last number: no symbol comes after it, so add it after the loop.', 'Popping in the wrong order. The sign was pushed last, so it comes out first.', 'Not resetting sign to plus after an opening bracket. The old minus would then hit the first number inside.', 'Reading a number one digit at a time and forgetting that "12" is one number.', 'Not setting num back to 0 at a closing bracket. The last number inside is then added again, so "(7)" gives 14.'],
  follow: 'Basic Calculator II adds × and ÷ without brackets: keep a stack of terms and apply × and ÷ to the top at once. Another known way here keeps only a stack of signs and flips the sign at each minus bracket.',
  fn: 'calculate',
  code: [
    'function calculate(s) {',
    '  const stack = [];',
    '  let result = 0, num = 0, sign = 1;',
    '  for (const ch of s) {',
    "    if (ch >= '0' && ch <= '9') {",
    '      num = num * 10 + Number(ch);        // build the number digit by digit',
    "    } else if (ch === '+' || ch === '-') {",
    '      result += sign * num;               // the number before it is complete',
    '      num = 0;',
    "      sign = ch === '+' ? 1 : -1;",
    "    } else if (ch === '(') {",
    '      stack.push(result, sign);           // save what is outside the bracket',
    '      result = 0;',
    '      sign = 1;',
    "    } else if (ch === ')') {",
    '      result += sign * num;               // finish the value inside the bracket',
    '      num = 0;',
    '      result *= stack.pop();              // the sign in front of the bracket',
    '      result += stack.pop();              // the result before the bracket',
    '    }',
    '  }',
    '  return result + sign * num;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: '7 - (2 + 3) + 10' }, { s: '(1+(4+5+2)-3)+(6+8)' }, { s: '-(3 - 12)' }],
  gen: () => {
    const num = () => String(Math.floor(Math.random() * (Math.random() < 0.3 ? 40 : 10)));
    const sp = () => (Math.random() < 0.2 ? ' ' : '');
    const expr = depth => {
      const n = 1 + Math.floor(Math.random() * (depth ? 2 : 3)); let out = Math.random() < 0.15 ? '-' : '';
      for (let k = 0; k < n; k++) { if (k) out += sp() + pick(['+', '-']) + sp(); out += depth < 2 && Math.random() < 0.3 ? '(' + sp() + expr(depth + 1) + ')' : num(); }
      return out;
    };
    let s = expr(0); while (s.length > 20) s = expr(0);
    return { s };
  },
  tests: [[{ s: '1 + 1' }, 2], [{ s: ' 2-1 + 2 ' }, 3], [{ s: '(1+(4+5+2)-3)+(6+8)' }, 23], [{ s: '0' }, 0], [{ s: '-(3 - 12)' }, 9], [{ s: '1-(-2)' }, 3], [{ s: '10 - (4 - (2 - 30))' }, -22], [{ s: '100 - (20 + 3)' }, 77], [{ s: '((7))' }, 7], [{ s: '2-(1-(3+4))-5' }, 3]],
  // Slow to write, clearly correct: a small parser that follows the grammar with recursion, no stack of our own.
  brute: d => {
    const t = d.s.replace(/ /g, ''); let p = 0;
    const term = () => {
      if (t[p] === '-') { p++; return -term(); }
      if (t[p] === '(') { p++; const v = expr(); p++; return v; }
      let v = 0; while (t[p] >= '0' && t[p] <= '9') v = v * 10 + Number(t[p++]); return v;
    };
    const expr = () => { let v = term(); while (t[p] === '+' || t[p] === '-') { const op = t[p++], x = term(); v = op === '+' ? v + x : v - x; } return v; };
    return expr() + 0;
  },
  run(d) {
    const str = d.s, F = [], s = rec(F), stack = []; let result = 0, num = 0, sign = 1, asked = 0, digits = 0, told = false, late = 0, shut = 0;
    const show = i => [
      A('s', chars(str), { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < str.length ? [{ n: 'ch', i, c: 'p1' }] : [] }),
      L('stack (saved result, then saved sign)', stack.map((v, k) => (k % 2 ? 'sign ' + SG(v) : 'result ' + P(v))), 'stack'),
    ];
    const vars = () => [['result', P(result)], ['sign', SG(sign)], ['num', num]];
    s(3, 'result holds the value so far at this bracket level. sign belongs to the next number. num collects its digits.', show(-1), vars());
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch >= '0' && ch <= '9') {
        const was = num; num = num * 10 + Number(ch); digits++;
        const more = digits > 1 ? ' The digits so far make one number.' : told ? '' : ' The number may have more digits, so do not add it yet.'; told = true;
        s(6, `Digit ${ch}: num = ${was} × 10 + ${ch} = ${num}.${more}`, show(i), vars());
      } else if (ch === '+' || ch === '-') {
        const was = result, add = sign * num; result += add;
        const ask = asked < 2 && digits ? { ask: { q: `"${ch === '+' ? '+' : '−'}" ends the number ${num}. result is ${P(was)} and sign is ${SG(sign)}. What is result now?`, right: P(result), wrong: others(result, [was - add, num]) } } : !digits && str.slice(0, i).trimEnd().endsWith(')') && !late++ ? { ask: { q: `"${ch === '+' ? '+' : '−'}" comes right after a closing bracket. The code still adds sign × num. What does that do?`, right: `Nothing: result stays ${P(result)}`, wrong: ['It adds the bracket a second time', 'It sets result back to 0'] } } : {};
        if (ask.ask && digits) asked++;
        s(8, digits ? `"${ch === '+' ? '+' : '−'}" means the number before it is complete. Add sign × num: ${P(was)} ${SG(sign)} ${num} = ${P(result)}.` : `"${ch === '+' ? '+' : '−'}": no number is waiting, because num is 0. Adding sign × num changes nothing: result stays ${P(result)}.`, show(i), vars(), ask);
        num = 0; digits = 0; sign = ch === '+' ? 1 : -1;
        s(10, `Set num to 0. sign is now ${SG(sign)}: it belongs to the number or bracket that comes next.`, show(i), vars());
      } else if (ch === '(') {
        stack.push(result, sign);
        s(12, `"(" starts an inner expression. Push result ${P(result)}, then sign ${SG(sign)}. They wait until the bracket closes.`, show(i), vars());
        result = 0; sign = 1;
        s(14, 'Inside the bracket, start again: result = 0 and sign = +.', show(i), vars());
      } else if (ch === ')') {
        const was = result, add = sign * num, had = digits; result += add; num = 0; digits = 0;
        const inner = result, sg = stack[stack.length - 1], prev = stack[stack.length - 2];
        s(17, had ? `")" ends the inner expression. Add its last number: ${P(was)} ${SG(sign)} ${Math.abs(add)} = ${P(inner)}. The bracket is worth ${P(inner)}.` : `")" ends the inner expression. No number is waiting, because num is 0, so result stays ${P(inner)}. The bracket is worth ${P(inner)}.`, show(i), vars());
        const ask = !shut++ ? {} : { ask: { q: `The bracket is worth ${P(inner)}. The stack holds result ${P(prev)} and sign ${SG(sg)}. Which one is popped first, and what does it do?`, right: `The sign ${SG(sg)}: result becomes ${P(sg * inner)}`, wrong: [`The saved result ${P(prev)}: result becomes ${P(prev + inner)}`, `The sign ${SG(-sg)}: result becomes ${P(-sg * inner)}`] } };
        result *= stack.pop();
        s(18, `Pop the sign ${SG(sg)}. It stood in front of the bracket: ${P(inner)} × ${sg === 1 ? '1' : '(−1)'} = ${P(result)}.`, show(i), vars(), ask);
        const mid = result; result += stack.pop();
        s(19, `Pop the result from before the bracket, ${P(prev)}, and add it: ${P(prev)} + ${mid < 0 ? '(' + P(mid) + ')' : mid} = ${P(result)}.`, show(i), vars());
      }
    }
    const ans = result + sign * num;
    s(22, digits ? `No symbol follows the last number, so add it now: ${P(result)} ${SG(sign)} ${num} = ${P(ans)}. The answer is ${P(ans)}.` : `No number is waiting, because num is 0. So sign × num adds nothing, and the answer is ${P(ans)}.`, show(str.length), [['answer', P(ans)]], { end: true });
    F.res = ans; return F;
  },
});

DSA.problem({
  num: 155,
  full: {
    text: [
      'Write a class MinStack. It is a stack: values are put on the top, and only the top value can be read or taken off. The value that was put on last is the first one to be taken off.',
      'It has one more method, getMin, which returns the smallest value that is in the stack at this moment. It does not change the stack.',
      'Every method must take O(1) time, however many values the stack holds.',
      'The same value may be in the stack more than once. pop, top and getMin are called only when the stack is not empty.',
    ],
    methods: [['MinStack()', 'makes an empty stack'], ['push(val)', 'puts val on the top; returns nothing'], ['pop()', 'takes the top value off; returns nothing'], ['top()', 'returns the top value and leaves it there'], ['getMin()', 'returns the smallest value in the stack and leaves it there']],
    limits: ['−2³¹ ≤ val ≤ 2³¹ − 1', 'pop, top and getMin are never called on an empty stack.', 'At most 3 × 10⁴ calls are made.'],
    fits: d => { let n = 0; return d.ops.length <= 30000 && d.ops.every(([m, v]) => { if (m === 'push') { n++; return Number.isInteger(v) && v >= -2147483648 && v <= 2147483647; } if (n < 1) return false; if (m === 'pop') n--; return m === 'pop' || m === 'top' || m === 'getMin'; }); },
    notes: [
      'With 5, 3 and 7 in the stack, the smallest is 3. The two pops take off 7 and 3. Only 5 is left, so it is the smallest value and also the top.',
      'The smallest of −2, 0 and −3 is −3. The pop takes it off. Now 0 is on the top, and −2 is the smallest.',
      'One of the two 2s is taken off, and the other one is still the smallest. After push(1), the smallest is 1.',
    ],
  },
  ask: 'Build a stack with push, pop and top, plus getMin, which returns the smallest value now in the stack. Every one of the four must take O(1) time.',
  signals: ['A stack must answer a question about all values inside it in O(1).', 'The answer must still be right after any number of pops.'],
  hints: ['One variable for the smallest value works until that value is popped. What would you need to know at that moment?', 'While a value sits on the stack, everything below it stays the same. So the smallest value from it down to the bottom never changes.', 'Store a pair with every push: the value, and the smaller of the value and the minimum stored just below. getMin reads the pair on top.'],
  idea: 'A stack only changes at the top. So the smallest value among an entry and everything below it is fixed at the moment of the push. Storing it there means a pop needs no repair: the pair that becomes the top already holds the right minimum.',
  steps: ['Keep one array of pairs: value and minimum up to here.', 'push: the new minimum is the smaller of the value and the minimum of the top pair. An empty stack uses the value itself.', 'pop: remove the top pair.', 'top: return the value of the top pair.', 'getMin: return the minimum of the top pair.'],
  key: 'Store the minimum next to every value, so a pop needs no repair.',
  recap: ['Push: store the value together with the smaller of it and the minimum below.', 'Pop: remove the top pair. The pair below still knows its own minimum.', 'Top and getMin: read the two parts of the top pair.'],
  cx: 'O(1) time for every operation, because each one touches only the top pair. O(n) space for n values in the stack: each one is stored together with a minimum.',
  traps: ['Keeping one global minimum. After that value is popped you would have to scan the whole stack to find the next one.', 'With a second stack of minimums that pops when the minimum leaves: pushing there only strictly smaller values. After push 2, push 2, pop, it is empty, but a 2 is still there. Push when "smaller or equal".', 'Calling getMin inside push when the stack is empty. There is no top pair to read.'],
  follow: 'They may ask for O(1) extra space. Store value − min in place of the value. A negative entry means this push changed the minimum, and the old one can be worked out from it. Watch for overflow in other languages.',
  fn: 'MinStack',
  code: [
    'class MinStack {',
    '  constructor() {',
    '    this.stack = [];          // each entry: [value, smallest value from here down]',
    '  }',
    '  push(val) {',
    '    const below = this.stack.length ? this.getMin() : val;',
    '    this.stack.push([val, Math.min(val, below)]);',
    '  }',
    '  pop() {',
    '    this.stack.pop();',
    '  }',
    '  top() {',
    '    return this.stack[this.stack.length - 1][0];',
    '  }',
    '  getMin() {',
    '    return this.stack[this.stack.length - 1][1];',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['push', 5], ['push', 3], ['push', 7], ['getMin'], ['pop'], ['pop'], ['getMin'], ['top']] },
    { init: [], ops: [['push', -2], ['push', 0], ['push', -3], ['getMin'], ['pop'], ['top'], ['getMin']] },
    { init: [], ops: [['push', 2], ['push', 2], ['pop'], ['getMin'], ['push', 1], ['getMin']] },
  ],
  gen: () => {
    const ops = []; let size = 0;
    for (let k = 3 + Math.floor(Math.random() * 7); k > 0; k--) {
      const x = Math.random();
      if (size === 0 || x < 0.45) { ops.push(['push', R(1, -5, 9)[0]]); size++; }
      else if (x < 0.65) { ops.push(['pop']); size--; }
      else ops.push([x < 0.85 ? 'getMin' : 'top']);
    }
    return { init: [], ops };
  },
  tests: [
    [{ init: [], ops: [['push', -2], ['push', 0], ['push', -3], ['getMin'], ['pop'], ['top'], ['getMin']] }, [null, null, null, -3, null, 0, -2]],
    [{ init: [], ops: [['push', 4], ['top'], ['getMin']] }, [null, 4, 4]],
    [{ init: [], ops: [['push', 1], ['push', 5], ['push', 3], ['getMin']] }, [null, null, null, 1]],
    [{ init: [], ops: [['push', 2], ['push', 2], ['pop'], ['getMin'], ['pop'], ['push', 9], ['getMin']] }, [null, null, null, 2, null, null, 9]],
    [{ init: [], ops: [] }, []],
  ],
  // Slow and independent: a plain array, and getMin scans all of it.
  brute: d => { const a = []; return d.ops.map(([m, v]) => { if (m === 'push') { a.push(v); return null; } if (m === 'pop') { a.pop(); return null; } if (m === 'top') return a[a.length - 1]; let low = Infinity; for (const x of a) if (x < low) low = x; return low; }); },
  run(d) {
    const F = [], s = rec(F), st = [], res = [], log = []; let last = 3;
    const show = (mark, c) => (st.length ? [
      A('value (the top is on the right)', st.map(e => P(e[0])), { cls: x => (x === st.length - 1 && mark !== 'min' ? c : ''), ptrs: [{ n: 'top', i: st.length - 1, c: 'p1' }] }),
      A('smallest value from here down', st.map(e => P(e[1])), { cls: x => (x === st.length - 1 && mark !== 'val' ? c : '') }),
    ] : [L('stack', [], 'stack')]).concat([L('returned', log)]);
    s(3, 'The stack starts empty. Each entry will be a pair: the value, and the smallest value from that entry down to the bottom.', show('', ''), [['size', 0]]);
    d.ops.forEach(([m, val], q) => {
      if (m === 'push') {
        const empty = st.length === 0, below = empty ? val : st[st.length - 1][1], low = Math.min(val, below);
        s(6, empty ? `push(${P(val)}): the stack is empty, so nothing is below. Use ${P(val)} itself: below = ${P(val)}.` : `push(${P(val)}): the top pair says the smallest value so far is ${P(below)}. below = ${P(below)}.`, show('min', 'sel'), [['val', P(val)], ['below', P(below)]]);
        const ask = q < 4 && !empty ? { ask: { q: `${P(val)} is pushed. The smallest value below it is ${P(below)}. Which minimum is stored next to ${P(val)}?`, right: P(low), wrong: others(low, [val, below]) } } : {};
        st.push([val, low]); res.push(null);
        s(7, `Store the pair [${P(val)}, ${P(low)}]. ${val < below ? `${P(val)} is smaller than ${P(below)}, so it is the new minimum.` : empty ? 'The only value is also the smallest.' : `${P(val)} is not smaller than ${P(below)}, so the minimum stays ${P(below)}.`}`, show('', 'on'), [['val', P(val)], ['min', P(low)], ['size', st.length]], ask);
        last = 7;
      } else if (m === 'pop') {
        const [v, low] = st.pop(), ask = st.length && v === low && v < st[st.length - 1][1] ? { ask: { q: `pop() removes ${P(v)}, the smallest value. How do we know the next minimum?`, right: 'The pair below already holds it', wrong: ['We compare the values that are left', 'We know it only after the next push'] } } : {}; res.push(null);
        s(10, `pop(): remove the pair [${P(v)}, ${P(low)}]. ${!st.length ? 'The stack is empty again.' : st[st.length - 1][1] === low ? `The pair below becomes the top. It holds the same minimum, ${P(low)}.` : `The pair below becomes the top. Its stored minimum, ${P(st[st.length - 1][1])}, was right all along.`}`, show('', 'hit'), [['size', st.length]], ask);
        last = 10;
      } else if (m === 'top') {
        const v = st[st.length - 1][0]; res.push(v); log.push(`top → ${P(v)}`);
        s(13, `top(): read the first part of the top pair. Return ${P(v)}.`, show('val', 'hit'), [['returned', P(v)]]);
        last = 13;
      } else {
        const low = st[st.length - 1][1]; res.push(low); log.push(`getMin → ${P(low)}`);
        const ask = { ask: { q: `getMin() with ${st.length} value${st.length === 1 ? '' : 's'} on the stack: ${st.map(e => P(e[0])).join(', ')}. What is returned?`, right: P(low), wrong: others(low, st.map(e => e[0])) } };
        s(16, `getMin(): read the second part of the top pair. Return ${P(low)}. No scan of the stack is needed.`, show('min', 'hit'), [['returned', P(low)]], ask);
        last = 16;
      }
    });
    s(last, log.length ? `All operations are done. Every one took O(1) time. Returned: ${log.join(', ')}.` : 'All operations are done. Every one took O(1) time. Nothing was returned.', show('', ''), [['size', st.length]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 649,
  full: {
    text: [
      'Senators of two parties, Radiant and Dire, vote in rounds. The string senate shows them in their order: "R" is a senator of Radiant and "D" is one of Dire.',
      ['In each round, the senators act one after the other, from the first to the last in the string.', 'On a turn, a senator removes one senator of the other party. It can be any one of them, before or after in the order.', 'A removed senator is out for the rest of the game and gets no more turns.', 'After the last senator, a new round starts with the senators who are left.'],
      'The game ends when all senators who are left belong to one party. This party wins. Every senator makes the best choice for their own party.',
      'Return the name of the party that wins. If there is only one party from the start, it wins at once.',
    ],
    input: [['senate', 'string', 'the senators in the order of their turns']],
    output: ['string', '"Radiant" or "Dire"'],
    limits: ['1 ≤ senate.length ≤ 10⁴', 'senate holds only the letters R and D.'],
    fits: d => /^[RD]{1,10000}$/.test(d.senate),
    notes: [
      'The first R removes the D after it. The next D removes the second R before that one can act. The last D removes the first R. Only Dire is left.',
      'R removes the first D. The second D is still there and removes R, so only Dire is left.',
      'The first D removes the first R. The second R removes the second D. The third R removes the first D. Only Radiant is left.',
    ],
  },
  ask: 'A string of R (Radiant) and D (Dire) gives the order in which senators act, round after round. On each turn, a senator removes one senator of the other party for good. Both play as well as they can. Which party remains?',
  signals: ['People act in a fixed order, round after round, and some drop out on the way.', 'After their turn, a person waits for the next round: the front of a line moves to the back.'],
  hints: ['A senator must remove one opponent. Which opponent is the most dangerous for their party right now?', 'It is the next opponent who would get a turn. Removing that senator saves someone in your own party as early as possible.', 'Keep one queue of positions per party. Compare the two fronts. The smaller position acts first, removes the other, and goes to the back with n added.'],
  idea: 'Every choice leaves the same number of opponents. But without the next one, each remaining turn of theirs comes at the same place or later. A later turn never helps them, so removing the next opponent is always best. So each step is a fight between the two fronts, and the smaller position wins. Adding n for the next round keeps both queues sorted by turn order.',
  steps: ['Put the position of each R in one queue and of each D in another.', 'While both queues have someone: take the front of each.', 'The smaller position acts first. Put it at the back of its own queue as position + n.', 'The larger position is removed and never comes back.', 'The party whose queue still has someone wins.'],
  key: 'Every senator removes the next opponent in line, because that one would act first.',
  recap: ['Make two queues: the places of the R senators and of the D senators.', 'Compare the two fronts: the smaller place acts first and removes the other one.', 'The winner goes to the back: with its place plus n, for the next round.', 'One queue is empty: the other party wins.'],
  cx: 'O(n) time: each fight removes one senator, so there are fewer than n fights. O(n) space: the queues start with n positions, and each fight adds only one more.',
  traps: ['Removing any opponent, such as the last one. The next one still acts early. In "RDRDD" Radiant wins, but not when each R removes the last D.', 'Putting the winner back with the same position. That senator would then seem to act before senators who still wait in this round.', 'Counting the letters and returning the larger party. Order matters: in "DDRRR" the two D senators act first and Dire wins.'],
  follow: 'They may ask for a version without positions. Walk the list in rounds and count for each party how many of its senators still have to go. If that count is above 0 for a senator\'s party, lower it, and this senator is out. Every other senator raises the count of the other party by one and stays for the next round. This is O(n) too.',
  fn: 'predictPartyVictory',
  code: [
    'function predictPartyVictory(senate) {',
    '  const n = senate.length, rad = [], dire = [];',
    "  for (let i = 0; i < n; i++) (senate[i] === 'R' ? rad : dire).push(i);",
    '  let r = 0, d = 0;                        // head index of each queue',
    '  while (r < rad.length && d < dire.length) {',
    '    const a = rad[r++], b = dire[d++];     // the next senator of each party',
    '    if (a < b) rad.push(a + n);            // the earlier one removes the other,',
    '    else dire.push(b + n);                 // then waits for the next round',
    '  }',
    "  return r < rad.length ? 'Radiant' : 'Dire';",
    '}',
  ],
  call: (f, d) => f(d.senate),
  presets: [{ senate: 'RDDRD' }, { senate: 'RDD' }, { senate: 'DRRDRR' }],
  gen: () => ({ senate: Array.from({ length: 1 + Math.floor(Math.random() * 8) }, () => pick(['R', 'D'])).join('') }),
  tests: [[{ senate: 'RD' }, 'Radiant'], [{ senate: 'RDD' }, 'Dire'], [{ senate: 'R' }, 'Radiant'], [{ senate: 'D' }, 'Dire'], [{ senate: 'RRDDD' }, 'Radiant'], [{ senate: 'DDRRR' }, 'Dire'], [{ senate: 'DRRDRR' }, 'Radiant']],
  // Slow and independent: try every possible ban at every turn (full game search), with no greedy rule.
  brute: d => {
    const str = d.senate, n = str.length;
    // alive: list of positions still in the game. at: the position whose turn it is. Returns the winning letter.
    const play = (alive, at) => {
      const me = str[at], foes = alive.filter(x => str[x] !== me);
      if (!foes.length) return me;
      let lost = null;
      for (const f of foes) {
        const left = alive.filter(x => x !== f);
        let nxt = left.find(x => x > at); if (nxt === undefined) nxt = left[0];
        const w = play(left, nxt);
        if (w === me) return me;
        lost = w;
      }
      return lost;
    };
    return play(Array.from({ length: n }, (_, i) => i), 0) === 'R' ? 'Radiant' : 'Dire';
  },
  run(d) {
    const str = d.senate, n = str.length, F = [], s = rec(F), rad = [], dire = [], gone = []; let r = 0, h = 0, asked = 0;
    const who = x => (x >= n ? `${x} (senator ${x % n}, ${Math.floor(x / n)} round${x >= 2 * n ? 's' : ''} later)` : `${x}`);
    const show = (a, b) => [
      A('senate', str.split(''), { cls: x => (gone[x] ? 'bad' : a >= 0 && x === a % n ? 'on' : b >= 0 && x === b % n ? 'r2' : ''), ptrs: a >= 0 ? [{ n: 'a', i: a % n, c: 'p1' }, { n: 'b', i: b % n, c: 'p2' }] : [] }),
      L('Radiant queue (turn positions)', rad.slice(r), 'queue'),
      L('Dire queue (turn positions)', dire.slice(h), 'queue'),
    ];
    const vars = () => [['r', r], ['d', h], ['n', n]];
    for (let i = 0; i < n; i++) (str[i] === 'R' ? rad : dire).push(i);
    s(3, `Each senator goes into the queue of their party with their position. Radiant: [${rad.join(', ')}]. Dire: [${dire.join(', ')}].`, show(-1, -1), [['n', n]]);
    s(4, 'r and d are the head indexes of the two queues. Taking from the front is then one step, with no shift.', show(-1, -1), vars());
    while (r < rad.length && h < dire.length) {
      const a = rad[r++], b = dire[h++];
      s(6, `Take the front of each queue: Radiant ${who(a)} and Dire ${who(b)}. ${asked ? 'Only one of them will go back into a queue.' : 'The smaller number gets its turn first.'}`, show(a, b), vars().concat([['a', a], ['b', b]]));
      const ask = asked && asked < 4 ? { ask: { q: `Radiant has turn position ${a}. Dire has turn position ${b}. Who removes whom?`, right: a < b ? 'Radiant removes Dire' : 'Dire removes Radiant', wrong: [a < b ? 'Dire removes Radiant' : 'Radiant removes Dire', 'Both go to the back'] } } : {};
      asked++;
      if (a < b) {
        rad.push(a + n); gone[b % n] = true;
        s(7, `${a} < ${b}: the Radiant senator acts first and removes Dire senator ${b % n}. The winner waits for the next round as ${a} + ${n} = ${a + n}.`, show(a, b), vars().concat([['a', a], ['b', b]]), ask);
      } else {
        dire.push(b + n); gone[a % n] = true;
        s(8, `${b} < ${a}: the Dire senator acts first and removes Radiant senator ${a % n}. The winner waits for the next round as ${b} + ${n} = ${b + n}.`, show(a, b), vars().concat([['a', a], ['b', b]]), ask);
      }
    }
    const res = r < rad.length ? 'Radiant' : 'Dire';
    s(10, `The ${res === 'Radiant' ? 'Dire' : 'Radiant'} queue is empty, so nobody can remove a ${res} senator any more. ${res} wins.`, show(-1, -1), vars(), { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 933,
  full: {
    text: [
      'Write a class that counts calls. Each call of ping has a time t in milliseconds.',
      'ping(t) first records the new call. Then it returns how many recorded calls have a time from t − 3000 to t. Both ends count: a call at exactly t − 3000 is in, and the new call at t is in too. So the result is at least 1.',
      'The times always grow: each t is bigger than the t of the call before.',
    ],
    methods: [['RecentCounter()', 'starts with no recorded calls'], ['ping(t)', 'records a call at time t and returns how many calls lie from t − 3000 to t']],
    limits: ['1 ≤ t ≤ 10⁹, and t is a whole number.', 'Each t is bigger than the one before.', 'At most 10⁴ calls of ping are made.'],
    fits: d => d.ops.length <= 10000 && d.ops.every(([m, t], i) => m === 'ping' && Number.isInteger(t) && t >= 1 && t <= 1e9 && (i === 0 || t > d.ops[i - 1][1])),
    notes: [
      'At 3001 the range starts at 1, so the call at 1 still counts: 3. At 3002 it starts at 2, so 100, 3001 and 3002 count: 3. At 7000 every older call is out of the range.',
      'At 3500 the range starts at 500, so all three calls count. At 3501 the call at 500 is out. At 5000 the range starts at 2000, so 2000, 3500, 3501 and 5000 count.',
      'More than 3000 milliseconds lie between two calls, so each time only the new call counts.',
    ],
  },
  ask: 'Build a counter with one method, ping(t). It records a call at time t in milliseconds and returns how many calls happened from t − 3000 to t, both ends included. Each t is larger than the one before.',
  signals: ['Events arrive in time order and only the recent ones count.', 'What stops counting is always the oldest event: first in, first out.'],
  hints: ['Times only grow. If a call is too old for this ping, can it count for a later ping?', 'It cannot. So an old call can be thrown away for good, and the oldest calls are always the first to go.', 'Keep the times in a queue. Add t at the back. Remove from the front while the front is smaller than t − 3000. The answer is the size of the queue.'],
  idea: 'Because times only grow, the window start t − 3000 only moves right. A call that falls out of the window never comes back, and calls fall out in the order they arrived. A queue holds exactly the calls inside the window, so its size is the answer.',
  steps: ['Keep an array of times and a head index for the front of the queue.', 'ping: push t at the back.', 'While the time at head is smaller than t − 3000, move head forward by one. The loop always stops, because t itself is in the queue.', 'Return the number of entries from head to the end.'],
  key: 'Calls leave in the order they came, so a queue holds the last 3000 milliseconds.',
  recap: ['New call: put its time at the back.', 'Remove old calls from the front: all that are more than 3000 before now.', 'Return the size of the queue: these are the recent calls.'],
  cx: 'O(1) time per ping on average: each call is added once, and head passes it at most once. O(n) space: after n pings all n times are still in the array, because head only steps over the old ones.',
  traps: ['Removing with "smaller or equal". A call exactly 3000 ms ago still counts.', 'Using if in place of while. Then at most one old call leaves per ping. In example 1 the ping at 7000 returns 3, not 1.', 'Returning the length of the whole array. The calls before head are too old, but they are still in it.', 'Counting with a loop over all calls on every ping. For 10,000 pings that is about 50 million checks.'],
  follow: 'They may ask for less memory. Take old times out for real, with shift or a ring buffer. At most 3001 calls fit in one window, because all times are different whole numbers. Another way: the times are sorted, so a binary search for t − 3000 finds the start in O(log n) per ping.',
  fn: 'RecentCounter',
  code: [
    'class RecentCounter {',
    '  constructor() {',
    '    this.times = [];      // every call, oldest first',
    '    this.head = 0;        // index of the oldest call that still counts',
    '  }',
    '  ping(t) {',
    '    this.times.push(t);',
    '    while (this.times[this.head] < t - 3000) this.head++;     // too old: leave',
    '    return this.times.length - this.head;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['ping', 1], ['ping', 100], ['ping', 3001], ['ping', 3002], ['ping', 7000]] },
    { init: [], ops: [['ping', 500], ['ping', 2000], ['ping', 3500], ['ping', 3501], ['ping', 5000]] },
    { init: [], ops: [['ping', 10], ['ping', 4000], ['ping', 8000]] },
  ],
  gen: () => { const ops = []; let t = 0; for (let k = 1 + Math.floor(Math.random() * 7); k > 0; k--) { const x = Math.random(); t += x < 0.3 ? 1 + Math.floor(Math.random() * 50) : x < 0.5 ? 3000 : x < 0.85 ? 500 + Math.floor(Math.random() * 1500) : 2500 + Math.floor(Math.random() * 2000); ops.push(['ping', t]); } return { init: [], ops }; },
  tests: [
    [{ init: [], ops: [['ping', 1], ['ping', 100], ['ping', 3001], ['ping', 3002]] }, [1, 2, 3, 3]],
    [{ init: [], ops: [['ping', 5]] }, [1]],
    [{ init: [], ops: [['ping', 1], ['ping', 3001], ['ping', 3002], ['ping', 9999]] }, [1, 2, 2, 1]],
    [{ init: [], ops: [] }, []],
  ],
  // Slow and independent: for every ping, look at all calls so far and count those inside the window.
  brute: d => d.ops.map(([, t], k) => d.ops.slice(0, k + 1).filter(([, u]) => u >= t - 3000 && u <= t).length),
  run(d) {
    const F = [], s = rec(F), times = [], res = []; let head = 0, last = 4;
    const show = (c, lowFrom) => [
      times.length ? A('times (grey = left the queue)', times, { cls: x => (x < head ? 'out' : x === times.length - 1 && c ? c : x === head && lowFrom ? 'r2' : 'sel'), ptrs: head < times.length ? [{ n: 'head', i: head, c: 'p1' }] : [] }) : L('times', [], 'queue'),
      L('returned', res),
    ];
    s(4, 'The queue of times is empty. head = 0 marks its front. Everything before head has left the queue.', show('', false), [['head', 0]]);
    d.ops.forEach(([, t], q) => {
      times.push(t);
      s(7, `ping(${t}): add ${t} at the back. Only calls from ${t} − 3000 = ${P(t - 3000)} to ${t} count now.`, show('on', true), [['t', t], ['t − 3000', P(t - 3000)], ['head', head]]);
      const h0 = head; let k = head; while (times[k] < t - 3000) k++;
      const ask = q > 1 && q < 5 ? { ask: { q: `The window starts at ${P(t - 3000)}. The queue from the front is ${times.slice(h0).join(', ')}. How many calls leave the front?`, right: String(k - h0), wrong: others(k - h0, [times.length - h0 - 1, 0, 1, 2]) } } : {};
      if (k === h0) s(8, `The front is ${times[head]}, and ${times[head]} is not smaller than ${P(t - 3000)}. Nothing leaves, so head stays ${head}.`, show('on', true), [['t', t], ['t − 3000', P(t - 3000)], ['head', head]], ask);
      while (times[head] < t - 3000) {
        const old = times[head]; head++;
        s(8, `The front is ${old}, and ${old} < ${t - 3000}. It is too old for this ping and for every later one. head moves to ${head}.`, show('on', true), [['t', t], ['t − 3000', P(t - 3000)], ['head', head]], head === h0 + 1 ? ask : {});
      }
      const ans = times.length - head; res.push(ans);
      s(9, `The queue runs from index ${head} to ${times.length - 1}: ${times.length} − ${head} = ${ans} call${ans === 1 ? '' : 's'} in the window. Return ${ans}.`, show('hit', false), [['t', t], ['head', head], ['returned', ans]]);
      last = 9;
    });
    s(last, res.length ? `All pings are done: [${res.join(', ')}]. Each time entered the queue once and left at most once.` : 'No ping was made, so nothing is returned.', show('', false), [['head', head]], { end: true });
    F.res = res; return F;
  },
});
})();
