// Template literals and key remapping
// Remember: Compose string literal types and generate new keys.
// Interview: Where is this useful?
// Answer: Typed event names, CSS variants and generated API contracts.
export {};
type Events<T> = {[K in keyof T & string as `${K}Changed`]: (value:T[K])=>void};
const events:Events<{name:string}>={nameChanged:console.log}; events.nameChanged('Ada');
