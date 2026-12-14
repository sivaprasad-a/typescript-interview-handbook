// Property getter: Restrict keys and preserve return type.
export {};
function get<T,K extends keyof T>(x:T,k:K):T[K]{return x[k]}
