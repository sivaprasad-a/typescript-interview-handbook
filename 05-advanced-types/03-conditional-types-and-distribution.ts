// Conditional types and distribution
// Remember: A naked generic on the left of extends distributes over a union; tuple wrapping suppresses distribution.
// Interview: Why wrap T in a tuple?
// Answer: To test the whole union rather than each member separately.
export {};
type IsString<T> = T extends string ? true : false;
type AllString<T> = [T] extends [string] ? true : false;
const a:IsString<string|number>=true; const b:AllString<string|number>=false; console.log(a,b);
