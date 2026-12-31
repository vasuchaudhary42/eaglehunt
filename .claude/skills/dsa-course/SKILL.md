---
name: dsa-course
description: How the EagleHunt DSA course (web/courses/dsa) is built and how to add to it - the DSA.problem contract for a problem page and its animation, the panel helpers, the frame rules, the plain-language writing rules, the test script, strategy cards and the release checklist. Load before writing or changing anything under js/problems, js/data.js, js/algos.js, tools/check.js or web/sw.js.
---

# DSA course: how to add and change content

All paths below are relative to the course folder `web/courses/dsa/`. How the repo around it works (registry, home page, offline cache, adding a course) is in the `eaglehunt` skill.

## 1. How a problem reaches the learner

- `BANK` in `js/data.js` lists the problem (slug, num, title, diff, lists, topic, prem, no). `no` is its serial number: a new problem gets the next one, and no number ever changes.
- `STRAT[num] = [topicId, index]` ties it to one strategy card in `strat` in `js/topics/<topic>.js`. The owner writes this table; do not change it while writing a problem.
- A `DSA.problem({...})` call in some `js/problems/<file>.js` gives it a page (`#p-<slug>`) and an entry in its topic's Playground.
- `node tools/check.js dsa` proves the code and the animation are right.

## 2. The problem contract

`js/problems/arrays-1.js` is the model. Read it before writing. Copy its shape exactly.

```js
(() => {
DSA.problem({
  num: 151,                               // must be in BANK
  ask: '…',                               // the problem in our own words, at most 45 words
  signals: ['…', '…'],                    // how to recognise this kind of problem
  hints: ['…', '…', '…'],                 // exactly 3, from gentle to nearly the method. No code in the first two
  idea: '…',                              // why the method is correct
  steps: ['…'],                           // the method as numbered steps
  key: '…',                               // quick revision: the whole trick in one sentence, at most 26 words
  recap: ['Action: what it does or why'], // quick revision: 2 to 5 plain steps to say from memory
  cx: 'O(n) time, O(1) space.',
  traps: ['…'],                           // real bugs people write
  follow: '…',                            // a likely follow-up question and its short answer
  fn: 'reverseWords',                     // name of the function (or class) defined by `code`
  code: ['function reverseWords(s) {', '  …', '}'],   // one string per line; shown AND run by the test
  uses: [],                               // tested helpers from TPL placed before the code, e.g. ['Heap'], ['DSU'], ['Trie']
  call: (f, d) => f(d.s),                 // how to run the code on one input and get a plain JSON answer
  presets: [{ s: 'the sky is blue' }],    // 2 or 3 examples; the first one loads by default
  gen: () => ({ s: '…' }),                // a small random input (uses Math.random, R, pick)
  tests: [[{ s: 'a  b' }, 'b a']],        // 3 or more [input, expected] pairs typed by hand, with the smallest input
  brute: d => '…',                        // a slow, clearly correct answer, written a different way from `code`
  same: DSA.same.unordered,               // optional: how to compare answers (default: exact JSON)
  run(d) { … return F; },                 // the animation: frames, with F.res = the final answer
});
})();
```

A problem that already has an animation in `js/algos.js` (`XALG.find(a => a.lc === num)`) uses `anim: '<id>'` in place of everything from `fn` down. Only the text is written; the code comes from the animation.

### What the learner sees as Input and Output

The Examples section, and the Input and Output lines of the Playground, are never typed by hand. `js/examples.js` writes them from the preset and `F.res`, the answer the check has proved.

- The keys of `d` are the names shown, so use the names the problem uses (`nums`, `target`). Short keys of older animations get their name in `SPEC`.
- `F.res` must be the answer to the question the page asks. When it has another form (a count k, a node index, a joined string), add an `output` for that problem to `SPEC`, and one row typed by hand to `SHOWN` in `check.js`.
- Class design with `d.ops` becomes a table of calls and results by itself.
- Give 2 or 3 different presets. Two equal ones fail the check.

### Quick revision

`key` and `recap` make the Quick revision card on the problem page and the Revision sheet (`#revise` for all topics, `#rev-<topic id>` for one). The learner reads them weeks after solving, to get the method back in ten seconds. `key` says the trick ("A clockwise quarter turn is two easy flips"). Each `recap` step is a short action, then ": ", then what it does or why. No code, no variable the reader has not met. The card is open on a solved problem and closed when a review is due, so the learner tries to remember first.

