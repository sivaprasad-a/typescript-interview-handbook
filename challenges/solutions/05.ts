// Readonly: Add readonly modifiers.
export {};
type MyReadonly<T>={readonly [K in keyof T]:T[K]}
