// Mapped types
// Remember: Map keys to new property definitions; modifiers can add or remove optionality and readonly.
// Interview: How do you rename keys?
// Answer: Use an as clause in a mapped type.
export {};
type MutableRequired<T> = {-readonly [K in keyof T]-?: T[K]};
const result:MutableRequired<{readonly id?:number}>={id:1}; result.id=2; console.log(result);