### Inputs must be plain JSON

- Linked list: pass an array, build it in `call` with `DSA.ll.from(d.a)`, return `DSA.ll.to(head)`.
- Tree: pass a level-order array with `null` for a missing child. `DSA.tree.from(d.lv)` / `DSA.tree.to(root)`. For drawing, `buildTree(lv)` gives `{ nodes: [{ v, l, r, x, y }], root }` with index links (−1 for none).
- Class design: `d = { init: [...], ops: [['method', ...args], ...] }`, `call: (C, d) => DSA.ops(C, d)`. `brute` returns the same list of results (`null` for a method that returns nothing).
- More than one right answer: set `same` to `DSA.same.unordered` (any order), `DSA.same.unordered2` (list of lists, any order inside and outside), `DSA.same.approx` (decimals), or your own `(got, want, d) => boolean` that checks `got` is valid.
- If the code changes its input, `call` still gets a fresh copy every time.
- `brute` may use anything in JavaScript (BigInt, sort, JSON), as long as it returns plain JSON.
- The strategy named for a problem is the idea its page teaches. Use the standard best solution that fits that idea; mention other well-known versions in `follow`.

## 3. Animation rules

`run(d)` records frames and returns them:

```js
run(d) {
  const F = [], s = rec(F);
  s(line, note, panels, vars, extra);     // extra: { end: true } on the last frame, { ask: {...} } for Predict mode
  F.res = answer; return F;
}
```

1. `line` is the 1-based index in `code` of the statement that **just ran** in this frame. It must point at a line with a statement, never at a lone `}` or a comment.
2. Frames follow the order in which the real code runs. `run` re-implements the same algorithm as `code`, step for step. Do not animate a different algorithm than the one shown.
3. `note` is one or two short sentences saying what happened and why, with the real values. At most 260 characters.
4. `vars` is a list of `[name, value]` pairs for the variables that matter now.
5. The last frame has `{ end: true }` and states the answer. `F.res` must equal what `code` returns.
6. At least one frame at a real decision carries `ask: { q, right, wrong: [...] }`. The player shuffles the options. `right` and every `wrong` are short strings, all different.
7. Size: a preset makes at most 150 frames, any random input at most 600. Keep `gen` small (arrays of 4 to 9, grids up to 4 × 5, trees up to 9 nodes) so every step fits on screen. For long loops, record the interesting steps only.
8. `run` never changes `d` in a way that breaks a second run; copy first.
9. One frame may cover two or three short statements that belong together (`prev = cur; cur = next`). Point `line` at the last of them.
10. With questions on (the default), the player asks at most three of the `ask` questions of a run, each with a different kind of answer (`DSA.questions` in `js/engine.js`). It asks before it shows the frame, so the frame's own note may give the answer.
11. Name things so they cannot be confused: when values can repeat, say "the node at position 2" or use the index, not only the value.
12. `run` must handle every input in `tests`, including an empty one.

### Panels (defined in `js/algos.js`, drawn by `rPanel` in `js/engine.js`)

| Helper | Draws |
|---|---|
| `A(label, values, { cls: i => '', ptrs: [{ n: 'i', i: 3, c: 'p1' }] })` | A row of cells with indexes and pointer arrows below. `ptrs[].i` must be a valid index |
| `B(label, numbers, { cls, ptrs })` | Bars, for heights and prices. Values must be ≥ 0 |
| `L(label, items, kind)` | A list of chips. `kind`: `'list'`, `'stack'` (shows bottom/top) or `'queue'` (shows front) |
| `G(label, rows, { rh, ch })` | A table. `rows` is a list of rows of `{ v, c }`. `rh` / `ch` are optional row and column headings |
| `TM(label, items, lo, hi, mark)` | Intervals on a time line. `items`: `{ a, b, c, lab }` |
| `CH(label, values, next, { cls, ptrs })` | A linked list drawn in array order. `next[i]` is the index node i points to, or −1; one entry per value. Arrows are drawn between neighbours; any other link is listed in words under the row ("other links: 1 → 3"). A last node that points back prints "↩ to index N", so use that for real cycles only. An empty list draws "empty". Redraw in list order once the links are settled |
| `TR(label, tree, cls, lab)` | A binary tree from `buildTree(lv)`. `cls(i)` and `lab(i)` take a node index |
| `GR(label, nodes, edges)` | A graph. `nodes`: `{ id, v, x, y, c, lab }` with x, y from 0 to 1. `edges`: `{ a, b, c, dir, w }` |

