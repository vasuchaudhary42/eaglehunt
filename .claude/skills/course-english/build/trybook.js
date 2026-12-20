// node trybook.js <part file> : checks every unit of a part file with the course's own rules.
const EN = require('/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js');
delete require.cache[require.resolve(process.argv[2])];
const parts = require(process.argv[2]); let bad = 0, n = 0; const ids = new Set();
if (!Array.isArray(parts)) { console.log('FAIL the file must export an array of parts'); process.exit(1); }
for (const part of parts) {
  if (typeof part.name !== 'string' || typeof part.note !== 'string' || part.note.split(/\s+/).length > 45) { console.log(`FAIL part "${part.name}": needs name and note (at most 45 words)`); bad++; }
  for (const u of part.units || []) {
    n++; if (ids.has(u.id)) { console.log(`FAIL ${u.id}: id twice`); bad++; } ids.add(u.id);
    for (const p of EN.checkUnit(u)) { console.log(`FAIL ${u.id}: ${p}`); bad++; }
    for (const it of EN.unitItems(u)) {
      let ok = true;
      if (it.t === 'fill' || it.t === 'fix') ok = it.answers.every(a => EN.check(it, a));
      if (it.t === 'order') ok = it.answers.every(a => EN.check(it, EN.norm(a).split(' ')) || EN.check(it, a));
      if (it.t === 'order' && EN.shuffle(it.tiles, it.id).every((v, i) => v === i)) { console.log(`FAIL ${u.id}: ${it.id} tiles are shown already in order: reorder the tiles array`); bad++; }
      if (!ok) { console.log(`FAIL ${u.id}: ${it.id} refuses its own answer`); bad++; }
    }
  }
}
console.log(bad ? `${bad} problems` : `book part: all good (${n} units).`);
