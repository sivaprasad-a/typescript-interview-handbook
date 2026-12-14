// Safe error: Normalize unknown error.
export {};
function message(x:unknown){return x instanceof Error?x.message:String(x)}
