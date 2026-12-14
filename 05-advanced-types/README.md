# Advanced types

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. keyof, typeof, indexed access

**Remember:** keyof extracts keys; type-position typeof captures a value type; indexed access selects a property type.

```ts
const settings={port:3000,mode:'dark'};
type Settings=typeof settings; type Keys=keyof Settings; type Port=Settings['port'];
const port:Port=8080; console.log(port);
```

[Runnable example](01-keyof-typeof-indexed-access.ts)

<details><summary>How do you derive a union from an array?</summary>

Use typeof array[number], often with as const.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Mapped types

**Remember:** Map keys to new property definitions; modifiers can add or remove optionality and readonly.

```ts
type MutableRequired<T> = {-readonly [K in keyof T]-?: T[K]};
const result:MutableRequired<{readonly id?:number}>={id:1}; result.id=2; console.log(result);
```

[Runnable example](02-mapped-types.ts)

<details><summary>How do you rename keys?</summary>

Use an as clause in a mapped type.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Conditional types and distribution

**Remember:** A naked generic on the left of extends distributes over a union; tuple wrapping suppresses distribution.

```ts
type IsString<T> = T extends string ? true : false;
type AllString<T> = [T] extends [string] ? true : false;
const a:IsString<string|number>=true; const b:AllString<string|number>=false; console.log(a,b);
```

[Runnable example](03-conditional-types-and-distribution.ts)

<details><summary>Why wrap T in a tuple?</summary>

To test the whole union rather than each member separately.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. infer

**Remember:** Capture a type from a structure matched in a conditional type.

```ts
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type Result=Unwrap<Promise<number>>; const value:Result=42; console.log(value);
```

[Runnable example](04-infer.ts)

<details><summary>How does ReturnType work?</summary>

A conditional type matches a callable signature and infers its return type.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 5. Template literals and key remapping

**Remember:** Compose string literal types and generate new keys.

```ts
type Events<T> = {[K in keyof T & string as `${K}Changed`]: (value:T[K])=>void};
const events:Events<{name:string}>={nameChanged:console.log}; events.nameChanged('Ada');
```

[Runnable example](05-template-literals-and-key-remapping.ts)

<details><summary>Where is this useful?</summary>

Typed event names, CSS variants and generated API contracts.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 6. satisfies

**Remember:** Validate assignability while retaining the expression's resulting inferred type, subject to contextual typing.

```ts
const routes={home:'/',users:'/users'} as const satisfies Record<string, `/${string}`>;
const path:'/users'=routes.users; console.log(path);
```

[Runnable example](06-satisfies.ts)

<details><summary>How does satisfies differ from annotation?</summary>

An annotation sets the variable type; satisfies checks the expression without replacing its resulting type.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 7. Recursive types

**Remember:** Types can reference themselves; deep type transforms need a base case.

```ts
type Json = null | boolean | number | string | Json[] | {[key:string]:Json};
const payload:Json={items:[1,true,null]}; console.log(payload);
```

[Runnable example](07-recursive-types.ts)

<details><summary>Why avoid excessive recursion?</summary>

Complex recursive types can degrade compiler performance or hit instantiation limits.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 8. Branded types

**Remember:** A phantom brand distinguishes structurally identical primitives at compile time.

```ts
type UserId=string & {readonly __brand:'UserId'};
function parseUserId(s:string):UserId { if(!/^u-\d+$/.test(s)) throw new Error('Invalid ID'); return s as UserId; }
console.log(parseUserId('u-42'));
```

[Runnable example](08-branded-types.ts)

<details><summary>Does branding validate data automatically?</summary>

No. Validate at construction boundaries.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

