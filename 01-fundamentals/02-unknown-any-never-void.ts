// Unknown, any, never, void
// Remember: unknown requires narrowing; any bypasses checks; never has no inhabitants; void signals an ignored result.
// Interview: Does unknown validate data?
// Answer: No. It forces you to establish a usable type through checks.
export {};
function describe(v: unknown): string { return typeof v === 'string' ? v.toUpperCase() : String(v); }
function fail(message: string): never { throw new Error(message); }
console.log(describe('hello'));
