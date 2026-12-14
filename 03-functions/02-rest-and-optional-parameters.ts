// Rest and optional parameters
// Remember: Rest parameters capture multiple arguments; optional parameters may be omitted.
// Interview: What is the difference between optional and default parameters?
// Answer: Both permit omission; a default supplies a value for undefined.
export {};
function sum(...values: number[]): number { return values.reduce((a,b)=>a+b,0); }
function greet(name = 'Guest') { return `Hello ${name}`; }
console.log(sum(1,2), greet());
