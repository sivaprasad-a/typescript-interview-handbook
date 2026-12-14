// Omit: Remove keys.
export {};
type MyOmit<T,K extends PropertyKey> = Pick<T,Exclude<keyof T,K>>
