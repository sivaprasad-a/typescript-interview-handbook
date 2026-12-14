# Type system

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Interface vs type

**Remember:** Interfaces describe object contracts and can merge; aliases can also describe unions, primitives and mapped types.

```ts
interface User { id: number }
interface User { name: string }
type Entity = User & { active: boolean };
const user: Entity = { id: 1, name: 'Ada', active: true }; console.log(user);
```

[Runnable example](01-interface-vs-type.ts)

<details><summary>Can a type alias be reopened?</summary>

No. Compatible interface declarations can merge.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Union and intersection

**Remember:** Union means either member; intersection requires both contracts.

```ts
type Id = string | number;
type Audited = { id: Id } & { createdAt: Date };
const row: Audited = { id: 1, createdAt: new Date(0) }; console.log(row);
```

[Runnable example](02-union-and-intersection.ts)

<details><summary>What happens to conflicting intersection properties?</summary>

They can become never; an intersection is not object spread.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Structural typing

**Remember:** Compatibility is determined primarily by shape, not declared name.

```ts
interface Point { x: number }
const point3d = { x: 1, y: 2 }; const point: Point = point3d; console.log(point.x);
```

[Runnable example](03-structural-typing.ts)

<details><summary>Why can a variable with extra properties pass while a fresh literal fails?</summary>

Fresh object literals undergo excess-property checking; ordinary assignment uses structural compatibility.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Discriminated unions

**Remember:** A common literal tag narrows each variant and prevents impossible states.

```ts
type State<T> = { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; message: string };
function render(s: State<string>): string { switch(s.status) { case 'loading': return 'Loading'; case 'success': return s.data; case 'error': return s.message; default: return assertNever(s); } }
function assertNever(x: never): never { throw new Error(String(x)); }
console.log(render({status:'success',data:'Ready'}));
```

[Runnable example](04-discriminated-unions.ts)

<details><summary>How do you make a reducer exhaustive?</summary>

Handle each tag and require never in the default branch.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 5. Optional vs undefined

**Remember:** An optional property may be absent; a required union with undefined must be present.

```ts
type A = { name?: string }; type B = { name: string | undefined };
const a: A = {}; const b: B = { name: undefined }; console.log(a,b);
```

[Runnable example](05-optional-vs-undefined.ts)

<details><summary>What does exactOptionalPropertyTypes change?</summary>

It distinguishes absence from assigning undefined unless undefined is explicitly allowed.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

