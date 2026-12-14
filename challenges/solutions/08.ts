// Record: Create a dictionary.
export {};
type MyRecord<K extends PropertyKey,V>={[P in K]:V}
