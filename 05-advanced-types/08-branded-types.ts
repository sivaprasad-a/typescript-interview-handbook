// Branded types
// Remember: A phantom brand distinguishes structurally identical primitives at compile time.
// Interview: Does branding validate data automatically?
// Answer: No. Validate at construction boundaries.
export {};
type UserId=string & {readonly __brand:'UserId'};
function parseUserId(s:string):UserId { if(!/^u-\d+$/.test(s)) throw new Error('Invalid ID'); return s as UserId; }
console.log(parseUserId('u-42'));
