// Full lessons for js/problems/graph-5.js: walks over arrows, a copy of a graph, a product along a path, the cheapest tree, and a trip that uses every ticket.
(() => {
// A graph from spots { id: [x, y] }. cls and lab: id -> class or text under the circle. edges: [from, to, class, text]; dir: draw arrows.
const graph = (label, spots, edges, { cls = {}, lab = {}, dir = true, names = {} } = {}) => GR(label,
  Object.keys(spots).map(k => ({ id: k, v: names[k] || k, x: spots[k][0], y: spots[k][1], c: cls[k] || '', lab: lab[k] || '' })),
  edges.map(([a, b, c = '', w]) => Object.assign({ a: String(a), b: String(b), c, dir }, w === undefined ? {} : { w })));
const paint = groups => Object.fromEntries(Object.entries(groups).flatMap(([c, ids]) => [...ids].map(id => [id, c])));   // { hit: '02' } -> { 0: 'hit', 2: 'hit' }

// 841: six rooms. Rooms 4 and 5 hold each other's key.
const ROOMS = [[2], [0], [1, 3], [], [5], [4]];
const P841 = { 0: [0.08, 0.1], 2: [0.45, 0.45], 1: [0.08, 0.8], 3: [0.62, 0.92], 4: [0.95, 0.1], 5: [0.95, 0.62] };
const doors = (label, groups, hot = []) => graph(label, P841, ROOMS.flatMap((keys, r) => keys.map(k => [r, k, hot.includes(`${r}${k}`) ? 'on' : ''])), { cls: paint(groups) });
const keysIn = L('keys in each room', ROOMS.map((k, i) => `${i}: ${k.join(', ') || 'none'}`));

DSA.lesson(841, {
  hand: {
    ask: 'Room 0 is open. The lists show the keys in rooms 0, 1, 2 and 3. Can you enter every room?',
    why: 'Room 0 gives the keys 1 and 3. The keys in rooms 1 and 3 are only for rooms that are open already. The key of room 2 lies in room 2.',
    wrong: [[true, 'Every number stands in some list, also 2. But key 2 lies behind the locked door of room 2 itself.']],
  },
  ideas: [
    {
      name: 'Is there a key?', cx: ['O(rooms + keys)', 'O(rooms)'],
      say: 'Put the keys of all rooms into one set. If every room except room 0 has a key, all doors can be opened.',
      code: ['function canVisitAllRooms(rooms) {', '  const keys = new Set([0]);', '  for (const room of rooms)', '    for (const key of room) keys.add(key);', '  return keys.size === rooms.length;', '}'],
      fails: { d: { rooms: [[1], [], [3], [2]] }, why: 'Key 3 lies in room 2 and key 2 lies in room 3. Both keys exist, but both rooms are locked, so nobody can take them.' },
      learn: 'A key counts only when it lies in a room that we can enter.',
    },
    {
      name: 'One pass by number', cx: ['O(rooms + keys)', 'O(rooms)'],
      say: 'Go through the rooms 0, 1, 2 and so on. If a room is open by now, take its keys and open those rooms.',
      code: ['function canVisitAllRooms(rooms) {', '  const open = rooms.map((_, i) => i === 0);', '  for (let i = 0; i < rooms.length; i++) {', '    if (!open[i]) continue;', '    for (const key of rooms[i]) open[key] = true;', '  }', '  return open.every(Boolean);', '}'],
      fails: { d: { rooms: [[2], [3], [1], []] }, why: 'When the loop is at room 1, that room is still locked. Its key is found later, in room 2. The loop never comes back, so key 3 stays in room 1.' },
      learn: 'The keys decide the order of the rooms, not the numbers. So keep a list of open rooms that we still have to enter.',
    },
  ],
  best: { name: 'Follow the keys', cx: ['O(rooms + keys)', 'O(rooms)'] },
  see: () => [
    { note: 'A new example with six rooms. An arrow from 2 to 1 means: room 2 holds the key of room 1. Now the question is: which rooms can we get to from room 0 along the arrows? An open room stays open, so we can always walk back.', panels: [doors('keys as arrows', { hit: '0' }), keysIn] },
    { ask: { q: 'Room 0 gives key 2. In room 2 lie the keys 1 and 3, but we can only enter one room at a time. What happens to the other key?', right: 'We note it and use it later', wrong: ['We must come back to room 2 for it', 'It is lost if the next room is a dead end'] },
      note: 'We keep two things. seen holds every room whose key we have. stack holds the rooms from seen that we have not entered yet. Now 1 and 3 are in both.', panels: [doors('after room 2', { pre: '0', on: '2', sel: '13' }, ['21', '23']), L('seen', [0, 2, 1, 3]), L('stack', [1, 3], 'stack')] },
    { ask: { q: 'Room 3 is empty. Then we enter room 1 and find key 0. What if the code always put the room of a key on the stack, without a check?', right: 'It would walk 0, 2, 1, 0 … forever', wrong: ['It would only do one useless step', 'It would stop too early, with rooms left out'] },
      note: 'Room 0 leads to 2, room 2 to 1, and room 1 back to 0. So a key is used only if its room is not in seen. Room 0 is, so key 0 is skipped.', panels: [doors('room 1 holds the key of room 0', { pre: '023', on: '1' }, ['10']), L('seen', [0, 2, 1, 3]), L('stack', [], 'stack')] },
    { ask: { q: 'The stack is empty, and rooms 4 and 5 are still locked. Why?', right: 'No room we entered holds key 4 or key 5', wrong: ['We entered the rooms in an unlucky order', 'The keys 4 and 5 lie in no room at all'] },
      note: 'We entered every room in seen and used every key in it. So no other door can be opened, in any order. seen holds 4 of the 6 rooms, and the answer is false.', panels: [doors('4 and 5 hold only each other’s key', { hit: '0123', bad: '45' }, ['45', '54']), L('seen', [0, 1, 2, 3])] },
  ],
  parts: [
    { name: 'Start in room 0', lines: [2, 3], what: 'Room 0 is seen, and it is the first room to enter.', why: 'It is open from the start. It counts even if no room holds its key.' },
    { name: 'Enter a room', lines: [4, 5], what: 'As long as an open room is waiting, take one from the stack.', why: 'The order does not matter. Every room on the stack gets its turn.' },
    { name: 'Use its keys', lines: [6, 10], what: 'For each key of a new room, mark that room as seen and put it on the stack.', why: 'Marking at once keeps a room from going on the stack twice, even if two rooms hold its key.' },
    { name: 'Compare', lines: [12, 12], what: 'Check that seen holds as many rooms as there are.', why: 'seen holds each room once and only rooms we can enter. So equal sizes mean all rooms.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which rooms are seen before we start?', wrong: ['const seen = new Set();'], why: ['Room 0 is open without a key. If no room holds key 0, it is never counted, and the size is one too small.'] },
      { line: 7, q: 'When do we skip a key?', wrong: ['if (seen.has(room)) continue;', 'if (seen.has(key)) return false;'], why: ['room is the room we stand in. It is always in seen, so every key is skipped.', 'A key of an open room is useless, but it does no harm. The other keys can still open every room.'] },
      { line: 12, q: 'When is the answer true?', wrong: ['return stack.length === 0;', 'return seen.has(rooms.length - 1);'], why: ['The stack is always empty after the loop, so this is always true.', 'This asks only about the last room. Another room can still be locked.'] },
    ],
  },
  say: [
    'I see the rooms as a graph. A key in room a for room b is an arrow from a to b.',
    'It is not enough that a key exists. I must reach the room it lies in. So the question is which rooms I can reach from room 0.',
    'I walk with a stack, and a set of seen rooms stops me from going in circles. At the end I compare the size of the set with the number of rooms.',
    'Every room is entered at most once and every key is read once. That is O(rooms + keys) time and O(rooms) space.',
  ],
});

// 1466: example 1. Roads are written as 'ab' for a -> b.
const P1466 = { 0: [0.5, 0.02], 4: [0.18, 0.4], 1: [0.78, 0.4], 5: [0.05, 0.88], 3: [0.6, 0.72], 2: [0.95, 0.92] };
const ROADS = ['01', '13', '23', '40', '45'];
const roads = (label, groups, col = {}, list = ROADS) => { const c = {}; Object.entries(col).forEach(([k, xs]) => xs.forEach(x => { c[x] = k; })); return graph(label, P1466, list.map(r => [r[0], r[1], c[r] || '']), { cls: paint(groups) }); };

DSA.lesson(1466, {
  hand: {
    ask: 'Every city must be able to drive to city 0. How many roads must be turned around?',
    why: 'City 1 needs 0 → 1 turned, city 3 also needs 1 → 3 turned, and city 5 needs 4 → 5 turned. The other two roads are right.',
    wrong: [
      [1, 'This looks only at the roads that touch city 0. But cities 3 and 5 cannot get to city 1 or 4 yet.'],
      [2, 'These would be the two roads toward city 0. They are already right. The task asks for the wrong ones.'],
    ],
  },
  ideas: [
    {
      name: 'Drive out from city 0', cx: ['O(n)', 'O(n)'],
      say: 'A wrong road leads away from city 0. So start in city 0, drive along the roads, and count every road you use.',
      code: ['function minReorder(n, connections) {', '  const adj = Array.from({ length: n }, () => []);', '  for (const [a, b] of connections) adj[a].push(b);', '  const stack = [0];', '  let changes = 0;', '  while (stack.length)', '    for (const next of adj[stack.pop()]) {', '      changes++;', '      stack.push(next);', '    }', '  return changes;', '}'],
      fails: { d: { n: 3, connections: [[1, 0], [1, 2]] }, why: 'The road 1 → 0 is right, so nobody can drive from 0 to 1. The walk stops in city 0 and never sees the wrong road 1 → 2 behind it.' },
      learn: 'The walk must cross every road, also against its arrow. But it must still know where the arrow points.',
    },
    {
      name: 'Grow a known group', cx: ['O(n²)', 'O(n)'],
      say: 'Start with city 0 as the known group. Look for a road with one end in the group. If it starts in the group, it leads away. Then the other end joins the group.',
      code: ['function minReorder(n, connections) {', '  const known = new Set([0]);', '  let changes = 0;', '  while (known.size < n)', '    for (const [a, b] of connections) {', '      if (known.has(a) === known.has(b)) continue;   // both ends or no end', '      if (known.has(a)) changes++;', '      known.add(a).add(b);', '    }', '  return changes;', '}'],
      slow: { steps: n => n * n, why: 'If the roads stand in a bad order, each pass over the whole list adds only one city. So there can be n passes over n roads.' },
      learn: 'Each city needs only its own roads. Store them with the city, in both directions.',
    },
  ],
  best: { name: 'Walk with a flag', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'cities', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'City 2 wants to drive to city 0. How many roads on its way must be turned?', right: '2', wrong: ['1', '3'], show: [roads('the roads of example 1', { hit: '0', on: '2' })] },
      note: 'The way is 2, 3, 1, 0. Without directions there is only this one way, so we cannot choose another. Every road on it must point toward city 0. The road 2 → 3 does, but 1 → 3 and 0 → 1 do not.', panels: [roads('the only way from city 2 to city 0', { hit: '0', on: '2', sel: '13' }, { bad: ['01', '13'], on: ['23'] })] },
    { ask: { q: 'Now take only the pair [1, 3] from the input. What must we know to say if this road is wrong?', right: 'Which of the two cities is nearer to city 0', wrong: ['How many roads start in city 1', 'Which of the two numbers is smaller'] },
      note: 'City 1 is nearer, and the road starts there. So it points away from city 0. A walk that starts in city 0 always meets the nearer end of a road first. It can judge each road when it crosses it.', panels: [roads('city 1 is the nearer end', { hit: '0', sel: '1' }, { bad: ['13'] })] },
    { ask: { q: 'The walk must cross 4 → 0 from city 0. So this road goes into the lists of both cities, with a flag called away. It is 1 if we cross along the arrow. Which flags are right?', right: '1 in the list of 4, 0 in the list of 0', wrong: ['1 in both lists', '0 in the list of 4, 1 in the list of 0'] },
      note: 'One road, two entries. From city 4 we cross it along the arrow: 1. From city 0 we cross it against the arrow: 0. Each entry is [next city, away].', panels: [roads('the road 4 → 0', { on: '04' }, { on: ['40'] }), L('lists of 0 and 4', ['0: [1, 1] [4, 0]', '4: [0, 1] [5, 1]'])] },
    { note: 'The walk starts in city 0. The road to 1 has flag 1, so it must be turned: changes is 1. The road to 4 has flag 0, so nothing is added. Both cities wait on the stack.', panels: [roads('city 0 has judged its roads', { on: '0', sel: '14' }, { bad: ['01'], on: ['40'] }), L('stack', [1, 4], 'stack'), L('changes', [1])] },
    { ask: { q: 'City 4 is next. Its list is [0, 1] and [5, 1]. The first entry has flag 1. Why do we not count it?', right: 'City 0 is seen, so this road is judged already', wrong: ['The flag is wrong, it should be 0', 'Roads that touch city 0 are never counted'] },
      note: 'This is the road we came on. From city 0 its flag was 0, and that was the right side to judge it from. We skip seen cities. The road to 5 is new and has flag 1: changes is 2.', panels: [roads('city 4 looks at 0 and 5', { pre: '0', on: '4', sel: '15' }, { bad: ['01', '45'], on: ['40'] }), L('stack', [1, 5], 'stack'), L('changes', [2])] },
    { note: 'City 5 adds nothing. City 1 adds 1 → 3, and city 3 finds that 2 → 3 is right. So changes is 3. Here the three roads are turned (thick arrows), and every arrow leads toward city 0.', panels: [roads('after turning three roads', { hit: '0' }, { on: ['10', '31', '54'] }, ['10', '31', '23', '40', '54']), L('changes', [3])] },
  ],
  parts: [
    { name: 'Lists for both ways', lines: [2, 6], what: 'Put each road into the lists of both cities, with flag 1 along the arrow and flag 0 against it.', why: 'The walk can cross every road, and the flag remembers its real direction.' },
    { name: 'Start in city 0', lines: [7, 10], what: 'City 0 is seen and waits on the stack. No road is counted yet.', why: 'From here each road is met at its nearer end.' },
    { name: 'Take a city', lines: [11, 13], what: 'Take a city from the stack and go through its list.', why: 'Only its own roads are read, not the whole input.' },
    { name: 'Judge the road', lines: [14, 17], what: 'Skip a seen city. For a new one, add the flag and let the city wait on the stack.', why: 'The flag is 1 exactly when the road points away from city 0.' },
    { name: 'Answer', lines: [20, 20], what: 'Return the number of wrong roads.', why: 'Each of them must be turned, and turning them is enough.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'The road goes from a to b. What do we put into the list of a?', wrong: ['adj[a].push([b, 0]);'], why: ['From a we cross the road along its arrow, so away must be 1. With 0, no road is ever counted.'] },
      { line: 5, q: 'And what goes into the list of b?', wrong: ['adj[b].push([a, 1]);'], why: ['From b we cross the road against its arrow. With flag 1, roads that already lead to city 0 are counted too.'] },
      { line: 14, q: 'Which entries do we skip?', wrong: ['if (away === 0) continue;', 'if (seen[city]) continue;'], why: ['The walk must also cross right roads, or it misses the wrong roads behind them.', 'city is the city we stand in. It is always seen, so every road is skipped.'] },
      { line: 16, q: 'What do we add for this road?', wrong: ['changes++;', 'changes += 1 - away;'], why: ['This counts every road, also the ones that already point toward city 0.', 'This counts the right roads. A road with flag 1 is a wrong one.'] },
    ],
  },
  say: [
    'Without directions the roads are a tree, so each city has only one way to city 0. Every road on it must point toward city 0.',
    'I walk from city 0 outward. If a road points in my walking direction, it leads away from 0 and must be turned.',
    'I must also get past roads that point toward 0. So I store each road in both lists, with a flag for its real direction.',
    'Each road is judged once, from its nearer end. That is O(n) time and O(n) space.',
  ],
});

