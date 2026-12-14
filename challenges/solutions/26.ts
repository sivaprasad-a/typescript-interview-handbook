// Generic filter: Filter and preserve type.
export {};
function filter<T>(items:readonly T[],predicate:(x:T)=>boolean):T[]{return items.filter(predicate)}
