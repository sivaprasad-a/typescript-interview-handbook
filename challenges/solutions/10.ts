// Extract: Keep assignable union members.
export {};
type MyExtract<T,U>=T extends U?T:never
