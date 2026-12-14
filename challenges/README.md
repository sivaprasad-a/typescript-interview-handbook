# Coding challenges

Try from memory before revealing. The deep transforms are intentionally scoped teaching examples; the Promise unwrap is not a full implementation of Awaited's thenable semantics.

## 1. Identity

Implement identity without any.

<details><summary>Solution</summary>

```ts
function identity<T>(x:T):T{return x}
```

</details>

## 2. Property getter

Restrict keys and preserve return type.

<details><summary>Solution</summary>

```ts
function get<T,K extends keyof T>(x:T,k:K):T[K]{return x[k]}
```

</details>

## 3. Partial

Reimplement Partial.

<details><summary>Solution</summary>

```ts
type MyPartial<T>={[K in keyof T]?:T[K]}
```

</details>

## 4. Required

Remove optional modifiers.

<details><summary>Solution</summary>

```ts
type MyRequired<T>={[K in keyof T]-?:T[K]}
```

</details>

## 5. Readonly

Add readonly modifiers.

<details><summary>Solution</summary>

```ts
type MyReadonly<T>={readonly [K in keyof T]:T[K]}
```

</details>

## 6. Pick

Select keys.

<details><summary>Solution</summary>

```ts
type MyPick<T,K extends keyof T>={[P in K]:T[P]}
```

</details>

## 7. Omit

Remove keys.

<details><summary>Solution</summary>

```ts
type MyOmit<T,K extends PropertyKey> = Pick<T,Exclude<keyof T,K>>
```

</details>

## 8. Record

Create a dictionary.

<details><summary>Solution</summary>

```ts
type MyRecord<K extends PropertyKey,V>={[P in K]:V}
```

</details>

## 9. Exclude

Remove assignable union members.

<details><summary>Solution</summary>

```ts
type MyExclude<T,U>=T extends U?never:T
```

</details>

## 10. Extract

Keep assignable union members.

<details><summary>Solution</summary>

```ts
type MyExtract<T,U>=T extends U?T:never
```

</details>

## 11. NonNullable

Remove nullish members.

<details><summary>Solution</summary>

```ts
type MyNonNullable<T>=T extends null|undefined?never:T
```

</details>

## 12. ReturnType

Infer callable return.

<details><summary>Solution</summary>

```ts
type MyReturn<T>=T extends (...args:never[])=>infer R?R:never
```

</details>

## 13. Parameters

Infer argument tuple.

<details><summary>Solution</summary>

```ts
type MyParameters<T>=T extends (...args:infer P)=>unknown?P:never
```

</details>

## 14. Promise unwrap

Recursively unwrap Promise types.

<details><summary>Solution</summary>

```ts
type Unwrap<T>=T extends Promise<infer U>?Unwrap<U>:T
```

</details>

## 15. DeepReadonly

Deep readonly for plain objects and arrays; preserve functions.

<details><summary>Solution</summary>

```ts
type DeepReadonly<T>=T extends (...args:never[])=>unknown?T:T extends object?{readonly [K in keyof T]:DeepReadonly<T[K]>}:T
```

</details>

## 16. Array element

Infer array element.

<details><summary>Solution</summary>

```ts
type Element<T>=T extends readonly (infer U)[]?U:never
```

</details>

## 17. First tuple element

Infer first element or never.

<details><summary>Solution</summary>

```ts
type First<T extends readonly unknown[]>=T extends readonly [infer H,...unknown[]]?H:never
```

</details>

## 18. Event names

Create change event name union.

<details><summary>Solution</summary>

```ts
type Events<T>=`${keyof T & string}Changed`
```

</details>

## 19. Nullable fields

Make every property nullable.

<details><summary>Solution</summary>

```ts
type Nullable<T>={[K in keyof T]:T[K]|null}
```

</details>

## 20. Mutable

Remove readonly.

<details><summary>Solution</summary>

```ts
type Mutable<T>={-readonly [K in keyof T]:T[K]}
```

</details>

## 21. Distributivity

Test whole union for string.

<details><summary>Solution</summary>

```ts
type AllString<T>=[T] extends [string]?true:false
```

</details>

## 22. Key remapping

Prefix string keys.

<details><summary>Solution</summary>

```ts
type Prefix<T>={[K in keyof T & string as `get${Capitalize<K>}`]:()=>T[K]}
```

</details>

## 23. Safe error

Normalize unknown error.

<details><summary>Solution</summary>

```ts
function message(x:unknown){return x instanceof Error?x.message:String(x)}
```

</details>

## 24. Type guard

Validate numeric id.

<details><summary>Solution</summary>

```ts
function hasId(x:unknown):x is {id:number}{return typeof x==='object'&&x!==null&&'id' in x&&typeof x.id==='number'}
```

</details>

## 25. Exhaustiveness

Model success/error and handle both.

<details><summary>Solution</summary>

```ts
type Result={ok:true;data:string}|{ok:false;error:string}; function show(r:Result){return r.ok?r.data:r.error}
```

</details>

## 26. Generic filter

Filter and preserve type.

<details><summary>Solution</summary>

```ts
function filter<T>(items:readonly T[],predicate:(x:T)=>boolean):T[]{return items.filter(predicate)}
```

</details>

## 27. Group by

Group values by string keys.

<details><summary>Solution</summary>

```ts
function group<T>(items:readonly T[],key:(x:T)=>string):Map<string,T[]>{const m=new Map<string,T[]>();for(const x of items){const k=key(x);const a=m.get(k)??[];a.push(x);m.set(k,a)}return m}
```

</details>

## 28. Typed picker

Pick properties from an object.

<details><summary>Solution</summary>

```ts
function pick<T extends object,K extends keyof T>(obj:T,keys:readonly K[]):Pick<T,K>{const result={} as Pick<T,K>;for(const k of keys)Object.defineProperty(result,k,{value:obj[k],enumerable:true,writable:true,configurable:true});return result}
```

</details>

## 29. Generic repository

Create a repository with typed IDs.

<details><summary>Solution</summary>

```ts
class Repository<T extends {id:string}>{private data=new Map<string,T>();save(x:T){this.data.set(x.id,x)}get(id:string){return this.data.get(id)}}
```

</details>

## 30. Typed reducer

Use a discriminated union for counter actions.

<details><summary>Solution</summary>

```ts
type Action={type:'increment';by:number}|{type:'reset'};function reducer(s:number,a:Action){switch(a.type){case 'increment':return s+a.by;case 'reset':return 0;default: const impossible:never=a;return impossible}}
```

</details>
