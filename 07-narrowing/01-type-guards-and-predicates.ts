// Type guards and predicates
// Remember: Control-flow analysis narrows types after checks; a predicate declares the relationship explicitly.
// Interview: Can a user-defined guard lie?
// Answer: Yes. The compiler trusts its predicate; test runtime validation carefully.
export {};
function isUser(x:unknown):x is {id:number} {return typeof x==='object' && x!==null && 'id' in x && typeof x.id==='number';}
const input:unknown={id:42}; if(isUser(input)) console.log(input.id);
