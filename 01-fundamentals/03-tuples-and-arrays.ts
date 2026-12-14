// Tuples and arrays
// Remember: Tuples encode positional types and lengths; arrays encode element types.
// Interview: Are readonly tuples frozen?
// Answer: No, readonly is a compile-time restriction.
export {};
const pair: readonly [number, string] = [1, 'Ada'];
const names: string[] = ['Ada']; console.log(pair, names);
