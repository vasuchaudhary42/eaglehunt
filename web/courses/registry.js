// EagleHunt course registry. The home page, sw.js and tools/check.js all read this list.
// To add a course: make courses/<id>/ (see .claude/skills/eaglehunt/SKILL.md), then add one entry here.
// sync: optional; which saved keys core/sync.js keeps in step across devices (see that file).
// files: every file the course serves, relative to its folder. tools/check.js fails if one is missing or unlisted.
const COURSES = [
  {
    id: 'dsa',
    title: 'Data structures and algorithms',
    blurb: 'Coding interviews: 19 topics, 323 problems, each explained and animated step by step, with an interview mode.',
    path: 'courses/dsa/',
    colour: '#2f5fd0',
    progress: { key: 'dsa.p', total: 323, done: v => Object.values(v || {}).filter(x => x && x.s).length, label: 'problems solved' },
    // What core/sync.js keeps in step across devices. Filters, theme and other settings stay per device.
    sync: {
      // dsa.p: { slug: { s: solved, d: date solved, r: mastered, v: reviews passed, n: next review date, l: last review } }
      state: [{
        key: 'dsa.p', table: 'progress',
        rows: v => Object.entries(v || {}).map(([unit, st]) => ({ unit, status: st && st.s ? 'solved' : 'open', first_done: (st && st.d) || null, next_review: (st && st.s && st.n) || null, state: st || {} })),
        fromServer: r => ({ unit: r.unit, status: r.status, first_done: r.first_done, next_review: r.next_review, state: r.state }),
        empty: unit => ({ unit, status: 'open', first_done: null, next_review: null, state: {} }),
        apply: (v, unit, row) => Object.assign(v || {}, { [unit]: row.state }),
      }, {
        // dsa.notes: { slug: { b: text } }: the mistake log
        key: 'dsa.notes', table: 'notes',
        rows: v => Object.entries(v || {}).filter(([, n]) => n && n.b).map(([unit, n]) => ({ unit, body: n.b })),
        fromServer: r => ({ unit: r.unit, body: r.body }),
        empty: unit => ({ unit, body: '' }),
        apply: (v, unit, row) => { v = v || {}; if (row.body) v[unit] = { b: row.body }; else delete v[unit]; return v; },
      }],
      // dsa.iv: { hist: [{ slug, topic, chosen, ok, solved, secs, d, t }] }: interview mode, last 200 kept
      events: [{
        // dsa.log: { hist: [{ slug, k: 'solve' | 'review', ok, d, t }] }: every solve and review, last 1000 kept
        key: 'dsa.log', table: 'attempts',
        list: v => (v && v.hist) || [],
        row: e => e && e.slug && e.d ? { unit: e.slug, day: e.d, at: e.t || `${e.d}T12:00:00Z`, mode: e.k === 'review' ? 'review' : 'learn', result: e.k === 'review' ? (e.ok ? 'alone' : 'help') : 'solved' } : null,
        add: (v, entries) => {
          v = v && Array.isArray(v.hist) ? v : { hist: [] };
          v.hist = v.hist.concat(entries.filter(Boolean)).sort((a, b) => (a.t || 0) - (b.t || 0)).slice(-1000);
          return v;
        },
      }, {
        key: 'dsa.iv', table: 'practice_rounds',
        list: v => (v && v.hist) || [],
        row: e => e && e.slug && e.d ? { unit: e.slug, day: e.d, at: e.t || `${e.d}T12:00:00Z`, chosen: e.chosen || null, method_right: Boolean(e.ok), solved: Boolean(e.solved), seconds: Math.min(86400, Math.max(0, Math.round(e.secs || 0))) } : null,
        add: (v, entries) => {
          v = v && Array.isArray(v.hist) ? v : { hist: [] };
          const when = e => e.t || Date.parse(`${e.d}T12:00:00Z`);
          v.hist = v.hist.concat(entries.filter(e => e && when(e) > (v.cleared || 0))).sort((a, b) => when(a) - when(b)).slice(-200);
          return v;
        },
      }],
    },
    files: [
      "index.html",
      "js/data.js",
      "js/engine.js",
      "js/algos.js",
      "js/examples.js",
      "js/labs.js",
      "js/lesson.js",
      "js/runner.js",
      "js/lessons/index.js",
      "js/lessons/arrays-1.js",
      "js/lessons/tp-1.js",
      "js/problems/arrays-1.js",
      "js/problems/arrays-2.js",
      "js/problems/arrays-3.js",
      "js/problems/bs-1.js",
      "js/problems/bs-2.js",
      "js/problems/bt-1.js",
      "js/problems/bt-2.js",
      "js/problems/dp-1.js",
      "js/problems/dp-2.js",
      "js/problems/dp-3.js",
      "js/problems/dp-4.js",
      "js/problems/dp-5.js",
      "js/problems/dp-6.js",
      "js/problems/graph-1.js",
      "js/problems/graph-2.js",
      "js/problems/graph-3.js",
      "js/problems/graph-4.js",
      "js/problems/graph-5.js",
      "js/problems/greedy-1.js",
      "js/problems/greedy-2.js",
      "js/problems/hash-1.js",
      "js/problems/hash-2.js",
      "js/problems/heap-1.js",
      "js/problems/heap-2.js",
      "js/problems/intervals-1.js",
      "js/problems/intervals-2.js",
      "js/problems/ll-1.js",
      "js/problems/ll-2.js",
      "js/problems/ll-3.js",
      "js/problems/math-1.js",
      "js/problems/math-2.js",
      "js/problems/math-3.js",
      "js/problems/prefix-1.js",
      "js/problems/prefix-2.js",
      "js/problems/sort-1.js",
      "js/problems/stack-1.js",
      "js/problems/stack-2.js",
      "js/problems/stack-3.js",
      "js/problems/sw-1.js",
      "js/problems/sw-2.js",
      "js/problems/sw-3.js",
      "js/problems/tp-1.js",
      "js/problems/tp-2.js",
      "js/problems/tp-3.js",
      "js/problems/tp-4.js",
      "js/problems/tree-1.js",
      "js/problems/tree-2.js",
      "js/problems/tree-3.js",
      "js/problems/tree-4.js",
      "js/problems/tree-5.js",
      "js/problems/tree-6.js",
      "js/problems/trie-1.js",
      "js/think/arrays-1.js",
      "js/think/arrays-2.js",
      "js/think/arrays-3.js",
      "js/think/bs-1.js",
      "js/think/bs-2.js",
      "js/think/bt-1.js",
      "js/think/bt-2.js",
      "js/think/dp-1.js",
      "js/think/dp-2.js",
      "js/think/dp-3.js",
      "js/think/dp-4.js",
      "js/think/dp-5.js",
      "js/think/dp-6.js",
      "js/think/graph-1.js",
      "js/think/graph-2.js",
      "js/think/graph-3.js",
      "js/think/graph-4.js",
      "js/think/graph-5.js",
      "js/think/greedy-1.js",
      "js/think/greedy-2.js",
      "js/think/hash-1.js",
      "js/think/hash-2.js",
      "js/think/heap-1.js",
      "js/think/heap-2.js",
      "js/think/intervals-1.js",
      "js/think/intervals-2.js",
      "js/think/ll-1.js",
      "js/think/ll-2.js",
      "js/think/ll-3.js",
      "js/think/math-1.js",
      "js/think/math-2.js",
      "js/think/math-3.js",
      "js/think/prefix-1.js",
      "js/think/prefix-2.js",
      "js/think/sort-1.js",
      "js/think/stack-1.js",
      "js/think/stack-2.js",
      "js/think/stack-3.js",
      "js/think/sw-1.js",
      "js/think/sw-2.js",
      "js/think/sw-3.js",
      "js/think/tp-1.js",
      "js/think/tp-2.js",
      "js/think/tp-3.js",
      "js/think/tp-4.js",
      "js/think/tree-1.js",
      "js/think/tree-2.js",
      "js/think/tree-3.js",
      "js/think/tree-4.js",
      "js/think/tree-5.js",
      "js/think/tree-6.js",
      "js/think/trie-1.js",
      "labs/arrays.html",
      "labs/backtracking.html",
      "labs/binary-search.html",
      "labs/bits-math.html",
      "labs/dp.html",
      "labs/graphs.html",
      "labs/greedy.html",
      "labs/hash.html",
      "labs/heaps.html",
      "labs/intervals.html",
      "labs/linked-lists.html",
      "labs/prefix-sums.html",
      "labs/sliding-window.html",
      "labs/sort.html",
      "labs/stack.html",
      "labs/trees.html",
      "labs/tries.html",
      "labs/two-pointers.html"
    ],
  },
  {
    id: 'python',
    title: 'Python for JavaScript developers',
    blurb: 'Two tracks of notes: the language and its tools compared with JavaScript, then NumPy, pandas and PyTorch up to a complete AI project.',
    path: 'courses/python/',
    colour: '#2f7d6d',
    progress: { key: 'python.p', total: 21, done: v => Object.values(v || {}).filter(x => x && x.s).length, label: 'chapters read' },
    // Same record shape as DSA (s, d, r, v, n, l per chapter), so the same adapters fit.
    sync: {
      state: [{
        key: 'python.p', table: 'progress',
        rows: v => Object.entries(v || {}).map(([unit, st]) => ({ unit, status: st && st.s ? 'solved' : 'open', first_done: (st && st.d) || null, next_review: (st && st.s && st.n) || null, state: st || {} })),
        fromServer: r => ({ unit: r.unit, status: r.status, first_done: r.first_done, next_review: r.next_review, state: r.state }),
        empty: unit => ({ unit, status: 'open', first_done: null, next_review: null, state: {} }),
        apply: (v, unit, row) => Object.assign(v || {}, { [unit]: row.state }),
      }, {
        key: 'python.notes', table: 'notes',
        rows: v => Object.entries(v || {}).filter(([, n]) => n && n.b).map(([unit, n]) => ({ unit, body: n.b })),
        fromServer: r => ({ unit: r.unit, body: r.body }),
        empty: unit => ({ unit, body: '' }),
        apply: (v, unit, row) => { v = v || {}; if (row.body) v[unit] = { b: row.body }; else delete v[unit]; return v; },
      }],
      events: [{
        // python.log: { hist: [{ slug, k: 'read' | 'review', ok, d, t }] }, last 1000 kept
        key: 'python.log', table: 'attempts',
        list: v => (v && v.hist) || [],
        row: e => e && e.slug && e.d ? { unit: e.slug, day: e.d, at: e.t || `${e.d}T12:00:00Z`, mode: e.k === 'review' ? 'review' : 'learn', result: e.k === 'review' ? (e.ok ? 'alone' : 'help') : 'solved' } : null,
        add: (v, entries) => {
          v = v && Array.isArray(v.hist) ? v : { hist: [] };
          v.hist = v.hist.concat(entries.filter(Boolean)).sort((a, b) => (a.t || 0) - (b.t || 0)).slice(-1000);
          return v;
        },
      }],
    },
    files: [
      "index.html",
      "js/data.js",
      "js/md.js",
      "notes/01-setup-and-environment.md",
      "notes/02-core-syntax.md",
      "notes/02-python-fundamentals.md",
      "notes/03-data-structures-deep-dive.md",
      "notes/03-data-structures.md",
      "notes/04-functions-decorators.md",
      "notes/04-numpy-essentials.md",
      "notes/05-oop-python.md",
      "notes/05-pandas-data-manipulation.md",
      "notes/06-error-handling.md",
      "notes/06-python-for-ai-concepts.md",
      "notes/07-ecosystem-tools.md",
      "notes/07-pytorch-basics.md",
      "notes/08-async-programming.md",
      "notes/08-complete-ai-project.md",
      "notes/09-fastapi-web.md",
      "notes/10-apis-http.md",
      "notes/11-ai-ml-llms.md",
      "notes/12-data-pandas.md",
      "notes/13-best-practices.md",
      "notes/14-final-projects.md"
    ],
  },
  {
    id: 'english',
    title: 'English for your career',
    blurb: 'Speak clear, correct English at work, in interviews and in daily life: 49 speaking units of about 10 minutes, 60 grammar topics, words, sounds and writing.',
    path: 'courses/english/',
    colour: '#8a4f1d',
    progress: { key: 'english.p', total: 49, done: v => Object.entries(v || {}).filter(([u, x]) => u.startsWith('b.sp-') && x && x.s).length, label: 'speaking units done' },
    // english.p holds three kinds of unit in the DSA record shape (s, d, r, v, n, l): d.001 a day,
    // w.<word> a word under review, x.<item> an item in the mistake bank (m = times missed), iv.<question> a mock interview run.
    // Recordings and voice settings stay on the device.
    sync: {
      state: [{
        key: 'english.p', table: 'progress',
        rows: v => Object.entries(v || {}).map(([unit, st]) => ({ unit, status: st && st.s ? 'solved' : 'open', first_done: (st && st.d) || null, next_review: (st && st.s && st.n) || null, state: st || {} })),
        fromServer: r => ({ unit: r.unit, status: r.status, first_done: r.first_done, next_review: r.next_review, state: r.state }),
        empty: unit => ({ unit, status: 'open', first_done: null, next_review: null, state: {} }),
        apply: (v, unit, row) => Object.assign(v || {}, { [unit]: row.state }),
      }, {
        // english.notes: { unit: { b: text } }: l.<slot> My lines, r.<talk> a talk-partner report, f.<item> "my answer is right",
        // m.wNN a weekly mission's note, v.<point> a voice diary take's numbers as JSON (the audio stays on the device)
        key: 'english.notes', table: 'notes',
        rows: v => Object.entries(v || {}).filter(([, n]) => n && n.b).map(([unit, n]) => ({ unit, body: n.b })),
        fromServer: r => ({ unit: r.unit, body: r.body }),
        empty: unit => ({ unit, body: '' }),
        apply: (v, unit, row) => { v = v || {}; if (row.body) v[unit] = { b: row.body }; else delete v[unit]; return v; },
      }],
      events: [{
        // english.log: { hist: [{ slug, k: 'day' | 'short' | 'review' | 'read' | 'speak' | 'talk', mins, d, t, ... }] }, last 2000 kept
        key: 'english.log', table: 'attempts',
        list: v => (v && v.hist) || [],
        row: e => e && e.slug && e.d ? { unit: e.slug, day: e.d, at: e.t || `${e.d}T12:00:00Z`, mode: String(e.k || 'day').slice(0, 20), result: 'solved', minutes: Number.isInteger(e.mins) ? Math.min(1440, Math.max(0, e.mins)) : null } : null,
        add: (v, entries) => {
          v = v && Array.isArray(v.hist) ? v : { hist: [] };
          v.hist = v.hist.concat(entries.filter(Boolean)).sort((a, b) => (a.t || 0) - (b.t || 0)).slice(-2000);
          return v;
        },
      }, {
        // english.ans: { hist: [{ id: item id, k: item type, ok, src, d, t }] }: every answer given, last 3000 kept
        key: 'english.ans', table: 'answers',
        list: v => (v && v.hist) || [],
        row: e => e && e.id && e.d ? { unit: e.id, day: e.d, at: e.t || `${e.d}T12:00:00Z`, kind: String(e.k || '').slice(0, 20), is_right: Boolean(e.ok) } : null,
        add: (v, entries) => {
          v = v && Array.isArray(v.hist) ? v : { hist: [] };
          v.hist = v.hist.concat(entries.filter(Boolean)).sort((a, b) => (a.t || 0) - (b.t || 0)).slice(-3000);
          return v;
        },
      }],
    },
    files: [
      "index.html",
      "js/engine.js",
      "js/plan.js",
      "js/audio.js",
      "js/anim.js",
      "js/app.js",
      "js/diag.js", "js/grammar.js", "js/vocab.js", "js/lists.js", "js/passages.js", "js/books.js", "js/acts.js", "js/acts-life.js", "js/acts-calls.js", "js/acts-work.js", "js/acts-story.js", "js/acts-interview.js", "js/acts-list.js", "js/timelines.js",
      "js/confidence.js", "css/confidence.css", "css/words.css",
      "js/weeks/w01.js", "js/weeks/w02.js", "js/weeks/w03.js", "js/weeks/w04.js", "js/weeks/w05.js", "js/weeks/w06.js", "js/weeks/w07.js", "js/weeks/w08.js", "js/weeks/w09.js", "js/weeks/w10.js", "js/weeks/w11.js", "js/weeks/w12.js", "js/weeks/w13.js", "js/weeks/w14.js", "js/weeks/w15.js", "js/weeks/w16.js", "js/weeks/w17.js", "js/weeks/w18.js", "js/weeks/w19.js", "js/weeks/w20.js", "js/weeks/w21.js", "js/weeks/w22.js", "js/weeks/w23.js", "js/weeks/w24.js"
    ],
  },
];
if (typeof self !== 'undefined') self.COURSES = COURSES;
