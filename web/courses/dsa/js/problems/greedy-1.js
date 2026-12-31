// Greedy, part 1. Rules are in .claude/skills/dsa-course/SKILL.md.
// Check with: node tools/check.js --file js/problems/greedy-1.js
(() => {
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const copies = n => `${n} ${n === 1 ? 'copy' : 'copies'}`;

// Used by the fits tests: do the inputs keep the limits of the statement?
const ints = (q, lo, hi) => q.every(v => Number.isInteger(v) && v >= lo && v <= hi);

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 55, anim: 'jump',
  full: {
    text: [
      'You get an array of whole numbers, none of them negative. You stand on index 0 and move to the right by jumping.',
      'The value at your index is the longest jump you may take from there. A shorter jump is always allowed. From index i with the value 3 you may land on i + 1, i + 2 or i + 3. From a value of 0 you cannot jump at all.',
      'Return true if you can get to the last index in some way, and false if you cannot. If the array has only one value, you already stand on the last index.',
    ],
    input: [['nums', 'number[]', 'the longest jump allowed from each index']],
    output: ['boolean', 'true if the last index can be reached'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '0 ≤ nums[i] ≤ 10⁵'],
    fits: d => d.a.length >= 1 && d.a.length <= 1e4 && ints(d.a, 0, 1e5),
    notes: [
      'Jump 2 steps from index 0 to index 2. The value there is 3, and 3 steps lead to index 5, the last one.',
      'You can get to the indexes 1 and 2, but not further. Index 1 allows one step, to index 2, and the value at index 2 is 0.',
      'The first index is also the last one, so no jump is needed.',
    ],
  },
  ask: 'Each value of an array is the longest jump you may take from that index. You start at index 0. Say whether you can get to the last index.',
  signals: ['Each position gives a maximum step, and you may take any shorter step too.', 'They ask only "can you get there", not how.'],
  hints: ['If you can stand on index 5, can you also stand on every index before it?', 'Yes, because shorter jumps are allowed. So one number is enough: the furthest index you can get to so far.', 'Walk left to right. If i is beyond reach, return false. Otherwise raise reach to i + a[i] when that is larger.'],
  idea: 'Any shorter jump is allowed, so the indexes you can enter form one block from 0 to reach. When the loop comes to i, reach already covers the jumps from all earlier indexes. If i is still beyond reach, no jump lands on i or after it, so the end cannot be entered.',
  steps: ['Set reach = 0.', 'For each index i: if i > reach, return false.', 'Otherwise set reach to the larger of reach and i + a[i].', 'If the loop ends, return true.'],
  key: 'Remember the farthest index you can reach.',
  recap: ['Start with reach 0: walk from left to right.', 'Index is beyond reach: you cannot get here, so return false.', 'Update reach: the larger of reach and index plus jump length.', 'End of the array: return true.'],
  cx: 'O(n) time, because each index is looked at once. O(1) space: one number stands for all indexes you can enter.',
  traps: ['Following only the longest jump from each index. A shorter jump may land on a better index: in [2, 2, 0, 0] the way is 0 → 1 → 3.', 'Updating reach before checking i > reach. Then a stuck index still pushes reach forward.', 'Returning false at the first 0. A zero stops you only when reach ends exactly on it and it is not the last index. [2, 0, 1] is true.'],
  follow: 'They may ask for the DP version first: mark each index as good if it can get to a good index. That is O(n²). One number replaces the table, because the indexes you can enter have no gaps: every shorter jump is allowed too.',
});
DSA.problem({
  num: 134, anim: 'gas',
  full: {
    text: [
      'There are n gas stations on a round road, numbered from 0 to n − 1. At station i you can fill in gas[i] units. The drive from station i to the next one uses cost[i] units. After station n − 1 comes station 0 again.',
      'You choose one station as the start and begin there with an empty tank. At every station, the start too, you first take all its gas. Then you drive on. The tank has no size limit. You can drive to the next station when the gas in the tank is at least the cost; arriving with exactly 0 is fine.',
      'Return the number of a station from which you can drive once around the whole circle and come back to it. If no station works, return −1. It is promised that there is never more than one such station.',
    ],
    input: [['gas', 'number[]', 'the gas you get at each station'], ['cost', 'number[]', 'the gas needed from each station to the next one']],
    output: ['number', 'the number of the station to start from, or −1'],
    limits: ['1 ≤ n ≤ 10⁵, and both arrays have length n.', '0 ≤ gas[i], cost[i] ≤ 10⁴', 'If a station works, it is the only one.'],
    fits: d => { const n = d.g.length, works = d.g.filter((_, st) => { let t = 0; return d.g.every((_, k) => (t += d.g[(st + k) % n] - d.c[(st + k) % n]) >= 0); }); return n >= 1 && n <= 1e5 && d.c.length === n && ints(d.g.concat(d.c), 0, 1e4) && works.length <= 1; },
    notes: [
      'From station 3, the gas left after each drive is 4, 2, 3, 5, 4 and 1. It is never below 0. From every other station the tank gets too empty on the way. For example, from station 5 it holds 3 at station 2 after filling in, but that drive costs 4.',
      'All stations together give 3 + 1 + 2 = 6 units, but the circle costs 2 + 3 + 3 = 8. So no start can work.',
      'There is one station. It gives 4 units, and the drive around the circle back to it costs 4.',
    ],
  },
  ask: 'Gas stations stand on a circle. Station i gives gas[i] and the drive to the next station costs cost[i]. Find a station where you can start with an empty tank and drive the full circle. There is at most one. Return its number, or −1.',
  signals: ['A circular route with a gain and a cost at every stop.', 'Trying every start is O(n²), and they want one pass.'],
  hints: ['Look at one number per station: what you gain there minus what the next drive costs. What must the sum of all of them be?', 'Suppose you start at s and the tank first goes below zero at station i. Could a start between s and i do better?', 'Keep tank and total. When tank goes below zero at i, set start = i + 1 and tank = 0. Return start if total is not negative, otherwise −1.'],
  idea: 'Say a car starts at s and first fails at station i. It came to every station on the way with zero or more in the tank. A car that starts there has exactly zero, so it gets no further. All starts from s to i are ruled out together. Each ruled out part loses gas and is lowest at its end. So if the total is not negative, the last start gains enough to pay for all of them.',
  steps: ['Set total = 0, tank = 0 and start = 0.', 'At each station add gas[i] − cost[i] to both total and tank.', 'If tank is below zero, set start = i + 1 and tank = 0.', 'Return −1 if total is below zero, otherwise start.'],
  key: 'If the car fails between A and B, no station from A to B can be the start.',
  recap: ['Add gas minus cost: once for the whole circle, once for the current try.', 'Current tank is below 0: this start fails. Try the next station with an empty tank.', 'Whole sum is below 0: there is too little gas, so return −1.', 'Otherwise: return the last start.'],
  cx: 'O(n) time, because a failed start rules out a whole block and no station is driven twice. O(1) space: three numbers.',
  traps: ['Forgetting the total. Without it you return a start even when no start works.', 'Restarting at i instead of i + 1. Station i is where the tank failed, so it is ruled out too.', 'Resetting total together with tank. total must cover the whole circle.'],
  follow: 'Why is one pass enough without driving the wrap-around part? The part before start is made of ruled out stretches, and each is lowest at its end. So the lowest point of all is just before start. There the tank holds exactly total, which is 0 or more.',
});
DSA.problem({
  num: 455, anim: 'cookies',
  full: {
    text: [
      'You want to give cookies to some children. Each child has a greed number: the smallest cookie size that makes this child happy. Each cookie has a size.',
      'A child gets at most one cookie, and a cookie goes to at most one child. Cookies cannot be split or added together. A child is happy when the size of the cookie is at least the greed number of the child.',
      'You decide who gets which cookie; the order of the two lists does not matter. Return the largest number of children you can make happy. There can be no cookies at all.',
    ],
    input: [['greed', 'number[]', 'the smallest size that each child accepts'], ['cookies', 'number[]', 'the size of each cookie']],
    output: ['number', 'the largest possible number of happy children'],
    limits: ['1 ≤ greed.length ≤ 3 × 10⁴', '0 ≤ cookies.length ≤ 3 × 10⁴', '1 ≤ greed[i], cookies[j] ≤ 2³¹ − 1'],
    fits: d => d.g.length >= 1 && d.g.length <= 3e4 && d.s.length <= 3e4 && ints(d.g.concat(d.s), 1, 2 ** 31 - 1),
    notes: [
      'Greed 2 can get size 2, greed 3 can get size 4, and greed 5 can get size 6. No cookie is large enough for greed 7.',
      'The larger cookie has size 2, and the less greedy child wants at least 3. Nobody is happy.',
      'Greed 1 can get size 1 and greed 2 can get size 2. Both children are happy, and two cookies are left over.',
    ],
  },
  ask: 'Each child has a greed number and each cookie has a size. A child is happy with one cookie whose size is at least the greed number. Return the largest number of happy children.',
  signals: ['Two lists must be matched one to one, and a match needs "big enough".', 'Only the count of matches matters, not which pairs.'],
  hints: ['Which child is the easiest to make happy? Which cookie should that child get?', 'Give the least greedy child the smallest cookie that is big enough. A bigger cookie would be wasted there.', 'Sort both lists. Walk the cookies from small to large. Each time a cookie is big enough for the current child, move to the next child.'],
  idea: 'This rule is proved by swapping. Our choice: the least greedy child gets the smallest cookie that fits. Take any best answer without this pair. If another child holds that cookie, the two children swap: the cookie our child had is at least as big. If our child had none, one happy child replaces another. So the count never gets smaller, and the same holds for the children left.',
  steps: ['Sort the greed numbers and the cookie sizes.', 'Keep i, the next child to make happy.', 'For each cookie from small to large: if it is big enough for child i, add 1 to i.', 'Return i.'],
  key: 'Give the smallest cookie that is big enough to the child who wants the least.',
  recap: ['Sort the children and the cookies: from small to large.', 'Cookie is big enough for the current child: give it, and go to the next child.', 'Cookie is too small: throw it away. It is too small for all others too.', 'Return the number of happy children: one for each cookie given.'],
  cx: 'O(n log n + m log m) time for n children and m cookies: two sorts, then one walk over the cookies. O(1) extra space besides the sorts: only the index of the next child.',
  traps: ['Sorting numbers with sort() and no compare function. JavaScript then sorts them as text, so 10 comes before 9.', 'Sorting only the children. With greed [1, 2] and cookies [3, 1], the 3 goes to the first child, and the 1 is too small for the second. That makes 1 happy child, not 2.', 'Moving to the next child when the cookie is too small. The child stays; only the cookie is dropped.'],
  follow: 'The same answer comes from the other end: give the largest cookie to the greediest child it fits. Be ready to prove either one with a swap.',
});
DSA.problem({
  num: 135, anim: 'candy',
  full: {
    text: [
      'Children stand in a row, and ratings[i] is the rating of child i. You give out candies by two rules:',
      ['Every child gets at least 1 candy.', 'A child with a higher rating than a direct neighbour gets more candies than that neighbour. This holds for the left and for the right neighbour.'],
      'Two neighbours with the same rating have no rule between them, so one may get fewer candies than the other. Children who do not stand next to each other are never compared.',
      'Return the smallest total number of candies that follows both rules.',
    ],
    input: [['ratings', 'number[]', 'the rating of each child, in the order of the row']],
    output: ['number', 'the smallest total number of candies'],
    limits: ['1 ≤ ratings.length ≤ 2 × 10⁴', '0 ≤ ratings[i] ≤ 2 × 10⁴'],
    fits: d => d.r.length >= 1 && d.r.length <= 2e4 && ints(d.r, 0, 2e4),
    notes: [
      'Give 1, 2, 3, 1, 2, 1, which is 10 together. The two children with rating 5 are equal, so they may get 1 and 2. The last 5 needs 2, because it is above 1.',
      'Each child is rated higher than the next one, so the counts must fall: 4, 3, 2, 1. Together that is 10.',
      'All ratings are equal, so no child needs more than a neighbour. Everyone gets 1.',
    ],
  },
  ask: 'Children stand in a row, each with a rating. Every child gets at least one candy. A child with a higher rating than a neighbour must get more candies than that neighbour. Return the fewest candies needed.',
  signals: ['A rule that compares each item with both its left and its right neighbour.', 'They ask for the smallest total that obeys all the rules.'],
  hints: ['The rule has two halves: one about the left neighbour and one about the right. Can you solve one half alone?', 'Left to right, the left rule is easy: a higher rating than the child before means one more candy than that child.', 'Then go right to left. A child rated above its right neighbour needs one candy more than that neighbour. Keep the larger of this number and the old one, so the left rule stays true.'],
  idea: 'After the first pass, each count is the smallest that obeys the left rule. The second pass raises a count only when the right neighbour has a lower rating. The left rule asks nothing of that neighbour, so the raise is safe. Each child ends with the larger of its two needs, and with less a rule would break.',
  steps: ['Give every child 1 candy.', 'Left to right: if r[i] > r[i − 1], set c[i] = c[i − 1] + 1.', 'Right to left: if r[i] > r[i + 1], set c[i] to the larger of c[i] and c[i + 1] + 1.', 'Add up all the counts.'],
  key: 'Obey the left rule in one pass and the right rule in another. Each child keeps the larger need.',
  recap: ['Give every child 1 candy: this is the least allowed.', 'Walk left to right: better than the left neighbour gets one more than that neighbour.', 'Walk right to left: better than the right neighbour needs one more than that one. Keep the larger number.', 'Add everything up: that is the answer.'],
  cx: 'O(n) time: two passes and one sum. O(n) space, because the second pass needs the counts of the first one.',
  traps: ['Writing c[i] = c[i + 1] + 1 in the second pass without the max. That can lower a count and break the left rule.', 'Giving equal ratings equal candies. Equal neighbours have no rule between them, so the second child can drop back to 1.', 'Testing both neighbours in one loop from the left. The right neighbour does not have its final count yet, so [3, 2, 1] gives 5, not 6.'],
  follow: 'There is also a version with one pass and O(1) space. It stores no counts: it adds up the lengths of rising and falling runs, and the top child belongs to the longer run. The two-pass version is the expected answer.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 45,
  full: {
    text: [
      'You get an array of whole numbers, none of them negative. You stand on index 0 and move to the right by jumping.',
      'The value at your index is the longest jump you may take from there. A shorter jump is always allowed. From index i with the value 3 you may land on i + 1, i + 2 or i + 3.',
      'Return the smallest number of jumps that brings you to the last index. It is promised that the last index can be reached. If the array has only one value, you are already there and the answer is 0.',
    ],
    input: [['nums', 'number[]', 'the longest jump allowed from each index']],
    output: ['number', 'the fewest jumps from index 0 to the last index'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '0 ≤ nums[i] ≤ 1000', 'The last index can always be reached.'],
    fits: d => { let far = 0; return d.a.length >= 1 && d.a.length <= 1e4 && ints(d.a, 0, 1000) && d.a.every((v, i) => { const ok = i <= far; far = Math.max(far, i + v); return ok; }); },
    notes: [
      'Go from index 0 to 1, then 4 steps to index 5, then 1 step to index 6. Two jumps are not enough: after the first one you stand on index 1 or 2, and index 5 is the furthest from there.',
      'Go from index 0 to 1, then 3 steps to index 4. One jump is not enough, because index 0 allows at most 2 steps.',
      'You start on the last index, so you need no jump.',
    ],
  },
  ask: 'Each value of an array is the longest jump you may take from that index. You start at index 0, and the last index can always be reached. Return the fewest jumps needed to get there.',
  signals: ['Same setting as Jump Game, but the question is "fewest jumps".', 'Fewest steps usually means BFS. Here the levels are ranges of indexes, so no queue is needed.'],
  hints: ['With one jump from index 0 you can land on a whole range of indexes. Where can two jumps take you?', 'Two jumps cover everything up to the furthest landing of any index in the first range. So each jump count owns one range.', 'Walk the array and keep far, the furthest landing seen. When i gets to the end of the current range, count one jump and set end = far.'],
  idea: 'Shorter jumps are allowed, so the indexes you can enter with at most j jumps form one block from 0 to end. No jump from this block goes past far. So an index after end needs at least one more jump, and up to far one more is enough. A jump is counted only when it cannot be avoided.',
  steps: ['Set jumps = 0, end = 0 and far = 0.', 'For each index i before the last: set far to the larger of far and i + a[i].', 'If i equals end, the current range is used up: add 1 to jumps and set end = far.', 'Return jumps.'],
  key: 'One jump covers a range of indexes. The next jump covers everything reachable from that range.',
  recap: ['Walk through the current range: remember the farthest index you can reach.', 'End of the range: you must jump now, so count 1.', 'New range ends at the farthest index: go on. Do not count at the last index.'],
  cx: 'O(n) time, because each index is read once. O(1) space: two borders replace the queue of a BFS.',
  traps: ['Looping over the last index too. If a range ends exactly there, you count one jump that is never taken.', 'Always jumping to the furthest index. The best landing is the one that gives the largest next reach.', 'Counting a jump each time far grows. Count only when the current range is used up.'],
  follow: 'What if the end may be unreachable? At the end of a range, if far is still equal to i, you are stuck: return −1.',
  fn: 'jump',
  code: [
    'function jump(a) {',
    '  let jumps = 0, end = 0, far = 0;',
    '  for (let i = 0; i < a.length - 1; i++) {',
    '    far = Math.max(far, i + a[i]);     // best landing with one more jump',
    '    if (i === end) {                   // the current range is used up',
    '      jumps++;',
    '      end = far;',
    '    }',
    '  }',
    '  return jumps;',
    '}',
  ],
  call: (f, d) => f(d.a),
  presets: [{ a: [2, 4, 1, 1, 2, 1, 1] }, { a: [2, 3, 0, 1, 4] }, { a: [0] }],
  gen: () => { for (;;) { const n = 1 + Math.floor(Math.random() * 8), a = R(n, 0, 3); let reach = 0, ok = true; for (let i = 0; i < n; i++) { if (i > reach) { ok = false; break; } reach = Math.max(reach, i + a[i]); } if (ok) return { a }; } },
  tests: [[{ a: [2, 3, 1, 1, 4] }, 2], [{ a: [2, 3, 0, 1, 4] }, 2], [{ a: [0] }, 0], [{ a: [1, 1, 1, 1] }, 3], [{ a: [5, 1, 1, 1, 1] }, 1], [{ a: [1, 2] }, 1]],
  // Slow and independent: best[i] = fewest jumps to index i, trying every earlier index that can land on i.
  brute: d => { const a = d.a, best = a.map(() => Infinity); best[0] = 0; for (let i = 1; i < a.length; i++) for (let j = 0; j < i; j++) if (j + a[j] >= i) best[i] = Math.min(best[i], best[j] + 1); return best[a.length - 1]; },
  run(d) {
    const a = d.a, n = a.length, F = [], s = rec(F); let jumps = 0, end = 0, far = 0;
    const show = i => [A('a (longest jump from each index)', a, { cls: x => (x === i ? 'on' : x <= end ? 'sel' : x <= far ? 'r2' : ''), ptrs: (i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : []).concat([{ n: 'end', i: Math.min(end, n - 1), c: 'p2' }, { n: 'far', i: Math.min(far, n - 1), c: 'p3' }]) })];
    const vars = i => [['i', i], ['far', far], ['end', end], ['jumps', jumps]];
    s(2, 'With 0 jumps you stand on index 0 only. end marks the last index of the current range. far is the best landing with one more jump.', show(-1), [['far', far], ['end', end], ['jumps', jumps]]);
    for (let i = 0; i < n - 1; i++) {
      const old = far; far = Math.max(far, i + a[i]);
      s(4, `${a[i] === 0 ? 'Index ' + i + ' holds 0, so no jump starts here.' : 'From index ' + i + ' you can land on index ' + (i + a[i]) + ' at most.'} ${far > old ? 'That is further than ' + old + ', so far = ' + far + '.' : 'far stays ' + far + '.'}`, show(i), vars(i));
      const ask = { ask: { q: `i = ${i} and end = ${end}. Is the current range used up?`, right: i === end ? 'Yes: count one more jump' : 'No: keep reading this range', wrong: [i === end ? 'No: keep reading this range' : 'Yes: count one more jump'] } };
      if (i === end) {
        jumps++; end = far;
        s(7, `Index ${i} was the last one of its range. Going further costs one more jump, so jumps = ${jumps}. The new range ends at far = ${end}.`, show(i), vars(i), ask);
      } else s(5, `Index ${i} is before end = ${end}. More indexes of this range are left, so no jump is counted yet.`, show(i), vars(i), ask);
    }
    s(10, n < 2 ? 'There is one index only. You are already at the end, so the answer is 0.' : `The loop stops before the last index. The range of ${plural(jumps, 'jump')} covers it, so the answer is ${jumps}.`, show(-1), [['jumps', jumps]], { end: true });
    F.res = jumps; return F;
  },
});