Cell colour classes: `on` current, `sel` selected or window, `hit` done or best, `r2` second pointer or region, `out` ruled out, `pre` already processed, `bad` wrong or removed. Pointer colours: `p1`, `p2`, `p3`.

Other helpers: `R(n, lo, hi)` random integers, `pick(array)`, `rec(F)`, `randLevel(n, lo, hi)` random tree, `bstLevel()` random BST, `buildTree`, `toObj(tree)`.

Shown spaces: draw a space as `␣` in a cell so the learner can see it.

## 3a. The full problem statement

`full` stands right after `num` in every `DSA.problem`. With it a learner can solve the problem without opening another site. `js/problems/arrays-2.js`, problem 289, is the model.

```js
full: {
  text: ['…', ['rule', 'rule'], '…'],               // the whole task; an inner array is shown as a list
  input: [['board', 'number[][]', 'what it holds']], // one row per input, with the names the examples show
  output: ['number[][]', 'what to return'],
  methods: [['get(key)', 'what it does and returns']], // class problems only, in place of input and output; the constructor too
  limits: ['1 ≤ nums.length ≤ 10⁵', '…'],
  fits: d => …,                                      // true when d keeps every limit; run on all presets, tests and random inputs
  notes: ['why example 1 gives its output', '…'],    // one per preset, in the same order
  pic: false,                                        // only when the graph in the first frame is not the input
},
```

- `text` (30 to 260 words) says what is given, what to find, and every rule: what a special word means, ties, what to return when there is no answer, any order or a fixed order, in place or not, whether an item may be used twice, what is promised about the input, and a required time or space when the problem asks for one.
- Write it in our own words from what the problem is. Never copy or lightly reword LeetCode's sentences, stories or example explanations.
- No spoilers: the statement never names the method.
- `limits` are the usual interview limits, and they must be true for this page: when our tests include an empty input, the limit starts at 0.
- `notes` show how the output follows from the rules with the real values, not how the code finds it.
- `ask` stays: it is the short version.

## 3b. Developer questions

`js/think/<file>.js` holds three questions for every problem in `js/problems/<file>.js`. The Playground stops and asks them while the code runs. `js/think/arrays-1.js` is the model: read it before writing. `node tools/dsa-show.js <file>.js` prints what an author needs: idea, traps, numbered code, the first example and the code lines its frames visit.

```js
DSA.think(121, [
  { at: 0, q: '…', right: '…', wrong: ['…', '…'], why: '…' },
  { at: 4, q: '…', right: '…', wrong: ['…', '…'], why: '…' },
  { at: 'end', q: '…', right: '…', wrong: ['…', '…'], why: '…', proof: { swap: ['low = prices[0]', 'low = 0'], run: f => f([7, 6, 4]), gives: 6 } },
]);
```

Think as a developer who can code but does not see yet why this method works. The three questions, in this order:

1. **The idea** (usually `at: 0`): what a variable or structure means, which fact makes the fast method possible, or why the plain method is too slow.
2. **The decision** (`at:` the code line where it happens): why this step is safe, what may be thrown away, or what is true after this loop.
3. **What breaks** (`at: 'end'`): one small, realistic change to the shown code and its true result on a tiny input.

Rules:

- `at` is a code line that example 1 reaches after its first frame. The question stands before that frame, so it must make sense with what the learner sees at that moment. The line of the frame before it is still marked then, so never write "this line": name the code or the action. When a frame question stands on the same step, it is asked first and yours second, so do not repeat it.
- Questions 1 and 2 are asked on every example, not only the first. They must be true in each one: do not name values of example 1, or let the question name its own small input.
- `proof` is run by the check. `swap: [old, new]`: `old` stands exactly once in the code. `run: f => …` calls the function (or `new f(…)` for a class) and returns plain JSON; for code that changes its input, return the input. `DSA.ll`, `DSA.tree` and `DSA.ops` may be used. `gives` is the exact broken result, or `'throws'`, or `'loops'` for a loop that never ends (never one that also fills memory). Leave `swap` out to prove a limit of the correct code on an input outside its promise.
- The question must name the input, and `right` must say the same result as `gives`.
- No value reading ("What is dp[2]?"). The frames already ask that.
- Never ask what cannot be decided from the page. Exactly one option is right; the wrong two are beliefs a real developer has, not jokes, and must be false in every reading.
- `right` must not stand out by its length: it may be the longest option in at most one of the three questions. Get there by making `right` shorter or a wrong belief more exact, never by padding. Options are at most 16 words, `q` and `why` at most 45.
- In example 1 at least one full step passes between question 1 and question 2 (two frames apart). Choose a later line, or add `visit: 2` to ask when the line runs for the second time. The question must then be true at that visit.
- `why` teaches something the options do not say. Do not repeat the `idea` or a trap word for word.
- The writing rules of section 4 apply.

