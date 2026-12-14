// Promise unwrap: Recursively unwrap Promise types.
export {};
type Unwrap<T>=T extends Promise<infer U>?Unwrap<U>:T
