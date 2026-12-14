// Type erasure
// Remember: Interfaces and aliases disappear at runtime; some TS constructs emit JavaScript.
// Interview: Can instanceof check an interface?
// Answer: No; use a runtime class or a structural guard.
export {};
interface User {id:number}
const user:User={id:1}; console.log(typeof user);
