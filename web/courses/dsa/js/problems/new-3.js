// Problems added after the comparison with NeetCode 250: 706, 680, 658.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node web/courses/dsa/check.js --file new-3.js
(() => {
const P = v => (v < 0 ? '−' + -v : String(v));             // a number with a real minus sign
const PB = v => (v < 0 ? `(−${-v})` : String(v));           // the same, in brackets when it stands after an operator
const rnd = n => Math.floor(Math.random() * n);
const whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

DSA.problem({
  num: 706,
  full: {
    text: [
      'Write a class MyHashMap. It stores pairs of a key and a value, and it finds a value by its key. All keys and values are whole numbers.',
      'You must build the map yourself. Do not use a ready-made Map or Set, and do not use a plain object as a map. Arrays are allowed.',
      ['Each key is in the map at most once.', 'When a key is put again, its new value takes the place of the old one.', 'When a key is not in the map, get returns −1.', 'Removing a key that is not in the map changes nothing.', 'The value 0 is a normal value.'],
      'The map is empty at the start.',
    ],
    methods: [['MyHashMap()', 'makes an empty map'], ['put(key, value)', 'stores the pair, or changes the value when the key is there already; returns nothing'], ['get(key)', 'returns the value of key, or −1 when the key is not in the map'], ['remove(key)', 'takes the key and its value out, if the key is there; returns nothing']],
    limits: ['0 ≤ key, value ≤ 10⁶', 'At most 10⁴ calls of put, get and remove are made.'],
    fits: d => d.init.length === 0 && d.ops.length <= 1e4 && d.ops.every(([m, k, v]) => whole(k, 0, 1e6) && (m === 'put' ? whole(v, 0, 1e6) : (m === 'get' || m === 'remove') && v === undefined)),
    notes: [
      'The keys 5 and 1005 are different, so each has its own value. The second put with key 5 changes 10 to 30. After the remove, 1005 has no value, so get returns −1.',
      '42 has the value 0, and 0 is a real value. Key 1042 is not in the map, so removing it changes nothing. Key 7 was never stored.',
      'Only the pair of 1007 is removed. The keys 7 and 2007 keep their values 1 and 3.',
    ],
  },
  ask: 'Build a map from whole numbers to whole numbers without a ready-made map. It needs put, get and remove. A put with a known key changes its value, and get returns −1 for a missing key.',
  signals: ['The task is to build a map, not to use one.', 'The keys can be very large, but only few of them are stored.'],
  hints: ['You could keep all pairs in one long list. Which part of the work makes a search slow there?', 'Use many short lists instead of one long list. The key itself must tell you which list to look in.', 'Take the remainder key % 1000 as the number of the list, called a bucket. Different keys can share a bucket, so store the key with its value and compare keys inside.'],
  idea: 'The same key always gives the same remainder, so a key can stand in one bucket only. All other buckets can be left out of the search. Different keys can have the same remainder, so a bucket holds a list of pairs. The key in each pair says to whom the value belongs.',
  steps: ['Make 1,000 empty lists, called buckets.', 'For each call, work out the bucket number: key % 1000.', 'put: look for the key in this bucket. Change its value, or add a new pair.', 'get: look for the key in this bucket. Return its value, or −1.', 'remove: look for the key in this bucket. If it is there, take its pair out.'],
  key: 'The key itself tells you which short list to search. Inside that list, compare the keys.',
  recap: ['Work out the bucket: the remainder of the key is the number of its list.', 'Store key and value together: different keys can share a bucket.', 'Put looks first: a known key gets a new value, and only a new key gets a new pair.', 'Remove looks first too: a missing key must change nothing.'],
  cx: 'O(1) time per call on average: a call searches one bucket. With keys spread evenly it holds at most about 10 pairs, because the task allows only 10⁴ calls. In the worst case all n keys share a bucket, and a call takes O(n). O(n + buckets) space: every pair is stored once, plus the empty lists.',
  traps: ['Storing only the value. When 5 and 1005 share a bucket, nobody can tell whose value it is.', 'Adding a new pair in put without looking first. The bucket then has two pairs with this key, and get finds the old one.', 'Calling splice with −1 when the key is missing. In JavaScript, splice(−1, 1) takes out the last pair, which belongs to another key.', 'Testing whether the value is true instead of whether the pair exists. The value 0 counts as false, so get returns −1 for a stored key.'],
  follow: 'What if many more pairs come? With 1,000 fixed buckets the lists get longer and longer. A real map makes about twice as many buckets when it gets full, and gives every pair its new bucket. That one call is slow, but the average stays O(1). For text keys, a hash function first turns the text into a number.',
  fn: 'MyHashMap',
  code: [
    'class MyHashMap {',
    '  constructor() {',
    '    this.size = 1000;                        // the number of buckets',
    '    this.buckets = Array.from({ length: this.size }, () => []);',
    '  }',
    '  bucketOf(key) {',
    '    return this.buckets[key % this.size];    // the only list where this key can be',
    '  }',
    '  put(key, value) {',
    '    const bucket = this.bucketOf(key);',
    '    const pair = bucket.find(p => p[0] === key);',
    '    if (pair) pair[1] = value;               // a known key gets a new value',
    '    else bucket.push([key, value]);',
    '  }',
    '  get(key) {',
    '    const pair = this.bucketOf(key).find(p => p[0] === key);',
    '    return pair ? pair[1] : -1;',
    '  }',
    '  remove(key) {',
    '    const bucket = this.bucketOf(key);',
    '    const i = bucket.findIndex(p => p[0] === key);',
    '    if (i >= 0) bucket.splice(i, 1);         // i is -1 when the key is missing',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['put', 5, 10], ['put', 1005, 20], ['get', 5], ['get', 1005], ['put', 5, 30], ['get', 5], ['remove', 1005], ['get', 1005]] },
    { init: [], ops: [['put', 42, 0], ['get', 42], ['remove', 1042], ['get', 42], ['get', 7]] },
    { init: [], ops: [['put', 7, 1], ['put', 1007, 2], ['put', 2007, 3], ['remove', 1007], ['get', 2007], ['get', 1007], ['get', 7]] },
  ],
  gen: () => {
    const ops = [], keys = [5, 1005, 2005, 5, 1005, 42, 1042, 999];
    for (let n = 3 + rnd(8); n > 0; n--) { const x = Math.random(), k = pick(keys); ops.push(x < 0.45 ? ['put', k, rnd(10)] : x < 0.8 ? ['get', k] : ['remove', k]); }
    return { init: [], ops };
  },
  tests: [
    [{ init: [], ops: [['put', 5, 10], ['put', 1005, 20], ['get', 5], ['get', 1005], ['put', 5, 30], ['get', 5], ['remove', 1005], ['get', 1005]] }, [null, null, 10, 20, null, 30, null, -1]],
    [{ init: [], ops: [['get', 0]] }, [-1]],
    [{ init: [], ops: [['put', 42, 0], ['get', 42]] }, [null, 0]],
    [{ init: [], ops: [['put', 5, 10], ['remove', 1005], ['get', 5]] }, [null, null, 10]],
    [{ init: [], ops: [['put', 5, 10], ['remove', 5], ['get', 5]] }, [null, null, -1]],
    [{ init: [], ops: [['put', 1000000, 3], ['get', 1000000], ['get', 0]] }, [null, 3, -1]],
    [{ init: [], ops: [['put', 5, 1], ['put', 5, 2], ['get', 5]] }, [null, null, 2]],
    [{ init: [], ops: [['put', 5, 1], ['put', 5, 2], ['remove', 5], ['get', 5]] }, [null, null, null, -1]],
  ],
  // Independent: the map that JavaScript already has.
  brute: d => { const m = new Map(); return d.ops.map(([name, k, v]) => { if (name === 'put') { m.set(k, v); return null; } if (name === 'remove') { m.delete(k); return null; } return m.has(k) ? m.get(k) : -1; }); },
  run(d) {
    const F = [], s = rec(F), size = 1000, res = [], log = [], store = {}; let line = 4;
    const used = [...new Set(d.ops.map(o => o[1] % size))].sort((a, b) => a - b); used.forEach(b => { store[b] = []; });
    // Only the buckets that these calls use are drawn, one row for each.
    const show = (b = -1, at = -1, c = 'on') => {
      const w = Math.max(1, ...used.map(u => store[u].length));
      return [G('the buckets used here, with key: value (the other buckets stay empty)', used.map(u => Array.from({ length: w }, (_, i) => (i < store[u].length ? { v: `${store[u][i][0]}: ${store[u][i][1]}`, c: u !== b ? '' : i === at ? c : 'sel' } : { v: i ? '' : 'empty', c: 'none out' }))), { rh: used.map(u => 'bucket ' + u) }), L('returned', log)];
    };
    const inside = b => (store[b].length ? `It holds ${store[b].length === 1 ? 'the key' : 'the keys'} ${store[b].map(p => p[0]).join(', ')}.` : 'It is empty.');
    s(4, 'The map makes 1,000 empty buckets, numbered from 0 to 999. A bucket is a list of pairs.', show(), [['size', size]]);
    d.ops.forEach(([m, k, v]) => {
      const b = k % size, list = store[b], i = list.findIndex(p => p[0] === k), name = `${m}(${m === 'put' ? `${k}, ${v}` : k})`, vars = extra => [['key', k], ['bucket', b]].concat(extra);
      s(7, `${name}: ${k} % 1000 = ${b}, so only bucket ${b} matters. ${inside(b)}`, show(b), vars([['pairs in it', list.length]]));
      if (m === 'put') {
        const other = list.length && i < 0 ? list[0][0] : -1;
        if (i >= 0) {
          const old = list[i][1]; list[i][1] = v; line = 12;
          s(12, `Key ${k} is in the bucket already. ${old === v ? `It gets the same value ${v} again.` : `Its value changes from ${old} to ${v}.`} No second pair is added.`, show(b, i), vars([['value', v]]), { ask: { q: `Key ${k} is in bucket ${b} with the value ${old}. Now put(${k}, ${v}) runs. What changes?`, right: `The pair of ${k} gets the value ${v}`, wrong: [`A second pair with key ${k} is added`, 'Nothing, because the key is taken'] } });
        } else {
          list.push([k, v]); line = 13;
          s(13, other >= 0 ? `Key ${k} is not in bucket ${b}. The keys there are different ones, so they stay. The new pair ${k}: ${v} is added after them.` : `Key ${k} is not there. Add the pair ${k}: ${v} to bucket ${b}.`, show(b, list.length - 1), vars([['value', v]]),
            other >= 0 ? { ask: { q: `Bucket ${b} already holds key ${other}. Where does the pair with key ${k} go?`, right: `Into bucket ${b} as well`, wrong: [`Into bucket ${(b + 1) % size}, the next one`, `Into the place of key ${other}`] } } : {});
        }
        res.push(null);
      } else if (m === 'get') {
        const got = i < 0 ? -1 : list[i][1]; res.push(got); log.push(`get(${k}) → ${P(got)}`); line = 17;
        s(17, i < 0 ? `No pair in bucket ${b} has the key ${k}, and it cannot be in another bucket. Return −1.` : `The pair with key ${k} has the value ${got}. Return ${got}.${list.length > 1 ? ' The other keys in this bucket are not equal to it.' : ''}`, show(b, i, 'hit'), vars([['returned', P(got)]]),
          i < 0 && list.length ? { ask: { q: `get(${k}) searches bucket ${b}. The first pair there has the key ${list[0][0]} and the value ${list[0][1]}. What is returned?`, right: '−1', wrong: [`${list[0][1]}`, `${list[0][0] === list[0][1] ? k : list[0][0]}`] } } : {});
      } else {
        const ask = i < 0 && list.length ? { ask: { q: `remove(${k}) searches bucket ${b}. The first pair there has the key ${list[0][0]}. What is taken out?`, right: 'Nothing', wrong: [`The pair with key ${list[0][0]}`, 'All pairs of this bucket'] } } : {};
        if (i >= 0) list.splice(i, 1);
        res.push(null); line = 22;
        s(22, i < 0 ? `Key ${k} is not in bucket ${b}, so i is −1. Nothing is taken out.` : `The pair with key ${k} stands at place ${i} of the bucket. Take it out. ${list.length ? 'The other pairs stay.' : 'The bucket is empty again.'}`, show(b), vars([['i', P(i)]]), ask);
      }
    });
    s(line, log.length ? `All calls are done. Returned: ${log.join(', ')}. Each call looked into one bucket only.` : 'All calls are done. No get was called, so no value was returned.', show(), [['calls', d.ops.length]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 680,
  full: {
    text: [
      'You get a text s made of small letters. You may take out one letter, at any place, or leave the text as it is.',
      'Return true if you can get a palindrome this way, and false if you cannot. A palindrome is a text that reads the same from left to right and from right to left.',
      ['At most one letter may be taken out.', 'The other letters keep their order.', 'A text with one letter is a palindrome.'],
    ],
    input: [['s', 'string', 'the text, small letters only']],
    output: ['boolean', 'true if s is a palindrome after taking out at most one letter'],
    limits: ['1 ≤ s.length ≤ 10⁵', 's holds only the letters a to z.'],
    fits: d => d.s.length <= 1e5 && /^[a-z]+$/.test(d.s),
    notes: [
      'Take out the c at index 5. The text becomes "baccab", and it reads the same in both directions.',
      'The five results are "bcda", "acda", "abda", "abca" and "abcd". None of them is a palindrome.',
      '"level" is a palindrome already, so no letter has to go.',
    ],
  },
  ask: 'You get a text of small letters and may take out at most one of them. Say whether the text can become a palindrome, which reads the same in both directions.',
  signals: ['The question is about a palindrome, so letters are compared in pairs from both ends.', 'One mistake is allowed, but not two.'],
  hints: ['Compare the first letter with the last one, then the next two, and so on. What do you know when all these pairs are equal?', 'Stop at the first pair that is not equal. Which letters could you take out to repair this pair?', 'Only the left or the right letter of this pair can go. Try both. In each try, the rest between the pointers must be a palindrome without any other removal.'],
  idea: 'Up to the first difference, all pairs are equal. Taking out a letter between the two pointers does not help, because the two different letters still face each other. If a letter outside goes, the next letters move into the places before them. That fits only when all letters from there to the pointer are the same. Then the letter at the pointer can go instead, with the same result. So one of the two letters must go, and the rest must be a palindrome.',
  steps: ['Put one pointer at each end.', 'While the two letters are equal, move both pointers inwards.', 'At the first difference, check the rest without the left letter.', 'If this fails, check the rest without the right letter.', 'Return true if one of the two checks succeeds. If no difference comes, return true.'],
  key: 'At the first difference, only the left or the right letter can go. Try both, with no second removal.',
  recap: ['Walk inwards from both ends: equal pairs are finished.', 'Stop at the first difference: one of these two letters must go.', 'Try both: without the left letter, and without the right one.', 'Allow no second removal: the rest must be a palindrome as it is.'],
  cx: 'O(n) time: the first walk and the two checks each read a letter at most once. O(1) space: only pointers are kept, and no new text is built.',
  traps: ['Looking one letter ahead to decide which letter goes. In "baccacb" the next letter fits, but only the other choice works. Try both to the end.', 'Allowing another removal in the second walk. Then "abcda" gives true, although two letters would have to go.', 'Moving both pointers past the different pair. That takes out two letters, so "abcda" gives true as well.', 'Walking on when both checks have failed. The pair is then forgotten, and the code can return true at the end.'],
  follow: 'What if up to k letters may go? Trying both sides at each difference can take 2ᵏ walks. For a large k, use a table: find the longest palindrome that is left after removals, and compare the number of lost letters with k.',
  fn: 'validPalindrome',
  code: [
    'function validPalindrome(s) {',
    '  const same = (i, j) => {                // is the part from i to j a palindrome?',
    '    while (i < j) {',
    '      if (s[i] !== s[j]) return false;    // no second removal',
    '      i++;',
    '      j--;',
    '    }',
    '    return true;',
    '  };',
    '  let l = 0, r = s.length - 1;',
    '  while (l < r) {',
    '    if (s[l] !== s[r]) return same(l + 1, r) || same(l, r - 1);',
    '    l++;',
    '    r--;',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'baccacb' }, { s: 'abcda' }, { s: 'level' }],
  gen: () => {
    const abc = Math.random() < 0.5 ? 'ab' : 'abc', half = Array.from({ length: rnd(5) }, () => pick([...abc])), t = half.concat(Math.random() < 0.5 ? [pick([...abc])] : [], half.slice().reverse());
    for (let k = pick([0, 1, 1, 1, 2]); k > 0; k--) t.splice(rnd(t.length + 1), 0, pick([...abc]));
    return { s: t.join('') || 'a' };
  },
  tests: [
    [{ s: 'a' }, true], [{ s: 'ab' }, true], [{ s: 'aab' }, true], [{ s: 'abb' }, true], [{ s: 'aaba' }, true], [{ s: 'abc' }, false], [{ s: 'abca' }, true],
    [{ s: 'abcda' }, false], [{ s: 'level' }, true], [{ s: 'baccacb' }, true], [{ s: 'bcaccab' }, true], [{ s: 'abbcca' }, false],
  ],
  // Slow and independent: try the text itself and every text with one letter less.
  brute: d => { const ok = t => t === t.split('').reverse().join(''); return ok(d.s) || d.s.split('').some((_, i) => ok(d.s.slice(0, i) + d.s.slice(i + 1))); },
  run(d) {
    const t = d.s, F = [], s = rec(F); let l = 0, r = t.length - 1;
    // Grey: finished pairs. In a try, `gone` is the letter that is taken out, and i and j are the pointers.
    const show = (c = '', gone = -1, i = l, j = r, done = false) => [A('s', t.split(''), { cls: x => (x === gone ? 'bad' : x < l || x > r ? 'pre' : done ? 'hit' : x === i || x === j ? c : gone >= 0 && (x < i || x > j) ? 'pre' : ''), ptrs: gone < 0 ? [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] })];
    const vars = () => [['l', l], ['r', r]];
    s(10, `The text has ${many(t.length, 'letter')}. l starts at the first letter and r at the last one.`, show(), vars());
    const attempt = (from, to, gone, side) => {
      let i = from, j = to; const v = () => [['taken out', `${t[gone]} at ${gone}`], ['i', i], ['j', j]];
      while (i < j) {
        if (t[i] !== t[j]) { s(4, `Without the ${t[gone]} at index ${gone}: ${t[i]} at index ${i} and ${t[j]} at index ${j} are different. The removal is used up, so this try fails.`, show('r2', gone, i, j), v()); return false; }
        s(4, `Without the ${t[gone]} at index ${gone}: ${t[i]} at index ${i} and ${t[j]} at index ${j} are equal. Go on.`, show('on', gone, i, j), v());
        i++; j--;
      }
      const p = Math.min(from, to), q = Math.max(from, to);
      s(8, from === to ? `Without the ${side} letter, one letter is left between the finished pairs. One letter is always a palindrome.` : `Without the ${side} letter, all pairs from index ${p} to ${q} are equal. This part is a palindrome.`, [A('s', t.split(''), { cls: x => (x === gone ? 'bad' : x >= p && x <= q ? 'hit' : 'pre') })], [['taken out', `${t[gone]} at ${gone}`]]);
      return true;
    };
    while (l < r) {
      if (t[l] !== t[r]) {
        s(12, `${t[l]} at index ${l} and ${t[r]} at index ${r} are different. One of them must go. First try it without the ${t[l]} on the left.`, show('r2'), vars(), { ask: { q: `${t[l]} and ${t[r]} are different. What does the code do next?`, right: 'Try without the left one, then maybe without the right one', wrong: ['Take out both letters and walk on with the next pair', 'Return false, because the text is not a palindrome'] } });
        let ok = attempt(l + 1, r, l, 'left'); const first = ok;
        if (!ok) {
          s(12, `The left letter cannot be the one. Now try it without the ${t[r]} at index ${r}, and go back to the letters between the finished pairs.`, [A('s', t.split(''), { cls: x => (x === r ? 'bad' : x < l || x > r ? 'pre' : '') })], vars(), { ask: { q: `The try without the ${t[l]} on the left has failed. What do we know now?`, right: `The ${t[r]} on the right is the last chance`, wrong: ['The answer is false', 'Two letters have to go'] } });
          ok = attempt(l, r - 1, r, 'right');
        }
        s(12, ok ? `The try without the ${first ? t[l] + ' on the left' : t[r] + ' on the right'} works. Return true.` : 'Both tries have failed, and no other letter could repair this pair. Return false.', [A('s', t.split(''), { cls: x => (ok ? (x === (first ? l : r) ? 'bad' : 'hit') : x === l || x === r ? 'bad' : '') })], [['answer', String(ok)]], { end: true });
        F.res = ok; return F;
      }
      s(12, `${t[l]} at index ${l} and ${t[r]} at index ${r} are equal. This pair is fine.`, show('on'), vars());
      l++; r--;
      s(14, l < r ? `Move both pointers inwards: l = ${l}, r = ${r}.` : `Move both pointers inwards: l = ${l}, r = ${r}. No pair is left between them.`, [A('s', t.split(''), { cls: x => (x < l || x > r ? 'pre' : ''), ptrs: [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }] })], vars());
    }
    s(16, `${t.length === 1 ? 'There is only one letter, so there is no pair to compare.' : 'No pair was different.'} The text is a palindrome already. Return true.`, [A('s', t.split(''), { cls: () => 'hit' })], [['answer', 'true']], { end: true });
    F.res = true; return F;
  },
});

DSA.problem({
  num: 658,
  full: {
    text: [
      'You get a sorted array arr of whole numbers, a number k and a number x. Find the k values of arr that are closest to x.',
      ['The distance of a value is the difference between it and x, without a sign.', 'If two values have the same distance, the smaller value is chosen first.', 'x itself does not have to be in the array. It can also be smaller or larger than all values.', 'Equal values at different places count one by one.'],
      'Return the k values in rising order.',
    ],
    input: [['arr', 'number[]', 'the values, sorted from small to large; equal values are possible'], ['k', 'number', 'how many values to return'], ['x', 'number', 'the number to be close to']],
    output: ['number[]', 'the k closest values, from small to large'],
    limits: ['1 ≤ k ≤ arr.length ≤ 10⁴', '−10⁴ ≤ arr[i], x ≤ 10⁴', 'arr is sorted in rising order.'],
    fits: d => d.arr.length <= 1e4 && whole(d.k, 1, d.arr.length) && whole(d.x, -1e4, 1e4) && d.arr.every((v, i) => whole(v, -1e4, 1e4) && (!i || d.arr[i - 1] <= v)),
    notes: [
      '8 and 10 have the distance 1. For the third place, 6 and 12 both have the distance 3. The smaller one is chosen, so the 6 is in.',
      'The 5 has the distance 0. All three 2s have the distance 3, and one of them fills the second place.',
      'x is smaller than all values, so the first two values are the closest ones.',
    ],
  },
  ask: 'From a sorted array, return the k values that are closest to a number x, in rising order. If two values are equally far from x, the smaller one is chosen first.',
  signals: ['The array is sorted, and the answer is a group of values around a number.', 'You need k neighbours, so only the place where they start is unknown.'],
  hints: ['Mark the k closest values in a sorted array. Can there be a gap between the marked places?', 'The answer is one group of k neighbours, so you only have to find its start. Compare a group with the group one place further right: which values differ?', 'Search the start with halving. If the value after the group is closer to x than the first value of the group, the start is further right. Else it is here or further left.'],
  idea: 'The array is sorted, so the k closest values are neighbours. When a group moves one place right, one value leaves on the left and one enters on the right. When the group starts further right, neither value gets smaller. So x minus the leaving value never grows, and the entering value minus x never falls. "Moving helps" is therefore true up to some start and false after it.',
  steps: ['The first possible start is 0. The last one is arr.length − k, because k values must fit after it. Set lo and hi to these two places.', 'Take the middle start mid. If the group moves right, arr[mid] leaves and arr[mid + k] enters.', 'If x − arr[mid] is larger than arr[mid + k] − x, the start is further right: lo = mid + 1. Keep the minus signs.', 'Else keep mid as a possible start: hi = mid.', 'When lo and hi meet, return the k values from there.'],
  key: 'Search only the start of the group. Compare the value that would leave with the value that would enter.',
  recap: ['The answer is k neighbours: only the start is unknown.', 'Try the middle start: one value would leave on the left, one would enter on the right.', 'The entering value is closer: every start up to the middle is ruled out.', 'Equal distance or worse: keep the middle start, because the smaller value wins.', 'Keep the sign: when x is right of both values, the group must move right.'],
  cx: 'O(log(n − k) + k) time: each round halves the possible starts, and then k values are copied. O(1) extra space: only lo, hi and mid are kept, besides the answer.',
  traps: ['Comparing distances with Math.abs. When the leaving and the entering value are equal, this looks like a tie. But if x is larger than both, the group must move right.', 'Using >= in place of >. At equal distance the smaller value must stay, and >= throws it out.', 'Comparing with arr[mid + k − 1]. This is the last value of the group itself. The value that would enter stands at mid + k.', 'Returning the values in the order of their distance. The answer must be in rising order.'],
  follow: 'Another way: find the place of x with a binary search, then take the closer neighbour k times. That is O(log n + k) too, but it needs care at both ends of the array. If the array is not sorted, keep the k best values in a heap: O(n log k).',
  fn: 'findClosestElements',
  code: [
    'function findClosestElements(arr, k, x) {',
    '  let lo = 0, hi = arr.length - k;         // all possible starts of the group',
    '  while (lo < hi) {',
    '    const mid = (lo + hi) >> 1;            // arr[mid] would leave, arr[mid + k] would enter',
    '    if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;',
    '    else hi = mid;                         // this start is still possible',
    '  }',
    '  return arr.slice(lo, lo + k);',
    '}',
  ],
  call: (f, d) => f(d.arr, d.k, d.x),
  presets: [{ arr: [1, 3, 4, 6, 8, 10, 12, 15], k: 3, x: 9 }, { arr: [1, 2, 2, 2, 5], k: 2, x: 5 }, { arr: [4, 7, 9], k: 2, x: 1 }],
  gen: () => { const n = 1 + rnd(8), arr = R(n, -4, Math.random() < 0.5 ? 2 : 9).sort((a, b) => a - b); return { arr, k: 1 + rnd(n), x: rnd(18) - 6 }; },
  tests: [
    [{ arr: [1, 3, 4, 6, 8, 10, 12, 15], k: 3, x: 9 }, [6, 8, 10]], [{ arr: [1], k: 1, x: 5 }, [1]], [{ arr: [1, 3], k: 1, x: 2 }, [1]], [{ arr: [1, 5], k: 1, x: 2 }, [1]],
    [{ arr: [2, 2, 2, 5], k: 1, x: 5 }, [5]], [{ arr: [1, 2, 2, 2, 5], k: 2, x: 5 }, [2, 5]], [{ arr: [1, 4, 7, 9], k: 1, x: 4 }, [4]], [{ arr: [1, 2, 3], k: 1, x: 3 }, [3]],
    [{ arr: [1, 2, 3], k: 3, x: 9 }, [1, 2, 3]], [{ arr: [-5, -2, 0, 3], k: 2, x: -4 }, [-5, -2]], [{ arr: [4, 7, 9], k: 2, x: 1 }, [4, 7]],
  ],
  // Slow and independent: take the best remaining value k times.
  brute: d => { const left = d.arr.slice(), out = []; while (out.length < d.k) { let b = 0; for (let i = 1; i < left.length; i++) if (Math.abs(left[i] - d.x) < Math.abs(left[b] - d.x)) b = i; out.push(left.splice(b, 1)[0]); } return out.sort((a, b) => a - b); },
  run(d) {
    const { arr, k, x } = d, F = [], s = rec(F); let lo = 0, hi = arr.length - k, asked = 0;
    const show = mid => [A('arr (grey values cannot be in the answer any more)', arr.map(P), { cls: i => (i < lo || i > hi + k - 1 ? 'out' : mid === undefined ? '' : i === mid ? 'on' : i === mid + k ? 'r2' : i > mid && i < mid + k ? 'sel' : ''), ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid === undefined ? [] : [{ n: 'mid', i: mid, c: 'p3' }]) })];
    const vars = extra => [['x', P(x)], ['k', k], ['lo', lo], ['hi', hi]].concat(extra || []);
    s(2, `We look for a group of ${many(k, 'value')} close to ${P(x)}. ${hi ? `It can start at any index from 0 to ${hi}.` : 'It can only start at index 0.'}`, show(), vars());
    while (lo < hi) {
      const mid = (lo + hi) >> 1, a = arr[mid], b = arr[mid + k], left = x - a, right = b - x;
      s(4, `Try the start ${mid}: the group is ${arr.slice(mid, mid + k).map(P).join(', ')}. One place further right, ${P(a)} leaves and ${P(b)} enters.`, show(mid), vars([['mid', mid]]));
      const sums = `${P(x)} − ${PB(a)} = ${P(left)} and ${P(b)} − ${PB(x)} = ${P(right)}`, v = [['mid', mid], ['x − arr[mid]', P(left)], ['arr[mid + k] − x', P(right)]];
      const tie = left === right, go = left > right;
      const last = lo === mid, stay = last ? 'Only at mid' : 'At mid or further left';
      const right1 = go ? 'Further right than mid' : tie && left > 0 ? `${stay}, because ${P(a)} is smaller` : stay;
      const ask = asked < 3 ? { ask: { q: `x is ${P(x)}. Moving the group right would swap ${P(a)} for ${P(b)}. Where can the start still be?`, right: right1, wrong: go ? ['At mid or further left', 'Only at mid'] : ['Further right than mid', last ? 'Nowhere, the search has failed' : 'Further left than mid, never at mid'] } } : {}; asked++;
      if (go) { lo = mid + 1; s(5, `${sums}. ${P(left)} is more than ${P(right)}, so the group moves right. All starts up to ${mid} are out: lo = ${lo}.`, show(), vars(v), ask); }
      else { hi = mid; s(6, `${sums}. ${tie ? 'They are equal, so the group does not move right.' : `${P(left)} is less than ${P(right)}, so the group does not move right.`} ${last ? `Only the start ${mid} is left` : `The start is ${mid} or further left`}: hi = ${hi}.`, show(), vars(v), ask); }
    }
    const ans = arr.slice(lo, lo + k);
    s(8, `Only the start ${lo} is left. The answer is [${ans.map(P).join(', ')}].`, [A('arr', arr.map(P), { cls: i => (i >= lo && i < lo + k ? 'hit' : 'out') })], [['start', lo], ['k', k]], { end: true });
    F.res = ans; return F;
  },
});
})();
