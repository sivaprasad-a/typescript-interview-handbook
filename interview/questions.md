# Interview questions and answers

High-value curated questions, not a measured frequency ranking. Answer aloud before expanding.

<details><summary>1. Why prefer inference for local variables?</summary>

It avoids redundant annotations while retaining static checking.

[Related material](../01-fundamentals/01-inference.ts)

</details>

<details><summary>2. Does unknown validate data?</summary>

No. It forces you to establish a usable type through checks.

[Related material](../01-fundamentals/02-unknown-any-never-void.ts)

</details>

<details><summary>3. Are readonly tuples frozen?</summary>

No, readonly is a compile-time restriction.

[Related material](../01-fundamentals/03-tuples-and-arrays.ts)

</details>

<details><summary>4. When prefer unions to enums?</summary>

When modeling string values such as API statuses without an extra runtime object.

[Related material](../01-fundamentals/04-literal-types-and-enums.ts)

</details>

<details><summary>5. Does as convert a number to a string?</summary>

No; use String(value) for conversion.

[Related material](../01-fundamentals/05-assertions-and-const.ts)

</details>

<details><summary>6. Why prefer ?? to || for defaults?</summary>

It preserves valid falsy values such as zero and empty strings.

[Related material](../01-fundamentals/06-nullability.ts)

</details>

<details><summary>7. Can a type alias be reopened?</summary>

No. Compatible interface declarations can merge.

[Related material](../02-type-system/01-interface-vs-type.ts)

</details>

<details><summary>8. What happens to conflicting intersection properties?</summary>

They can become never; an intersection is not object spread.

[Related material](../02-type-system/02-union-and-intersection.ts)

</details>

<details><summary>9. Why can a variable with extra properties pass while a fresh literal fails?</summary>

Fresh object literals undergo excess-property checking; ordinary assignment uses structural compatibility.

[Related material](../02-type-system/03-structural-typing.ts)

</details>

<details><summary>10. How do you make a reducer exhaustive?</summary>

Handle each tag and require never in the default branch.

[Related material](../02-type-system/04-discriminated-unions.ts)

</details>

<details><summary>11. What does exactOptionalPropertyTypes change?</summary>

It distinguishes absence from assigning undefined unless undefined is explicitly allowed.

[Related material](../02-type-system/05-optional-vs-undefined.ts)

</details>

<details><summary>12. When prefer a union parameter?</summary>

When the return type and behavior do not need distinct overloads.

[Related material](../03-functions/01-overloads.ts)

</details>

<details><summary>13. What is the difference between optional and default parameters?</summary>

Both permit omission; a default supplies a value for undefined.

[Related material](../03-functions/02-rest-and-optional-parameters.ts)

</details>

<details><summary>14. Why is a dog-only handler unsafe for all animals?</summary>

The caller could pass an animal without bark.

[Related material](../03-functions/03-callbacks-and-variance.ts)

</details>

<details><summary>15. What type should caught errors have?</summary>

unknown; narrow using instanceof Error or a safe predicate.

[Related material](../03-functions/04-async-functions.ts)

</details>

<details><summary>16. Why not any?</summary>

Generics preserve type information instead of disabling checking.

[Related material](../04-generics/01-generic-identity.ts)

</details>

<details><summary>17. Explain T[K].</summary>

It is the property type of T for key K.

[Related material](../04-generics/02-constraints-and-keyof.ts)

</details>

<details><summary>18. When use a generic default?</summary>

When a common or safe fallback type exists.

[Related material](../04-generics/03-generic-defaults-and-containers.ts)

</details>

<details><summary>19. Can static members reference class type parameters?</summary>

No; static members belong to the class, not a particular generic instance.

[Related material](../04-generics/04-generic-classes.ts)

</details>

<details><summary>20. How do you derive a union from an array?</summary>

Use typeof array[number], often with as const.

[Related material](../05-advanced-types/01-keyof-typeof-indexed-access.ts)

</details>

<details><summary>21. How do you rename keys?</summary>

Use an as clause in a mapped type.

[Related material](../05-advanced-types/02-mapped-types.ts)

</details>

<details><summary>22. Why wrap T in a tuple?</summary>

To test the whole union rather than each member separately.

[Related material](../05-advanced-types/03-conditional-types-and-distribution.ts)

</details>

