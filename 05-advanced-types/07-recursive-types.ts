// Recursive types
// Remember: Types can reference themselves; deep type transforms need a base case.
// Interview: Why avoid excessive recursion?
// Answer: Complex recursive types can degrade compiler performance or hit instantiation limits.
export {};
type Json = null | boolean | number | string | Json[] | {[key:string]:Json};
const payload:Json={items:[1,true,null]}; console.log(payload);
