// Prefix sums and difference arrays, part 2: prefix plus a map, remainders, range updates, left and right products.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/prefix-2.js
(() => {
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['None of these']; };
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const people = n => (n === 1 ? '1 person' : `${n} people`);

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 560, anim: 'subk',
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. Count the subarrays whose values add up to exactly k.',
      ['A subarray is one unbroken piece of the array with at least one value.', 'Two pieces are different when they start or end at a different index, even if they hold the same values. Each one counts.', 'Pieces may overlap.', 'The values and k may be negative or zero.'],
    ],
    input: [['nums', 'number[]', 'the values; they may be negative or zero'], ['k', 'number', 'the sum a piece must have']],
    output: ['number', 'how many subarrays have the sum k'],
    limits: ['1 ≤ nums.length ≤ 2 × 10⁴', '−1000 ≤ nums[i] ≤ 1000', '−10⁷ ≤ k ≤ 10⁷'],
    fits: d => d.a.length >= 1 && d.a.length <= 2e4 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1000) && Number.isInteger(d.k) && Math.abs(d.k) <= 1e7,
    notes: [
      'Three pieces have the sum 3: the piece 2, −2, 3, the single value 3, and the piece −2, 3, 1, 1.',
      'The first two values make 2, and so do the last two. They look the same but start at different indexes, so both count.',
      'Three pieces have the sum 0: the piece 1, −1, the piece 1, −1, 0, and the single value 0.',
    ],
  },
  ask: 'Count the continuous pieces of an array whose values add up to exactly k. The values can be negative or zero.',
  signals: ['Count subarrays with an exact sum.', 'Negative values are allowed, so a sliding window does not work.'],
  hints: ['The sum of a piece is one running total minus an earlier running total. Which two totals?', 'A piece that ends here has sum k when some earlier running total equals the current total minus k.', 'Keep a map from each running total to how often it appeared. At each value, add the count stored for total − k, then store the total.'],
  idea: 'Let p be the running total. A piece from after position j up to position i sums to p at i minus p at j. So each earlier total equal to p − k gives one valid piece ending here. The map counts them in one step.',
  steps: ['Start a map with total 0 seen once. That is the empty start of the array.', 'Add the next value to the running total p.', 'Add to count the number of times p − k was seen before.', 'Record p in the map.', 'After the last value, return count.'],
  key: 'A piece has sum k when an earlier running total was exactly k smaller.',
  recap: ['Keep a running total: from the start of the array.', 'Store in a map how often each total appeared: total 0 starts with one.', 'Look up total minus k: add how many times it appeared.', 'Then store the current total: always look first, store second.'],
  cx: 'O(n) time: one lookup and one store per value. O(n) space: the map may hold a different total for every position.',
  traps: ['Leaving out the starting entry 0 → 1. Then pieces that start at index 0 are never counted.', 'Recording p before the lookup. With k = 0 the piece would then match itself, and the count is too high.', 'Trying a sliding window. With negative values, a longer piece can have a smaller sum.'],
  follow: 'For the longest piece with sum k, store the first index of each total, not a count. Start that map with total 0 at index −1.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 974,
  full: {
    text: [
      'You get an array of whole numbers called nums and a positive number k. Count the subarrays whose sum can be divided by k without a remainder.',
      ['A subarray is one unbroken piece of the array with at least one value.', 'Two pieces are different when they start or end at a different index.', 'The values may be negative, and so may a sum. With k = 5, the sums −5, 0, 5 and 10 are all fine.', 'The sum 0 always counts, because 0 can be divided by every k.'],
    ],
    input: [['nums', 'number[]', 'the values; they may be negative or zero'], ['k', 'number', 'the number that must divide the sum']],
    output: ['number', 'how many subarrays have a sum that k divides'],
    limits: ['1 ≤ nums.length ≤ 3 × 10⁴', '−10⁴ ≤ nums[i] ≤ 10⁴', '1 ≤ k ≤ 10⁴'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 3e4 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4) && Number.isInteger(d.k) && d.k >= 1 && d.k <= 1e4,
    notes: [
      'Seven pieces work: the whole array with sum 5, [5], [5, 0], [5, 0, −2, −3], [0], [0, −2, −3] and [−2, −3]. Their sums are 5, 0 or −5.',
      'Seven pieces work: [3], [3, 1, 2], [3, 1, 2, −6], [1, 2], [1, 2, −6], [2, −6, 4] and [−6].',
      'The only piece has the sum 5, and 5 cannot be divided by 9 without a remainder.',
    ],
  },
  ask: 'Count the continuous, non-empty pieces of an array whose sum can be divided by k with nothing left over. Values can be negative.',
  signals: ['Count subarrays where the sum is a multiple of k.', 'Only the remainder of a sum matters, not the sum itself.'],
  hints: ['The sum of a piece is one running total minus an earlier one. When is such a difference a multiple of k?', 'Two running totals with the same remainder after division by k differ by a multiple of k.', 'Keep a count for each remainder from 0 to k − 1. At each value, update the remainder, add its count to the answer, then raise that count.'],
  idea: 'Replace each running total by its remainder modulo k. The sum of a piece is one total minus an earlier one. Equal remainders cancel in this subtraction, and different ones leave a rest. So k divides the sum exactly when both totals have the same remainder. So each earlier equal remainder gives one valid piece that ends here.',
  steps: ['Make an array count of size k, all zero. Set count[0] = 1 for the empty start.', 'For each value, add it to the remainder and bring the result back into 0 to k − 1.', 'Add count[rem] to the answer.', 'Add 1 to count[rem].', 'Return the answer.'],
  key: 'Two running totals with the same remainder have a piece between them that k divides.',
  recap: ['Keep the running total as a remainder of k: make a negative remainder positive by adding k.', 'Count how often each remainder appeared: remainder 0 starts with one.', 'Add the count of the current remainder: each earlier one gives a good piece.', 'Then raise that count: always look first, store second.'],
  cx: 'O(n + k) time: one step per value, and k counters to set up. O(k) space for those counters.',
  traps: ['In JavaScript, −2 % 5 is −2, not 3. Without adding k and taking % k again, the code reads count[−2]. That is undefined, and the answer becomes NaN.', 'Forgetting count[0] = 1. Pieces that start at index 0 are then missed.', 'Raising count[rem] before adding it to the answer. That counts an empty piece each time.'],
  follow: 'Continuous Subarray Sum (523) asks only if one such piece of length 2 or more exists. Store the first index of each remainder and check the distance.',
  fn: 'subarraysDivByK',
  code: [
    'function subarraysDivByK(nums, k) {',
    '  const count = new Array(k).fill(0);   // count[r]: prefixes with remainder r',
    '  count[0] = 1;                         // the empty prefix has sum 0',
    '  let rem = 0, ans = 0;',
    '  for (const x of nums) {',
    '    rem = ((rem + x) % k + k) % k;      // keep it between 0 and k - 1',
    '    ans += count[rem];                  // pair with every earlier equal remainder',
    '    count[rem]++;',
    '  }',
    '  return ans;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [4, 5, 0, -2, -3, 1], k: 5 }, { nums: [3, 1, 2, -6, 4], k: 3 }, { nums: [5], k: 9 }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), -4, 6), k: 2 + Math.floor(Math.random() * 4) }),
  tests: [[{ nums: [4, 5, 0, -2, -3, 1], k: 5 }, 7], [{ nums: [5], k: 9 }, 0], [{ nums: [1, 2, 3], k: 1 }, 6], [{ nums: [-1, 2, 9], k: 2 }, 2], [{ nums: [0], k: 4 }, 1], [{ nums: [-5, 5, -5], k: 5 }, 6], [{ nums: [-1, -1, 2], k: 3 }, 1]],
  brute: d => { let c = 0; for (let i = 0; i < d.nums.length; i++) { let sum = 0; for (let j = i; j < d.nums.length; j++) { sum += d.nums[j]; if (Number.isInteger(sum / d.k)) c++; } } return c; },
  run(d) {
    const a = d.nums, k = d.k, F = [], s = rec(F), count = new Array(k).fill(0), rems = [0]; let rem = 0, ans = 0, asked = 0;
    const show = (i, match) => [
      A('nums', a, { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < a.length ? [{ n: 'x', i, c: 'p1' }] : [] }),
      A('remainder of each prefix (cell 0 is the empty prefix)', rems, { cls: (x, v) => (x === rems.length - 1 && i >= 0 && i < a.length ? 'on' : match && v === rem ? 'hit' : '') }),
      A('count[r] for remainder r', count, { cls: x => (x === rem && i >= 0 && i < a.length ? 'sel' : ''), ptrs: i >= 0 && i < a.length ? [{ n: 'rem', i: rem, c: 'p2' }] : [] }),
    ];
    count[0] = 1;
    s(3, `One counter for each remainder 0 to ${k - 1}. The empty prefix has sum 0, so count[0] starts at 1.`, show(-1), [['k', k]]);
    s(4, 'rem is the remainder of the running total. ans counts the pieces found.', show(-1), [['rem', rem], ['ans', ans]]);
    for (let i = 0; i < a.length; i++) {
      const x = a[i], raw = (rem + x) % k, old = rem;
      rem = (raw + k) % k; rems.push(rem);
      s(6, `${old} + ${x < 0 ? '(' + x + ')' : x} = ${old + x}. ${raw < 0 ? `JavaScript gives ${old + x} % ${k} = ${raw}, so add ${k}: rem = ${rem}.` : `Its remainder after division by ${k} is ${rem}.`}`, show(i), [['x', x], ['rem', rem], ['ans', ans]]);
      const add = count[rem]; ans += add;
      s(7, add ? `${add === 1 ? '1 earlier prefix has' : add + ' earlier prefixes have'} remainder ${rem}. Each one starts a piece ending here with a sum divisible by ${k}. ans = ${ans}.` : `No earlier prefix has remainder ${rem}, so no valid piece ends here. ans stays ${ans}.`, show(i, true), [['x', x], ['rem', rem], ['ans', ans]],
        asked++ < 4 ? { ask: { q: `The remainder is now ${rem}. How many valid pieces end at index ${i}?`, right: String(add), wrong: others(add, [add + 1, add + 2, i + 1, 0]) } } : {});
      count[rem]++;
      s(8, `Record this prefix: count[${rem}] = ${count[rem]}. Later prefixes with remainder ${rem} can pair with it.`, show(i), [['rem', rem], ['ans', ans]]);
    }
    s(10, ans ? `${plural(ans, 'piece')} of the array ${ans === 1 ? 'has' : 'have'} a sum divisible by ${k}. Return ${ans}.` : `No piece of the array has a sum divisible by ${k}. Return 0.`, show(a.length), [['ans', ans]], { end: true });
    F.res = ans; return F;
  },
});

