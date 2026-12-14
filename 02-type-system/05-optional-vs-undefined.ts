// Optional vs undefined
// Remember: An optional property may be absent; a required union with undefined must be present.
// Interview: What does exactOptionalPropertyTypes change?
// Answer: It distinguishes absence from assigning undefined unless undefined is explicitly allowed.
export {};
type A = { name?: string }; type B = { name: string | undefined };
const a: A = {}; const b: B = { name: undefined }; console.log(a,b);