## 3c. Weak spots

`node tools/dsa-rate.js [file.js ...]` rates pages and names their weak spots. Every page must have none:

| Code | Weak spot | Limit |
|---|---|---|
| `full` | no full problem statement | section 3a |
| `len2`, `len3` | `right` is the longest option too often | at most 1 of 3 questions |
| `bunch` | questions 1 and 2 stand together | at least 2 frames apart in example 1 |
| `nostep` | no `ask` in the frames of example 1 | at least 1, at a real decision |
| `cx` | time and space without a reason | say why for both, over 6 words |
| `ex` | too few examples | 3 presets, each showing something different (one is an edge case) |
| `rep` | the same note again and again | at most 10% repeated notes in example 1 |
| `short` | example 1 is over too soon | at least 7 frames |
| `longa` | an example is too long to follow | at most 45 frames |
| `vars` | steps without variables | at most half of the frames of example 1 |
| `pic` | only lists of chips | a real picture: row, bars, table, tree, chain or graph |

The tool sees form, not meaning. Never satisfy it with filler: no empty frames, no notes reworded only to differ, no example that teaches nothing.

### 3d. Full lessons (`js/lessons/<file>.js`, added 2026-12-28)

The owner's request: "start the full lessons, even for all", and "content must be structured and designed well at every page, not just a simple paragraph with some bold content. Think according to developer." A lesson is the part "Learn it step by step" of a problem page, one part on screen at a time. It follows the way a developer gets to an answer: do it by hand, try the first idea, see why it fails or is slow, see the key idea in pictures, read the code in blocks, build it and run it, explain it.

Models: `js/lessons/arrays-1.js` (73: the first idea is **wrong**) and `js/lessons/tp-1.js` (42: the first idea is **slow**). Read both before writing. A lesson stands in the file with the same name as its problem file, and `js/lessons/index.js` lists it (number -> file). A new lesson file also goes into the registry. The page loads a lesson file only when its problem is opened.

```js
DSA.lesson(73, {
  call: (f, d) => { const m = d.m; f(m); return m; },   // only when the problem has no `call` (it uses `anim`)
  pic: d => [panel, ...],            // optional: a better picture of the input than the drawn value
  hand: { ask, why, wrong: [[value, why], ...], preset: 0 },   // 2 or 3 wrong outputs, each one a real misunderstanding (exactly 1 when the answer is true or false)
  ideas: [{ name, cx: [time, space], say, code: [...], uses?, learn,        // 1 to 3, from the first thought to the last step before the best
            fails: { d, why } | slow: { steps: n => n * n, why } | extra: 'uses more memory because ...', but?: 'builds texts' }],   // but: the label after "Right, but", when memory is not the reason
  best: { name, cx, steps?, tag? },   // tag: 'Least memory' instead of 'Best', when an earlier idea is faster
  sizes: { of: 'bars', n: [10, 1000, 20000] },  // sizes and best.steps go with a slow idea; the last n is the real limit
  see: () => [{ note, panels, ask?: { q, right, wrong: [2], show? } }],     // 3 to 8 pictures, 2 or more with a question
  parts: [{ name, lines: [from, to], what, why }],                          // blocks of the page's own code; every statement is in one
  build: { blocks: [[from, to], ...], tips: [[x, y, 'x stands before y: what goes wrong'], ...] }     // whole steps that can change place
      or { gaps: [{ line, q, wrong: ['a line', ...], why: ['...', ...] }] },                          // for a loop whose lines depend on each other
  say: ['...'],                                                             // 3 to 5 sentences to say aloud
});
```

