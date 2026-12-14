// Key remapping: Prefix string keys.
export {};
type Prefix<T>={[K in keyof T & string as `get${Capitalize<K>}`]:()=>T[K]}