// 133: example 2 on the left, its copy on the right. links: 'ab' means b′ is in the list of a′.
const P133 = { 1: [0.02, 0.1], 2: [0.36, 0.1], 3: [0.19, 0.5], 4: [0.19, 0.95], c1: [0.64, 0.1], c2: [0.98, 0.1], c3: [0.81, 0.5], c4: [0.81, 0.95] };
const twin = (label, made, links, groups = {}) => {
  const spots = Object.fromEntries(Object.entries(P133).filter(([k]) => k[0] !== 'c' || made.includes(k[1]))), both = ['12', '13', '23', '34'].flatMap(e => [e, e[1] + e[0]]);
  return graph(label, spots, both.map(e => [e[0], e[1]]).concat(links.map(e => ['c' + e[0], 'c' + e[1], 'hit'])),
    { cls: Object.assign(Object.fromEntries([...made].map(k => ['c' + k, 'hit'])), paint(groups)), names: Object.fromEntries([...'1234'].map(k => ['c' + k, k + '′'])) });
};
const mapOf = made => L('copies: old node → new node', [...made].map(k => `${k} → ${k}′`));
const calls = (...xs) => L('open calls', xs.map(x => (x === '…' ? x : `copy(${x})`)), 'stack');

DSA.lesson(133, {
  hand: {
    ask: 'The graph is a ring: 1, 2, 3, 4 and back to 1. Which lists must the copy have?',
    why: 'The copy has the same four lists with the same values in the same order. Only the node objects are new.',
    wrong: [
      [[[2], [3], [4], [1]], 'Here each node knows only the next one. An edge goes both ways, so each node has two neighbours.'],
      [[[2, 4], [3, 1], [4, 2], [1, 3]], 'The edges are right, but some lists have another order. Each list must keep the order of the old one.'],
    ],
  },
  ideas: [
    {
      name: 'Copy one node', cx: ['O(neighbours)', 'O(neighbours)'],
      say: 'Make a new node with the same value and a new array with the same neighbours.',
      code: ['function cloneGraph(node) {', '  if (!node) return null;', '  return { val: node.val, neighbors: [...node.neighbors] };', '}'],
      fails: { d: { adj: [[2], [1]] }, why: 'The array is new, but the nodes in it are the old ones. After one step from the new node 1 we stand in the old graph.' },
      learn: 'Each neighbour must be copied too, and its neighbours as well. So the copy function calls itself.',
    },
    {
      name: 'Skip seen nodes', cx: ['O(nodes + edges)', 'O(nodes)'],
      say: 'Call the copy function for each neighbour. In a ring this would never end. So keep a set of seen nodes and skip them.',
      code: ['function cloneGraph(node) {', '  const seen = new Set();', '  const copy = orig => {', '    seen.add(orig);', '    const c = { val: orig.val, neighbors: [] };', '    for (const nb of orig.neighbors)', '      if (!seen.has(nb)) c.neighbors.push(copy(nb));', '    return c;', '  };', '  return node ? copy(node) : null;', '}'],
      fails: { d: { adj: [[2], [1]] }, why: 'Node 2 has the neighbour 1. Node 1 is seen, so it is skipped, and the list of the new node 2 stays empty. The walk ends, but the link back is lost.' },
      learn: 'For a seen node we still need its copy. A set only says yes or no. A map can lead from old to new.',
    },
  ],
  best: { name: 'Map from old to new', cx: ['O(nodes + edges)', 'O(nodes)'] },
  see: () => [
    { note: 'This is example 2. On the left is the old graph. We write 1′ for the copy of node 1. The call copy(1) makes 1′ with an empty list. To fill the list, it needs the copies of 2 and 3. So it calls copy(2) and waits.', panels: [twin('old graph and copy', '1', [], { on: '1' }), mapOf('1'), calls(1)] },
    { ask: { q: 'copy(2) makes 2′ and looks at its first neighbour, node 1. But copy(1) is still waiting, and the list of 1′ is empty. What should 2′ get for node 1?', right: '1′, even with its empty list', wrong: ['A second new node with value 1', 'Nothing, because node 1 was seen before'] },
      note: 'A link only needs the object, not its finished list. 1′ exists, and there is only one 1′. When copy(1) fills its list later, 2′ sees the full list too, because it points to the same object.', panels: [twin('2′ points to the unfinished 1′', '12', ['21'], { on: '2' }), mapOf('12'), calls(1, 2)] },
    { ask: { q: 'So copy(2) must find 1′ in the map. What if copy(1) stored 1′ only after its loop over the neighbours?', right: 'copy(1) and copy(2) would call each other forever', wrong: ['1′ would be in the map with an empty list', 'The nodes would only be stored in another order'] },
      note: 'copy(1) waits for copy(2) inside its loop, so it would not have stored anything yet. The map is empty, and copy(2) starts copy(1) again. So first store the new node, then visit the neighbours.', panels: [L('copies, when stored too late', []), calls(1, 2, 1, 2, '…')] },
    { note: 'With the right order the walk goes on. copy(2) calls copy(3). Node 3 finds 1′ and 2′ in the map, and only node 4 is new. Node 4 finds 3′ in the map, although copy(3) is still open.', panels: [twin('4′ is made last', '1234', ['21', '31', '32', '43'], { on: '4' }), mapOf('1234'), calls(1, 2, 3, 4)] },
    { ask: { q: 'The calls for 4, 3 and 2 end, one after the other. Now copy(1) goes on with its second neighbour, node 3. What does this new copy(3) do?', right: 'It returns 3′ from the map', wrong: ['It visits 1, 2 and 4 once more', 'It makes another 3′ for this link'] },
      note: 'Every edge is there in both directions, because each new node filled its own list. One walk is enough: when a link needs a copy that is missing, copy makes it at that moment.', panels: [twin('the finished copy', '1234', ['12', '21', '13', '31', '23', '32', '34', '43']), mapOf('1234')] },
  ],
  parts: [
    { name: 'The map', lines: [2, 3], what: 'Keep one new node for each old node. The key is the old node object.', why: 'All calls share this map, so they all find the same copies.' },
    { name: 'Known already?', lines: [4, 4], what: 'If the node has a copy, return that copy.', why: 'This ends the walk in a ring, and the caller still gets its link.' },
    { name: 'Make and store', lines: [5, 6], what: 'Make the new node with an empty list and put it into the map.', why: 'Now every later call can find it, even before its list is full.' },
    { name: 'Fill the list', lines: [7, 8], what: 'Copy each neighbour, add the result to the list, and return the new node.', why: 'copy always returns a new node. So no old node can get into the list.' },
    { name: 'Start', lines: [10, 10], what: 'Copy the given node, or return null for an empty graph.', why: 'All nodes are joined, so one start reaches the whole graph.' },
  ],
  build: {
    blocks: [[4, 4], [5, 5], [6, 6], [7, 7]],
    tips: [
      [2, 1, 'Here c goes into the map before it is made.'],
      [3, 1, 'The loop fills the list of c, but c does not exist yet.'],
      [3, 2, 'The loop runs before c is stored. A ring leads back to this node, the map does not know it, and the calls never end.'],
      [2, 0, 'c is stored and then found at once. The function returns it with an empty list, before any neighbour is copied.'],
      [3, 0, 'The neighbours are visited before the map is asked. In a ring the calls never end.'],
    ],
  },
  say: [
    'Every link in the copy must lead to a new node, and each old node must have exactly one new node. So I keep a map from old to new.',
    'copy of a node looks into the map first. If the node is there, I return its copy. That also stops the walk in a ring.',
    'If not, I make the new node and store it before I visit the neighbours. A ring can lead back to it while its list is still empty.',
    'Each node is made once and each link is followed once. That is O(nodes + edges) time, and O(nodes) space for the map and the calls.',
  ],
});

