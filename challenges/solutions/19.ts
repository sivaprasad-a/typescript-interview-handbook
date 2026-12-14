// Nullable fields: Make every property nullable.
export {};
type Nullable<T>={[K in keyof T]:T[K]|null}
