// More full lessons for js/problems/heap-1.js: 373, 355, 1642, 2542. See section 3d of the dsa-course skill.
(() => {
const lg = n => Math.ceil(Math.log2(n + 1));

// ---------- 373 ----------
// The sums of example 1, one row per value of nums1. cls maps "row,column" to a colour.
const U = [1, 2, 4], V = [1, 3, 5, 9];
const sums = (label, cls = {}) => G(label, U.map((u, i) => V.map((v, j) => ({ v: u + v, c: cls[`${i},${j}`] || '' }))), { rh: U.map((u, i) => `i=${i}: ${u}`), ch: V.map((v, j) => `j=${j}: ${v}`) });
const waiting = cells => L('heap, smallest sum first', cells.map(([i, j]) => `sum ${U[i] + V[j]} (i=${i}, j=${j})`));
const outPairs = cells => L('out', cells.map(([i, j]) => `[${U[i]}, ${V[j]}]`));

DSA.lesson(373, {
  hand: {
    ask: 'Take the five pairs with the smallest sums. Which list is right?',
    why: 'The sums are 2, 3, 4, 5 and 5. The next pair would be [1, 5] with sum 6. The two pairs with sum 5 may change places.',
    wrong: [
      [[[1, 1], [1, 3], [1, 5], [1, 9], [2, 1]], 'This finishes the value 1 before it goes on to 2. But [2, 3] and [4, 1] have sum 5, less than [1, 5] and [1, 9].'],
      [[[1, 1], [1, 3], [2, 1], [2, 3], [4, 1]], 'These are the right five pairs, but the sums run 2, 4, 3, 5, 5. The smallest sum must come first, so [2, 1] stands before [1, 3].'],
      [[[1, 1], [2, 3], [4, 5]], 'Here each value is used only once. A value may stand in many pairs.'],
    ],
  },
  ideas: [
    {
      name: 'Build all pairs', cx: ['O(n × m × log(n × m))', 'O(n × m)'],
      say: 'Make every pair with two loops. Sort the pairs by sum and cut off the first k.',
      code: ['function kSmallestPairs(nums1, nums2, k) {', '  const all = [];', '  for (const u of nums1)', '    for (const v of nums2) all.push([u, v]);', '  all.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));', '  return all.slice(0, k);', '}'],
      slow: { steps: n => n * n, why: 'Only the building is counted here, not even the sort. Two arrays of 100,000 values have 10 billion pairs, and we need at most 10,000 of them.' },
      learn: 'Both arrays are sorted, and this idea does not use it. Start at the smallest pair and build only what comes next.',
    },
    {
      name: 'One pointer per array', cx: ['O(k)', 'O(1)'],
      say: 'Start with i and j at 0. After each pair, move the pointer that gives the smaller next sum.',
      code: ['function kSmallestPairs(nums1, nums2, k) {', '  const out = [];', '  let i = 0, j = 0;', '  while (out.length < k && i < nums1.length && j < nums2.length) {', '    out.push([nums1[i], nums2[j]]);', '    const nextU = i + 1 < nums1.length ? nums1[i + 1] + nums2[j] : Infinity;', '    const nextV = j + 1 < nums2.length ? nums1[i] + nums2[j + 1] : Infinity;', '    if (nextU <= nextV) i++; else j++;', '  }', '  return out;', '}'],
      fails: { d: { nums1: [1, 2, 4], nums2: [1, 3, 5, 9], k: 5 }, why: 'After [1, 1] it moves i to the value 2. Now the value 1 is behind it, but [1, 3] with sum 4 was not taken yet. The pointers never go back, so this pair is lost.' },
      learn: 'Moving on in one place must not close the others. Every value of nums1 needs its own pointer into nums2.',
    },
  ],
  best: { name: 'One waiting pair per row', cx: ['O(k log min(k, n))', 'O(min(k, n))'], steps: n => 2 * Math.min(n, 10000) * lg(Math.min(n, 10000)) },
  sizes: { of: 'values in each array, k up to 10,000', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Give each value of nums1 its own row: i is the row, j is the place in nums2. A cell shows the sum. In a row only v changes, and it grows. So the sums grow from left to right. The code never builds this table.', panels: [sums('sums, one row per value of nums1')] },
    { ask: { q: 'We look for the smallest sum that is not taken yet. How many cells of one row must we compare?', right: 'Only its first free cell', wrong: ['All its free cells, up to the end of the row', 'Its first k cells'] },
      note: 'The other free cells of the row are at least as big. So three rows give only three candidates. They wait in the heap. Each one keeps i and j, so we know where it came from.', panels: [sums('one candidate per row', { '0,0': 'on', '1,0': 'on', '2,0': 'on' }), waiting([[0, 0], [1, 0], [2, 0]]), outPairs([])] },
    { ask: { q: 'We take sum 2 from row 0. Which pair must go into the heap now?', right: 'Only [1, 3], to its right', wrong: ['Only [2, 1], below it', 'Both [1, 3] and [2, 1]'] },
      note: 'Row 0 lost its candidate, so its next cell takes the place. [2, 1] is already waiting as the candidate of row 1. A second push would give the same pair twice.', panels: [sums('row 0 moves one cell', { '0,0': 'hit', '0,1': 'on', '1,0': 'sel', '2,0': 'sel' }), waiting([[1, 0], [0, 1], [2, 0]]), outPairs([[0, 0]])] },
    { note: 'Sum 3 comes from row 1, and [2, 3] takes its place. Now the smallest is sum 4, back in row 0. This is where the two pointers failed. Here row 0 kept its own place, so nothing is lost.', panels: [sums('row 0 is still in the game', { '0,0': 'hit', '1,0': 'hit', '0,1': 'on', '1,1': 'sel', '2,0': 'sel' }), waiting([[0, 1], [1, 1], [2, 0]]), outPairs([[0, 0], [1, 0]])] },
    { ask: { q: 'Start again, but now with k = 2. Does row 2 have to be in the heap at the start?', right: 'No, rows 0 and 1 already start with two sums that are not bigger', wrong: ['Yes, because a later row can start with a smaller sum than row 0 or row 1', 'No, because row 2 can only be used after row 1 is finished'], show: [sums('nothing is taken yet, k = 2')] },
      note: 'nums1 is sorted, so the first column grows from top to bottom. The first k rows already offer k sums that are no bigger than anything below them. So we start at most k rows, and the heap stays small.', panels: [sums('k = 2: two rows are enough', { '0,0': 'on', '1,0': 'on', '2,0': 'out', '2,1': 'out', '2,2': 'out', '2,3': 'out' }), waiting([[0, 0], [1, 0]])] },
  ],
  parts: [
    { name: 'The heap', lines: [2, 2], what: 'An entry holds the sum, i and j. The smallest sum is on top.', why: 'The sum is for the order. The two indexes tell us which row must move on.' },
    { name: 'Start the rows', lines: [3, 5], what: 'Push the first pair of each row, for at most k rows.', why: 'j is 0 in all of them, because nums2[0] gives the smallest sum of a row.' },
    { name: 'Take the smallest', lines: [6, 9], what: 'Pop the top and add its pair to the answer, until there are k pairs.', why: 'Every row has its smallest free pair in the heap, so the top is the smallest free pair of all.' },
    { name: 'Move that row on', lines: [10, 12], what: 'Push the next pair of the same row, if there is one.', why: 'Only this row lost its candidate. The other rows still have theirs.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which entry should be on top?', wrong: ['const heap = new Heap((a, b) => b[0] - a[0]);', 'const heap = new Heap((a, b) => a[1] - b[1]);'], why: ['This puts the largest sum on top, so the answer begins with a big pair.', 'a[1] is the row number i. All pairs of row 0 would come first, whatever their sums are.'] },
      { line: 3, q: 'Which rows start in the heap?', wrong: ['for (let i = 0; i < 1; i++) {', 'for (let i = 0; i < k; i++) {'], why: ['Only row 0 is ever used. No later step opens another row, so pairs like [2, 1] never come.', 'k can be larger than nums1. Then nums1[i] is undefined, and the sum is NaN, "not a number".'] },
      { line: 10, q: 'A pair was taken. What goes in for it?', wrong: ['if (i + 1 < nums1.length) heap.push([nums1[i + 1] + nums2[j], i + 1, j]);', 'if (j + 1 < nums2.length) heap.push([nums2[j + 1], i, j + 1]);'], why: ['This is the pair below, and it is already waiting. It comes twice, and no row ever moves to its second pair.', 'The first field must be the sum. With only v in it, the heap compares a sum with a single value.'] },
    ],
  },
  say: [
    'I fix one value of nums1. Its pairs with nums2 form a sorted row, so only the first unused pair of a row can be next.',
    'I keep one such pair per row in a min-heap, ordered by sum. The top is the next answer.',
    'After a pop I push the next pair of the same row. That way no pair enters twice.',
    'I start at most k rows. So the time is O(k log min(k, n)) and the space is O(min(k, n)).',
  ],
});

// ---------- 355 ----------
// Three users: [id, time] from old to new, drawn with the newest at the right. cls maps a tweet id to a colour.
const TW = { 1: [[40, 0], [12, 4]], 2: [[33, 1], [8, 5], [21, 6]], 3: [[90, 2], [17, 3]] };
const lists = (label, cls = {}, out = []) => G(label, [1, 2, 3].map(u => [...Array(3 - TW[u].length).fill({ v: '', c: 'none' }), ...TW[u].map(([id, t]) => ({ v: `${id}\u00a0t${t}`, c: out.includes(u) ? 'out' : cls[id] || '' }))]), { rh: ['user\u00a01', 'user\u00a02', 'user\u00a03'], ch: ['oldest', '', 'newest'] });
const newest = items => L('heap, newest first', items.map(([id, t, u]) => `${id}\u00a0t${t}, user ${u}`));

DSA.lesson(355, {
  pic: d => [L('the calls, in this order', d.ops.map(([m, ...a]) => `${m}(${a.join(', ')})`))],
  hand: {
    ask: 'postTweet(1, 5) means that user 1 posts tweet 5. What do all these calls return? A call without a result gives null.',
    why: 'The first feed has the tweets of users 1 and 2, newest first: 7, 6, 5. Later user 1 no longer follows user 2, so 6 is gone, and 9 is new.',
    wrong: [
      [[null, null, null, null, [6], null, null, []], 'These feeds show only the followed users. A user also sees their own tweets.'],
      [[null, null, null, null, [5, 6, 7], null, null, [5, 7, 9]], 'The tweets are right, but the oldest one stands first. The newest must be first.'],
      [[null, null, null, null, [7, 6, 5], null, null, [9, 7, 6, 5]], 'Tweet 6 is from user 2. After unfollow, no tweet of user 2 may be in the feed.'],
    ],
  },
  ideas: [
    {
      name: 'Keep every feed ready', cx: ['O(followers) per post', 'O(all feeds)'],
      say: 'Store one feed per user. A new tweet goes at the end of the feed of its author and of each follower. Reading a feed is then easy.',
      code: ['class Twitter {', '  constructor() {', '    this.feeds = new Map();       // user -> tweet ids, oldest first', '    this.followers = new Map();   // user -> set of users who follow them', '  }', '  postTweet(userId, tweetId) {', '    const readers = new Set(this.followers.get(userId) || []).add(userId);', '    for (const u of readers) {', '      if (!this.feeds.has(u)) this.feeds.set(u, []);', '      this.feeds.get(u).push(tweetId);', '    }', '  }', '  getNewsFeed(userId) {', '    return (this.feeds.get(userId) || []).slice(-10).reverse();', '  }', '  follow(followerId, followeeId) {', '    if (!this.followers.has(followeeId)) this.followers.set(followeeId, new Set());', '    this.followers.get(followeeId).add(followerId);', '  }', '  unfollow(followerId, followeeId) {', '    if (this.followers.has(followeeId)) this.followers.get(followeeId).delete(followerId);', '  }', '}'],
      fails: { d: { init: [], ops: [['postTweet', 1, 5], ['postTweet', 2, 6], ['postTweet', 1, 7], ['follow', 1, 2], ['getNewsFeed', 1], ['unfollow', 1, 2], ['postTweet', 1, 9], ['getNewsFeed', 1]] }, why: 'Tweet 6 was posted before user 1 followed user 2, so it never reached the feed of user 1. An unfollow has the opposite fault: old tweets would stay in the feed.' },
      learn: 'Who follows whom can change at any time. So store tweets by author, and build the feed only when someone asks for it.',
    },
    {
      name: 'Collect and sort', cx: ['O(T log T) per feed', 'O(tweets + follows)'],
      say: 'Store the tweets of each user with a time. For a feed, collect all T tweets of the user and the followed users. Sort them and take 10.',
      code: ['class Twitter {', '  constructor() {', '    this.time = 0;', '    this.tweets = new Map();', '    this.follows = new Map();', '  }', '  postTweet(userId, tweetId) {', '    if (!this.tweets.has(userId)) this.tweets.set(userId, []);', '    this.tweets.get(userId).push([this.time++, tweetId]);', '  }', '  getNewsFeed(userId) {', '    const users = new Set(this.follows.get(userId) || []).add(userId);', '    const all = [...users].flatMap(u => this.tweets.get(u) || []);', '    all.sort((a, b) => b[0] - a[0]);', '    return all.slice(0, 10).map(([, tweetId]) => tweetId);', '  }', '  follow(followerId, followeeId) {', '    if (!this.follows.has(followerId)) this.follows.set(followerId, new Set());', '    this.follows.get(followerId).add(followeeId);', '  }', '  unfollow(followerId, followeeId) {', '    if (this.follows.has(followerId)) this.follows.get(followerId).delete(followeeId);', '  }', '}'],
      slow: { steps: n => n, why: 'A step here is one tweet that we read. Every feed reads all old tweets again, only to show 10 of them.' },
      learn: 'The list of one author is already in time order. The newest tweets stand at the ends, and the old ones can stay unread.',
    },
  ],
  best: { name: 'Heap of list ends', cx: ['O(f log f) per feed', 'O(tweets + follows)'], steps: n => Math.min(n, 20) },
  sizes: { of: 'tweets from 10 users in one feed', n: [10, 1000, 30000] },
  see: () => [
    { note: 'User 1 follows users 2 and 3. t is our own clock: this.time grows by 1 with each post. A new tweet goes to the end of its list, so each list is in time order. The ids are not: 90 is older than 12.', panels: [lists('tweets by author: id, then time t')] },
    { ask: { q: 'User 1 asks for the feed. Which tweets must we compare to find the newest one?', right: 'The last tweet of each list', wrong: ['All seven tweets', 'The highest id of each list'] },
      note: 'Everything before the end of a list is older than that end. So three ends are enough, one of them from the list of user 1. They go into the heap, ordered by time.', panels: [lists('only the ends are compared', { 12: 'on', 21: 'on', 17: 'on' }), newest([[21, 6, 2], [12, 4, 1], [17, 3, 3]]), L('feed', [])] },
    { ask: { q: 'We pop tweet 21 and put it in the feed. What must happen before the next pop?', right: 'Tweet 8 must go into the heap', wrong: ['Nothing, 12 is the next newest', 'All ends must be pushed again'] },
      note: 'Tweet 8 is the new end of what is left of list 2. Its time 5 is later than time 4 of tweet 12, so 12 would have come too early. To find tweet 8, each heap entry also carries its user u and its place in the list, at.', panels: [lists('list 2 has a new end', { 12: 'sel', 21: 'hit', 8: 'on', 17: 'sel' }), newest([[8, 5, 2], [12, 4, 1], [17, 3, 3]]), L('feed', [21])] },
    { ask: { q: 'Say each user had 1,000 tweets, and the feed stops after 10. About how many tweets do we read?', right: 'About 13', wrong: ['About 1,010', 'About 3,000'] },
      note: 'We read three ends, and then at most one older tweet for each tweet we take. How long the lists are does not matter. In the picture, 8 is taken next, and only then is 33 read. Tweets 40 and 90 are still unread.', panels: [lists('the grey tweets are not read yet', { 12: 'sel', 21: 'hit', 8: 'hit', 33: 'on', 17: 'sel', 40: 'out', 90: 'out' }), newest([[12, 4, 1], [17, 3, 3], [33, 1, 2]]), L('feed', [21, 8])] },
    { ask: { q: 'Now user 1 unfollows user 2. What must change in our data?', right: 'One name in the set of user 1', wrong: ['The list of tweets of user 2', 'The feed of user 1, which holds 21 and 8'] },
      note: 'No feed is stored, so nothing old can stay in it. The next feed reads only the lists of users 1 and 3. And if user 1 follows user 2 again, all the old tweets are still there.', panels: [L('user 1 follows', ['user 3']), lists('the next feed skips list 2', { 12: 'on', 17: 'on' }, [2]), newest([[12, 4, 1], [17, 3, 3]])] },
  ],
  parts: [
    { name: 'What we store', lines: [2, 6], what: 'A clock, the tweets of each author, and the set of users that each user follows.', why: 'No feed is stored. It is built from these when it is asked for.' },
    { name: 'Post', lines: [7, 10], what: 'Add the time and the id at the end of the author\'s list. Then the clock moves on.', why: 'Times from one clock can be compared between users. Ids cannot tell us what is newer.' },
    { name: 'Start a feed', lines: [11, 17], what: 'Take the followed users and the user, and push the last tweet of each list.', why: 'new Set(...) makes a copy, so adding the user here does not change the stored follows.' },
    { name: 'Take ten', lines: [18, 25], what: 'Pop the newest tweet, add it to the feed, and push the one before it from the same list.', why: 'After this push the heap again holds the newest unread tweet of every list.' },
    { name: 'Follow and unfollow', lines: [26, 32], what: 'Add a user to the set, or take one out if there is a set.', why: 'A set keeps each user once, so following twice does not show tweets twice.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'How is a new tweet stored?', wrong: ['this.tweets.get(userId).push([tweetId, tweetId]);', 'this.tweets.get(userId).unshift([this.time++, tweetId]);'], why: ['This uses the id as the time. A newer tweet can have a smaller id and then comes too late.', 'This puts the newest tweet at the front. The feed starts at the end of the list and would begin with the oldest.'] },
      { line: 13, q: 'Whose tweets belong in the feed?', wrong: ['const users = new Set(this.follows.get(userId) || []);'], why: ['The user\'s own tweets are missing. They belong in the feed too.'] },
      { line: 19, q: 'How long do we take tweets?', wrong: ['while (heap.size) {', 'while (feed.length < 10) {'], why: ['This gives all tweets of all lists, but a feed has at most 10.', 'With fewer than 10 tweets the heap becomes empty, and there is nothing left to pop.'] },
      { line: 22, q: 'What goes in after tweet number at was taken?', wrong: ['if (at > 0) heap.push([...this.tweets.get(u)[at - 1], u, at]);'], why: ['The tweet is right, but its place is not. The next round reads at − 1 again, so the same tweet comes again and again until the feed is full.'] },
    ],
  },
  say: [
    'Follows can change at any time, so I do not store feeds. I store the tweets by author and a set of followed users.',
    'Each post gets a time from one counter, so the list of each author is sorted by time.',
    'For a feed I put the last tweet of each list into a heap, newest on top. My own list is one of them.',
    'I pop the newest and push the one before it from the same author. After 10 tweets I stop.',
    'Post, follow and unfollow are O(1). A feed costs O(f log f) for f followed users, however many tweets they have.',
  ],
});

// ---------- 1642 ----------
// Climbs 3, 6, 2, 8, 5 with 6 bricks and 2 ladders. The third step goes down.
const HB = [2, 5, 11, 8, 10, 18, 23], CL = [3, 6, 2, 8, 5], TO = [1, 2, 4, 5, 6];
// pay: 'L' ladder, 'B' bricks, '' not reached yet; hot: the climb that is looked at.
const plan = (label, pay, hot = -1, run = null) => G(label, [
  CL.map((v, i) => ({ v, c: i === hot ? 'on' : pay[i] ? '' : 'out' })),
  CL.map((_, i) => ({ v: pay[i] === 'L' ? 'ladder' : pay[i] === 'B' ? 'bricks' : pay[i] || '', c: pay[i] === 'L' ? 'sel' : pay[i] === 'B' ? 'r2' : pay[i] ? 'on' : 'none' })),
  ...(run ? [CL.map((_, i) => ({ v: run[i] === undefined ? '' : run[i], c: run[i] === undefined ? 'none' : 'pre' }))] : []),
], { rh: ['climb', 'pays', ...(run ? ['bricks so far'] : [])], ch: TO.map(t => `to ${t}`) });
const ladderHeap = (items, left) => [L('heap: climbs on a ladder, smallest first', items), L('bricks left', [left])];

DSA.lesson(1642, {
  pic: d => [B('heights', d.heights), L('you have', [`bricks: ${d.bricks}`, `ladders: ${d.ladders}`])],
  hand: {
    preset: 1,
    ask: 'You start on building 0. What is the index of the furthest building you can reach?',
    why: 'The climbs are 4, 1, 6, 1 and 7. Ladders take 6 and 7. The others need 4 + 1 + 1 = 6 bricks, and you have 6.',
    wrong: [
      [3, 'Here the ladders go to the first two climbs, 4 and 1. Then the climb of 6 takes all the bricks, and the next climb of 1 fails.'],
      [4, 'Here the ladders are on 4 and 6. After two climbs of 1 there are 4 bricks left, too few for the climb of 7.'],
      [6, 'This is the number of buildings. They are counted from 0, so the last one has index 5.'],
    ],
  },
  ideas: [
    {
      name: 'Bricks while they last', cx: ['O(n)', 'O(1)'],
      say: 'Walk and pay each climb with bricks. When the bricks are not enough, use a ladder. When there is no ladder, stop.',
      code: ['function furthestBuilding(heights, bricks, ladders) {', '  for (let i = 0; i + 1 < heights.length; i++) {', '    const climb = heights[i + 1] - heights[i];', '    if (climb <= 0) continue;', '    if (climb <= bricks) bricks -= climb;', '    else if (ladders > 0) ladders--;', '    else return i;', '  }', '  return heights.length - 1;', '}'],
      fails: { d: { heights: [1, 6, 7, 11], bricks: 5, ladders: 1 }, why: 'All 5 bricks go into the first climb. Then the ladder is spent on a climb of only 1, and nothing is left for the climb of 4. With the ladder on the 5, bricks pay 1 + 4.' },
      learn: 'One ladder takes any climb, so ladders belong on the highest climbs. But which ones are the highest changes while we walk.',
    },
    {
      name: 'Plan again each time', cx: ['O(n² log n)', 'O(n)'],
      say: 'For each next building, take all climbs up to it and sort them. The highest ones get the ladders, the rest need bricks. Stop when the bricks are not enough.',
      code: ['function furthestBuilding(heights, bricks, ladders) {', '  for (let i = 0; i + 1 < heights.length; i++) {', '    const climbs = [];', '    for (let j = 0; j <= i; j++)', '      if (heights[j + 1] > heights[j]) climbs.push(heights[j + 1] - heights[j]);', '    climbs.sort((a, b) => b - a);', '    const need = climbs.slice(ladders).reduce((sum, c) => sum + c, 0);', '    if (need > bricks) return i;', '  }', '  return heights.length - 1;', '}'],
      slow: { steps: n => n * n, why: 'From one building to the next, only one climb is new. But this code collects and sorts all of them again.' },
      learn: 'Keep the plan and repair it. One new climb can push only one climb off the ladders: the smallest one there.',
    },
  ],
  best: { name: 'Heap of ladder climbs', cx: ['O(n log L)', 'O(L)'], steps: n => n * lg(n) },
  sizes: { of: 'buildings', n: [10, 1000, 100000] },
  see: () => [
    { note: 'A new example with 6 bricks and 2 ladders. Five steps go up, and only they cost something. The step from building 2 to 3 goes down and is free. We meet the climbs one by one.', panels: [B('heights', HB, { cls: i => (i === 3 ? 'pre' : '') }), plan('the climbs, still unknown to the code', ['', '', '', '', ''])] },
    { note: 'The first two climbs get the two ladders. They cost no bricks, and we can still change our mind. The heap holds the climbs that have a ladder in the plan of this moment.', panels: [plan('two climbs, two ladders', ['L', 'L', '', '', '']), ...ladderHeap([3, 6], 6)] },
    { ask: { q: 'Next comes a climb of 2. Now three climbs want two ladders. Which one should be paid with bricks?', right: 'The climb of 2, the smallest', wrong: ['The climb of 3, the oldest', 'The climb of 6, the highest'] },
      note: 'Bricks cost as much as the climb is high, so the smallest climb pays. The code puts 2 into the heap first and then takes the smallest out. This time that is the new climb itself.', panels: [plan('2 is paid with bricks', ['L', 'L', 'B', '', ''], 2), ...ladderHeap([3, 6], 4)] },
    { ask: { q: 'Next comes a climb of 8. The ladders are on 3 and 6, and 4 bricks are left. What is the cheapest way to get past it?', right: 'Move the ladder from 3 to 8 and pay 3 bricks', wrong: ['Pay 8 bricks, because both ladders are used', 'Move the ladder from 6 to 8 and pay 6 bricks'] },
      note: 'The climb of 3 gives its ladder back. This is allowed, because we are still planning. The task asks only if some way of paying gets us to building 5. A plan is a list of who pays with what, and we may rewrite it.', panels: [plan('3 changes from ladder to bricks', ['B', 'L', 'B', 'L', ''], 0), ...ladderHeap([6, 8], 1)] },
    { ask: { q: 'With the new plan we pay bricks at the very first climb. How do we know that they last until building 5?', right: 'All brick climbs together cost 5, and we have 6', wrong: ['The old plan had enough bricks for building 4', 'There are still two climbs on ladders'] },
      note: 'Walk the new plan from the start: after each climb the bricks used are 3, 3, 5 and 5. The number only grows. So if the total fits, no earlier step can fail. That is why one number, bricks, is enough.', panels: [plan('the new plan, walked from building 0', ['B', 'L', 'B', 'L', ''], -1, [3, 3, 5, 5]), ...ladderHeap([6, 8], 1)] },
    { ask: { q: 'The last climb is 5, and 5 is the smallest of 5, 6 and 8. So it pays, and bricks becomes 1 − 5 = −4. Which other two climbs could take the ladders, so that we need fewer bricks?', right: 'No other two', wrong: ['5 and 8', '3 and 6, as at the start'] },
      note: 'A ladder saves as many bricks as its climb is high, and 6 and 8 are the two highest climbs. So the bricks pay the smallest total there is: 3 + 2 + 5 = 10. We have only 6. The cheapest plan fails, so every plan fails, and the answer is building 5.', panels: [plan('the cheapest plan needs 10 bricks', ['B', 'L', 'B', 'L', 'B'], 4, [3, 3, 5, 5, 10]), ...ladderHeap([6, 8], '−4')] },
  ],
  parts: [
    { name: 'The heap', lines: [2, 2], what: 'A min-heap for the climbs that have a ladder in the plan.', why: 'The climb that must give its ladder back is the smallest one, so it has to be on top.' },
    { name: 'Find a climb', lines: [3, 5], what: 'Look at the step from building i to i + 1. Skip it when it does not go up.', why: 'A free step needs no ladder. In the heap it would take the place of a real climb.' },
    { name: 'Repair the plan', lines: [6, 7], what: 'Give the new climb a ladder. If that is one too many, the smallest climb pays with bricks.', why: 'It does not matter whether the smallest climb is new or old. The code is the same.' },
    { name: 'Stop or go on', lines: [8, 10], what: 'If bricks is below 0, return i. After the loop, return the last building.', why: 'i is the building we stand on. The step to i + 1 is the one that failed.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which climb should be on top of the heap?', wrong: ['const heap = new Heap((a, b) => b - a);'], why: ['Now the highest climb is on top and gets paid with bricks. That is the most expensive choice.'] },
      { line: 7, q: 'The new climb is in the heap. How do we repair the plan?', wrong: ['if (heap.size > ladders) bricks -= climb;', 'if (heap.size >= ladders) bricks -= heap.pop();'], why: ['The new climb always pays here, even when an older climb on a ladder is smaller.', 'With as many climbs as ladders, all of them can keep a ladder. Here one ladder is never used.'] },
      { line: 8, q: 'When do we stop, and where are we?', wrong: ['if (bricks <= 0) return i;', 'if (bricks < 0) return i + 1;'], why: ['0 bricks left is fine: the climb is paid. Only below 0 is there too little.', 'The step to i + 1 is the one we could not pay, so we are still on i.'] },
    ],
  },
  say: [
    'One ladder takes any climb, so the best plan puts the ladders on the highest climbs and pays the rest with bricks.',
    'I do not know the later climbs, so I give each new climb a ladder first. The min-heap holds the climbs on ladders.',
    'If there is one too many, the smallest of them changes to bricks, even if it is an old one. I may do that because only the total of bricks counts.',
    'When bricks goes below 0, even the cheapest plan fails, so I return the building I stand on.',
    'With L ladders that is O(n log L) time and O(L) space.',
  ],
});

