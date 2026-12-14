// Inference
// Remember: TypeScript infers types from initialization and context; annotate public boundaries.
// Interview: Why prefer inference for local variables?
// Answer: It avoids redundant annotations while retaining static checking.
export {};
let count = 1; count += 2; console.log(count);
