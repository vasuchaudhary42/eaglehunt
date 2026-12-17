// Spaced reviews, shared by courses (the English course uses it; DSA and Python still carry their own copy).
// A unit done today comes back after 1 day. Each review that goes well moves it to the next gap;
// one that goes badly starts again at 1 day. Five good reviews = mastered, no more reviews.
// Record shape, the same in every course: { s: done, d: date done, r: mastered, v: reviews passed, n: next review, l: last review }
(function (root) {
  'use strict';
  const INTERVALS = [1, 3, 7, 14, 30];
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => fmt(new Date());                       // the learner's own date, not UTC
  const addDays = (day, n) => { const x = new Date(`${day}T12:00:00`); x.setDate(x.getDate() + n); return fmt(x); };
  const dueOn = st => (!st || !st.s || st.r ? null : st.n || null);
  const isDue = (st, day) => { const n = dueOn(st); return Boolean(n) && n <= (day || today()); };
  // Mark a unit done for the first time.
  const start = (st, day) => Object.assign(st || {}, { s: true, r: false, d: (st && st.d) || day, v: 0, n: addDays(day, INTERVALS[0]) });
  // Record one review. `gaps` lets a course use a shorter ladder.
  const review = (st, ok, day, gaps) => {
    gaps = gaps || INTERVALS;
    st.l = day;
    if (ok) { st.v = (st.v || 0) + 1; if (st.v >= gaps.length) { st.n = null; st.r = true; } else st.n = addDays(day, gaps[st.v]); }
    else { st.v = 0; st.r = false; st.n = addDays(day, gaps[0]); }
    return st;
  };
  const api = { INTERVALS, today, addDays, dueOn, isDue, start, review };
  if (typeof module !== 'undefined') module.exports = api;
  else { root.EH = root.EH || {}; root.EH.review = api; }
})(typeof self !== 'undefined' ? self : globalThis);
