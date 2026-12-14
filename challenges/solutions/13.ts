// Parameters: Infer argument tuple.
export {};
type MyParameters<T>=T extends (...args:infer P)=>unknown?P:never
