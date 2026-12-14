// First tuple element: Infer first element or never.
export {};
type First<T extends readonly unknown[]>=T extends readonly [infer H,...unknown[]]?H:never