<details><summary>23. How does ReturnType work?</summary>

A conditional type matches a callable signature and infers its return type.

[Related material](../05-advanced-types/04-infer.ts)

</details>

<details><summary>24. Where is this useful?</summary>

Typed event names, CSS variants and generated API contracts.

[Related material](../05-advanced-types/05-template-literals-and-key-remapping.ts)

</details>

<details><summary>25. How does satisfies differ from annotation?</summary>

An annotation sets the variable type; satisfies checks the expression without replacing its resulting type.

[Related material](../05-advanced-types/06-satisfies.ts)

</details>

<details><summary>26. Why avoid excessive recursion?</summary>

Complex recursive types can degrade compiler performance or hit instantiation limits.

[Related material](../05-advanced-types/07-recursive-types.ts)

</details>

<details><summary>27. Does branding validate data automatically?</summary>

No. Validate at construction boundaries.

[Related material](../05-advanced-types/08-branded-types.ts)

</details>

<details><summary>28. Is Readonly deep?</summary>

No; nested objects retain their original mutability.

[Related material](../06-utility-types/01-partial-required-readonly.ts)

</details>

<details><summary>29. Does Omit remove fields at runtime?</summary>

No. Explicitly transform the object before serializing.

[Related material](../06-utility-types/02-pick-omit-record.ts)

</details>

<details><summary>30. Pick versus Extract?</summary>

Pick selects object keys; Extract filters union members.

[Related material](../06-utility-types/03-exclude-extract-nonnullable.ts)

</details>

<details><summary>31. Which overload does ReturnType inspect?</summary>

The last signature of an overloaded function.

[Related material](../06-utility-types/04-returntype-parameters-awaited.ts)

</details>

<details><summary>32. Can a user-defined guard lie?</summary>

Yes. The compiler trusts its predicate; test runtime validation carefully.

[Related material](../07-narrowing/01-type-guards-and-predicates.ts)

</details>

<details><summary>33. Predicate versus assertion?</summary>

A predicate returns boolean; an assertion throws on failure and narrows subsequent code.

[Related material](../07-narrowing/02-assertion-functions.ts)

</details>

<details><summary>34. Why not cast API JSON directly?</summary>

A cast hides contract violations; validate shape and semantics first.

[Related material](../07-narrowing/03-runtime-api-validation.ts)

</details>

<details><summary>35. When choose composition?</summary>

When behaviors vary independently and inheritance would create tight coupling.

[Related material](../08-oop/01-abstract-classes-and-interfaces.ts)

</details>

<details><summary>36. Is TypeScript private runtime private?</summary>

Not by itself; use ECMAScript #private fields for runtime enforcement.

[Related material](../08-oop/02-access-modifiers.ts)

</details>

<details><summary>37. Why inject dependencies?</summary>

It improves testability and separates policy from implementation.

[Related material](../08-oop/03-strategy-and-dependency-injection.ts)

</details>

<details><summary>38. Are standard and legacy decorators interchangeable?</summary>

No. Their signatures and metadata behavior differ; framework configuration matters.

[Related material](../08-oop/04-decorators.ts)

</details>

<details><summary>39. Can instanceof check an interface?</summary>

No; use a runtime class or a structural guard.

[Related material](../09-internals/01-type-erasure.ts)

</details>

<details><summary>40. What is declare used for?</summary>

To describe a binding that exists elsewhere without emitting its implementation.

[Related material](../09-internals/02-declaration-files.ts)

</details>

<details><summary>41. Does transpilation imply type checking?</summary>

No. Tools may strip types only; run tsc --noEmit independently.

[Related material](../09-internals/03-strict-compiler-options.ts)

</details>

<details><summary>42. When use bundler vs NodeNext resolution?</summary>

Use bundler for bundler-managed imports; NodeNext for Node ESM/CJS semantics.

[Related material](../09-internals/04-modules-and-type-imports.ts)

</details>

<details><summary>43. How do you model API failures?</summary>

Separate network, HTTP, parsing and domain errors; validate payloads.

[Related material](../10-enterprise/01-typed-api-client.ts)

</details>

<details><summary>44. Why use a factory for columns?</summary>

It preserves each key-to-value relationship before storing heterogeneous columns.

[Related material](../10-enterprise/02-generic-table.ts)

</details>

