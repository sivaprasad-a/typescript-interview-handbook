// ReturnType: Infer callable return.
export {};
type MyReturn<T>=T extends (...args:never[])=>infer R?R:never
