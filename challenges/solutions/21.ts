// Distributivity: Test whole union for string.
export {};
type AllString<T>=[T] extends [string]?true:false
