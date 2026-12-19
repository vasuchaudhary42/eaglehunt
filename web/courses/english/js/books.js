// The books: Sounds, Speaking, Writing (Library, #book/<id>, #unit/<id>), one unit a day. The contract is in
// .claude/skills/course-english/SKILL.md ("The books"). A unit's progress is saved as b.<unit id> and its practice
// items as bk.<unit id>.NN by position: never change a unit id, and add practice items at the end only.
(function (root) {
  const B = [];
  if (typeof module !== 'undefined') module.exports = B; else root.EN = Object.assign(root.EN || {}, { BOOKS: B });
})(typeof self !== 'undefined' ? self : globalThis);