// 399: example 3. a = 6, b = 3, c = 1 and d = 2 fit all its equations.
const P399 = { b: [0.05, 0.1], a: [0.4, 0.5], c: [0.95, 0.35], d: [0.75, 0.95] };
const ratio = (label, edges, groups = {}) => graph(label, P399, edges, { cls: paint(groups) });
const ONE = [['a', 'b', '', '2'], ['a', 'c', '', '6'], ['c', 'd', '', '0.5']];
const lit = (...on) => ONE.map(e => [e[0], e[1], on.includes(e[0] + e[1]) ? 'on' : '', e[3]]);

DSA.lesson(399, {
  hand: {
    ask: 'a ÷ b = 2 and b ÷ c = 3. What are a ÷ c, c ÷ a, a ÷ e and x ÷ x?',
    why: 'Take c = 1. Then b = 3 and a = 6. So a ÷ c = 6 and c ÷ a = 1 ÷ 6. No equation knows e or x, so both answers are −1.',
    wrong: [
      [[5, 0.2, -1, -1], 'Here 2 and 3 are added. But a is 2 times b, and b is 3 times c. So a is 2 × 3 times c.'],
      [[6, 0.16666666666666666, -1, 1], 'The name x stands in no equation. The task wants −1 for it, also for x ÷ x.'],
      [[6, -1, -1, -1], 'c ÷ a is known too. It is a ÷ c turned upside down.'],
    ],
  },
  ideas: [
    {
      name: 'Look it up', cx: ['O(E + Q)', 'O(E)'],
      say: 'Store each equation in a map under its two names. For a query, look up the same two names.',
      code: ['function calcEquation(equations, values, queries) {', '  const known = new Map();', '  equations.forEach(([a, b], i) => known.set(a + "/" + b, values[i]));', '  return queries.map(([a, b]) => known.get(a + "/" + b) ?? -1);', '}'],
      fails: { d: { equations: [['a', 'b'], ['b', 'c']], values: [2, 3], queries: [['a', 'b'], ['a', 'c']] }, why: 'No equation has the names a and c together. But a is 2 times b, and b is 3 times c, so a ÷ c = 6 follows from the two.' },
      learn: 'An answer can need several equations, one after the other.',
    },
    {
      name: 'Follow one chain', cx: ['O(Q × E²)', 'O(1)'],
      say: 'Start at the first name. Find an equation that begins with it, multiply by its value, and go on with its second name.',
      code: ['function calcEquation(equations, values, queries) {', '  return queries.map(([from, to]) => {', '    let cur = from, product = 1;', '    while (cur !== to) {', '      const i = equations.findIndex(e => e[0] === cur);', '      if (i === -1) return -1;', '      product *= values[i];', '      cur = equations[i][1];', '    }', '    return product;', '  });', '}'],
      fails: { d: { equations: [['a', 'b'], ['a', 'c'], ['c', 'd']], values: [2, 6, 0.5], queries: [['a', 'd'], ['b', 'd']] }, why: 'For a ÷ d it takes the first equation with a, comes to b and is stuck. For b ÷ d it cannot even start, because no equation begins with b.' },
      learn: 'A name can have several ways on, and we must be able to use an equation backwards. This is a search in a graph.',
    },
  ],
  best: { name: 'Multiply along a path', cx: ['O(Q × (V + E))', 'O(V + E)'] },
  see: () => [
    { ask: { q: 'We know a ÷ c = 6 and c ÷ d = 0.5. What is a ÷ d?', right: '6 × 0.5 = 3', wrong: ['6 ÷ 0.5 = 12', '6 + 0.5 = 6.5'], show: [ratio('two equations as arrows', [['a', 'c', '', '6'], ['c', 'd', '', '0.5']])] },
      note: '(a ÷ c) × (c ÷ d) divides by c and multiplies by c again. So a ÷ d is left. Try it with a = 6 and d = 2: 6 ÷ 2 = 3. On a path we multiply, and the names in the middle drop out.', panels: [ratio('from a over c to d', [['a', 'c', 'on', '6'], ['c', 'd', 'on', '0.5']], { sel: 'ad', out: 'b' }), G('numbers that fit', [[6, 3, 1, 2].map(v => ({ v, c: '' }))], { ch: ['a', 'b', 'c', 'd'] })] },
    { ask: { q: 'The arrow from a to b carries 2, because a ÷ b = 2. We also want to walk from b to a. Which number must this way carry?', right: '1 ÷ 2', wrong: ['2', '−2'] },
      note: 'From b to a the number is b ÷ a. This is a ÷ b turned upside down: 1 ÷ 2. If we walk from a to b and back, we get 2 × 1/2 = 1, and that is a ÷ a. So each equation gives two arrows.', panels: [ratio('the ways back', [['b', 'a', 'on', '1/2'], ['c', 'a', '', '1/6'], ['d', 'c', '', '2']], { on: 'ab' }), G('each equation gives two arrows', [['2', '6', '0.5'], ['1/2', '1/6', '2']].map(r => r.map((v, j) => ({ v, c: j ? '' : 'on' }))), { rh: ['forward', 'back'], ch: ['a, b', 'a, c', 'c, d'] })] },
    { ask: { q: 'The query is b ÷ d. The path is b, a, c, d. What is the answer?', right: '1/2 × 6 × 0.5 = 1.5', wrong: ['2 × 6 × 0.5 = 6', '1/2 × 6 × 2 = 6'] },
      note: 'Each arrow is read in the direction we walk: b ÷ a is 1/2, a ÷ c is 6, and c ÷ d is 0.5. With the numbers from before, b = 3 and d = 2, and 3 ÷ 2 is also 1.5.', panels: [ratio('from b to d', [['b', 'a', 'on', '1/2'], ['a', 'c', 'on', '6'], ['c', 'd', 'on', '0.5']], { sel: 'bd' })] },
    { ask: { q: 'Now we must find the path. The query is a ÷ d. The call dfs(a) tries its first neighbour, b. From b the only arrow leads back to a. What now?', right: 'b gives back −1, and a tries c', wrong: ['The answer to a ÷ d is −1', 'The search starts again from d'] },
      note: 'Names on our way are in seen, so b may not go back to a. b has no other way, and it gives back −1: no path from here. This is not the end. a goes on with its next neighbour.', panels: [ratio('b is a dead end', lit('ac'), { on: 'a', bad: 'b', sel: 'd' }), L('neighbours of a', ['b: −1', 'c: next'])] },
    { ask: { q: 'dfs(x) gives back x ÷ d. The search comes from a over c to d itself. What must dfs(d) give back?', right: '1', wrong: ['0', '0.5'] },
      note: 'd ÷ d = 1. Then each call multiplies its arrow by the result it gets. dfs(c) gives 0.5 × 1, and dfs(a) gives 6 × 0.5 = 3. In the code, the arrow is w and the result behind it is rest.', panels: [ratio('the results come back', lit('ac', 'cd'), { hit: 'acd', bad: 'b' }), L('open calls', ['dfs(a) = 6 × 0.5', 'dfs(c) = 0.5 × 1', 'dfs(d) = 1'], 'stack')] },
    { ask: { q: 'A query asks for x ÷ x, and x stands in no equation. What would dfs give back for it?', right: '1, because start and target are equal', wrong: ['−1, because x has no arrows', '0, because x has no value'] },
      note: 'But the task wants −1 for an unknown name. So first check that both names stand in the graph, and only then search. If both are known but no path joins them, the search itself gives −1.', panels: [G('check before the search', [['a ÷ d', 'both known', '3'], ['a ÷ a', 'both known', '1'], ['x ÷ x', 'unknown', '−1']].map((r, i) => r.map((v, j) => ({ v, c: j === 2 ? (i === 2 ? 'bad' : 'hit') : '' }))), { ch: ['query', 'names', 'result'] })] },
  ],
  parts: [
    { name: 'Two arrows each', lines: [2, 4], what: 'For a ÷ b = v, store v on the way from a to b, and 1 ÷ v on the way back.', why: 'Now a path can use each equation in both directions.' },
    { name: 'At the target', lines: [5, 6], what: 'dfs gives back cur ÷ target. At the target itself this is 1.', why: 'A name divided by itself is 1, and × 1 changes nothing in the product.' },
    { name: 'Try each way', lines: [7, 13], what: 'Mark the name and search from each neighbour that is not seen. When one finds the target, multiply by the arrow and return.', why: 'A −1 from one neighbour only means that this way is a dead end. The final −1 comes after all of them.' },
    { name: 'Answer the queries', lines: [15, 15], what: 'Check that both names are known. Then search with a new, empty seen set.', why: 'Each query is its own search. Old marks would block its path.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which arrows does one equation give?', wrong: ['equations.forEach(([a, b], i) => { link(a, b, values[i]); link(b, a, values[i]); });', 'equations.forEach(([a, b], i) => { link(a, b, values[i]); link(b, a, -values[i]); });'], why: ['With a ÷ b = 2 this also says b ÷ a = 2. The way back must carry 1 ÷ 2.', 'A minus sign undoes an addition. Here we multiply, so the way back needs 1 divided by the value.'] },
      { line: 6, q: 'What does dfs give back when it is at the target?', wrong: ['if (cur === target) return 0;'], why: ['The results are multiplied, so a 0 at the end makes every answer 0.'] },
      { line: 11, q: 'What do we do with the result of a neighbour?', wrong: ['return w * rest;', 'if (rest !== -1) return rest / w;'], why: ['A dead end gives −1. This line returns −w at once and never tries the next neighbour.', 'w is cur ÷ next and rest is next ÷ target. Only the product gives cur ÷ target.'] },
      { line: 15, q: 'How is each query answered?', wrong: ['return queries.map(([a, b]) => (a === b ? 1 : adj.has(a) && adj.has(b) ? dfs(a, b, new Set()) : -1));'], why: ['This gives 1 for x ÷ x, also when x stands in no equation. The task wants −1 there.'] },
    ],
  },
  say: [
    'Each equation a ÷ b = v is an arrow from a to b with the number v.',
    'On a path I multiply the numbers. The names in the middle cancel, so the product is the first name divided by the last.',
    'I also need the way back from b to a. There the number is 1 divided by v.',
    'For each query I check that both names are known, and then search a path with DFS. A dead end gives −1, and I try the next neighbour.',
    'One query costs O(V + E) time, and the graph needs O(V + E) space.',
  ],
});

