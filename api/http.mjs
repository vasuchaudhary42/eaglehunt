// Small helpers shared by app.mjs and accounts.mjs.
export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const bad = message => new HttpError(400, message);
export const text = (v, max = 200) => {
  if (v === undefined || v === null) return null;
  if (typeof v !== 'string' || v.length > max) throw bad(`expected text up to ${max} characters`);
  return v;
};
