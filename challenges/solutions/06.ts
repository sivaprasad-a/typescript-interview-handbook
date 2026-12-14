// Pick: Select keys.
export {};
type MyPick<T,K extends keyof T>={[P in K]:T[P]}
