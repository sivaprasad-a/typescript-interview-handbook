# Utility types

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Partial, Required, Readonly

**Remember:** Change property modifiers; these built-ins are shallow.

```ts
type User={id:number;name?:string};
const patch:Partial<User>={name:'Ada'}; const full:Required<User>={id:1,name:'Ada'}; const read:Readonly<User>=full; console.log(patch,read);
```

[Runnable example](01-partial-required-readonly.ts)

<details><summary>Is Readonly deep?</summary>

No; nested objects retain their original mutability.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Pick, Omit, Record

**Remember:** Select or remove keys; construct dictionaries with known key and value types.

```ts
type User={id:number;name:string;password:string};
type PublicUser=Omit<User,'password'>; const u:PublicUser={id:1,name:'Ada'};
const labels:Record<'admin'|'user',string>={admin:'Administrator',user:'Member'}; console.log(u,labels);
```

[Runnable example](02-pick-omit-record.ts)

<details><summary>Does Omit remove fields at runtime?</summary>

No. Explicitly transform the object before serializing.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Exclude, Extract, NonNullable

**Remember:** Filter union members by assignability.

```ts
type Status='idle'|'loading'|'success'|'error'; type Final=Exclude<Status,'idle'|'loading'>;
const status:Final='success'; console.log(status);
```

[Runnable example](03-exclude-extract-nonnullable.ts)

<details><summary>Pick versus Extract?</summary>

Pick selects object keys; Extract filters union members.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. ReturnType, Parameters, Awaited

**Remember:** Derive types from functions and recursively unwrap promise-like results.

```ts
async function fetchCount(id:number){return id+1}
type Args=Parameters<typeof fetchCount>; type Value=Awaited<ReturnType<typeof fetchCount>>;
const args:Args=[2]; const value:Value=3; console.log(args,value);
```

[Runnable example](04-returntype-parameters-awaited.ts)

<details><summary>Which overload does ReturnType inspect?</summary>

The last signature of an overloaded function.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

