// Runs the learner's code away from the page, so a loop that never ends can be stopped. js/lesson.js starts it as a Worker.
// The first message is { ready }: loading is over, so the time limit of the page starts there.
// In:  { src, name, call, inputs }.  Out: one message per input, { v } the answer or { e } the error, then { done }.
importScripts('data.js', 'engine.js');
onmessage = e => {
  const { src, name, call, inputs } = e.data; let f, run; postMessage({ ready: true });
  try { f = new Function(`${src}\n; return ${name};`)(); run = new Function(`return (${call})`)(); } catch (err) { postMessage({ e: err.message, stop: true }); return; }
  for (const d of inputs) { try { const v = run(f, d); postMessage({ v: v === undefined ? null : JSON.parse(JSON.stringify(v)) }); } catch (err) { postMessage({ e: err.message }); } }
  postMessage({ done: true });
};
