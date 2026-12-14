// Typed picker: Pick properties from an object.
export {};
function pick<T extends object,K extends keyof T>(obj:T,keys:readonly K[]):Pick<T,K>{const result={} as Pick<T,K>;for(const k of keys)Object.defineProperty(result,k,{value:obj[k],enumerable:true,writable:true,configurable:true});return result}
