// Problems added with the famous algorithms: 876 (fast and slow pointers) and 278 (find the boundary).
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-6.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// ---------- 876 ----------
// next[] for a list drawn in order: every node points at its right neighbour, the last at null.
const seq = n => Array.from({ length: n }, (_, i) => (i + 1 < n ? i + 1 : -1));

DSA.problem({
  num: 876,
  full: {
    text: [
      'You get head, the first node of a singly linked list. Find the middle node and return it.',
      ['With an odd number of nodes, the middle is the one node with equally many nodes on both sides.', 'With an even number of nodes, two nodes share the middle. Return the second of them.', 'Return the node itself, not its value and not its position.', 'Do not change the list.', 'You are not told how long the list is.'],
      'A node still leads to all nodes after it. So the examples show the answer as the list from the middle node to the end.',
    ],
    input: [['head', 'ListNode', 'the first node of the list; the examples show the values in order']],
    output: ['ListNode', 'the middle node; the examples show it with all nodes after it'],
    limits: ['1 ≤ number of nodes ≤ 100', '1 ≤ node value ≤ 100'],
    fits: d => d.head.length >= 1 && d.head.length <= 100 && d.head.every(v => Number.isInteger(v) && v >= 1 && v <= 100),
    notes: [
      'There are 7 nodes. Node 40 has three nodes before it and three after it, so it is the middle.',
      'There are 4 nodes, and 80 and 60 share the middle. The second of them is 60, so the answer starts there.',
      'There is only one node. Nothing stands before it or after it, so it is the middle.',
    ],
  },
  ask: 'Return the middle node of a linked list. If the number of nodes is even, there are two middle nodes: return the second one. The length is not given.',
  signals: ['You need the middle of a linked list, and nobody tells you the length.', 'You need a fixed part of the way, such as one half, before you know where the end is.'],
  hints: ['Suppose you count all nodes first. How many of them do you then have to walk over a second time?', 'Two people start together on the same road, and one walks twice as fast. Where is the slow one when the fast one arrives?', 'Start slow and fast on the head. In each round move slow one node and fast two nodes. Stop when fast has no two steps left. Then slow is on the middle.'],
  idea: 'fast makes two steps for each step of slow. So when slow is at index i, fast is at index 2i. With an odd length n, fast stops on the last node, index n − 1, and slow is at exactly half of it. With an even length, fast stops just behind the end, at place n. Half of that is n / 2, the second middle node.',
  steps: ['Set slow and fast to the head.', 'While fast and fast.next both exist, start a round.', 'In a round, move slow one node and fast two nodes.', 'After the loop, return slow.'],
  key: 'Two pointers start together, and one moves twice as fast. When the fast one is at the end, the slow one is in the middle.',
  recap: ['Start both pointers on the head: they must begin at the same place.', 'Move slow by one and fast by two: slow has always done half of the way.', 'Stop when fast is on the last node or behind it: odd and even lengths end differently.', 'Return slow: it is the middle, or the second of two.'],
  cx: 'O(n) time: fast walks over the list once, and slow over half of it. O(1) space: two pointers, however long the list is.',
  traps: [
    'Testing only fast.next in the loop. With an even length, fast becomes null, and reading null.next crashes. 1 → 2 is enough to see it.',
    'Testing only fast. With an odd length, fast stops on the last node. Its next is null, so fast.next.next crashes, even for a list with one node.',
    'Starting fast on head.next. Odd lengths still work, so the bug hides. With 1 → 2 → 3 → 4 the answer is node 2, the first middle and not the second.',
    'Returning slow.val. The task asks for the node. A plain number has no next, so the caller cannot walk on from the middle.',
  ],
  follow: 'What if you need the first of the two middle nodes? Let the loop run while fast.next and fast.next.next exist. For 1 → 2 → 3 → 4, slow then stops on 2. You want this when you cut a list into two halves, as in Sort List (148): slow is then the last node of the left half. To delete the middle (2095), stop one node before it.',
  fn: 'middleNode',
  code: [
    'function middleNode(head) {',
    '  let slow = head, fast = head;',
    '  while (fast && fast.next) {      // fast can take two more steps',
    '    slow = slow.next;              // one node',
    '    fast = fast.next.next;         // two nodes',
    '  }',
    '  return slow;                     // half of the way',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.head))),
  presets: [{ head: [20, 50, 90, 40, 70, 10, 60] }, { head: [30, 80, 60, 90] }, { head: [50] }],
  gen: () => ({ head: R(1 + rnd(9), 1, 20) }),
  tests: [[{ head: [5] }, [5]], [{ head: [1, 2] }, [2]], [{ head: [1, 2, 3] }, [2, 3]], [{ head: [1, 2, 3, 4] }, [3, 4]], [{ head: [4, 4, 4, 4, 4] }, [4, 4, 4]], [{ head: [1, 2, 3, 4, 5, 6] }, [4, 5, 6]]],
  // Slow and independent: take one node off each end until one or two are left.
  brute: d => { let i = 0, j = d.head.length - 1; while (j - i > 1) { i++; j--; } return d.head.slice(j); },
  run(d) {
    const vals = d.head, n = vals.length, nx = seq(n), F = [], s = rec(F); let slow = 0, fast = 0, rounds = 0;
    const at = i => (i >= n ? 'null' : `${vals[i]} (index ${i})`);
    const show = (cls = () => '') => [CH(`list of ${plural(n, 'node')}`, vals, nx, { cls, ptrs: [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }] })];
    const vars = () => [['slow', at(slow)], ['fast', at(fast)], ['rounds', rounds]];
    const GO = 'It starts a round: two more steps are there', LAST = 'It stops: fast is on the last node', NULL = 'It stops: fast is null';
    const test = right => ({ ask: { q: `${fast >= n ? 'fast is behind the end of the list' : `fast is at index ${fast}, and the list has ${plural(n, 'node')}`}. What does the loop do now?`, right, wrong: [GO, LAST, NULL].filter(x => x !== right) } });
    s(2, `Both pointers start on the head, node ${vals[0]}. We do not know the length, and we do not count.`, show(), vars());
    while (fast + 1 < n) {
      const ask = test(GO), from = fast; rounds++; slow++;
      s(4, `Round ${rounds}: fast and fast.next exist, so fast can take two steps. First slow moves one node, to ${vals[slow]} at index ${slow}.`, show(), vars(), ask);
      fast += 2;
      s(5, `fast moves two nodes, from index ${from} ${fast < n ? `to index ${fast}. That is twice the index of slow: 2 × ${slow} = ${fast}` : `over the last node to null. If we count on, that is place ${fast}, twice the index of slow`}.`, show(), vars());
    }
    s(3, fast < n ? `fast is on the last node, index ${fast}. fast.next is null, so ${rounds ? 'the loop stops' : 'the loop never starts'}.` : `fast is null, so the loop stops. It must test fast before it reads fast.next.`, show(), vars(), test(fast < n ? LAST : NULL));
    const node = i => `Node ${vals[i]} at index ${i}`, near = [slow - 1, slow + 1, slow - 2].filter(i => i >= 0 && i < n).slice(0, 2);
    s(7, `Return slow, node ${vals[slow]} at index ${slow}. ${n % 2 ? `It has ${plural(slow, 'node')} before it and ${plural(n - 1 - slow, 'node')} after it` : `The two middle nodes are at index ${slow - 1} and ${slow}, and this is the second one`}.`, show(i => (i === slow ? 'hit' : '')), vars(),
      Object.assign({ end: true }, near.length ? { ask: { q: 'The loop is over. Which node is returned?', right: node(slow), wrong: near.map(node) } } : {}));
    F.res = vals.slice(slow); return F;
  },
});

