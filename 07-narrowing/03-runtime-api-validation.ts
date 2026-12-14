// Runtime API validation
// Remember: Static types do not validate external JSON. Parse unknown data at the boundary.
// Interview: Why not cast API JSON directly?
// Answer: A cast hides contract violations; validate shape and semantics first.
export {};
function parseCount(x:unknown):number {if(typeof x!=='number'||!Number.isFinite(x)) throw new Error('Invalid count');return x;}
const raw:unknown=JSON.parse('42'); console.log(parseCount(raw));
