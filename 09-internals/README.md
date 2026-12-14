# Compiler and internals

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Type erasure

**Remember:** Interfaces and aliases disappear at runtime; some TS constructs emit JavaScript.

```ts
interface User {id:number}
const user:User={id:1}; console.log(typeof user);
```

[Runnable example](01-type-erasure.ts)

<details><summary>Can instanceof check an interface?</summary>

No; use a runtime class or a structural guard.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Declaration files

**Remember:** A .d.ts describes existing runtime APIs; it does not provide implementations.

```ts
type ExternalLibrary = { version:string; run():void };
const mock:ExternalLibrary={version:'1',run(){console.log('mock')}}; mock.run();
```

[Runnable example](02-declaration-files.ts)

<details><summary>What is declare used for?</summary>

To describe a binding that exists elsewhere without emitting its implementation.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Strict compiler options

**Remember:** strict enables a family of checks; noUncheckedIndexedAccess and exactOptionalPropertyTypes are additional choices.

```ts
const names=['Ada']; const first=names[0]; if(first!==undefined) console.log(first.toUpperCase());
```

[Runnable example](03-strict-compiler-options.ts)

<details><summary>Does transpilation imply type checking?</summary>

No. Tools may strip types only; run tsc --noEmit independently.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Modules and type imports

**Remember:** import type makes type-only dependencies explicit; module resolution must match the runtime or bundler.

```ts
export type Config={port:number};
export const config:Config={port:3000}; console.log(config);
```

[Runnable example](04-modules-and-type-imports.ts)

<details><summary>When use bundler vs NodeNext resolution?</summary>

Use bundler for bundler-managed imports; NodeNext for Node ESM/CJS semantics.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

