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
      "js/labs.js",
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
];
if (typeof self !== 'undefined') self.COURSES = COURSES;