- The page runs everything: the wrong answer of a first idea, and the code the learner builds (in `js/runner.js`, a Worker that is stopped after 3 seconds). `check.js` proves that a `fails` idea is wrong on its input, that `slow` and `extra` ideas are right on all inputs, that every wrong gap or order fails, and that each has a reason.
- `learn` is the thread: each idea leaves one sentence that the next idea builds on. The last `learn` must lead to the key idea.
- A question in `see` is shown over the picture **before** it, so the answer is not visible. Use `show` when that picture is not enough; a question on the first picture always needs it.
- Pictures show one change each. Use the same example in `hand`, `see` and example 1 where it fits.
- A first idea must be what a developer really writes first, not a silly version made to fail.
- Extra panel: `WB(label, heights, water, { cls, ptrs })`, bars with water on top.

### 3e. How a page is laid out

The page draws the structure; authors write plain fields. Jump bar; Problem (task left; input, output and limits beside it); Examples (grids, lists, linked lists, trees and intervals are drawn, changed cells are marked); hints; Lesson; Playground; Solution (key idea, numbered method, code, why, cost as Time and Space tiles, bugs, follow-up). So:
- `cx` reads "O(...) time: reason. O(...) space: reason." The page splits it into two tiles; another form is shown as one tile.
- `steps` are actions, one per step. `traps` are one bug each. Rules in `full.text` go in a list, not in a long paragraph.
- Costs, `nums[i]` and camelCase names inside a sentence are shown as code by `codeText`.

### 3f. Algorithms (`js/famous.js`, `#algos`, `#a-<id>`)

One entry per algorithm an interviewer may ask for by name: `id`, `n` (name), `lv` (1 must know, 2 good to know, 3 advanced), `t` and `s` (time, extra memory), `one` (one line), `when`, `idea` (why it is right), `why` (where the time and the memory come from, for “why is it O(n log n)?”), `steps` (3 to 5), `trap`, `say` (one line for the interview), `vs` (pairs `[id, difference]` of algorithms that are easy to mix up) and `ps` (problems to practise).

- The animation and the code come from exactly one of: `num` (a problem with a page), `anim` (an id in `XALG`), `own` (its own `fn, code, call, presets, gen, tests, brute, run`, the same contract as section 2). Use `num` when a problem's page already plays the algorithm; write `own` only when no problem does.
- An `own` algorithm is run like a problem: typed tests, 300 random inputs against `brute`, and the animation against both. Check: `node tools/check.js dsa --file js/famous.js`.
- Further fields (2026-12-31, the owner: "Do it for all, make it above 9"; the full contract is `plan/algo-brief-2.md`): `key` (the trick in one sentence, shown on the recall card), `pw` (one line per problem in `ps`: what it trains here), `ext` (`[number, title, level, slug, what it trains]`, LeetCode problems outside the course, looked up and never guessed), `more` (other versions as code, run against the slow answer), `bug` (the common bug as a change of the shown code; the check runs both and compares the two answers shown), `first` (what to ask before coding) and `uses` (`Heap`, `DSU`: Copy takes the helper along). `ps` and `ext` together give at least 3 problems.
- "I know this" saves `dsa.p['algo-<id>']` with `a` (known) in place of `s`, and `d, v, n, l, r` as for a problem. Never give it an `s`: everything that counts solved problems counts `s`. Change it only through `algReview` and `algForget`. Due ones stand on top of Learn and come back after 1, 3, 7, 14 and 30 days.
- The player keeps picture, note and buttons together (`.labmain`, `.dock` sticks to the bottom); the code stands beside them, on a phone below. A phone leaves about 370 px for the picture: few panels, no wide tables.
- A problem page links to its algorithms by itself (`algosOf`): the same `num`, or any algorithm that lists it in `ps`.
- Never change an `id`: it is the address of the page.
- The page is called **Algorithms** and has its own place in the menu (the owner, 2026-12-31: "Rename it from Famous Algorithm, put it on front"). On a phone the five tabs are Learn, Problems, Algorithms, Progress and More; Interview stands under More there.

### 3g. Topic pages (`js/topics/<id>.js`, since v67)

**The page since v69 (the owner, 2026-12-31: "It is worst than previous. Think according to developer, how they learn better").** What went wrong: theory first, strategies and problems hidden in closed cards, much text and little code. Now: all patterns with all their problems on one screen, then every pattern open: a real task, the first idea beside the better code, the common bug, Watch it run, all its problems. `idea` stands closed under Basics at the end. `js/topics/arrays.js` is the model. A topic gets this page when every card has `show`:

