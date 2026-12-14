// Required: Remove optional modifiers.
export {};
type MyRequired<T>={[K in keyof T]-?:T[K]}