// 1584: example 1, each point at its place on the plane. Links are 'ab'.
const PTS = [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]];
const P1584 = Object.fromEntries(PTS.map(([x, y], i) => [i, [x / 7, (10 - y) / 10]]));
const far = (a, b) => Math.abs(PTS[a][0] - PTS[b][0]) + Math.abs(PTS[a][1] - PTS[b][1]);
const plane = (label, links, groups = {}, col = {}) => graph(label, P1584, links.map(l => [l[0], l[1], Object.keys(col).find(c => col[c].includes(l)) || '', String(far(l[0], l[1]))]), { cls: paint(groups), dir: false });
const distRow = (vals, group, on, u) => A('dist (index = point)', vals, { cls: i => (on.includes(i) ? 'on' : group.includes(i) ? 'pre' : ''), ptrs: u === undefined ? [] : [{ n: 'u', i: u, c: 'p1' }] });

DSA.lesson(1584, {
  hand: {
    ask: 'A link costs the difference in x plus the difference in y. What is the smallest cost to connect all five points?',
    why: 'Link [2, 2] to [0, 0] for 4, to [5, 2] for 3 and to [3, 10] for 9. Link [5, 2] to [7, 0] for 4. Together 20.',
    wrong: [
      [31, 'This links every point directly to [0, 0]: 4 + 13 + 7 + 7. A point may also be connected through other points.'],
      [11, 'This leaves out [3, 10], because it is far away. But all points must be connected.'],
    ],
  },
  ideas: [
    {
      name: 'Go to the nearest', cx: ['O(n²)', 'O(n)'],
      say: 'Start at point 0. Link it to the nearest point that is not used yet, go there, and do the same again.',
      code: ['function minCostConnectPoints(points) {', '  const cost = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);', '  const left = points.slice(1);', '  let at = points[0], total = 0;', '  while (left.length) {', '    let k = 0;', '    for (let i = 1; i < left.length; i++) if (cost(at, left[i]) < cost(at, left[k])) k = i;', '    total += cost(at, left[k]);', '    at = left.splice(k, 1)[0];', '  }', '  return total;', '}'],
      fails: { d: { points: [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]] }, why: 'At the end it stands at [7, 0] and pays 14 to get to [3, 10]. But [2, 2] is already linked, and from there it costs only 9.' },
      learn: 'We do not walk. The next link may start at any point that is already connected.',
    },
    {
      name: 'Try every link out', cx: ['O(n³)', 'O(n)'],
      say: 'Keep the group of connected points. In each round, compare all links from the group to a point outside, and take the cheapest.',
      code: ['function minCostConnectPoints(points) {', '  const n = points.length, group = [0], outside = new Set(points.keys());', '  const cost = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);', '  let total = 0;', '  outside.delete(0);', '  while (outside.size) {', '    let best = Infinity, add = -1;', '    for (const a of group)', '      for (const b of outside) {', '        const c = cost(points[a], points[b]);', '        if (c < best) { best = c; add = b; }', '      }', '    total += best;', '    group.push(add);', '    outside.delete(add);', '  }', '  return total;', '}'],
      slow: { steps: n => (n ** 3 - n) / 6, why: 'Every round measures all links between the group and the outside again. Most of them were measured in the round before.' },
      learn: 'Two things are open: why is the cheapest link always safe, and how do we find it without measuring all again?',
    },
  ],
  best: { name: 'Keep the cheapest link', cx: ['O(n²)', 'O(n)'], steps: n => 2 * n * n },
  sizes: { of: 'points', n: [50, 200, 1000] },
  see: () => [
    { note: 'First question: why is the cheapest link safe? Say 0 and 1 are the group. The table shows all links from the group to the outside. Any full answer needs at least one of them. The cheapest is 1 – 3, and it costs 3.', panels: [plane('the group is {0, 1}', ['01', '13'], { hit: '01' }, { on: ['13'] }), G('cost of each link out of the group', [0, 1].map(a => [2, 3, 4].map(b => ({ v: far(a, b), c: a === 1 && b === 3 ? 'on' : '' }))), { rh: ['0', '1'], ch: ['2', '3', '4'] })] },
    { ask: { q: 'Somebody has a full answer without 1 – 3. It uses 0 – 1, 1 – 2, 0 – 4 and 3 – 4 and costs 24. We add the link 1 – 3 to it. What do we get?', right: 'A ring, so one link is now too many', wrong: ['A cheaper answer, because 3 is a small cost', 'Two parts that are no longer connected'] },
      note: '1 and 3 were already connected, over 0 and 4. With 1 – 3 there is a second way, and the two ways form the ring 1, 3, 4, 0. We can take away any one link of this ring, and all points stay connected.', panels: [plane('the other answer, plus 1 – 3', ['01', '12', '04', '34', '13'], { hit: '01' }, { on: ['13', '01', '04', '34'] })] },
    { ask: { q: 'We take away one link of the ring. For which link do we know, without looking at its cost, that we cannot lose?', right: '0 – 4', wrong: ['0 – 1', '3 – 4'] },
      note: 'The ring leaves the group over 1 – 3, so it must come back over another link: 0 – 4. Our table had it for 7, and 3 was the smallest number there. So this swap never costs more: 24 becomes 20. The link 0 – 1 stays, so no earlier choice is lost.', panels: [plane('0 – 4 is replaced by 1 – 3', ['01', '12', '04', '34', '13'], { hit: '01' }, { on: ['13'], bad: ['04'] })] },
    { ask: { q: 'This works in every round, so the cheapest link out is always safe. Now: how to find it fast? Point 2 has two links to the group, for 13 and for 9. Why is it enough to remember the 9?', right: 'The 13 can never be the cheapest link out', wrong: ['Each point has only one link in the end', 'The link found last is always the cheapest'] },
      note: 'For each point outside we keep one number, dist: its cheapest link to the group. Now a round only looks for the smallest dist. Here it is the 3 of point 3. The code calls the chosen point u.', panels: [plane('the cheapest link of each outside point', ['01', '12', '13', '04'], { hit: '01' }, { on: ['13'] }), distRow([0, 4, 9, 3, 7], [0, 1], [3], 3)] },
    { ask: { q: 'We pay 3, and point 3 joins the group. Until now dist of point 4 is 7. The link 3 – 4 costs 4. What is dist of point 4 now?', right: '4, only the new link counts', wrong: ['7, because 3 + 4 is not less than 7', '3, because point 3 has dist 3'] },
      note: 'The 3 for point 3 is already paid, and we do not pay it again. dist is the price of one link, not the length of a way from the start. Point 2 keeps its 9, because the link from 3 costs 10.', panels: [plane('point 3 has joined', ['01', '13', '12', '34'], { hit: '013' }, { on: ['34'] }), distRow([0, 4, 9, 3, 4], [0, 1, 3], [4])] },
    { note: 'Point 4 joins for 4, and then point 2 for 9. The total is 4 + 3 + 4 + 9 = 20. At the very start the group is empty. The code sets dist of point 0 to 0 and all others to Infinity. So the first round picks point 0 and pays nothing.', panels: [plane('all points are in the group', ['01', '13', '34', '12'], { hit: '01234' }), distRow([0, 4, 9, 3, 4], [0, 1, 2, 3, 4], [])] },
  ],
  parts: [
    { name: 'The cost', lines: [2, 3], what: 'A small function for the price of one link.', why: 'Any two points can be linked, so we need no list of links.' },
    { name: 'Set up', lines: [4, 7], what: 'dist holds the cheapest link of each point to the group. inTree says who is in the group.', why: 'dist[0] = 0 makes point 0 the first point, for free.' },
    { name: 'Find the nearest', lines: [8, 11], what: 'In each of the n rounds, find the outside point u with the smallest dist.', why: 'This is the cheapest link out of the group, and we showed that it is safe.' },
    { name: 'Take it in', lines: [12, 13], what: 'Put u into the group and pay its link.', why: 'Each point is paid once, when it joins.' },
    { name: 'Update dist', lines: [14, 18], what: 'For each outside point, see if the link to u is cheaper than its best link so far.', why: 'Only u is new in the group. All other links were compared before.' },
    { name: 'Answer', lines: [20, 20], what: 'Return the sum.', why: 'After n rounds all points are in the group.' },
  ],
  build: {
    gaps: [
      { line: 11, q: 'Which point do we choose in this round?', wrong: ['if (u === -1 || dist[i] < dist[u]) u = i;', 'if (!inTree[i] && (u === -1 || dist[i] > dist[u])) u = i;'], why: ['Point 0 is in the group and has dist 0. It would be chosen in every round, and the total stays 0.', 'This takes the outside point with the dearest link. Only the cheapest link is safe.'] },
      { line: 16, q: 'Which price do we compare for v?', wrong: ['const d = dist[u] + cost(points[u], points[v]);', 'const d = cost(points[0], points[v]);'], why: ['This adds the link of u again. That is a way from the start, as in Dijkstra, but here each link is paid once.', 'This measures only from point 0. The links from all other points of the group are missed.'] },
      { line: 17, q: 'When does dist of v change?', wrong: ['dist[v] = d;'], why: ['The link to u can be dearer than an older one. Then the cheaper link is forgotten.'] },
    ],
  },
  say: [
    'I grow one group of connected points. In each round I add the cheapest link from the group to a point outside.',
    'This is safe. If a best answer does not use that link, adding it closes a ring. The ring has another link out of the group, and I can take that one away without paying more.',
    'To find the link fast, I keep for each outside point its cheapest link to the group. When a point joins, only its own links can improve these numbers.',
    'That is Prim’s algorithm: n rounds with O(n) work, so O(n²) time and O(n) space.',
  ],
});