// ---------- 2542 ----------
// Example 3, columns sorted by nums2: indexes 2, 0, 1, 3. c1 and c2 colour the nums1 and nums2 cells by column.
const ORD = [2, 0, 1, 3], N1 = [14, 2, 1, 12], N2 = [13, 11, 7, 6];
const cols = (label, c1 = [], c2 = []) => G(label, [N1.map((v, i) => ({ v, c: c1[i] || '' })), N2.map((v, i) => ({ v, c: c2[i] || '' }))], { rh: ['nums1', 'nums2'], ch: ORD.map(i => `i=${i}`) });
const kept = (items, sum, best) => [L('heap: kept nums1 values, smallest first', items), L('numbers', [`sum: ${sum}`, `best: ${best}`])];

DSA.lesson(2542, {
  pic: d => [G('one column per index', [d.nums1.map(v => ({ v, c: '' })), d.nums2.map(v => ({ v, c: '' }))], { rh: ['nums1', 'nums2'], ch: d.nums1.map((_, i) => i) }), L('k', [d.k])],
  hand: {
    preset: 2,
    ask: 'Choose exactly 2 indexes. The score is their nums1 sum times their smallest nums2 value. What is the largest score?',
    why: 'Indexes 0 and 2: the sum is 2 + 14 = 16, and the smaller of 11 and 13 is 11. So the score is 16 × 11 = 176.',
    wrong: [
      [156, 'This takes the two largest nums1 values, 14 and 12. But index 3 brings the small value 6, and 26 × 6 is only 156.'],
      [182, 'This is 14 × 13, with index 2 alone. We must choose exactly two indexes.'],
      [338, 'This is 26 × 13, the best sum with the best nums2 value. The smallest nums2 value of the chosen indexes counts, and that is 6.'],
    ],
  },
  ideas: [
    {
      name: 'Take the largest nums1', cx: ['O(n log n)', 'O(n)'],
      say: 'The score needs a big sum. So take the k indexes with the largest nums1 values and work out their score.',
      code: ['function maxScore(nums1, nums2, k) {', '  const order = nums1.map((_, i) => i);', '  order.sort((a, b) => nums1[b] - nums1[a]);', '  const chosen = order.slice(0, k);', '  const sum = chosen.reduce((s, i) => s + nums1[i], 0);', '  return sum * Math.min(...chosen.map(i => nums2[i]));', '}'],
      fails: { d: { nums1: [2, 1, 14, 12], nums2: [11, 7, 13, 6], k: 2 }, why: 'It chooses 14 and 12. The nums2 value 6 beside the 12 makes the whole sum count only 6 times. With the small 2 in place of 12, it counts 11 times.' },
      learn: 'Two things pull in different directions, so fix one. Say which index has the smallest nums2. Then only the sum is open.',
    },
    {
      name: 'Try each smallest nums2', cx: ['O(n² log n)', 'O(n)'],
      say: 'Let each index i in turn be the one with the smallest nums2. Its partners need a nums2 at least as big. Of these, take the k − 1 largest nums1 values.',
      code: ['function maxScore(nums1, nums2, k) {', '  let best = 0;', '  for (let i = 0; i < nums1.length; i++) {', '    const partners = nums1.filter((_, j) => j !== i && nums2[j] >= nums2[i]);', '    if (partners.length < k - 1) continue;', '    partners.sort((a, b) => b - a);', '    const sum = partners.slice(0, k - 1).reduce((s, x) => s + x, nums1[i]);', '    best = Math.max(best, sum * nums2[i]);', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'For each index it searches all partners again and sorts them. But two indexes with nearly the same nums2 have nearly the same partners.' },
      learn: 'Go through the indexes from the largest nums2 to the smallest. Then partners are only added, and we just keep the k largest nums1 values.',
    },
  ],
  best: { name: 'Sort, heap of k values', cx: ['O(n log n)', 'O(n)'], steps: n => 2 * n * lg(n) },
  sizes: { of: 'indexes', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Example 3 with k = 2. The columns are sorted by nums2, the largest first. Each index i moves with both its values, because the two belong together.', panels: [cols('indexes by nums2, largest first')] },
    { ask: { q: 'Let index 0, with nums2 = 11, have the smallest nums2 of the choice. Where do its partners stand in this order?', right: 'Only to its left', wrong: ['Only to its right', 'On both sides'] },
      note: 'To the right nums2 is smaller, and then 11 would not be the smallest any more. On the left there is only index 2. So the sum is 14 + 2 = 16, and the score is 16 × 11 = 176. It is the best score so far.', panels: [cols('11 is the smallest nums2', ['sel', 'sel', 'out', 'out'], ['', 'on', 'out', 'out']), kept([2, 14], 16, 176)[1]] },
    { ask: { q: 'We move on to index 1. The multiplier is now 7 for every choice we make. We have 14, 2 and 1. Which two do we keep?', right: '14 and 2, the largest two', wrong: ['14 and 1, because 1 is the current one', '2 and 1, the two newest ones'] },
      note: 'With a fixed multiplier only the sum counts. So push 1, then pop the smallest value, and that is 1 again. The heap holds the k largest nums1 values seen so far. The code works out 16 × 7 = 112.', panels: [cols('1 comes in and goes out', ['sel', 'sel', 'bad', 'out'], ['', '', 'on', 'out']), ...kept([2, 14], 16, 176)] },
    { ask: { q: 'Index 1 is not in the choice, but we still multiplied by its 7. Why can this not make the answer wrong?', right: '7 is too low, so 112 is less than the real score', wrong: ['7 is the real smallest nums2 of 14 and 2', 'The code skips the score when the new value is popped'] },
      note: 'The values 14 and 2 belong to nums2 values 13 and 11. Their real score is 16 × 11 = 176, and we counted it one step earlier. A score that is too low can never win. So the code needs no special case.', panels: [cols('the real smallest nums2 is 11', ['sel', 'sel', 'bad', 'out'], ['sel', 'hit', 'bad', 'out']), ...kept([2, 14], 16, 176)] },
    { ask: { q: 'Last comes index 3 with nums1 = 12 and nums2 = 6. The value 2 was part of our best score. May we throw it out now?', right: 'Yes, best already remembers that score', wrong: ['Yes, because 26 × 6 is a better score', 'No, the best choice must stay in the heap'] },
      note: 'Each step asks a new question: what is the best sum for this multiplier? For 6 it is 14 + 12 = 26, and 26 × 6 = 156. That does not beat 176, so best stays. The heap is not the answer. It is the best sum for now.', panels: [cols('12 takes the place of 2', ['sel', 'bad', 'bad', 'sel'], ['', '', '', 'on']), ...kept([12, 14], 26, 176)] },
    { ask: { q: 'Say more indexes followed after this. When would we need the 2 that we threw out?', right: 'Never again', wrong: ['When a later nums1 value is smaller than 2', 'When we need a higher multiplier again'] },
      note: 'nums2 only goes down, so 14 and 12 may be used in every later step. These two are both larger than 2. With k larger values always ready, the 2 can never be in the best sum again. So a heap of k values is enough.', panels: [L('thrown out for good', [1, 2]), ...kept([12, 14], 26, 176)] },
  ],
  parts: [
    { name: 'Order the indexes', lines: [2, 3], what: 'Make a list of indexes and sort it by nums2, the largest first.', why: 'Sorting indexes keeps nums1[i] and nums2[i] together.' },
    { name: 'Set up', lines: [4, 5], what: 'A min-heap for the kept values, their sum, and the best score so far.', why: 'The value to throw out is the smallest one, so it must be on top. The sum saves us from adding up the heap each time.' },
    { name: 'Let the new value in', lines: [6, 8], what: 'Push nums1[i] and add it to the sum.', why: 'From here on, index i may be used in every choice.' },
    { name: 'Keep k values', lines: [9, 9], what: 'If there are k + 1 values, pop the smallest and take it off the sum.', why: 'The multiplier is fixed in this step, so the largest sum gives the best score.' },
    { name: 'Score this step', lines: [10, 12], what: 'With exactly k values, compare sum × nums2[i] with the best score.', why: 'With fewer than k values there is no allowed choice yet.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'In which order do we visit the indexes?', wrong: ['order.sort((a, b) => nums2[a] - nums2[b]);', 'order.sort((a, b) => nums1[b] - nums1[a]);'], why: ['From small to large, nums2[i] is the largest value so far, not the smallest. The scores become too high.', 'Sorted by nums1, nums2[i] says nothing about the values before it. A kept index can have a smaller nums2.'] },
      { line: 9, q: 'There is one value too many. What do we do?', wrong: ['if (heap.size > k) heap.pop();', 'if (heap.size > k) sum -= nums1[i];'], why: ['The value leaves the heap but stays in the sum, so the sum counts more than k values.', 'Nothing leaves the heap here. Its size stays above k, so line 10 never counts a score again. A large new value can never take the place of a small old one.'] },
      { line: 10, q: 'When and how do we count a score?', wrong: ['best = Math.max(best, sum * nums2[i]);', 'if (heap.size === k) best = sum * nums2[i];'], why: ['This also counts choices with fewer than k indexes. In example 3, 14 × 13 = 182 would win.', 'This keeps the last score, not the best one. Example 3 would end with 156.'] },
    ],
  },
  say: [
    'The score has two parts that pull against each other, so I fix one: the smallest nums2 value.',
    'I sort the indexes by nums2 from large to small. Then every index I have seen may stand together with the current one.',
    'A min-heap keeps the k largest nums1 values so far, and I keep their sum. When a larger value comes, the smallest one leaves for good.',
    'At each step with k values I score sum times the current nums2, and best remembers the highest score.',
    'The sort and the heap give O(n log n) time. The space is O(n).',
  ],
});
})();
