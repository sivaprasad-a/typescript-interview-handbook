// Type guard: Validate numeric id.
export {};
function hasId(x:unknown):x is {id:number}{return typeof x==='object'&&x!==null&&'id' in x&&typeof x.id==='number'}
