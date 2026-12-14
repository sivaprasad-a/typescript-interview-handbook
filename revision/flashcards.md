# Active recall flashcards

Say the rule, write an example, then reveal.

<details><summary>Inference</summary>

TypeScript infers types from initialization and context; annotate public boundaries.

</details>

<details><summary>Unknown, any, never, void</summary>

unknown requires narrowing; any bypasses checks; never has no inhabitants; void signals an ignored result.

</details>

<details><summary>Tuples and arrays</summary>

Tuples encode positional types and lengths; arrays encode element types.

</details>

<details><summary>Literal types and enums</summary>

Literal unions represent finite values without emitting an enum object.

</details>

<details><summary>Assertions and const</summary>

as asserts a type without runtime checks; as const preserves literals and makes literal properties readonly.

</details>

<details><summary>Nullability</summary>

Optional chaining handles nullish receivers; ?? defaults only for null or undefined.

</details>

<details><summary>Interface vs type</summary>

Interfaces describe object contracts and can merge; aliases can also describe unions, primitives and mapped types.

</details>

<details><summary>Union and intersection</summary>

Union means either member; intersection requires both contracts.

</details>

<details><summary>Structural typing</summary>

Compatibility is determined primarily by shape, not declared name.

</details>

<details><summary>Discriminated unions</summary>

A common literal tag narrows each variant and prevents impossible states.

</details>

<details><summary>Optional vs undefined</summary>

An optional property may be absent; a required union with undefined must be present.

</details>

<details><summary>Overloads</summary>

Declare multiple call signatures followed by a compatible implementation.

</details>

<details><summary>Rest and optional parameters</summary>

Rest parameters capture multiple arguments; optional parameters may be omitted.

</details>

<details><summary>Callbacks and variance</summary>

With strictFunctionTypes, function-property parameters are checked contravariantly; methods are an exception.

</details>

<details><summary>Async functions</summary>

Async functions return promises; errors cross the boundary as rejected promises.

</details>

<details><summary>Generic identity</summary>

Type parameters preserve relationships between inputs and outputs.

</details>

<details><summary>Constraints and keyof</summary>

Constrain a key to the keys of an object, then use indexed access for the exact result.

</details>

<details><summary>Generic defaults and containers</summary>

Default type arguments make reusable contracts convenient.

</details>

<details><summary>Generic classes</summary>

A class can maintain a consistent element type across operations.

</details>

<details><summary>keyof, typeof, indexed access</summary>

keyof extracts keys; type-position typeof captures a value type; indexed access selects a property type.

</details>

<details><summary>Mapped types</summary>

Map keys to new property definitions; modifiers can add or remove optionality and readonly.

</details>

<details><summary>Conditional types and distribution</summary>

A naked generic on the left of extends distributes over a union; tuple wrapping suppresses distribution.

</details>

<details><summary>infer</summary>

Capture a type from a structure matched in a conditional type.

</details>

<details><summary>Template literals and key remapping</summary>

Compose string literal types and generate new keys.

</details>

<details><summary>satisfies</summary>

Validate assignability while retaining the expression's resulting inferred type, subject to contextual typing.

</details>

<details><summary>Recursive types</summary>

Types can reference themselves; deep type transforms need a base case.

</details>

<details><summary>Branded types</summary>

A phantom brand distinguishes structurally identical primitives at compile time.

</details>

<details><summary>Partial, Required, Readonly</summary>

Change property modifiers; these built-ins are shallow.

</details>

<details><summary>Pick, Omit, Record</summary>

Select or remove keys; construct dictionaries with known key and value types.

</details>

<details><summary>Exclude, Extract, NonNullable</summary>

Filter union members by assignability.

</details>

<details><summary>ReturnType, Parameters, Awaited</summary>

Derive types from functions and recursively unwrap promise-like results.

</details>

<details><summary>Type guards and predicates</summary>

Control-flow analysis narrows types after checks; a predicate declares the relationship explicitly.

</details>

<details><summary>Assertion functions</summary>

An assertion signature narrows after a successful call and should throw otherwise.

</details>

<details><summary>Runtime API validation</summary>

Static types do not validate external JSON. Parse unknown data at the boundary.

</details>

<details><summary>Abstract classes and interfaces</summary>

Interfaces specify contracts; abstract classes can share state and implementation.

</details>

<details><summary>Access modifiers</summary>

private/protected restrict TypeScript access; JavaScript # fields enforce runtime privacy.

</details>

<details><summary>Strategy and dependency injection</summary>

Inject an implementation of a contract instead of hard-coding dependencies.

</details>

<details><summary>Decorators</summary>

Standard decorators can observe or replace class elements; legacy decorators use a different model.

</details>

<details><summary>Type erasure</summary>

Interfaces and aliases disappear at runtime; some TS constructs emit JavaScript.

</details>

<details><summary>Declaration files</summary>

A .d.ts describes existing runtime APIs; it does not provide implementations.

</details>

<details><summary>Strict compiler options</summary>

strict enables a family of checks; noUncheckedIndexedAccess and exactOptionalPropertyTypes are additional choices.

</details>

<details><summary>Modules and type imports</summary>

import type makes type-only dependencies explicit; module resolution must match the runtime or bundler.

</details>

<details><summary>Typed API client</summary>

The caller supplies a parser; generic typing alone cannot establish trust.

</details>

<details><summary>Generic table</summary>

Tie each column to the row type; use a renderer callback for heterogeneous cells.

</details>

<details><summary>Typed event bus</summary>

Use a map from event names to payloads; keep handlers isolated by key.

</details>

<details><summary>Permissions and state</summary>

Model permissions as finite keys and use discriminated unions for workflows.

</details>