- `show: { task, fn, first: { say, lines, gives? }, best: { say, lines }, tests: [[[arguments], result], ...] }`. `task` is a small real task in at most 25 words, close to an interview question, not a definition. `tests[0]` is the example on the page: choose one that shows the point.
- `first` is what most people write first. Either it is right but slow or needs much memory (`say` starts with the cost), or it is wrong on `tests[0]`: then `say` starts with "Wrong:" and `gives` holds what it really returns. The check runs both. `gives` may be `'never ends'` or `'an error'`.
- `best` is the pattern in its shortest readable form, the code to learn by heart. `say` starts with the cost and gives the one reason why it works.
- Each code has at most 20 lines, best under 14, of at most 84 characters; about 50 fit beside each other. Comments only where the idea stands; the page puts them on their own line.
- When the input is a list, a tree or a class: `call: (f, ...args) => plain JSON`, with `in` and `out` as the learner should read them (and `first.shown` for a wrong result). `uses: ['Heap']` or `['DSU']` for a helper.
- `go: [733, 200, 695]` on the card: every problem of the card once, in the order to solve them. The problem that is the task itself or the easiest comes first, Hard ones last, twists after the plain form.
- An `ext` problem outside LeetCode may only be from CSES (free): level '' and the full link in place of the slug.
- The owner's wish (2026-12-31, "Where is Strategies"): the page says Strategies, not patterns, and the strategy is open, never in a closed box. A card with `show.steps` (3 to 5, for exactly the shown code), `show.why`, `show.num` (the problem the task and the animation are about) and `show.pw` (one line per problem: what changes there), `show.draw` (1 to 5 pictures of the first test) and `show.keys` (line ranges of the other problems' tested code; every variable must be introduced inside them) gets the new layout. The code stays behind "Show the code", so the steps must hold every start value and exact condition. Such a page (`topicByStrategy`) is the strategy tree (`treeHTML`, problem names, not only numbers) and the cards, nothing else: the owner removed the First problem button, Revision sheet, basics, quiz, "Which one fits?" and "In JavaScript". The data stays in the topic files. The owner approved Arrays on 2026-12-31 and asked for the same on every topic: **all 19 topics have it now.**
- The same page, second round (2026-12-31, "yes, fix all, only on the Arrays page"): the tree stays, and **one strategy is on screen at a time** (`SHOWN`, `openStrat`, `stepNav`). `show.num`'s tested code is the card's code, so `show.best` holds only `say`. New fields: `show.aka` (the name an interviewer uses), `show.play` (the animation input that equals `tests[0]`), `show.args` (animation input to call arguments), `show.mut` (the answer is the changed first argument). "Run my code" (`tryRun`, drafts in `dsa.try`, this device only) tests the learner's code in `js/runner.js` on `play` and `DSA.inputsOf`; `check.js` runs the shown code on the same kind of inputs. The animation hides its code until "Show the code" is open. Another problem shows a Hint first, and the key lines inside it. The side list counts all problems for such a topic, as the ring does. The full field list is `plan/strategy-brief.md`. Problems with their own `call` (trees, lists, classes) need no `args`; `show.run` is for the older animations without a `call`; `show.given` explains a node or a helper above the code box. A card without a problem (all of Foundations) keeps `best.lines` and is tested on `tests`. The runner posts `{ ready }` first: the 3-second limit starts there, never before. A new or changed card gets a fresh reader's test: someone who has not seen the code writes the program from the steps alone.
- `pics: [[8, 3, 12], ...]` draws the input trees (level order, as in `tests[0]`), `picOut` the resulting tree. Never describe a tree in words.

The rest of this section still holds for the other fields. `js/topics/sw.js` is the model for them. The page goes: summary, Think of it when you read (`sig`), The idea (`idea`), Strategies and their problems (`groups`, `strat`), Which one fits? (`which`), Quick quiz (`quiz`), In JavaScript (`traps`).

