# Narrowing and runtime validation

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Type guards and predicates

**Remember:** Control-flow analysis narrows types after checks; a predicate declares the relationship explicitly.

```ts
function isUser(x:unknown):x is {id:number} {return typeof x==='object' && x!==null && 'id' in x && typeof x.id==='number';}
const input:unknown={id:42}; if(isUser(input)) console.log(input.id);
```

[Runnable example](01-type-guards-and-predicates.ts)

<details><summary>Can a user-defined guard lie?</summary>

Yes. The compiler trusts its predicate; test runtime validation carefully.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Assertion functions

**Remember:** An assertion signature narrows after a successful call and should throw otherwise.

```ts
function assertString(x:unknown):asserts x is string {if(typeof x!=='string') throw new Error('Expected string');}
const input:unknown='hi'; assertString(input); console.log(input.toUpperCase());
```

[Runnable example](02-assertion-functions.ts)

<details><summary>Predicate versus assertion?</summary>

A predicate returns boolean; an assertion throws on failure and narrows subsequent code.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Runtime API validation

**Remember:** Static types do not validate external JSON. Parse unknown data at the boundary.

```ts
function parseCount(x:unknown):number {if(typeof x!=='number'||!Number.isFinite(x)) throw new Error('Invalid count');return x;}
const raw:unknown=JSON.parse('42'); console.log(parseCount(raw));
```

[Runnable example](03-runtime-api-validation.ts)

<details><summary>Why not cast API JSON directly?</summary>

A cast hides contract violations; validate shape and semantics first.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