DSA.problem({
  num: 1029,
  full: {
    text: [
      'A group of 2n people has to be split between two cities, A and B. costs[i] = [a, b] gives the price of the flight for person i: a for city A and b for city B.',
      'Every person flies to exactly one of the two cities. Exactly n people must go to A, and exactly n people must go to B.',
      'Return the lowest possible total price of all flights. Only the price is asked, not who flies where.',
    ],
    input: [['costs', 'number[][]', 'one pair [price for A, price for B] for each person']],
    output: ['number', 'the lowest total price'],
    limits: ['2 ≤ costs.length ≤ 100, and it is even.', '1 ≤ every price ≤ 1000'],
    fits: d => d.costs.length >= 2 && d.costs.length <= 100 && d.costs.length % 2 === 0 && d.costs.every(x => x.length === 2 && ints(x, 1, 1000)),
    notes: [
      'The second and third person fly to A for 3 + 8. The first and fourth fly to B for 2 + 3. That is 16. The third person pays more in A than in B, but two people must go there.',
      'The first, second and fourth person fly to A for 5 + 7 + 4 = 16. The others fly to B for 2 + 3 + 6 = 11. Together that is 27.',
      'The second person flies to A for 1 and the first to B for 3. The other way round costs 3 + 9 = 12.',
    ],
  },
  ask: 'An even number of people must fly to city A or city B. Each person has one cost for A and one for B. Send exactly half to each city and return the lowest total cost.',
  signals: ['Every item goes to one of two groups, and the groups must have equal size.', 'Each item has two prices, so only the difference between them decides.'],
  hints: ['Imagine you first send everyone to city B. What does it cost extra to move one person to A?', 'Moving a person changes the total by cost A minus cost B. You must move exactly half. Which half?', 'Sort the people by cost A minus cost B, smallest first. The first half flies to A and the rest fly to B.'],
  idea: 'This rule is proved by swapping. Suppose a best answer sends p to B and q to A, but p has the smaller A minus B. Swap their cities. The total changes by the difference of p minus the difference of q, which is not above zero. So sorting by that difference is never worse.',
  steps: ['Sort the people by cost A − cost B, smallest first.', 'Let n be half the number of people.', 'Add cost A for the first n people.', 'Add cost B for the others.'],
  key: 'Send those to A who save the most by going to A.',
  recap: ['Compute the difference: cost A minus cost B for each person.', 'Sort by it: the people who are cheapest for A come first.', 'First half goes to A, second half to B: add up the costs.'],
  cx: 'O(n log n) time: the 2n people are sorted, then one pass adds the costs. O(1) extra space besides the sort.',
  traps: ['Giving each person the cheaper city. That can send more than half to one city.', 'Sorting by cost A alone. A person cheap for A may be even cheaper for B.', 'Mixing up the sign of the difference, which sends the wrong half to A.'],
  follow: 'A DP also works: best[i][j] is the lowest cost for the first i people with j sent to A. It is O(n²); the greedy rule is faster and is the expected answer.',
  fn: 'twoCitySchedCost',
  code: [
    'function twoCitySchedCost(costs) {',
    '  costs.sort((p, q) => (p[0] - p[1]) - (q[0] - q[1]));   // cheapest move to A first',
    '  const n = costs.length / 2;',
    '  let total = 0;',
    '  for (let i = 0; i < costs.length; i++)',
    '    total += i < n ? costs[i][0] : costs[i][1];           // first half A, rest B',
    '  return total;',
    '}',
  ],
  call: (f, d) => f(d.costs),
  presets: [{ costs: [[6, 2], [3, 9], [8, 5], [10, 3]] }, { costs: [[5, 9], [7, 8], [6, 2], [4, 4], [9, 3], [8, 6]] }, { costs: [[3, 3], [1, 9]] }],
  gen: () => ({ costs: Array.from({ length: 2 * (1 + Math.floor(Math.random() * 4)) }, () => R(2, 1, 20)) }),
  tests: [[{ costs: [[10, 20], [30, 200], [400, 50], [30, 20]] }, 110], [{ costs: [[1, 2], [3, 1]] }, 2], [{ costs: [[5, 5], [5, 5]] }, 10], [{ costs: [[1, 9], [2, 9], [9, 1], [9, 2]] }, 6], [{ costs: [[1, 2], [1, 3]] }, 3]],
  // Slow and independent: try every way to choose which half flies to A.
  brute: d => { const c = d.costs, m = c.length; let best = Infinity; for (let mask = 0; mask < (1 << m); mask++) { let inA = 0, sum = 0; for (let i = 0; i < m; i++) { if (mask >> i & 1) { inA++; sum += c[i][0]; } else sum += c[i][1]; } if (inA * 2 === m) best = Math.min(best, sum); } return best; },
  run(d) {
    const c = d.costs.map((p, k) => ({ a: p[0], b: p[1], name: 'P' + (k + 1) })), F = [], s = rec(F), city = []; let total = 0;
    const show = cur => [G('people (cost A, cost B, A − B)', c.map((p, i) => [{ v: p.a, c: city[i] === 'A' ? 'hit' : city[i] === 'B' ? 'out' : i === cur ? 'on' : '' }, { v: p.b, c: city[i] === 'B' ? 'hit' : city[i] === 'A' ? 'out' : i === cur ? 'on' : '' }, { v: p.a - p.b, c: i === cur ? 'on' : 'pre' }]), { rh: c.map(p => p.name), ch: ['cost A', 'cost B', 'A − B'] }), L('sent to A', c.filter((p, i) => city[i] === 'A').map(p => p.name)), L('sent to B', c.filter((p, i) => city[i] === 'B').map(p => p.name))];
    c.sort((p, q) => (p.a - p.b) - (q.a - q.b));
    s(2, `Sorted by cost A − cost B, smallest first. ${c[0].name} is first with ${String(c[0].a - c[0].b).replace('-', '−')}. A person near the top is cheap for A compared with B.`, show(-1), []);
    const n = c.length / 2;
    s(4, `${c.length} people, so each city gets exactly ${n}. total starts at 0.`, show(-1), [['n', n], ['total', total]]);
    for (let i = 0; i < c.length; i++) {
      const toA = i < n, add = toA ? c[i].a : c[i].b;
      const ask = i === n - 1 || i === n ? { ask: { q: `Row ${i} is ${c[i].name}, and n = ${n}. Which city?`, right: toA ? `City A, pay ${c[i].a}` : `City B, pay ${c[i].b}`, wrong: [toA ? `City B, pay ${c[i].b}` : `City A, pay ${c[i].a}`] } } : {};
      total += add; city[i] = toA ? 'A' : 'B';
      s(6, `Row ${i} is ${toA ? 'in the first half' : 'in the second half'}, so ${c[i].name} flies to ${city[i]} and pays ${add}. total = ${total}.`, show(i), [['i', i], ['n', n], ['total', total]], ask);
    }
    s(7, `Half of the people are in each city. The lowest total cost is ${total}.`, show(-1), [['total', total]], { end: true });
    F.res = total; return F;
  },
});

