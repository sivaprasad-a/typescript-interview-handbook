// Exclude: Remove assignable union members.
export {};
type MyExclude<T,U>=T extends U?never:T