// ---------- 278 ----------
// Grey: before lo, surely good. Ring: from hi on, surely bad. A very long range is shown as chips.
const versions = (n, lo, hi, mid, done) => (n > 24
  ? L(`versions 1 to ${n}`, [`lo = ${lo}`].concat(mid === undefined ? [] : [`mid = ${mid}`], [`hi = ${hi}`]))
  : A(`versions 1 to ${n} (grey = surely good, ring = surely bad)`, Array.from({ length: n }, (_, i) => i + 1), {
    cls: i => (done && i + 1 === lo ? 'hit' : i + 1 < lo ? 'out' : i + 1 === mid ? 'on' : i + 1 >= hi ? 'r2' : ''),
    ptrs: [{ n: 'lo', i: lo - 1, c: 'p1' }, { n: 'hi', i: hi - 1, c: 'p2' }].concat(mid === undefined ? [] : [{ n: 'mid', i: mid - 1, c: 'p3' }]),
  }));

DSA.problem({
  num: 278,
  full: {
    text: [
      'A product has the versions 1 to n, built one after the other. One of them brought in a fault. Every later version is built on it, so it has the fault too.',
      ['All versions before the first bad one are good.', 'The first bad version and all versions after it are bad.', 'At least one version is bad, so version n is always bad.'],
      'You find out about a version by calling the ready-made function isBadVersion(version). It returns true for a bad version and false for a good one.',
      'Return the number of the first bad version. Each call is an expensive test, and n can be about two billion. So the number of calls must be O(log n).',
      'Here your function gets n and isBadVersion as its inputs. The examples also show bad, the hidden answer, but your code cannot see it.',
    ],
    input: [['n', 'number', 'the number of versions; the newest one has this number'], ['bad (hidden)', 'number', 'the first bad version. You only learn about it from isBadVersion(version)']],
    output: ['number', 'the first bad version'],
    limits: ['1 ≤ bad ≤ n ≤ 2³¹ − 1'],
    fits: d => [d.n, d.bad].every(Number.isInteger) && d.bad >= 1 && d.bad <= d.n && d.n <= 2 ** 31 - 1,
    notes: [
      'isBadVersion(4) is false and isBadVersion(5) is true. So the fault came in with version 5, and 6 and 7 have it too.',
      'isBadVersion(1) is true. No version comes before it, so it is the first bad one, and all eight are bad.',
      'Versions 1 to 4 are good. Only the newest version is bad, so it is also the first bad one.',
    ],
  },
  ask: 'In the versions 1 to n, all are bad from one version on, and all before it are good. A function tells you if one version is bad. Find the first bad version with few calls.',
  signals: ['The answers along the row go no, no, yes, yes, and you want the first yes.', 'One test is expensive, so you must count the calls.'],
  hints: ['You test one version in the middle, and it is good. What do you know about all versions before it?', 'A good version rules out itself and everything before it. A bad version rules out everything after it, but it can still be the first bad one.', 'Keep a range from lo to hi that holds the answer. Test the middle. If it is bad, set hi to the middle. If it is good, set lo one past it. Stop when they meet.'],
  idea: 'Two facts stay true all the time: every version before lo is good, and version hi is bad. At the start, nothing stands before 1, and the task promises that n is bad. A good mid moves lo just past it. A bad mid becomes hi. When lo and hi meet, this version is bad and all before it are good. So it is the first bad one.',
  steps: ['Set lo = 1 and hi = n. The first bad version is always in lo..hi.', 'While lo < hi, take mid, the middle rounded down, and call isBadVersion for it.', 'If mid is bad, set hi = mid. It can still be the first one.', 'If mid is good, set lo = mid + 1. The first bad version comes later.', 'When lo equals hi, return lo. No last call is needed.'],
  key: 'Test the middle: a bad one stays in the range, because it may be the first. A good one goes, with everything before it.',
  recap: ['Keep a range: from version 1 to version n.', 'Test the middle: one call settles half of the range.', 'It is bad: keep it and drop everything after it.', 'It is good: drop it and everything before it.', 'One version is left: it is the first bad one.'],
  cx: 'O(log n) time: each call halves the range, so two billion versions need at most 31 calls. O(1) space: only the two borders are kept.',
  traps: [
    'Returning mid as soon as it is bad. That finds some bad version, not the first. For n = 7 with 5 as the first bad version, it returns 6.',
    'Writing hi = mid − 1 for a bad mid. mid may be the first bad version, and now it is lost. For n = 3 with 2 as the first bad one, the result is 1.',
    'Using lo <= hi together with hi = mid. When both stand on the same bad version, hi = mid changes nothing. The loop never ends, even for n = 1.',
    'Writing (lo + hi) >> 1. The shift works on 32-bit numbers. When n and the first bad version are both 2 billion, mid turns negative and the loop never ends.',
    'Pasting this code into LeetCode unchanged. In JavaScript, the outer function there gets isBadVersion and must return a second function that gets n. Put this loop into the inner function.',
  ],
  follow: 'What if there may be no bad version at all? Start with hi = n + 1. This place stands for "none", and it is never tested, because mid is always below hi. If the result is n + 1, all versions are good. The tool git bisect works in this way: it finds the commit that brought in a bug by testing the middle commit again and again.',
  fn: 'firstBadVersion',
  code: [
    'function firstBadVersion(n, isBadVersion) {',
    '  let lo = 1, hi = n;                          // the answer is always in lo..hi',
    '  while (lo < hi) {',
    '    const mid = lo + Math.floor((hi - lo) / 2);',
    '    if (isBadVersion(mid)) hi = mid;           // bad: mid may be the first one',
    '    else lo = mid + 1;                         // good: the first bad one is later',
    '  }',
    '  return lo;',
    '}',
  ],
  call: (f, d) => f(d.n, version => version >= d.bad),
  presets: [{ n: 7, bad: 5 }, { n: 8, bad: 1 }, { n: 5, bad: 5 }],
  gen: () => { const n = 1 + rnd(16); return { n, bad: 1 + rnd(n) }; },
  tests: [[{ n: 1, bad: 1 }, 1], [{ n: 2, bad: 1 }, 1], [{ n: 2, bad: 2 }, 2], [{ n: 3, bad: 2 }, 2], [{ n: 10, bad: 7 }, 7], [{ n: 1000000, bad: 999999 }, 999999], [{ n: 2147483647, bad: 3 }, 3]],
  // Slow and independent: test 1, 2, 3, … until a version is bad.
  brute: d => { const isBad = version => version >= d.bad; let v = 1; while (!isBad(v)) v++; return v; },
  run(d) {
    const { n, bad } = d, F = [], s = rec(F), calls = []; let lo = 1, hi = n;
    const show = (mid, done) => [versions(n, lo, hi, mid, done), L('calls so far', calls)];
    const vars = mid => [['lo', lo], ['hi', hi]].concat(mid === undefined ? [] : [['mid', mid]], [['calls', calls.length]]);
    s(2, n === 1 ? 'There is only version 1. The task promises a bad version, so it must be this one.' : `The first bad version is somewhere from 1 to ${n}. Version ${n} is bad by the promise of the task, so hi can stand on it.`, show(), vars());
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2), isBad = mid >= bad;
      s(4, `${plural(hi - lo + 1, 'version')} are left, ${lo} to ${hi}. The middle, rounded down, is ${mid}. Test version ${mid} next.`, show(mid), vars(mid));
      const stay = `hi = ${mid}`, past = `lo = ${mid + 1}`;
      const ask = { ask: { q: `isBadVersion(${mid}) returns ${isBad}. What does the code do?`, right: isBad ? stay : past, wrong: isBad ? [`hi = ${mid - 1}`, past] : [`lo = ${mid}`, stay] } };
      calls.push(`${mid}: ${isBad ? 'bad' : 'good'}`);
      if (isBad) { hi = mid; s(5, `Version ${mid} is bad. All later versions are bad too, but ${mid} may be the first one. So it stays in the range: hi = ${mid}.`, show(), vars(), ask); }
      else { lo = mid + 1; s(6, `Version ${mid} is good, ${mid === 1 ? 'so it is not the answer' : 'and so are all versions before it'}. The first bad one comes later: lo = ${mid + 1}.`, show(), vars(), ask); }
    }
    s(8, `lo and hi meet at ${lo}. ${lo === 1 ? 'No version comes before it' : `Every version before ${lo} is good`}, and ${lo} is bad. So it is the first bad version, found with ${plural(calls.length, 'call')} for ${plural(n, 'version')}.`, show(undefined, true), [['answer', lo], ['calls', calls.length]], { end: true });
    F.res = lo; return F;
  },
});
})();