DSA.problem({
  num: 846,
  full: {
    text: [
      'You hold some cards, and each card shows a whole number. The same number can be on several cards. You also get a group size.',
      'Put all cards into groups. Every group must hold exactly groupSize cards, and its numbers must follow each other with a step of 1, such as 3, 4, 5. So a group never holds the same number twice.',
      'The cards can be taken in any order, and every card must be used exactly once. Return true if this is possible, and false if it is not.',
    ],
    input: [['hand', 'number[]', 'the numbers on the cards, in any order'], ['groupSize', 'number', 'how many cards each group holds']],
    output: ['boolean', 'true if all cards can be put into such groups'],
    limits: ['1 ≤ groupSize ≤ hand.length ≤ 10⁴', '0 ≤ hand[i] ≤ 10⁹'],
    fits: d => d.hand.length <= 1e4 && ints(d.hand, 0, 1e9) && ints([d.k], 1, d.hand.length),
    notes: [
      'The nine cards make the groups 1, 2, 3 and 2, 3, 4 and 6, 7, 8.',
      'Six cards cannot be put into groups of four: two cards are always left over.',
      'Both cards with 1 need their own group 1, 2, 3. That takes two cards with 3, but there is only one.',
    ],
  },
  ask: 'You hold cards with numbers. Say whether all of them can be split into groups of exactly k cards, where each group holds k numbers in a row, such as 3, 4, 5.',
  signals: ['Every value must be used, in groups of consecutive numbers.', 'The smallest value left has only one possible role.'],
  hints: ['Look at the smallest card in your hand. Can it sit in the middle or at the end of a group?', 'It cannot, because no smaller card exists. So it must start a group, and that group needs the next k − 1 values.', 'Count every value and sort the distinct values. For each one that still has copies, take that many copies from it and from the next k − 1 values. Fail if one runs short.'],
  idea: 'The smallest value left has no smaller partner, so every copy of it must be the first card of a group. That choice is forced, not a guess. After removing those groups, the same reasoning applies to the new smallest value.',
  steps: ['If the number of cards cannot be divided by k, return false.', 'Count the copies of every value and sort the distinct values.', 'Take the values from small to large. need = the copies left of this value.', 'If need is 0, skip. Otherwise subtract need from this value and each of the next k − 1 values.', 'If any of them has fewer than need copies, return false. If all values pass, return true.'],
  key: 'The smallest card left must start a group. There is no other place for it.',
  recap: ['Cards cannot be shared into groups of k: return false.', 'Count each card: go through the values from small to large.', 'Smallest value with copies left: take that many from it and from the next k − 1 values.', 'One of them does not have enough: return false. All used up: return true.'],
  cx: 'O(n log n) time for n cards, because of the sort. Every subtraction uses up at least one card, so the loops add only O(n). O(n) space.',
  traps: ['Taking one card of each value when the smallest value has several copies. Every copy starts its own group. Otherwise [1, 1, 2, 2] with k = 2 returns false.', 'Subtracting one group at a time from a sorted array with splice. It works but costs O(n²).', 'Forgetting that a needed value may be absent from the map. Without "or 0" the test compares undefined with need, which is false. Then [1, 4] with k = 2 returns true.'],
  follow: 'The same problem appears as 1296, Divide Array in Sets of K Consecutive Numbers. A min-heap of values in place of the sorted keys gives the same O(n log n).',
  fn: 'isNStraightHand',
  code: [
    'function isNStraightHand(hand, k) {',
    '  if (hand.length % k !== 0) return false;',
    '  const count = new Map();',
    '  for (const c of hand) count.set(c, (count.get(c) || 0) + 1);',
    '  const keys = [...count.keys()].sort((a, b) => a - b);',
    '  for (const start of keys) {',
    '    const need = count.get(start);          // groups that must start here',
    '    if (need === 0) continue;',
    '    for (let c = start; c < start + k; c++) {',
    '      if ((count.get(c) || 0) < need) return false;',
    '      count.set(c, count.get(c) - need);',
    '    }',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.hand, d.k),
  presets: [{ hand: [1, 2, 3, 6, 2, 3, 4, 7, 8], k: 3 }, { hand: [1, 2, 3, 4, 5, 6], k: 4 }, { hand: [1, 1, 2, 2, 3, 4], k: 3 }],
  gen: () => { const k = 1 + Math.floor(Math.random() * 3), g = 1 + Math.floor(Math.random() * Math.min(3, Math.floor(9 / k))), hand = []; for (let x = 0; x < g; x++) { const st = 1 + Math.floor(Math.random() * 5); for (let c = 0; c < k; c++) hand.push(st + c); } const r = Math.random(); if (r < 0.3) hand[Math.floor(Math.random() * hand.length)] += pick([1, -1, 2]); else if (r < 0.4) hand.push(pick(hand)); for (let i = hand.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [hand[i], hand[j]] = [hand[j], hand[i]]; } return { hand, k }; },
  tests: [[{ hand: [1, 2, 3, 6, 2, 3, 4, 7, 8], k: 3 }, true], [{ hand: [1, 2, 3, 4, 5], k: 4 }, false], [{ hand: [5], k: 1 }, true], [{ hand: [1, 1, 2, 2, 3, 3], k: 3 }, true], [{ hand: [1, 2, 4, 5], k: 2 }, true], [{ hand: [1, 2, 3, 3, 4, 6], k: 3 }, false], [{ hand: [1, 1, 2, 2, 3, 4], k: 3 }, false], [{ hand: [0, 0], k: 2 }, false]],
  // Slow and independent: take any card and try every group that could hold it, with backtracking.
  brute: d => { const k = d.k; const go = left => { if (!left.length) return true; const x = left[0]; for (let st = x - k + 1; st <= x; st++) { const rest = left.slice(); let ok = true; for (let c = st; c < st + k && ok; c++) { const at = rest.indexOf(c); if (at < 0) ok = false; else rest.splice(at, 1); } if (ok && go(rest)) return true; } return false; }; return go(d.hand.slice()); },
  run(d) {
    const hand = d.hand, k = d.k, F = [], s = rec(F), count = new Map(), groups = [];
    let keys = [], sAt = -1, cAt = -1;
    const cells = () => [A('card values, sorted', keys, { cls: x => (x === cAt ? 'on' : x === sAt ? 'sel' : count.get(keys[x]) === 0 ? 'pre' : ''), ptrs: sAt >= 0 ? [{ n: 'start', i: sAt, c: 'p1' }] : [] }), A('copies left', keys.map(v => count.get(v)), { cls: x => (x === cAt ? 'on' : count.get(keys[x]) === 0 ? 'pre' : '') }), L('groups made', groups)];
    if (hand.length % k !== 0) {
      s(2, `${plural(hand.length, 'card')} cannot be split into groups of ${k}: ${hand.length} % ${k} is ${hand.length % k}. Return false.`, [A('hand', hand)], [['k', k]], { end: true });
      F.res = false; return F;
    }
    s(2, `${plural(hand.length, 'card')} and groups of ${k}: the count divides evenly, so ${plural(hand.length / k, 'group')} would be needed.`, [A('hand', hand)], [['k', k]]);
    for (const c of hand) count.set(c, (count.get(c) || 0) + 1);
    s(4, 'Count the copies of every value. From now on only the counts matter, not the order of the cards.', [A('hand', hand), L('count', [...count].map(([v, q]) => `${v}: ${q}`))], [['k', k]]);
    keys = [...count.keys()].sort((a, b) => a - b);
    s(5, `Sort the distinct values: ${keys.join(', ')}. The code goes through them from small to large.`, cells(), [['k', k]]);
    let asked = 0, inner = 0, res = true;
    outer: for (let x = 0; x < keys.length; x++) {
      const start = keys[x], need = count.get(start); sAt = x; cAt = x;
      if (need === 0) { s(8, `All copies of ${start} are used already, so no group starts here. Skip it.`, cells(), [['start', start], ['need', need]]); continue; }
      s(7, `${start} is the smallest value left and has ${copies(need)}. No smaller card exists, so each copy starts a group: need = ${need}.`, cells(), [['start', start], ['need', need]], asked++ < 2 ? { ask: { q: `${start} is the smallest value left and has ${copies(need)}. How many groups must start with ${start}?`, right: need === 1 ? 'One' : `${need}: one for each copy`, wrong: need === 1 ? ['None: the card can wait for a later group', 'None or one: that depends on the larger cards'] : ['1: one group takes all copies', 'None: the cards can wait for later groups'] } } : {});
      for (let c = start; c < start + k; c++) {
        const have = count.get(c) || 0; cAt = keys.indexOf(c);
        const ask = c !== start && (inner++ < 3 || have < need) ? { ask: { q: `${plural(need, 'group')} from ${start} ${need === 1 ? 'needs' : 'each need'} one card of value ${c}. Copies of ${c} left: ${have}. What happens?`, right: have < need ? 'Return false' : `Use ${need}, leave ${have - need}`, wrong: [have < need ? `Use ${have} and go on` : 'Return false'] } } : {};
        if (have < need) {
          s(10, `The groups from ${start} need ${copies(need)} of ${c}, but only ${have} ${have === 1 ? 'is' : 'are'} left. A card with value ${start} cannot be placed. Return false.`, cells(), [['start', start], ['need', need], ['c', c]], Object.assign({ end: true }, ask));
          res = false; break outer;
        }
        count.set(c, have - need);
        if (c === start + k - 1) for (let q = 0; q < need; q++) groups.push('[' + Array.from({ length: k }, (_, z) => start + z).join(', ') + ']');
        s(11, `Take ${need} of value ${c} for the ${need === 1 ? 'group' : 'groups'} starting at ${start}. Copies of ${c} left: ${have - need}.${c === start + k - 1 ? (need === 1 ? ' The group is complete.' : ' The ' + need + ' groups are complete.') : ''}`, cells(), [['start', start], ['need', need], ['c', c]], ask);
      }
    }
    if (res) { sAt = -1; cAt = -1; s(14, `Every value is used up in ${plural(groups.length, 'group')} of ${k}. Return true.`, cells(), [['k', k]], { end: true }); }
    F.res = res; return F;
  },
});

