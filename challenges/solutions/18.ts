// Event names: Create change event name union.
export {};
type Events<T>=`${keyof T & string}Changed`
