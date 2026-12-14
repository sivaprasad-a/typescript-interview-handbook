// Assertion functions
// Remember: An assertion signature narrows after a successful call and should throw otherwise.
// Interview: Predicate versus assertion?
// Answer: A predicate returns boolean; an assertion throws on failure and narrows subsequent code.
export {};
function assertString(x:unknown):asserts x is string {if(typeof x!=='string') throw new Error('Expected string');}
const input:unknown='hi'; assertString(input); console.log(input.toUpperCase());