DSA.problem({
  num: 122,
  full: {
    text: [
      'You get the price of one share of a stock for each day. On any day you may buy, sell, or do nothing. You may also sell and buy again on the same day.',
      'You can hold at most one share at a time, so you must sell it before you buy the next one. You may trade as often as you like, and trading costs nothing extra.',
      'The profit of a trade is the selling price minus the buying price. Return the largest total profit you can make. If no trade earns money, do nothing and return 0.',
    ],
    input: [['prices', 'number[]', 'the price on each day, in the order of the days']],
    output: ['number', 'the largest total profit'],
    limits: ['1 ≤ prices.length ≤ 3 × 10⁴', '0 ≤ prices[i] ≤ 10⁴'],
    fits: d => d.prices.length >= 1 && d.prices.length <= 3e4 && ints(d.prices, 0, 1e4),
    notes: [
      'Buy at 2 and sell at 6, then buy at 1 and sell at 5. Each trade earns 4, so the total is 8.',
      'Buy on the first day at 1 and sell on the last day at 5. That earns 4.',
      'The price only falls, so every trade would lose money. Do nothing and return 0.',
    ],
  },
  ask: 'You get the price of a stock for each day. You may buy and sell as often as you like, but hold at most one share at a time. Return the largest total profit.',
  signals: ['Unlimited trades and no fee or waiting day.', 'A long climb equals the sum of its daily steps, so only yesterday’s price matters.'],
  hints: ['Buy at 1 and sell at 5, or buy at 1, sell at 3, buy at 3, sell at 5. Which gives more?', 'They give the same. So any trade can be cut into one-day steps, and you only want the steps that go up.', 'Walk the days once. Whenever today’s price is above yesterday’s, add the difference to the profit.'],
  idea: 'Any plan of trades is a set of days on which you hold the share. Its profit is the sum of the price changes over those days. The best set holds on every rising day and on no falling day, and that set is always allowed.',
  steps: ['Set profit = 0.', 'For each day from the second one: compare the price with the day before.', 'If it is higher, add the rise to profit.', 'Return profit.'],
  key: 'Take every rise from one day to the next.',
  recap: ['Compare each day with the day before: from left to right.', 'Price went up: add the difference to the profit.', 'Price went down: do nothing. The sum of all rises is the best profit.'],
  cx: 'O(n) time, because each day is compared once with the day before. O(1) space: only the profit is kept.',
  traps: ['Looking for one best trade only: the lowest price and the best sale after it. For [3, 5, 1, 8] that gives 7, but two trades earn 9.', 'Adding today’s price minus the lowest price so far on every rise. Parts of a climb are then counted twice: [1, 2, 3] gives 3, not 2.', 'Adding the falls too. Then only the last price minus the first is left: [5, 1, 4] gives −1, not 3.'],
  follow: 'With a fee per trade (714) or a rest day after selling (309), the daily steps stop working. Then keep two numbers per day: best profit while holding and while not holding. With a rest day, a purchase builds on the not-holding number from two days before.',
  fn: 'maxProfit',
  code: [
    'function maxProfit(prices) {',
    '  let profit = 0;',
    '  for (let i = 1; i < prices.length; i++) {',
    '    if (prices[i] > prices[i - 1])',
    '      profit += prices[i] - prices[i - 1];     // hold over every rise',
    '  }',
    '  return profit;',
    '}',
  ],
  call: (f, d) => f(d.prices),
  presets: [{ prices: [2, 3, 6, 1, 5, 4] }, { prices: [1, 2, 3, 4, 5] }, { prices: [7, 6, 4, 3, 1] }],
  gen: () => ({ prices: R(1 + Math.floor(Math.random() * 8), 1, 9) }),
  tests: [[{ prices: [7, 1, 5, 3, 6, 4] }, 7], [{ prices: [1, 2, 3, 4, 5] }, 4], [{ prices: [7, 6, 4, 3, 1] }, 0], [{ prices: [5] }, 0], [{ prices: [2, 2, 5] }, 3], [{ prices: [3, 3] }, 0], [{ prices: [1, 5, 2, 8] }, 10]],
  // Slow and independent: on every day try both "do nothing" and "buy or sell", and keep the best result.
  brute: d => { const p = d.prices; const go = (i, holding) => { if (i === p.length) return 0; const wait = go(i + 1, holding); const act = holding ? p[i] + go(i + 1, false) : go(i + 1, true) - p[i]; return Math.max(wait, act); }; return go(0, false); },
  run(d) {
    const p = d.prices, F = [], s = rec(F), rises = [], up = new Set(); let profit = 0;
    const colour = (i, taken) => x => (x === i ? 'on' : x === i - 1 && i < p.length ? 'sel' : taken.has(x) ? 'hit' : x < i ? 'pre' : '');   // the bars are drawn later: keep the rises of this moment
    const show = i => [B('prices', p, { cls: colour(i, new Set(up)), ptrs: i >= 0 && i < p.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('rises taken', rises)];
    s(2, 'profit starts at 0. The only fact to remember from the past is yesterday’s price.', show(-1), [['profit', profit]]);
    for (let i = 1; i < p.length; i++) {
      const rise = p[i] > p[i - 1];
      const ask = i <= 4 ? { ask: { q: `Day ${i}: price ${p[i]}. The day before: ${p[i - 1]}. What happens?`, right: rise ? `Add ${p[i] - p[i - 1]} to profit` : 'Nothing is added', wrong: rise ? ['Nothing is added', `Add ${p[i]} to profit`] : (p[i] === p[i - 1] ? [`Add ${p[i]} to profit`] : [`Add ${p[i - 1] - p[i]} to profit`, `Subtract ${p[i - 1] - p[i]} from profit`]) } } : {};
      if (rise) {
        profit += p[i] - p[i - 1]; up.add(i); rises.push(`${p[i - 1]} → ${p[i]} (+${p[i] - p[i - 1]})`);
        s(5, `${p[i]} is above ${p[i - 1]}. Holding from day ${i - 1} to day ${i} earns ${p[i] - p[i - 1]}. profit = ${profit}.`, show(i), [['i', i], ['profit', profit]], ask);
      } else s(4, `${p[i]} is not above ${p[i - 1]}. You would not hold the share over this day, so nothing is added.`, show(i), [['i', i], ['profit', profit]], ask);
    }
    s(7, profit ? `The rises add up to ${profit}. That is the largest total profit.` : 'The price never rose from one day to the next, so the answer is 0.', show(p.length), [['profit', profit]], { end: true });
    F.res = profit; return F;
  },
});
})();
