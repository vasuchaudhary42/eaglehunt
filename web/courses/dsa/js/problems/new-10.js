// Three methods that no other page teaches: 382 (reservoir sampling), 698 (DP over sets), 218 (a sweep with a heap).
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-10.js
(() => {
const rnd = n => Math.floor(Math.random() * n);

// ---------- 382 ----------
const gcd = (a, b) => (b ? gcd(b, a % b) : a), part = (k, n) => (k === n ? 'always' : `${k / gcd(k, n)}/${n / gcd(k, n)}`);
// The exact share of each value: one n-th for each node that holds it.
const shares = vals => [...new Set(vals)].map(v => `${v}: ${part(vals.filter(x => x === v).length, vals.length)}`).join(', ');
const ROLL = [0.64, 0.38, 0.71, 0.55, 0.13, 0.42, 0.09, 0.86];   // the "random" numbers of the animation, one per node

DSA.problem({
  num: 382,
  full: {
    text: [
      'Write a class called Solution (the name that LeetCode uses). It gets head, the first node of a linked list of numbers. Each call of getRandom chooses one node by chance and returns its value.',
      ['Every node must have the same chance. In a list with 4 nodes, each node has the chance 1/4.', 'The chance belongs to the node, not to its value. A value that stands in two nodes comes up twice as often.', 'The list has at least one node, and it does not change between the calls.'],
      'A random result cannot be compared with one right answer. So this page calls getRandom 12,000 times and counts. The output of an example is the share of the calls that each value must get.',
      'Interviewers then make it harder. The list is too long to copy, and nobody tells you its length. Can you still choose fairly, with only a few variables?',
    ],
    methods: [['Solution(head)', 'creates the object for the list that starts at head'], ['getRandom()', 'returns the value of one node; each node has the same chance']],
    input: [['head', 'ListNode', 'the first node of the list']],
    output: ['number', 'the value of the chosen node; the examples show how often each value comes up'],
    limits: ['1 ≤ number of nodes ≤ 10⁴', '−10⁴ ≤ node value ≤ 10⁴', 'At most 10⁴ calls of getRandom are made.'],
    fits: d => d.head.length >= 1 && d.head.length <= 1e4 && d.head.every(x => Number.isInteger(x) && Math.abs(x) <= 1e4),
    notes: [
      'There are four nodes with four different values. Each node must be chosen in one quarter of the calls.',
      'There are three nodes, and each one has the chance 1/3. Two of them hold a 5, so the value 5 comes up in 2/3 of the calls.',
      'There is only one node, so every call returns 7.',
    ],
  },
  ask: 'A class gets a linked list. Each call of getRandom returns the value of one node, and every node must have the same chance. Can you do it without the length and without a copy?',
  signals: ['Choose one item fairly, but you do not know how many items there are.', 'Items can be read only once, or there are too many to store.'],
  hints: [
    'With an array, one random index is enough. Which two things does an array have that a linked list does not have?',
    'Walk along the list once and keep one node as the pick. The list could end after any node. What must be true about the pick after two nodes, and after three?',
    'When node number k arrives, let it take over with the chance 1/k. Then check what this does to the chance of the older nodes.',
  ],
  idea: 'After k nodes, each of them must be the pick with the chance 1/k. For the first node this is true. Node number k takes over with the chance 1/k, so it is right for the new node. An older node was the pick with the chance 1/(k − 1), and it stays with the chance (k − 1)/k. The product is 1/k again. So the choice is fair after every node, wherever the list ends.',
  steps: [
    'Store only head. Do not copy the list.',
    'For a call, start with no pick and seen = 0. Walk along the list.',
    'At each node, add 1 to seen.',
    'With the chance 1/seen, make this node the pick. The first node always takes over.',
    'At the end of the list, return the pick.',
  ],
  key: 'Keep one pick. Node number k takes it over with the chance one in k, and then all k nodes are equal.',
  recap: [
    'Walk once: count the nodes as you meet them.',
    'New node: let it take over with the chance one divided by the count.',
    'Old nodes: their chance shrinks by just the right part, so all stay equal.',
    'End of the list: the pick is fair, and nobody had to know the length.',
  ],
  cx: 'O(n) time for each call: the walk visits every node once. O(1) space: only the pick and a counter, however long the list is.',
  traps: [
    'Letting every node take over with the same chance, such as 1/2. The last node then gets half of all calls, because nobody comes after it.',
    'Returning at the first node that takes over. That is always the first node, because its chance is 1. The walk must go on to the end.',
    'Adding 1 to seen after the test. The first node tests 1/0 and the second one 1/1, so the second always takes over. The first node never comes back.',
    'In the version with an array: Math.round(Math.random() * (n − 1)) as the index. The first and the last value get only half the chance of the others. Use Math.floor(Math.random() * n).',
  ],
  follow: 'What if you may copy the list? Then an array is faster: one random index per call. For 10,000 nodes and 10,000 calls, the walk needs 100 million steps in total. What if you need m items? Keep the first m. Item number k then comes in with the chance m/k and replaces a random one of the m. With one item or with m, this is called reservoir sampling. It is used for logs and streams.',
  fn: 'Solution',
  code: [
    'class Solution {',
    '  constructor(head) {',
    '    this.head = head;                      // no copy, and the length is not known',
    '  }',
    '  getRandom() {',
    '    let pick = null, seen = 0;',
    '    for (let node = this.head; node; node = node.next) {',
    '      seen++;',
    '      if (Math.random() < 1 / seen) pick = node.val;   // this node takes over',
    '    }',
    '    return pick;',
    '  }',
    '}',
  ],
  // Counts what comes back in 12,000 calls. The random numbers are a fixed list, so a fair code passes every time and an unfair one never does.
  // A share within 0.02 of the right one is written as the right fraction. If any share is off, all are written in percent.
  call: (C, d) => {
    const real = Math.random, vals = d.head, n = vals.length, calls = 12000, times = new Map(); let seed = 382;
    Math.random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    try { const list = new C(DSA.ll.from(vals)); for (let i = 0; i < calls; i++) { const v = list.getRandom(); times.set(v, (times.get(v) || 0) + 1); } } finally { Math.random = real; }
    const got = v => (times.get(v) || 0) / calls, nodes = v => vals.filter(x => x === v).length, div = (a, b) => (b ? div(b, a % b) : a);
    const all = [...new Set(vals.concat([...times.keys()]))], fair = all.every(v => Math.abs(got(v) - nodes(v) / n) < 0.02 && nodes(v) > 0);
    return all.map(v => `${v}: ${!fair ? Math.round(100 * got(v)) + '%' : nodes(v) === n ? 'always' : nodes(v) / div(nodes(v), n) + '/' + n / div(nodes(v), n)}`).join(', ');
  },
  presets: [{ head: [10, 20, 30, 40] }, { head: [5, 5, 9] }, { head: [7] }],
  gen: () => ({ head: R(1 + rnd(6), 1, 9) }),
  tests: [
    [{ head: [7] }, '7: always'], [{ head: [1, 2] }, '1: 1/2, 2: 1/2'], [{ head: [5, 5, 9] }, '5: 2/3, 9: 1/3'], [{ head: [3, 3] }, '3: always'], [{ head: [10, 20, 30, 40] }, '10: 1/4, 20: 1/4, 30: 1/4, 40: 1/4'], [{ head: [1, 2, 1, 3, 1, 3] }, '1: 1/2, 2: 1/6, 3: 1/3'], [{ head: [-4, 0, 6, 8, 9] }, '-4: 1/5, 0: 1/5, 6: 1/5, 8: 1/5, 9: 1/5'],
  ],
  // Independent: no chance at all. Give every node one ticket and count the tickets of each value.
  brute: d => { const n = d.head.length, tickets = {}, order = []; d.head.forEach(v => { if (!tickets[v]) { tickets[v] = 0; order.push(v); } tickets[v]++; }); return order.map(v => { let a = tickets[v], b = n; if (a === b) return `${v}: always`; for (let p = 2; p <= a; p++) while (a % p === 0 && b % p === 0) { a /= p; b /= p; } return `${v}: ${a}/${b}`; }).join(', '); },
  run(d) {
    const v = d.head, n = v.length, F = [], s = rec(F), next = v.map((_, i) => (i + 1 < n ? i + 1 : -1)); let pick = -1, seen = 0;
    const show = (at, k) => [CH('the list (green = the pick)', v, next, { cls: i => (i === pick ? 'hit' : i === at ? 'on' : i < seen ? 'pre' : ''), ptrs: at >= 0 ? [{ n: 'node', i: at, c: 'p1' }] : [] }), G('chance to be the pick, for each node', [v.map((_, i) => ({ v: i < k ? (k === 1 ? '1' : `1/${k}`) : '–', c: i < k ? (i === at ? 'on' : 'sel') : '' }))], { rh: ['chance'], ch: v })];
    const vars = r => [['seen', seen], ['pick', pick < 0 ? 'null' : v[pick]]].concat(r === undefined ? [] : [['Math.random()', r]]), nth = k => `Node ${k + 1} (value ${v[k]})`;
    s(6, `We walk along the list and keep one pick. No node was seen yet. The code does not know how many will come.`, show(-1, 0), vars());
    for (let i = 0; i < n; i++) {
      seen++; const r = ROLL[i % ROLL.length], take = r < 1 / seen;
      s(8, `${nth(i)}: seen = ${seen}. ${seen === 1 ? 'If the list ended here, this node would be the only choice.' : `If the list ended here, each of the ${seen} nodes would need the chance 1/${seen}.`}`, show(i, i), vars());
      if (take) pick = i;
      s(9, seen === 1 ? `The random number ${r} is below 1/1. That is always so, and the first node becomes the pick.` : take ? `The random number is ${r}, and that is below 1/${seen}. So this node takes over: the pick is now node ${i + 1}, value ${v[i]}. ${seen === 2 ? 'Node 1 would have stayed with the chance 1/2.' : `The others had 1/${seen - 1} each and stay with ${seen - 1}/${seen}: that is 1/${seen}.`}` : `The random number is ${r}. That is not below 1/${seen}, so the pick stays ${v[pick]}. An older node stays with the chance ${seen - 1}/${seen}, and ${seen === 2 ? '1' : `1/${seen - 1}`} × ${seen - 1}/${seen} = 1/${seen}.`, show(i, seen), vars(r),
        seen > 1 ? { ask: { q: `Node ${seen} is here. With which chance must it take over the pick, so that all ${seen} nodes are equal?`, right: `1/${seen}`, wrong: [seen === 2 ? '1/4' : '1/2', seen === 2 ? 'always' : `1/${seen - 1 === 2 ? 4 : seen - 1}`] } } : {});
    }
    const res = shares(v);
    s(11, `The list is over: return the pick, ${v[pick]}. Another call gets other random numbers. ${n === 1 ? 'But with one node the result is always the same.' : `Over many calls, each of the ${n} nodes is returned in 1/${n} of them.`}`, show(-1, n), vars(), { end: true });
    F.res = res; return F;
  },
});

// ---------- 698 ----------
DSA.problem({
  num: 698,
  full: {
    text: [
      'You get a list nums of positive whole numbers and a number k. Can the numbers be divided into k groups that all have the same sum? Return true or false.',
      ['Every number belongs to exactly one group. No number is left out.', 'No group may be empty.', 'The numbers of a group do not have to be neighbours in the list.', 'Groups may have different sizes. Only their sums must be equal.', 'A value that stands in the list twice is two numbers, and each needs its place.'],
      'The list is short: it has at most 16 numbers. But trying every way to divide them is still too much work.',
    ],
    input: [['nums', 'number[]', 'the numbers, all positive'], ['k', 'number', 'how many groups to make']],
    output: ['boolean', 'true if k groups with equal sums are possible, else false'],
    limits: ['1 ≤ k ≤ nums.length ≤ 16', '1 ≤ nums[i] ≤ 10⁴'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 16 && d.k >= 1 && d.k <= d.nums.length && d.nums.every(x => Number.isInteger(x) && x >= 1 && x <= 1e4),
    notes: [
      'All numbers together are 10, so each of the 2 groups must have the sum 5. The groups 4 + 1 and 3 + 2 do that.',
      'All numbers together are 12, so each group needs 6. But every two numbers are more than 6 together, and no number is 6 itself. So it is not possible.',
      'All numbers together are 13. Two equal sums would be 6.5 each, but sums of whole numbers are whole.',
    ],
  },
  ask: 'Can a list of positive numbers be divided into k groups with equal sums? Every number must be used exactly once. The list has at most 16 numbers.',
  signals: ['n is at most about 16 to 20: a hint that you may look at every set of items.', 'Each item is used once, and the order in which you took them does not matter for the rest.'],
  hints: [
    'What must each group add up to? In some cases this number alone already says no.',
    'Fill the groups one after the other. Say you have used some numbers. Does the rest of the work depend on the order in which you took them?',
    'Write a set of used numbers as a number with n bits, 1 = used. For each set, store how much the open group holds. From a set, add each free number that still fits into the open group.',
  ],
  idea: 'Let target be the sum that each group must have. Fill one group at a time, and close it when it holds exactly target. Now take any set of used numbers. The closed groups hold target each, and the open one holds less. So the open group holds the remainder of the sum of the set divided by target. That is the same number in whatever order we took them. So one entry per set is enough, and we work on each set only once.',
  steps: [
    'target = the sum of all numbers divided by k. If it is not whole, return false.',
    'Name each set of numbers by a whole number, its mask: bit i is 1 when number i is used. Make a table with one entry per mask, all −1. The empty set gets 0.',
    'Go through the sets from 0 upwards. Skip a set with −1: no way leads to it.',
    'For each free number: if it fits into the open group, mark the set with this number added.',
    'Store the new sum of the open group there. When it is exactly target, store 0: a new group begins.',
    'Return true if the full set was reached. Its last group is closed, so its entry is 0.',
  ],
  key: 'The set of used numbers says it all: how much is in the open group does not depend on the order.',
  recap: [
    'Target: divide the sum of all by the number of groups, and stop if it is not whole.',
    'One entry for each set of used numbers: it says how much the open group holds.',
    'From each set we can reach: add every free number that still fits.',
    'A group is full: start the next one at zero.',
    'Answer: can we reach the set with all numbers?',
  ],
  cx: 'O(n · 2ⁿ) time: there are 2ⁿ sets, and for each one we try n numbers. That is about 1 million steps for n = 16. O(2ⁿ) space: one entry for each set.',
  traps: [
    'Filling each group with the largest numbers that fit. For [4, 3, 3, 2, 2, 2] and k = 2, that takes 4 + 3 and gets stuck at 7. But 4 + 2 + 2 and 3 + 3 + 2 works.',
    'Writing 1 << n - 1 for the full set. In JavaScript minus comes before the shift, so this is 1 << (n - 1). The brackets in (1 << n) - 1 are needed.',
    'Storing sum in place of sum % target. A full group then stays at target, no further number fits, and the next group never begins. So the answer is always false.',
    'Checking only the full sum and the largest number. For [3, 5, 4] and k = 2 both are fine: 12 is even and 5 is not above 6. The answer is still false.',
  ],
  follow: 'Is backtracking better? It is what most people write: put the numbers into groups, and take one back when you are stuck. With good rules it is very fast on most inputs. Sort from large to small, fill one group at a time, and do not try the same value twice for the same place. But there is no good promise for the worst input. The table always needs at most n · 2ⁿ steps, so it is safe for n = 16 and too large for n = 30.',
  fn: 'canPartitionKSubsets',
  code: [
    'function canPartitionKSubsets(nums, k) {',
    '  const n = nums.length, target = nums.reduce((a, b) => a + b, 0) / k;',
    '  if (!Number.isInteger(target)) return false;',
    '  const open = new Array(1 << n).fill(-1);     // open[mask]: sum of the open group',
    '  open[0] = 0;                                 // nothing is used; -1 = no way so far',
    '  for (let mask = 0; mask < 1 << n; mask++) {  // the bits of mask = the used numbers',
    '    if (open[mask] === -1) continue;',
    '    for (let i = 0; i < n; i++) {',
    '      if (mask >> i & 1) continue;             // number i is used already',
    '      const sum = open[mask] + nums[i];',
    '      if (sum > target) continue;              // it does not fit into this group',
    '      open[mask | 1 << i] = sum % target;      // a full group: the next starts at 0',
    '    }',
    '  }',
    '  return open[(1 << n) - 1] === 0;             // all numbers are used',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [4, 1, 3, 2], k: 2 }, { nums: [3, 5, 4], k: 2 }, { nums: [2, 6, 5], k: 2 }],
  // Half of the inputs are cut from k equal groups, so that "true" comes up often enough.
  gen: () => {
    if (Math.random() < 0.4) { const n = 1 + rnd(5); return { nums: R(n, 1, 5), k: 1 + rnd(n) }; }
    const k = 1 + rnd(3), t = 2 + rnd(6), nums = []; for (let g = 0; g < k; g++) { let left = t; while (left > 0) { const x = nums.length >= 4 ? left : 1 + rnd(left); nums.push(x); left -= x; } }
    if (Math.random() < 0.3) { nums[0] += 1; nums[nums.length - 1] = Math.max(1, nums[nums.length - 1] - 1); }
    return { nums: nums.sort(() => Math.random() - 0.5), k };
  },
  tests: [
    [{ nums: [5], k: 1 }, true], [{ nums: [2, 2], k: 2 }, true], [{ nums: [1, 3], k: 2 }, false], [{ nums: [4, 3, 3, 2, 2, 2], k: 2 }, true], [{ nums: [1, 1, 1, 5], k: 2 }, false], [{ nums: [3, 5, 4], k: 2 }, false], [{ nums: [2, 6, 5], k: 2 }, false], [{ nums: [6, 2, 5, 3, 4, 4], k: 3 }, true], [{ nums: [1, 2, 3, 4], k: 3 }, false], [{ nums: [2, 2, 2, 2, 3, 3], k: 2 }, true],
  ],
  // Slow and independent: give every number a group in all kⁿ ways, and look at the sums at the end.
  brute: d => { const { nums, k } = d, sums = Array(k).fill(0); const go = i => { if (i === nums.length) return sums.every(x => x === sums[0]); for (let g = 0; g < k; g++) { sums[g] += nums[i]; const ok = go(i + 1); sums[g] -= nums[i]; if (ok) return true; } return false; }; return go(0); },
  run(d) {
    const { nums, k } = d, n = nums.length, total = nums.reduce((a, b) => a + b, 0), target = total / k, F = [], s = rec(F), list = x => x.map(i => nums[i]).join(', ');
    if (!Number.isInteger(target)) {
      s(2, `All numbers together are ${total}. Each of the ${k} groups needs ${total} ÷ ${k} = ${+target.toFixed(2)}.`, [A('nums', nums)], [['total', total], ['target', +target.toFixed(2)]]);
      s(3, `${+target.toFixed(2)} is not a whole number, and a sum of whole numbers is always whole. So return false at once.`, [A('nums', nums)], [['target', +target.toFixed(2)]], { end: true }); F.res = false; return F;
    }
    const open = Array(1 << n).fill(-1), low = Math.min(2, n), of = set => nums.map((_, i) => i).filter(i => set >> i & 1); open[0] = 0;
    // The table: the first two numbers choose the column, all others the row.
    const twice = new Set(nums).size < n, name = set => (set ? of(set).map(i => (twice ? `${nums[i]} (at ${i})` : nums[i])).join(' + ') : 'none');
    const table = cls => G('open[mask]: rows and columns together name the set', Array.from({ length: 1 << (n - low) }, (_, r) => Array.from({ length: 1 << low }, (_, c) => { const m = (r << low) | c; return { v: open[m] < 0 ? '·' : open[m], c: cls(m) }; })), { rh: Array.from({ length: 1 << (n - low) }, (_, r) => name(r << low)), ch: Array.from({ length: 1 << low }, (_, c) => name(c)) });
    const show = (set, to = []) => [A('nums (violet = used, green = fits now)', nums, { cls: i => (set < 0 ? '' : set >> i & 1 ? 'sel' : to.includes(set | 1 << i) ? 'hit' : '') }), table(m => (m === set ? 'on' : to.includes(m) ? 'hit' : m < set && open[m] >= 0 ? 'pre' : ''))];
    const vars = set => [['mask', set.toString(2).padStart(n, '0')], ['open[mask]', open[set]], ['target', target]];
    s(2, `All numbers together are ${total}. Each of the ${k} group${k === 1 ? '' : 's'} needs ${total} ÷ ${k} = ${target}. That is whole, so we go on.`, [A('nums', nums)], [['total', total], ['target', target]]);
    s(5, `One cell for each set of used numbers: ${1 << n} cells. A dot stands for −1, "no way so far". The empty set gets 0: nothing is used, and the open group is empty.`, show(-1), [['cells', 1 << n], ['target', target]]);
    for (let set = 0; set < 1 << n; set++) {
      if (open[set] < 0) {
        const first = set; while (set + 1 < 1 << n && open[set + 1] < 0) set++;
        s(7, first === set ? `Used: ${list(of(set))}. This cell is still −1. In every order one of these numbers does not fit into the open group. Skip the set.` : `The cells of the next ${set - first + 1} sets are all −1. No order leads to them, so skip them.`, show(set), vars(set)); continue;
      }
      if (set === (1 << n) - 1) break;
      const free = nums.map((_, i) => i).filter(i => !(set >> i & 1)), fit = free.filter(i => open[set] + nums[i] <= target), to = fit.map(i => set | 1 << i); fit.forEach(i => { open[set | 1 << i] = (open[set] + nums[i]) % target; });
      const used = set ? `Used: ${list(of(set))}. The open group holds ${open[set]}.` : 'Nothing is used yet.', what = fit.map(i => `${nums[i]} fits${open[set] + nums[i] === target ? ' and closes the group: 0' : `: ${open[set] + nums[i]}`}`).join('. ');
      const say = x => (x.length ? x.length === free.length ? 'All of them' : `Only ${x.map(i => nums[i]).join(' and ')}` : 'None of them'), right = say(fit), wrong = [say(free), 'None of them', ...free.map(i => say([i]))].filter((x, i, a) => x !== right && a.indexOf(x) === i).slice(0, 2);
      s(fit.length ? 12 : 11, `${used} ${fit.length ? `${what}.${free.length > fit.length ? ' The rest is too large.' : ''}` : `Free: ${list(free)}. Each would make more than ${target}, so no step leads on from here.`}`, show(set, to), vars(set),
        set && free.length > 1 && wrong.length === 2 ? { ask: { q: `The open group holds ${open[set]}, and target is ${target}. Free numbers: ${list(free)}. Which of them fit?`, right, wrong } } : {});
    }
    const full = (1 << n) - 1, ok = open[full] === 0; F.res = ok;
    s(15, ok ? `The full set holds 0: all numbers are used, and the last group is closed. So ${k} group${k === 1 ? '' : 's'} with the sum ${target} ${k === 1 ? 'is' : 'are'} possible. Return true.` : `The full set is still −1. No order uses all the numbers without going over ${target}. Return false.`, [A('nums', nums), table(m => (m === full ? (ok ? 'hit' : 'bad') : open[m] >= 0 ? 'pre' : ''))], vars(full), { end: true });
    return F;
  },
});

// ---------- 218 ----------
DSA.problem({
  num: 218,
  full: {
    text: [
      'You see a city from far away, and each building looks like a rectangle on flat ground. You get a list of them. Each entry [left, right, height] says where a building begins, where it ends and how high it is. Return the outline of all buildings together, the skyline.',
      ['Above each place, the outline has the height of the tallest building there. Where no building stands, it is 0.', 'Write the outline as points [x, height]. A point stands at each x where the height changes. It holds the height that begins there.', 'Sort the points by x. Two points next to each other must have different heights.', 'A building covers the places from left up to right, but right itself is free again. So where the last building ends, the outline falls to 0, and that is the last point.'],
      'Buildings may overlap, touch, or hide each other completely. The list is sorted by left.',
    ],
    input: [['buildings', 'number[][]', 'one entry [left, right, height] per building, sorted by left']],
    output: ['number[][]', 'the points [x, height] where the outline changes, from left to right'],
    limits: ['1 ≤ buildings.length ≤ 10⁴', '0 ≤ left < right ≤ 2³¹ − 1', '1 ≤ height ≤ 2³¹ − 1'],
    fits: d => d.buildings.length >= 1 && d.buildings.length <= 1e4 && d.buildings.every(([l, r, h], i) => [l, r, h].every(Number.isInteger) && l >= 0 && l < r && r < 2 ** 31 && h >= 1 && h < 2 ** 31 && (i === 0 || d.buildings[i - 1][0] <= l)),
    notes: [
      'The outline rises to 4 at x = 1. The building of height 2 is hidden behind it. At x = 5 the tallest one ends, and the height falls to 3. From 8 to 10 there is no building, so the height is 0.',
      'Two buildings of the same height touch at x = 3. The height does not change there, so there is no point. The outline is one flat line from 0 to 6.',
      'All three begin at x = 2, and only the tallest one counts at first: height 5. When it ends at 4, the one with height 3 is seen, and from 6 on the one with height 1.',
    ],
  },
  ask: 'You get buildings as [left, right, height], sorted by left. Return the outline of all of them together: a point [x, height] at each x where the height of the tallest building changes.',
  signals: ['Many ranges overlap, and at each place only the largest value counts.', 'The answer can change only where a range begins or ends.'],
  hints: [
    'At which x can the outline change at all? Is it possible between two edges of buildings?',
    'Go through all edges from left to right. At each one you need the height of the tallest building that stands there now. Which structure always shows you the largest value?',
    'Keep the buildings in a heap, the tallest on top, together with their right end. A building that has ended below the top does no harm. Throw it away when it comes to the top.',
  ],
  idea: 'The set of buildings above a place changes only at a left or right edge. So it is enough to look at the edges. At each edge we need the tallest building that has begun and not ended. The heap holds all that have begun. An ended building below the top changes nothing, because we read only the top. When it comes to the top, its right end tells us that it is over, and we throw it away. So the top is always a building that still stands.',
  steps: [
    'Collect all left and right edges, and sort them.',
    'Go through the edges from left to right. At each x do these three things, in this order.',
    'Put every building that begins at x into the heap, with its height and its right end.',
    'While the top building ends at x or before, throw it away.',
    'Read the height of the top, or 0 if the heap is empty. If it differs from the last height, add the point [x, height].',
  ],
  key: 'Walk over the edges with the tallest building on top of a heap. Ended buildings leave only when they come to the top.',
  recap: [
    'Edges: the outline can change only where a building begins or ends.',
    'Begin: put the building into the heap, together with its end.',
    'Clean: while the top one has ended, throw it away.',
    'Read the top: it is the height now, or zero when nothing is left.',
    'Write a point: only when the height is not the same as before.',
  ],
  cx: 'O(n log n) time: we sort 2n edges, and each building goes into the heap once and comes out at most once. O(n) space: the edges, and up to n buildings in the heap.',
  traps: [
    'Removing one building from the heap whenever one ends. pop takes the tallest one, and that is often not the one that has ended.',
    'Cleaning with if in place of while. Under an ended building there can be another one that ended long ago. In example 1 this gives [8, 2] where it must be [8, 0].',
    'Cleaning with < in place of <=. A building that ends at x does not cover x any more. For [0, 3, 4] and [3, 6, 2], the drop to 2 at x = 3 is then missing.',
    'Writing a point before everything at this x is done. When one building ends where the next begins, you get two points with the same x.',
  ],
  follow: 'Another way works like merge sort. Cut the list of buildings into two halves, find the skyline of each half, and merge the two outlines from left to right. At each x take the larger of the two current heights. That is O(n log n) as well, and it needs no heap. A Java solution often uses a TreeMap that counts the heights. There an ended building is removed at once, in O(log n).',
  fn: 'getSkyline',
  code: [
    'function getSkyline(buildings) {',
    '  const edges = buildings.flatMap(([left, right]) => [left, right]);',
    '  edges.sort((a, b) => a - b);',
    '  const heap = new Heap((a, b) => b.height - a.height);   // the tallest on top',
    '  const out = [];',
    '  let next = 0, last = 0;                  // next building to begin, last height',
    '  for (const x of edges) {',
    '    while (next < buildings.length && buildings[next][0] === x) {',
    '      const [, right, height] = buildings[next++];',
    '      heap.push({ height, right });',
    '    }',
    '    while (heap.size && heap.peek().right <= x) heap.pop();   // it has ended',
    '    const height = heap.size ? heap.peek().height : 0;',
    '    if (height !== last) out.push([x, height]);',
    '    last = height;',
    '  }',
    '  return out;',
    '}',
  ],
  uses: ['Heap'],
  call: (f, d) => f(d.buildings),
  presets: [{ buildings: [[1, 5, 4], [2, 3, 2], [4, 8, 3], [10, 12, 5]] }, { buildings: [[0, 3, 4], [3, 6, 4]] }, { buildings: [[2, 6, 3], [2, 4, 5], [2, 9, 1]] }],
  gen: () => ({ buildings: Array.from({ length: 1 + rnd(5) }, () => { const l = rnd(10); return [l, l + 1 + rnd(Math.min(6, 12 - l)), 1 + rnd(5)]; }).sort((a, b) => a[0] - b[0]) }),
  tests: [
    [{ buildings: [[3, 7, 2]] }, [[3, 2], [7, 0]]], [{ buildings: [[0, 3, 4], [3, 6, 4]] }, [[0, 4], [6, 0]]], [{ buildings: [[0, 3, 4], [3, 6, 2]] }, [[0, 4], [3, 2], [6, 0]]], [{ buildings: [[0, 2, 3], [4, 5, 3]] }, [[0, 3], [2, 0], [4, 3], [5, 0]]],
    [{ buildings: [[1, 9, 1], [2, 8, 2], [3, 7, 3]] }, [[1, 1], [2, 2], [3, 3], [7, 2], [8, 1], [9, 0]]], [{ buildings: [[1, 4, 3], [1, 4, 3]] }, [[1, 3], [4, 0]]], [{ buildings: [[1, 5, 4], [2, 3, 2], [4, 8, 3]] }, [[1, 4], [5, 3], [8, 0]]], [{ buildings: [[0, 2147483647, 2147483647]] }, [[0, 2147483647], [2147483647, 0]]],
  ],
  // Slow and independent: at every place where something changes, look at all buildings.
  brute: d => { const out = []; let last = 0; for (const x of [...new Set(d.buildings.flatMap(b => [b[0], b[1]]))].sort((a, b) => a - b)) { const h = Math.max(0, ...d.buildings.filter(b => b[0] <= x && x < b[1]).map(b => b[2])); if (h !== last) out.push([x, h]); last = h; } return out; },
  run(d) {
    const bs = d.buildings, F = [], s = rec(F), edges = bs.flatMap(b => [b[0], b[1]]).sort((a, b) => a - b), end = edges[edges.length - 1], from = edges[0], out = []; let heap = [], next = 0, last = 0, now;   // heap: numbers of buildings, tallest first
    const lab = i => `height ${bs[i][2]}`, name = i => `[${bs[i].join(', ')}]`, points = () => out.map(p => `[${p.join(', ')}]`);
    const at = x => { let h = 0; for (const p of out) if (p[0] <= x) h = p[1]; return h; };
    const show = () => [TM('the buildings (green = top of the heap, violet = in the heap)', bs.map(([a, b], i) => ({ a, b, c: heap.includes(i) ? (now !== undefined && bs[i][1] <= now ? 'pre' : i === heap[0] ? 'hit' : 'sel') : '', lab: lab(i) })), from, end, now)].concat(
      heap.length ? G('heap, tallest first (grey = has ended)', [heap.map((i, p) => ({ v: bs[i][2], c: now !== undefined && bs[i][1] <= now ? 'out' : p ? '' : 'on' })), heap.map((i, p) => ({ v: bs[i][1], c: now !== undefined && bs[i][1] <= now ? 'out' : p ? '' : 'on' }))], { rh: ['height', 'ends at'] }) : L('heap', []),
      end <= 14 ? B('outline so far, from each x to the next (0 = not reached yet)', Array.from({ length: end + 1 }, (_, x) => (now === undefined || x > now ? 0 : at(x))), { cls: x => (x === now ? 'on' : 'sel') }) : [], L('points', points()));
    const vars = () => [['x', now === undefined ? '–' : now], ['next', next], ['last', last]];
    s(6, `${bs.length === 1 ? 'One building has' : `${bs.length} buildings have`} ${edges.length} edges. Sorted: ${edges.join(', ')}. The outline can change only there, so we go through these values of x.`, show(), vars());
    edges.forEach((x, e) => {
      if (e && edges[e - 1] === x) return;                // the second time at the same x changes nothing
      now = x; const news = [];
      while (next < bs.length && bs[next][0] === x) { news.push(next); let p = 0; while (p < heap.length && bs[heap[p]][2] >= bs[next][2]) p++; heap.splice(p, 0, next); next++; }
      if (news.length) { const t = heap[0], other = bs[t][1] > x && !news.includes(t); s(10, `x = ${x}: ${news.map(name).join(', ')} begin${news.length === 1 ? 's' : ''}. Put ${news.length === 1 ? 'it' : 'them'} into the heap. ${other ? `The top is still the building of height ${bs[t][2]}.` : ''}`.trim(), show(), vars()); }
      const over = bs.map((_, i) => i).filter(i => bs[i][1] === x), hidden = over.filter(i => heap.includes(i) && i !== heap[0] && bs[heap[0]][1] > x);
      const gone = []; const before = show(); while (heap.length && bs[heap[0]][1] <= x) gone.push(heap.shift());
      const height = heap.length ? bs[heap[0]][2] : 0, ends = i => (bs[i][1] === x ? 'ends here' : `ended at ${bs[i][1]} already`);
      if (gone.length) s(12, `x = ${x}: the top, height ${bs[gone[0]][2]}, ${ends(gone[0])}. Throw it away. ${gone.slice(1).map(i => `Now height ${bs[i][2]} is on top, but it ${ends(i)}. Throw it away too.`).join(' ')} ${heap.length ? `The new top has height ${height} and stands until ${bs[heap[0]][1]}.` : 'The heap is empty now.'}`.replace(/ +/g, ' ').slice(0, 260), show(), vars(),
        { ask: { q: `x = ${x}. The heap, tallest first, as height and end: ${gone.concat(heap).map(i => `${bs[i][2]} until ${bs[i][1]}`).join(', ')}. What is the height of the outline from here on?`, right: String(height), wrong: [...new Set([bs[gone[0]][2], ...gone.concat(heap).map(i => bs[i][2]), 0, height + 1])].filter(h => h !== height).slice(0, 2).map(String) } });
      else if (hidden.length) s(12, `x = ${x}: ${name(hidden[0])} ends, but the top of height ${bs[heap[0]][2]} stands until ${bs[heap[0]][1]}. We read only the top, so the ended one may stay inside for now.`, before, vars());
      const was = last; last = height;
      if (height !== was) { out.push([x, height]); s(14, `The height changes from ${was} to ${height}, so write the point [${x}, ${height}].`, show(), vars()); }
      else s(15, `At x = ${x} the height is ${height}, the same as before. The outline goes straight on, so there is no point.`, show(), vars());
    });
    now = undefined; heap = [];
    s(17, `All edges are done. The outline has ${out.length} points: ${points().join(', ')}.`.slice(0, 260), [TM('the buildings', bs.map(([a, b], i) => ({ a, b, c: '', lab: lab(i) })), from, end), ...(end <= 14 ? [B('the outline, from each x to the next', Array.from({ length: end + 1 }, (_, x) => at(x)), { cls: () => 'best' })] : []), L('points', points())], [['points', out.length]], { end: true });
    F.res = out; return F;
  },
});
})();
