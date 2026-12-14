# Fundamentals

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Inference

**Remember:** TypeScript infers types from initialization and context; annotate public boundaries.

```ts
let count = 1; count += 2; console.log(count);
```

[Runnable example](01-inference.ts)

<details><summary>Why prefer inference for local variables?</summary>

It avoids redundant annotations while retaining static checking.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Unknown, any, never, void

**Remember:** unknown requires narrowing; any bypasses checks; never has no inhabitants; void signals an ignored result.

```ts
function describe(v: unknown): string { return typeof v === 'string' ? v.toUpperCase() : String(v); }
function fail(message: string): never { throw new Error(message); }
console.log(describe('hello'));
```

[Runnable example](02-unknown-any-never-void.ts)

<details><summary>Does unknown validate data?</summary>

No. It forces you to establish a usable type through checks.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Tuples and arrays

**Remember:** Tuples encode positional types and lengths; arrays encode element types.

```ts
const pair: readonly [number, string] = [1, 'Ada'];
const names: string[] = ['Ada']; console.log(pair, names);
```

[Runnable example](03-tuples-and-arrays.ts)

<details><summary>Are readonly tuples frozen?</summary>

No, readonly is a compile-time restriction.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Literal types and enums

**Remember:** Literal unions represent finite values without emitting an enum object.

```ts
type Role = 'admin' | 'user';
enum Direction { Up = 'UP', Down = 'DOWN' }
const role: Role = 'admin'; console.log(role, Direction.Up);
```

[Runnable example](04-literal-types-and-enums.ts)

<details><summary>When prefer unions to enums?</summary>

When modeling string values such as API statuses without an extra runtime object.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 5. Assertions and const

**Remember:** as asserts a type without runtime checks; as const preserves literals and makes literal properties readonly.

```ts
const config = { mode: 'dark', retries: 3 } as const;
const input = documentPlaceholder();
function documentPlaceholder(): unknown { return 'hello'; }
if (typeof input === 'string') console.log(input.length, config.mode);
```

[Runnable example](05-assertions-and-const.ts)

<details><summary>Does as convert a number to a string?</summary>

No; use String(value) for conversion.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 6. Nullability

**Remember:** Optional chaining handles nullish receivers; ?? defaults only for null or undefined.

```ts
const user: { name?: string } = {}; console.log(user.name?.length ?? 0);
```

[Runnable example](06-nullability.ts)

<details><summary>Why prefer ?? to || for defaults?</summary>

It preserves valid falsy values such as zero and empty strings.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

