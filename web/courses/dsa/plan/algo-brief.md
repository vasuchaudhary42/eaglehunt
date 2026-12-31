# Brief: review the algorithm pages (js/famous.js)

The reader is a working JavaScript developer who reads simple English and prepares for interviews. After one page they must be able to say when to use the algorithm, why it is right, what it costs and why, write it, and avoid its usual bug. The page shows, in this order: name and one line, when to use it, why it works, what it costs, the steps, the animation, the code, the common bug, what to say in the interview, what it is mixed up with, problems.

For each of your entries:

1. Open the code and the animation it uses (`num`: that problem's page; `anim`: `js/algos.js`; `own`: in famous.js). Run it. The steps must be the steps of this code, in its order and with its names. If the code shown is a special problem and not the algorithm itself (a learner who opens "Kadane" must see Kadane), say so in your report and write an `own` version with its own animation when that is clearly better.
2. Write the new field `why` (after `s`): where the time comes from, and the memory, in at most 45 words. Not a repeat of `t` and `s`: the reason. "Each round reads all n values once. The length doubles each round, so there are log n rounds."
3. `when`: words a problem or an interviewer would use, and the condition that must hold.
4. `idea` (60 words at most): the reason it is correct, which a learner could repeat. Not what the code does.
5. `t` and `s`: right for this very code, best and worst case where they differ, letters explained.
6. `trap`: a bug people really write, with what goes wrong. Run it: it must fail.
7. `say`: one or two sentences you would really say aloud. Useful in an interview: the choice and its price.
8. `vs`: the two or three algorithms people mix up with it, with the real difference.
9. `ps`: problems that truly train it, easy first. `lv`: 1 only if a normal interview can ask it.
10. Words: explain or avoid each hard word. Our own numbers, not the sample of a LeetCode problem.

Edit in place, and only your own entries: other readers edit theirs in the same file. So never write the whole file back from a copy that you read earlier. Change it with a small script that reads the file, replaces one exact text that occurs once, and writes at once.