- `idea`: 3 to 6 parts, at most 460 words in all. A part has a heading `h` and any of: `p` (1 to 3 short paragraphs; a piece of code goes in backticks), `see: () => [{ panels, note }]` (3 to 9 pictures with the helpers of section 3), `table` (first row = headings), `code: { fn, lines, tests: [[[arguments], result], ...] }` (the check runs it), `keep` (the one sentence to remember). At least one part has pictures. It teaches why the technique works, when it is allowed, and what changes from problem to problem. It does not repeat the cards.
- `groups`: `{ n, hint, s: [strategy numbers], later? }`. Together they name every strategy once, **in the order to learn them**: easiest and most used first. `later: true` marks strategies for a second round; these groups come last.
- `core`: the problems to solve first. Every problem on two or more lists is core (the check enforces it), and every strategy that is not `later` has at least one, best an easy or medium one that shows the method alone. Keep core small: it is a promise that these are enough to know the strategies.
- The problems of a strategy are shown core first, in the order of `core`, then practice from easy to hard. The Next button, Previous and Next on problem pages and the Revision sheet follow the same order (`PATH` in `index.html`).
- `strat[i]`: `n, cue, when, idea, ex, cx, trap, steps`, optional `tpl` and `anim`. **Append only**: `STRAT` in `data.js` stores the numbers. `cue` is what a problem text says, at most 12 words. How to judge a card: `web/courses/dsa/plan/topic-brief.md`.
- `which`: `{ key: { q, o: [[answer, next key | { s } | { t, s?, why } | { alt, why }]] } }`, starting at `start`. Every strategy that is not `later` can be reached. The tree over all topics is `WHICH` in `data.js` (Strategy maps page).
- `quiz`: 6 to 10 of `{ q, right, wrong: [3], e, code? }`. The right answer must not be the longest one in more than half of the questions.
- Check one topic: `node tools/check.js dsa --file js/topics/sw.js`.

`BANK` entries carry `no` (the fixed serial number), `topic` (always the topic of their strategy) and, for a few, `also` (a second topic that interview mode accepts).

## 4. Writing rules (the test enforces most of them)

- Plain, simple English for a reader whose first language is not English. Short sentences (aim for under 25 words; the check fails at 29). Common words. One idea per sentence.
- Banned: utilize, leverage, hence, thus, trivial, obviously, simply, straightforward, aforementioned, whereby. Say the thing directly.
- A hard word (invariant, amortised, monotonic) is allowed only when the interview uses it, and then explain it in the same sentence.
- `ask` is our own summary. Never copy the LeetCode statement. Give no long quoted examples; the presets are the examples.
- Hints go from a question that points the right way, to the key observation, to the method in words. Hints 1 and 2 contain no code. The check treats `;`, `{`, `}`, `=>` and `word(word)` as code, so write "nodes", not "node(s)".
- `idea` explains why the method is correct, not what the code does line by line.
- `key` and `recap` are words a friend would say, not a shorter copy of `steps`. The first trap is shown on the revision card as "Common bug", so put the most common one first.
- `traps` are real mistakes with their cause. Not "be careful with edge cases".
- Notes in frames use the actual values: "7 is bigger than 5, so pop 5", not "compare and pop".
- No Hindi and no other second language.
- Code: readable interview JavaScript, the standard best solution, at most 45 lines of at most 92 characters. Comments only where they help.

## 5. The test script

```
node tools/check.js                                       every course and the shared checks (from the repo root)
node tools/check.js dsa --file js/problems/arrays-1.js    one DSA file only
node tools/check.js dsa --seed 7 --runs 500               other random inputs
node tools/check.js dsa --strict                          also fail if a problem has no page or no strategy
```

For each problem it: compiles `code` (with `uses`), runs it on the literal `tests`, then on presets and 300 seeded random inputs against `brute`; runs the animation on the same inputs and compares `F.res`; checks every frame line, note, question and panel (no `undefined` or `NaN` in the drawing); checks the writing rules and the revision card; and builds the Input and Output text for every preset and 20 random inputs. For the 77 older animations it runs their own `check`. The root `tools/check.js` also checks that every file the course serves is in its registry entry, which is the offline list.

What it cannot check, so a reviewer must: that the explanation is correct and clear, that each note matches the highlighted line, and that `brute` is truly independent of `code`.

## 6. Adding things

- **A problem**: add it to `BANK` and `STRAT`, write `DSA.problem` in the right file (at most 8 problems per file) and its three developer questions in the `js/think` file of the same name, then run the check for that file.
- **A problem file**: wrap in an IIFE, add a `<script src>` after `js/examples.js` in the course's `index.html` and the file to the DSA entry in `web/courses/registry.js` (the root check fails if you forget). Do the same for its `js/think` file.
- **A strategy card**: append to `strat` in `js/topics/<id>.js`, name it in `groups` and reach it from `which` (section 3g). Append only: `STRAT` stores the numbers.
- **A panel type**: add the helper in `js/algos.js` and the drawing branch in `rPanel`; document it in the table above.

## 7. Release checklist

