// Developer questions for js/problems/math-3.js.
(() => {
DSA.think(172, [
  { at: 0, q: 'How many rounds does this loop need for n = 1,000,000,000?', right: '12, because n gets five times smaller each round', wrong: ['200,000,000, one for each multiple of 5', '1,000,000,000, one for each factor of n!'], why: 'We never visit the multiples of 5 one by one. A division counts all of them at once, so the time is O(log n).' },
  { at: 4, visit: 2, q: 'Round 1 counts the number 25 only once, but 25 holds two 5s. When is its second 5 counted?', right: 'In round 2, as a multiple of 25', wrong: ['In round 1 too, because 25 adds 2 to count', 'Never, because each number adds one zero'], why: 'Dividing by 5 twice is the same as dividing by 25. So round 2 counts the multiples of 25 without looking for them.' },
  { at: 'end', q: 'The loop condition becomes n > 5. What does n = 25 return?', right: '5', wrong: ['6', '0'], why: 'After the first round n is exactly 5. That 5 stands for the number 25 and its second factor 5, which is now missed.', proof: { swap: ['n >= 5', 'n > 5'], run: f => f(25), gives: 5 } },
]);
DSA.think(202, [
  { at: 0, q: 'A set of all numbers seen would also find the loop. What do slow and fast save?', right: 'The memory for the numbers seen', wrong: ['Calls to next, because fast skips numbers', 'The need to detect a loop'], why: 'fast must still calculate every number it passes. The gain is O(1) space, because each round compares only two numbers.' },
  { at: 11, q: 'Suppose fast is on 1 and slow is not. Why can we already say that n is happy?', right: 'fast walks the same chain as slow, only ahead', wrong: ['slow and fast are now on two different chains', 'Every chain that reaches 100 or less ends at 1'], why: 'fast is a look into the future of slow. From 1 the chain never leaves 1, so fast cannot jump over it.' },
  { at: 'end', q: 'Someone starts both slow and fast at n. What does 19 return?', right: 'false: the loop ends before its first step', wrong: ['true: it only takes one more round', 'Nothing: the loop never ends'], why: 'slow === fast is read as "a loop was found". At the start it only means that nobody has moved yet.', proof: { swap: ['fast = next(n)', 'fast = n'], run: f => f(19), gives: false } },
]);
DSA.think(371, [
  { at: 0, q: 'a and b both change in every round. What stays the same?', right: 'The sum of a and b', wrong: ['The number of 1 bits in a and b together', 'The larger one of a and b'], why: 'Each round moves value from b into a without changing the total. When b is 0, a alone must be the total.' },
  { at: 5, visit: 2, q: 'The carry may land in a column where a already has a 1. What takes care of that?', right: 'The next round, which adds a and the carry the same way', wrong: ['The shift, which moves the carry past every 1', 'The XOR in this round, which has cleared that column'], why: 'In 5 + 3, a becomes 6 and the carry is 2, so bit 1 is set in both. Adding the carry is again an addition of two numbers, so the code needs a loop.' },
  { at: 'end', q: 'The shift << 1 is forgotten. What does 1 + 1 return?', right: '1', wrong: ['0', '2'], why: 'The carry stays in its own column, where a is now 0. So it is added back as 1 and not as 2.', proof: { swap: ['(a & b) << 1', '(a & b)'], run: f => f(1, 1), gives: 1 } },
]);
DSA.think(1318, [
  { at: 0, q: 'When does a bit column cost nothing?', right: 'When a OR b already gives the bit of c there', wrong: ['When a and b have the same bit there', 'When c has a 0 there'], why: 'a = 1, b = 1 with c = 0 costs 2, although a and b are equal. Only the result of the OR is compared with c.' },
  { at: 6, visit: 2, q: 'Suppose c wants a 1 and both bits are 0. Does it matter if we flip a or b?', right: 'No, both cost 1 and change no other column', wrong: ['Yes, flipping the smaller number costs less', 'Yes, the flip in a also moves into the next column'], why: 'A flip is not an addition, so there is no carry. We need only the number of flips, so the code never has to choose.' },
  { at: 'end', q: 'The loop runs only while c > 0. What do a = 4, b = 0, c = 1 give?', right: '1', wrong: ['2', '0'], why: 'After one round c is 0 and the loop ends. The 4 in a still had to be flipped away.', proof: { swap: ['a > 0 || b > 0 || c > 0', 'c > 0'], run: f => f(4, 0, 1), gives: 1 } },
]);
DSA.think(1823, [
  { at: 0, q: 'What will winner mean after the round with size = 3?', right: 'The winning seat in a game with only 3 friends', wrong: ['The friend who leaves third in the full game', 'The winning seat of the full game, seen so far'], why: 'Each round solves a complete smaller game with its own seat numbers. The next round only translates that seat into a bigger circle.' },
  { at: 4, visit: 3, q: 'The real game goes from n friends down to 1. Why does the loop go up from 1?', right: 'Only for a circle of 1 is the winner known', wrong: ['The friends leave in the same order both ways', 'The winning seat is the same for every size'], why: 'Start where the answer is certain and grow from there. A simulation can go down, but it must remember who is still in.' },
  { at: 'end', q: 'Every round takes % n and not % size. What do n = 3, k = 2 return?', right: '2', wrong: ['3', '1'], why: 'In the circle of 2, seat 2 does not exist, but % 3 lets it through. The wrong seat is then carried into the next circle.', proof: { swap: ['% size', '% n'], run: f => f(3, 2), gives: 2 } },
]);
DSA.think(2013, [
  { at: 0, q: 'Three more corners are needed. Why does count loop over only one of them?', right: 'That corner fixes the places of the other two', wrong: ['The map stores the other two next to each point', 'The other two are found in later turns of the loop'], why: 'Three loops would be O(n³). One loop and two map lookups are O(n) for each query.' },
  { at: 17, q: 'Suppose an opposite corner was added twice. How does the code count both copies?', right: 'The list has it twice, so the loop meets it twice', wrong: ['The product c1 × c2 becomes two times bigger', 'Its number from cnt is multiplied into the total'], why: 'Each visit adds c1 × c2 again. A loop over different points only would need one more factor: the count of this corner.' },
  { at: 'end', q: 'The test x === qx is removed. Only [1, 1] is stored and we call count for [1, 1]. What is returned?', right: '1', wrong: ['0', '4'], why: 'Both distances are 0, so they are equal. The point becomes all four corners of a square with side 0.', proof: { swap: [' || x === qx', ''], run: f => { const d = new f(); d.add([1, 1]); return d.count([1, 1]); }, gives: 1 } },
]);
})();
