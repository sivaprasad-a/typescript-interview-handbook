// Group by: Group values by string keys.
export {};
function group<T>(items:readonly T[],key:(x:T)=>string):Map<string,T[]>{const m=new Map<string,T[]>();for(const x of items){const k=key(x);const a=m.get(k)??[];a.push(x);m.set(k,a)}return m}