1. `node tools/check.js` (repo root) ends with "All green."
2. Serve locally (`python3 -m http.server 8766 --directory <repo root>` and open `/courses/dsa/`) and open the changed pages. While testing, the service worker serves old files: unregister it and clear caches in DevTools, or test in a private window.
3. Bump `VERSION` in `web/sw.js`, then run `node tools/stamp.js`.
4. Commit. Ask the owner before pushing.

## 8. Known gaps

- The older animations' shown code was repaired by the "Listing fixes" block at the end of `js/algos.js` (a line replaced in place, helpers added after the last line). Change a listing there, not in the animation, and the check runs it on the presets.
- `#selftest` was last run on 2026-12-31: 356 pages, 73 algorithms, 1289 examples, 0 errors. Run it after any large change.
- The `key` and `recap` texts were written from each page's own idea and steps and re-read once by the same author. The check proves their form, not their meaning.
- A few problems sit under a strategy that fits loosely (reviewers named 217 and 383). `STRAT` in `js/data.js` is the place to change that.
- **S. No.** (the owner, 2026-12-28: "in more than 300 problems it is hard to identify or refer to any problem"): the field `no` of a problem in `BANK`. It never changes; a new problem goes to the end of `BANK` with the next number. The Problems page is sorted by it.
- **List filter** (2026-12-28): `PLANS` and `inPlan` in `index.html`; NeetCode 250 is label N plus `NC250` in `data.js`.
- **Core and practice** (v67): one mark in place of four priorities. `core` of each topic file; `CORE` and `p.core` in `index.html`. Learn, the side list and Progress count core problems.
- Interview mode judges the topic only (`topic`, or `also` where two topics are right).

## The page frame (2026-12-30)

- `css/shell.css` holds the top bar, the phone tabs, the overview, the search box and the phone form of the problem table. The content classes stay in `core/style.css`.
- The places, in the top bar on a computer: Learn `#home`, Problems `#bank`, Algorithms `#algos`, Interview (on a phone under More), Progress `#progress`, More `#more`. A new page goes under More and into `PLACES` (search), `known` in `route()` and the `more` pattern in `renderSide()`.
- `#home` = `heroHome()` (the name and two numbers) and `viewHome()` (the topics as a path). It has no side list, because the page is the list.
- A topic page has no table of problems and no picker of animations: the problems stand inside their strategy, and "Watch it run" opens the player there. The strategy with the next problem is open; `OPENED` remembers what the learner opened.
- `#maps` starts with "Which technique fits?" (`WHICH` in `data.js`), then one row a strategy with its `cue` and core problems. `#interview` ends with how to run the 45 minutes. `#cheat` builds its first table from `sig` of the topics and its algorithm table from `FAMOUS`.
- A word with a meaning (`tip`) is underlined once a page.
- Search (`/` or the top bar): `findAll(q)` over problems, topics, strategies and pages.
- Put the thing to do first on a page; explanations go into a `<details class="fold small">`.

## Progress, reviews and sync (page logic in `index.html`)

- `dsa.p[slug]`: `s` solved, `d` date solved, `v` reviews passed, `n` next review date (`null` = mastered), `l` last review, `r` mastered. Records without `n` are older ones: due 7 days after `d`.
- Always change progress through `setSolved`, `setMastered` and `review`; they also write the log (`dsa.log`, synced as `attempts`). Writing `PROG` directly skips the log and the review schedule.
- `dsa.notes[slug].b` is the learner's note on a problem page (synced as `notes`). The Mistake log and Glossary pages and the progress file were removed on 2026-12-31 (the owner); the tap-a-word meanings (`GLOSS`) stay. Settings (`dsa.goal`, filters, theme) stay per device.
- Every write goes through `store.set`, which tells `EH.sync`. A new synced key needs an entry in the registry's `sync` block and a reload line in `reloadSaved`.
- **No Today page** (2026-12-30, the owner: "Remove Today part. I need clean product"). Due reviews stand on top of Learn (`reviewsDue()`), only when there are some; `#today` still opens Learn, because the daily reminder links to it. No daily goal.
- **Progress** (2026-12-30, the owner: "use like in leetcode", "Home page must be clean, It must be at progress page"): solved by level, the activity calendar (`core/heat.js`, `EH.heat`), core problems held, topics. No calendar, streak or next-problem card on Home or Learn. The daily reminder was removed from the page; `api/` still has it, unused.
