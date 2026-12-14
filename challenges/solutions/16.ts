// Array element: Infer array element.
export {};
type Element<T>=T extends readonly (infer U)[]?U:never
