// NonNullable: Remove nullish members.
export {};
type MyNonNullable<T>=T extends null|undefined?never:T