<details><summary>45. How do independently deployed micro-frontends handle contracts?</summary>

Version shared schemas and validate messages at runtime; compile-time types cannot guarantee deployed compatibility.

[Related material](../10-enterprise/03-typed-event-bus.ts)

</details>

<details><summary>46. Is frontend authorization sufficient?</summary>

No. Backend authorization is mandatory; UI checks are for experience.

[Related material](../10-enterprise/04-permissions-and-state.ts)

</details>

<details><summary>47. How do you migrate a large JS codebase?</summary>

Enable allowJs, introduce typed boundaries, migrate incrementally, track unsafe types, add strict checks and CI gates per package.

[Related material](../README.md)

</details>

<details><summary>48. How do you share types across React and Angular apps?</summary>

Publish framework-neutral versioned contracts, generate types from schemas where practical, validate runtime data and avoid sharing internal component types.

[Related material](../README.md)

</details>

<details><summary>49. How do you type React component props?</summary>

Use an object contract; use discriminated unions for mutually exclusive props and generics when the data type must flow into callbacks.

[Related material](../README.md)

</details>

<details><summary>50. How do you type Angular reactive forms?</summary>

Use typed FormControl/FormGroup; distinguish nullable controls and disabled values; use nonNullable and getRawValue deliberately.

[Related material](../README.md)

</details>

<details><summary>51. How do you type Redux Toolkit?</summary>

Infer RootState and AppDispatch from the store, use typed hooks and PayloadAction for reducer payloads.

[Related material](../README.md)

</details>

<details><summary>52. How do you enforce enterprise TypeScript standards?</summary>

Share compiler presets, run independent type checks in CI, lint unsafe operations, review public contracts and use negative type tests.

[Related material](../README.md)

</details>

<details><summary>53. How do you debug slow type checking?</summary>

Measure with extendedDiagnostics or compiler traces, simplify giant unions and recursive conditionals, use project references and avoid gratuitous generic complexity.

[Related material](../README.md)

</details>

<details><summary>54. What is the difference between compile-time and runtime performance?</summary>

Types are usually erased; complex type computations affect compiler time, while emitted JavaScript determines runtime performance.

[Related material](../README.md)

</details>

<details><summary>55. When use a schema-first API?</summary>

For independently deployed clients and services, generate types from a versioned OpenAPI or JSON Schema contract and validate actual payloads.

[Related material](../README.md)

</details>

<details><summary>56. Why can a function returning a value be assigned to () => void?</summary>

Contextual void means the caller ignores the result; an explicitly void-returning implementation cannot return an arbitrary value.

[Related material](../README.md)

</details>

<details><summary>57. What is a type-level negative test?</summary>

Use @ts-expect-error before a deliberately invalid expression; the compiler reports an unused directive if the error disappears.

[Related material](../README.md)

</details>

<details><summary>58. What is the difference between readonly and Object.freeze?</summary>

Readonly is static and shallow; Object.freeze is a shallow runtime freeze.

[Related material](../README.md)

</details>

<details><summary>59. What is an index signature?</summary>

A contract for arbitrary keys of a given kind; known properties must conform to its value type.

[Related material](../README.md)

</details>

<details><summary>60. What is an intersection of string and number?</summary>

never because a value cannot be both primitive types.

[Related material](../README.md)

</details>

<details><summary>61. What is a const type parameter?</summary>

It requests const-like inference for eligible inline arguments, preserving more literal information.

[Related material](../README.md)

</details>

<details><summary>62. What is NoInfer?</summary>

A utility that blocks inference from a particular occurrence while keeping the assignability check.

[Related material](../README.md)

</details>

<details><summary>63. What is nominal typing?</summary>

Compatibility based on identity rather than shape; brands or private members can approximate it in TypeScript.

[Related material](../README.md)

</details>

<details><summary>64. What does strictNullChecks do?</summary>

It treats null and undefined as distinct types, requiring explicit handling where applicable.

[Related material](../README.md)

</details>

<details><summary>65. What is a type-only export?</summary>

An export erased from JavaScript; it cannot be used as a runtime value.

[Related material](../README.md)

</details>

<details><summary>66. Why avoid non-null assertions?</summary>

They suppress null checks without runtime protection; prefer narrowing or explicit invariant checks.

[Related material](../README.md)

</details>