// 332: four tickets of our own. JFK -> ATL, ATL -> BOS, ATL -> CHI, CHI -> ATL. used: tickets that are flown.
const P332 = { JFK: [0.05, 0.15], ATL: [0.45, 0.45], BOS: [0.95, 0.15], CHI: [0.6, 0.95] };
const FLY = ['JFK ATL', 'ATL BOS', 'ATL CHI', 'CHI ATL'];
const flights = (label, used, cls = {}, now = []) => graph(label, P332, FLY.map(t => [...t.split(' '), now.includes(t) ? 'on' : used.includes(t) ? 'pre' : '']), { cls });
const open332 = (...xs) => L('open calls', xs, 'stack');
const route = (...xs) => L('route', xs);
const table332 = on => G('tickets of each airport', [[0, 1], [2, 2], [1, 1], [1, 0]].map((r, i) => r.map(v => ({ v, c: on.includes(i) ? 'on' : '' }))), { rh: ['JFK', 'ATL', 'CHI', 'BOS'], ch: ['in', 'out'] });
const OWN = { tickets: [['JFK', 'ATL'], ['ATL', 'BOS'], ['ATL', 'CHI'], ['CHI', 'ATL']] };
const fact = k => (k < 2 ? 1 : k * fact(k - 1));

DSA.lesson(332, {
  hand: {
    ask: 'Use all three tickets and start at JFK. Which trip is right?',
    why: 'From KUL there is no ticket, so KUL must come last. First fly to NRT and back, then to KUL.',
    wrong: [
      [['JFK', 'KUL'], 'KUL comes first in the alphabet, but there the trip ends. Two tickets are not used.'],
      [['JFK', 'KUL', 'JFK', 'NRT'], 'This uses a flight from KUL to JFK. There is no such ticket.'],
    ],
  },
  ideas: [
    {
      name: 'Smallest name first', cx: ['O(E log E)', 'O(E)'],
      say: 'From each airport take the ticket with the smallest name. Write the airport down when you land. Stop when there is no ticket.',
      code: ['function findItinerary(tickets) {', '  const adj = new Map();', '  for (const [from, to] of tickets) {', '    if (!adj.has(from)) adj.set(from, []);', '    adj.get(from).push(to);', '  }', '  for (const list of adj.values()) list.sort().reverse();', '  const trip = ["JFK"];', '  let at = "JFK";', '  while ((adj.get(at) || []).length) {', '    at = adj.get(at).pop();', '    trip.push(at);', '  }', '  return trip;', '}'],
      fails: { d: OWN, why: 'In ATL the smallest name is BOS. No ticket leaves BOS, so the trip is stuck there. The two tickets between ATL and CHI are never used.' },
      learn: 'The smallest name can lead to a dead end while tickets are left.',
    },
    {
      name: 'Go back when stuck', cx: ['O(E!)', 'O(E)'],
      say: 'Try the smallest name first. If the trip is stuck before all tickets are used, take the last flight back and try the next name.',
      code: ['function findItinerary(tickets) {', '  const list = [...tickets].sort((s, t) => (s[1] < t[1] ? -1 : s[1] > t[1] ? 1 : 0));', '  const used = list.map(() => false), trip = ["JFK"];', '  const go = () => {', '    if (trip.length === list.length + 1) return true;', '    for (let i = 0; i < list.length; i++) {', '      if (used[i] || list[i][0] !== trip[trip.length - 1]) continue;', '      used[i] = true; trip.push(list[i][1]);', '      if (go()) return true;', '      used[i] = false; trip.pop();', '    }', '    return false;', '  };', '  go();', '  return trip;', '}'],
      slow: { steps: n => fact((n - 3) / 2), why: 'Say the first flight is wrong and leads to a city with 10 round trips. The code tries all 10! orders before it changes that flight. The table counts these orders. O(E!) is a rough upper limit.' },
      learn: 'Going back throws away good work. Look at the place where we got stuck: what does it tell us?',
    },
  ],
  best: { name: 'Write when stuck', cx: ['O(E log E)', 'O(E)'], steps: n => n },
  sizes: { of: 'tickets', n: [13, 23, 33] },
  see: () => { const other = graph('six tickets', { JFK: [0.05, 0.1], ATL: [0.45, 0.45], BOS: [0.95, 0.15], CHI: [0.6, 0.95], DEN: [0.05, 0.8] }, [['JFK', 'ATL'], ['ATL', 'BOS'], ['BOS', 'ATL'], ['ATL', 'CHI'], ['CHI', 'ATL'], ['ATL', 'DEN']]); return [
    { note: 'The same four tickets as before. The walk took the smallest name each time: JFK, ATL, BOS. Now it is stuck in BOS. Grey tickets are used. The tickets ATL → CHI and CHI → ATL are left.', panels: [flights('stuck in BOS', ['JFK ATL', 'ATL BOS'], { BOS: 'bad' }), open332('JFK', 'ATL', 'BOS')] },
    { ask: { q: 'The task promises a trip that uses all tickets. Think of an airport that is not the first and not the last stop of it. What is true for its tickets?', right: 'As many lead in as out', wrong: ['Exactly one leads in and one out', 'More lead out than in'] },
      note: 'Each stop in the middle uses one ticket in and one ticket out. So the counts are equal, however often we stop there. JFK has one more out, for the start. Only the last stop has one more in: we land there and never leave. (If a trip ends in JFK, all counts are equal.)', panels: [table332([])] },
    { ask: { q: 'Back to our walk. It landed in BOS, and no ticket out is left there. What does this tell us about the right trip?', right: 'It ends in BOS', wrong: ['It never goes to BOS', 'BOS comes earlier in it than ATL'] },
      note: 'Any earlier stop there would have used one ticket in and one out. Then we landed once more, and nothing was left to leave with. So BOS has one more ticket in than out, and only the last stop has that. The flight to BOS was not wrong. It only came too early.', panels: [table332([3]), flights('BOS must be the last stop', ['JFK ATL', 'ATL BOS'], { BOS: 'hit' })] },
    { ask: { q: 'We write BOS into route and step back to ATL. That call is still open and has a ticket to CHI. Where will the walk from ATL over CHI get stuck?', right: 'In ATL', wrong: ['In CHI', 'In JFK'] },
      note: 'BOS is settled. Of the tickets that are left, one leads into CHI and one out, and the same is true for ATL. So whoever lands in CHI can leave again. The walk can only get stuck where it began, in ATL. It is a round trip, and it fits in before BOS.', panels: [flights('the round trip ATL, CHI, ATL', FLY.slice(0, 2), { BOS: 'hit', ATL: 'on' }, FLY.slice(2)), open332('JFK', 'ATL', 'CHI', 'ATL'), route('BOS')] },
    { ask: { q: 'All tickets are used now. Four calls are open: JFK, ATL, CHI, ATL. Which airport is written next, after BOS?', right: 'ATL', wrong: ['CHI', 'JFK'] },
      note: 'The last call that was opened has no ticket left, so it is written first. Then CHI has none left, then the first ATL, then JFK. An airport is written only when nothing can start there any more.', panels: [flights('every ticket is used', FLY, paint({}), []), route('BOS', 'ATL', 'CHI', 'ATL', 'JFK')] },
    { ask: { q: 'The route is BOS, ATL, CHI, ATL, JFK. Why does it stand backwards?', right: 'Each airport is written after all that follows it', wrong: ['The names were sorted from Z to A at the start', 'We flew the tickets from the last one to the first'] },
      note: 'The last stop is written first and JFK is written last. So we reverse the route once. The round trip over CHI now stands before BOS, although the walk found it later.', panels: [L('the trip', ['JFK', 'ATL', 'CHI', 'ATL', 'BOS']), route('BOS', 'ATL', 'CHI', 'ATL', 'JFK')] },
    { ask: { q: 'Another map: BOS has a ticket back to ATL, and ATL has one more ticket, to DEN. In the right trip, which round trip from ATL comes first?', show: [other], right: 'The one over BOS, we flew it first', wrong: ['The one over CHI, it is written first', 'Both orders are allowed as the answer'] },
      note: 'At ATL the walk always takes the smallest name that is left. A round trip comes back to ATL, so it stays at its place in the trip. Only a flight that cannot come back, like the one to DEN, must wait until the end. So small names stand as early as they can.', panels: [other, L('the trip', ['JFK', 'ATL', 'BOS', 'ATL', 'CHI', 'ATL', 'DEN'])] },
  ]; },
  parts: [
    { name: 'Tickets by airport', lines: [2, 6], what: 'Collect for each airport the names its tickets lead to. A name can stand there twice.', why: 'Each entry is one ticket, not one airport.' },
    { name: 'Smallest name last', lines: [7, 7], what: 'Sort each list and turn it around.', why: 'pop takes the last entry in O(1), so it takes the smallest name.' },
    { name: 'Use up the tickets', lines: [8, 11], what: 'Take one ticket after the other out of the list and visit its airport.', why: 'All calls for one airport share the same list. So each ticket is used once, and an airport can be visited many times.' },
    { name: 'Write when stuck', lines: [12, 12], what: 'Write the airport after the loop, when it has no ticket left.', why: 'All that can follow it in the trip is already written.' },
    { name: 'Start and turn', lines: [14, 15], what: 'Start at JFK, then reverse the route.', why: 'The last stop was written first.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'How are the lists sorted, so that pop gives the right name?', wrong: ['for (const list of adj.values()) list.sort();'], why: ['pop takes the last entry. Here that is the largest name, so the trip is not the first in the alphabet.'] },
      { line: 11, q: 'How do we use the tickets of this airport?', wrong: ['if (next.length) visit(next.pop());', 'if (next.length) return visit(next.pop());'], why: ['This uses one ticket per visit. After a dead end, the other tickets of this airport stay unused.', 'This leaves the airport for good. Only the place where we get stuck first is written.'] },
      { line: 15, q: 'What do we return?', wrong: ['return route;', 'return route.sort();'], why: ['The route begins with the last stop. The trip must begin at JFK.', 'This sorts the names, and then the flights do not fit together. The alphabet only decides between two full trips.'] },
    ],
  },
  say: [
    'I always take the ticket with the smallest name. The danger is a dead end while tickets are left.',
    'But I can only get stuck at the last stop of the trip, because every other stop has a ticket out for each ticket in.',
    'So I write an airport only when it has no tickets left. Then I step back and use the tickets that are left. They form round trips.',
    'The route is written from the end to the start, so I reverse it.',
    'Sorting costs O(E log E) time, each ticket is used once, and the space is O(E).',
  ],
});
})();