DSA.problem({
  num: 1094,
  full: {
    text: [
      'A car drives along a straight road, always in the same direction. It has a fixed number of free seats, called capacity. It starts empty at point 0.',
      'You get a list of trips. Each trip has three numbers: how many passengers it has, the point where they get in, and the point where they get out.',
      ['The passengers sit in the car from the point where they get in until the point where they get out.', 'At one point, people get out before others get in. So their seats are free for the new passengers.', 'The trips are not sorted, and they may overlap.', 'The car never turns back, and no trip may be left out.'],
      'Return true if the car never holds more than capacity passengers, and false otherwise.',
    ],
    input: [['trips', 'number[][]', 'one list [passengers, from, to] per trip'], ['capacity', 'number', 'the number of free seats']],
    output: ['boolean', 'true if everybody fits at every point, otherwise false'],
    limits: ['1 ≤ trips.length ≤ 1000', '1 ≤ passengers ≤ 100', '0 ≤ from < to ≤ 1000', '1 ≤ capacity ≤ 10⁵'],
    fits: d => d.trips.length >= 1 && d.trips.length <= 1000 && d.trips.every(t => t.length === 3 && t.every(Number.isInteger) && t[0] >= 1 && t[0] <= 100 && t[1] >= 0 && t[1] < t[2] && t[2] <= 1000) && d.capacity >= 1 && d.capacity <= 1e5,
    notes: [
      'From point 3 to point 5 both groups are in the car. That is 2 + 3 = 5 passengers for 4 seats.',
      'From point 1 to point 3 there are 1 + 2 = 3 passengers, which just fits. At point 5 the 2 passengers get out before the 3 others get in, so there are again 3.',
      'From point 3 to point 7 there are 3 + 5 = 8 passengers. At point 7, 3 get out and 3 get in, so there are still 8. The car has 11 seats.',
    ],
  },
  ask: 'A car with a fixed number of seats drives in one direction. Each trip gives a number of passengers, where they get in and where they get out. Return true if everyone fits at every point of the road.',
  signals: ['Many ranges each add an amount, and you read the totals once at the end.', 'The positions are small whole numbers, so an array indexed by position is possible.'],
  hints: ['The number of people in the car changes only at a few points. Which points?', 'It changes where people get in and where they get out. Write only these changes down, one per point.', 'Add the passengers at the start point and subtract them at the end point. Then walk along the road with a running sum and compare it with the capacity.'],
  idea: 'A trip adds its passengers to every point from its start up to, but not including, its end. Writing +num at the start and −num at the end records that in two steps. At any point, the running sum holds +num for each trip that has begun, and −num for each one that has ended. What is left are the people in the car.',
  steps: ['Find the last drop-off point.', 'Make an array diff of zeros, one cell for each point up to that last point.', 'For each trip: add num at diff[from] and subtract num at diff[to].', 'Walk the points from 0 and keep a running sum, the load.', 'If the load is ever above capacity, return false. Otherwise return true.'],
  key: 'Write only the changes: people get in at the start and get out at the end.',
  recap: ['Make one place for each point of the road: all zero.', 'For each trip: add the people at its start, subtract them at its end.', 'Walk along the road: the running sum is the number of people in the car.', 'Too many at any point: return false. Otherwise return true.'],
  cx: 'O(n + m) time: two writes for each of the n trips, and one walk to the last point m. O(m) space: one cell per point of the road.',
  traps: ['Subtracting at to + 1. Passengers leave at to, so that seat is free for people who get in at to.', 'Comparing diff[km] with the capacity. It is only the change at that point; people who got in earlier are forgotten.', 'Returning false when the load equals the capacity. A car with every seat taken is still fine.'],
  follow: 'If positions can be huge, an array is too big. Sort the pick-up and drop-off events by position, drop-offs first on ties, and sweep them. That is O(n log n).',
  fn: 'carPooling',
  code: [
    'function carPooling(trips, capacity) {',
    '  let last = 0;',
    '  for (const [, , to] of trips) last = Math.max(last, to);',
    '  const diff = new Array(last + 1).fill(0);',
    '  for (const [num, from, to] of trips) {',
    '    diff[from] += num;                  // they get in here',
    '    diff[to] -= num;                    // and are gone from here on',
    '  }',
    '  let load = 0;',
    '  for (let km = 0; km <= last; km++) {',
    '    load += diff[km];                   // running sum = people in the car',
    '    if (load > capacity) return false;',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.trips, d.capacity),
  presets: [{ trips: [[2, 1, 5], [3, 3, 7]], capacity: 4 }, { trips: [[2, 1, 5], [3, 5, 7], [1, 0, 3]], capacity: 3 }, { trips: [[3, 2, 7], [3, 7, 8], [5, 3, 8]], capacity: 11 }],
  gen: () => ({ trips: Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => { const from = Math.floor(Math.random() * 7); return [1 + Math.floor(Math.random() * 4), from, from + 1 + Math.floor(Math.random() * (8 - from))]; }), capacity: 3 + Math.floor(Math.random() * 6) }),
  tests: [[{ trips: [[2, 1, 5], [3, 3, 7]], capacity: 4 }, false], [{ trips: [[2, 1, 5], [3, 3, 7]], capacity: 5 }, true], [{ trips: [[2, 1, 5], [3, 5, 7]], capacity: 3 }, true], [{ trips: [[4, 0, 1]], capacity: 3 }, false], [{ trips: [[3, 0, 1]], capacity: 3 }, true], [{ trips: [[2, 0, 4], [2, 2, 6], [2, 4, 8]], capacity: 4 }, true], [{ trips: [[9, 3, 4], [1, 0, 1000]], capacity: 9 }, false], [{ trips: [[3, 2, 7], [3, 7, 9], [8, 3, 9]], capacity: 11 }, true]],
  // Slow and independent: stand at every point of the road and count who is in the car there.
  brute: d => { for (let x = 0; x <= 1000; x++) { const inCar = d.trips.filter(t => t[1] <= x && x < t[2]).reduce((sum, t) => sum + t[0], 0); if (inCar > d.capacity) return false; } return true; },
  run(d) {
    const trips = d.trips, cap = d.capacity, F = [], s = rec(F), loads = []; let last = 0, load = 0, res = true;
    for (const t of trips) last = Math.max(last, t[2]);
    let diff = null;
    const show = (cur, hl, km) => [
      TM('trips on the road', trips.map((t, x) => ({ a: t[1], b: t[2], c: x === cur ? 'on' : km !== null && t[1] <= km && km < t[2] ? 'sel' : cur >= 0 && x < cur ? 'pre' : '', lab: `${people(t[0])}, ${t[1]} → ${t[2]}` })), 0, last, km),
    ].concat(diff ? [A('diff (change in load at each point)', diff, { cls: x => (hl.includes(x) ? 'on' : km !== null && x < km ? 'pre' : ''), ptrs: km !== null ? [{ n: 'km', i: km, c: 'p1' }] : [] })] : [])
      .concat(loads.length ? [A('load at each point so far', loads, { cls: (x, v) => (v > cap ? 'bad' : x === loads.length - 1 ? 'hit' : '') })] : []);
    s(3, `The last drop-off is at point ${last}. Nothing changes after that.`, show(-1, [], null), [['last', last], ['capacity', cap]]);
    diff = new Array(last + 1).fill(0);
    s(4, `diff has one cell for each point 0 to ${last}. Each cell will hold the change in load at that point.`, show(-1, [], null), [['last', last], ['capacity', cap]]);
    trips.forEach(([num, from, to], x) => {
      diff[from] += num;
      s(6, `Trip ${x}: ${people(num)} ${num === 1 ? 'gets' : 'get'} in at point ${from}. diff[${from}] goes up by ${num} to ${diff[from]}.`, show(x, [from], null), [['num', num], ['from', from], ['to', to]]);
      diff[to] -= num;
      s(7, `They get out at point ${to}. diff[${to}] goes down by ${num} to ${diff[to]}. Two writes cover the whole trip.`, show(x, [to], null), [['num', num], ['from', from], ['to', to]],
        x === 0 ? { ask: { q: `The ${num === 1 ? 'passenger leaves' : num + ' passengers leave'} at point ${to}. Where is ${num} subtracted?`, right: `At diff[${to}]`, wrong: [`At diff[${to + 1}]`, `At every cell from ${from} to ${to}`] } } : {});
    });
    s(9, 'All trips are written. Now a running sum over diff gives the people in the car at each point.', show(trips.length, [], null), [['load', load], ['capacity', cap]]);
    let asked = 0;
    for (let km = 0; km <= last; km++) {
      const before = load; load += diff[km]; loads.push(load);
      const over = load > cap, ch = diff[km];
      const ask = ch !== 0 && asked < 4 ? { ask: { q: `Point ${km}: the load was ${before} and diff[${km}] is ${ch}. The capacity is ${cap}. What happens?`, right: over ? `Load ${load}: too many, return false` : `Load ${load}: it fits, drive on`, wrong: [over ? `Load ${load}: it fits, drive on` : `Load ${load}: too many, return false`, `Load ${before}: nothing changes`] } } : {};
      if (ask.ask) asked++;
      if (over) {
        res = false;
        s(12, `Point ${km}: load = ${before} + ${ch} = ${load}. That is more than the capacity ${cap}, so return false.`, show(trips.length, [km], km), [['km', km], ['load', load], ['capacity', cap]], Object.assign({ end: true }, ask));
        break;
      }
      s(12, `Point ${km}: load = ${before} ${ch < 0 ? '− ' + -ch : '+ ' + ch} = ${load}. ${load} is not above ${cap}, so the car is fine here.`, show(trips.length, [km], km), [['km', km], ['load', load], ['capacity', cap]], ask);
    }
    if (res) s(14, `The load never went above ${cap}. Return true.`, show(trips.length, [], null), [['load', load], ['capacity', cap]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 238,
  full: {
    text: [
      'You get an array of whole numbers called nums. Return a new array, answer, of the same length. The value answer[i] is the product of all values of nums except nums[i].',
      ['Only the value at position i is left out. If the same number also stands somewhere else, that copy is part of the product.', 'The values may be negative or zero.', 'Every product that is needed fits into a 32-bit integer.'],
      'Your solution must run in O(n) time, and it must not use division.',
    ],
    input: [['nums', 'number[]', 'the values; they may be negative or zero']],
    output: ['number[]', 'for each index, the product of all the other values'],
    limits: ['2 ≤ nums.length ≤ 10⁵', '−30 ≤ nums[i] ≤ 30', 'The product of any values from the start, or of any values up to the end, fits into a 32-bit integer.'],
    fits: d => { const small = a => { let p = 1; return a.every(v => { p *= v; return p >= -(2 ** 31) && p < 2 ** 31; }); }; return d.nums.length >= 2 && d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 30) && small(d.nums) && small(d.nums.slice().reverse()); },
    notes: [
      'Without the 1: 2 × 3 × 4 = 24. Without the 2: 1 × 3 × 4 = 12. Without the 3: 1 × 2 × 4 = 8. Without the 4: 1 × 2 × 3 = 6.',
      'Only index 2 leaves out the 0, so only its product is not 0. It is −1 × 1 × −3 × 3 = 9.',
      'With two values, each answer is the other value.',
    ],
  },
  ask: 'For each position of an array, return the product of all the other values. Division is not allowed, and the time must be O(n).',
  signals: ['Each answer needs everything on the left and everything on the right of a position.', 'Division is not allowed, or zeros make it unsafe.'],
  hints: ['Split "all the other values" into two groups around position i. What are the two groups?', 'They are the values before i and the values after i. A running product from the left gives the first group for every i.', 'Pass one, left to right: store the product of everything before i. Pass two, right to left: multiply each cell by the product of everything after i.'],
  idea: 'The product of all values except the one at i is the product of the left part times the product of the right part. A running product gives the left part of every position in one pass. A second pass from the right gives the right part.',
  steps: ['Set left = 1. Walk left to right: write left into out[i], then multiply left by nums[i].', 'Set right = 1. Walk right to left: multiply out[i] by right, then multiply right by nums[i].', 'Return out.'],
  key: 'Each answer is everything on the left times everything on the right.',
  recap: ['Walk left to right: write the product of all values before this place.', 'Walk right to left: multiply by the product of all values after this place.', 'Update the running product after you use it: the value itself must stay out.'],
  cx: 'O(n) time: one pass from each side. O(1) extra space besides the answer: the left products are kept in out itself.',
  traps: ['Multiplying the running product by nums[i] before writing it. Then out[i] includes its own value.', 'Dividing the total product by nums[i]. This fails when a value is 0.', 'Starting the running product at 0 and not at 1. Every answer becomes 0.'],
  follow: 'If division is allowed, count the zeros. Two or more zeros: all answers are 0. One zero: only that position is non-zero. No zero: total divided by each value.',
  fn: 'productExceptSelf',
  code: [
    'function productExceptSelf(nums) {',
    '  const n = nums.length, out = new Array(n);',
    '  let left = 1;                         // product of everything before i',
    '  for (let i = 0; i < n; i++) {',
    '    out[i] = left;',
    '    left *= nums[i];',
    '  }',
    '  let right = 1;                        // product of everything after i',
    '  for (let i = n - 1; i >= 0; i--) {',
    '    out[i] *= right;',
    '    right *= nums[i];',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 2, 3, 4] }, { nums: [-1, 1, 0, -3, 3] }, { nums: [2, 5] }],
  gen: () => ({ nums: R(2 + Math.floor(Math.random() * 5), -3, 5) }),
  tests: [[{ nums: [1, 2, 3, 4] }, [24, 12, 8, 6]], [{ nums: [-1, 1, 0, -3, 3] }, [0, 0, 9, 0, 0]], [{ nums: [2, 3] }, [3, 2]], [{ nums: [0, 0] }, [0, 0]], [{ nums: [5, -2, 4] }, [-8, 20, -10]], [{ nums: [4, 0, 2] }, [0, 8, 0]], [{ nums: [-1, -1] }, [-1, -1]]],
  // The + 0 turns −0 into 0, so the printed answer never shows a minus zero.
  brute: d => d.nums.map((_, i) => d.nums.filter((_v, j) => j !== i).reduce((p, v) => p * v, 1) + 0),
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F), out = new Array(n).fill('·'), done = new Array(n).fill(0);
    const z = v => v + 0, mul = (lo, hi) => (lo > hi ? 'nothing' : a.slice(lo, hi + 1).map(v => (v < 0 ? `(${v})` : v)).join(' × '));
    let left = 1, right = 1;
    const show = (i, part) => [
      A('nums', a, { cls: x => (x === i ? 'on' : part === 'L' && x < i ? 'sel' : part === 'R' && x > i ? 'r2' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }),
      A('out', out, { cls: x => (x === i && part ? 'on' : done[x] === 2 ? 'hit' : done[x] === 1 ? 'pre' : '') }),
    ];
    s(3, 'left is the product of everything before index i. Nothing is before index 0, so it starts at 1.', show(-1), [['left', left]]);
    for (let i = 0; i < n; i++) {
      out[i] = z(left); done[i] = 1;
      s(5, i === 0 ? 'Nothing is before index 0. A product of no values is 1, so out[0] = 1.' : `Before index ${i} there is ${mul(0, i - 1)}. Its product is ${z(left)}, so out[${i}] = ${z(left)}.`, show(i, 'L'), [['i', i], ['left', z(left)]],
        i >= 1 && i <= 3 && z(left * a[i]) !== z(left) ? { ask: { q: `left is ${z(left)}, and nums[${i}] is ${a[i]}. What goes into out[${i}]?`, right: `${z(left)}: nums[${i}] must stay out`, wrong: [`${z(left * a[i])}: nums[${i}] is taken in first`, `${a[i]}: the value of nums[${i}] itself`] } } : {});
      const old = left; left *= a[i];
      s(6, `Take nums[${i}] into the running product: ${z(old)} × ${a[i] < 0 ? '(' + a[i] + ')' : a[i]} = ${z(left)}.${i < n - 1 ? ` It is ready for index ${i + 1}.` : ' The first pass is done.'}`, show(i), [['i', i], ['left', z(left)]]);
    }
    s(8, 'Each cell of out holds its left part. Now right is the product of everything after index i. It starts at 1.', show(-1), [['right', right]]);
    for (let i = n - 1; i >= 0; i--) {
      const before = out[i]; out[i] = z(out[i] * right); done[i] = 2;
      s(10, `${i === n - 1 ? `Nothing is after index ${i}, so right is still 1.` : `After index ${i} there is ${mul(i + 1, n - 1)}, product ${z(right)}.`} out[${i}] = ${before} × ${z(right) < 0 ? '(' + z(right) + ')' : z(right)} = ${out[i]}.`, show(i, 'R'), [['i', i], ['right', z(right)]],
        i === n - 2 || i === 0 ? { ask: { q: `out[${i}] holds ${before}, the left part. The product of everything after index ${i} is ${z(right)}. What is out[${i}] now?`, right: String(out[i]), wrong: others(out[i], [before + z(right), z(out[i] * a[i]), before, z(right), out[i] + 1]) } } : {});
      const old = right; right *= a[i];
      s(11, `Take nums[${i}] into the running product: ${z(old)} × ${a[i] < 0 ? '(' + a[i] + ')' : a[i]} = ${z(right)}.${i > 0 ? ` It is ready for index ${i - 1}.` : ''}`, show(i), [['i', i], ['right', z(right)]]);
    }
    s(13, `Every cell is its left part times its right part: [${out.join(', ')}].`, show(-1), [], { end: true });
    F.res = out.slice(); return F;
  },
});
})();
