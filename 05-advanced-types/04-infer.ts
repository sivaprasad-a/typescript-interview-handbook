// infer
// Remember: Capture a type from a structure matched in a conditional type.
// Interview: How does ReturnType work?
// Answer: A conditional type matches a callable signature and infers its return type.
export {};
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type Result=Unwrap<Promise<number>>; const value:Result=42; console.log(value);
