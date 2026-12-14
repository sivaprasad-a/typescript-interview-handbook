# TypeScript Interview Handbook

A quick-reference and coding workbook for senior frontend engineers, technical leads and architects.

## Start here

- [15-minute revision](revision/15-minute.md)
- [Flashcards](revision/flashcards.md)
- [21-day recall plan](revision/21-day-plan.md)
- [66 interview questions with answers](interview/questions.md)

## Learn by coding

| Chapter | Concepts |
|---|---|
| [Fundamentals](01-fundamentals/README.md) | Inference, Unknown, any, never, void, Tuples and arrays, Literal types and enums, Assertions and const, Nullability |
| [Type system](02-type-system/README.md) | Interface vs type, Union and intersection, Structural typing, Discriminated unions, Optional vs undefined |
| [Functions](03-functions/README.md) | Overloads, Rest and optional parameters, Callbacks and variance, Async functions |
| [Generics](04-generics/README.md) | Generic identity, Constraints and keyof, Generic defaults and containers, Generic classes |
| [Advanced types](05-advanced-types/README.md) | keyof, typeof, indexed access, Mapped types, Conditional types and distribution, infer, Template literals and key remapping, satisfies, Recursive types, Branded types |
| [Utility types](06-utility-types/README.md) | Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, NonNullable, ReturnType, Parameters, Awaited |
| [Narrowing and runtime validation](07-narrowing/README.md) | Type guards and predicates, Assertion functions, Runtime API validation |
| [OOP and patterns](08-oop/README.md) | Abstract classes and interfaces, Access modifiers, Strategy and dependency injection, Decorators |
| [Compiler and internals](09-internals/README.md) | Type erasure, Declaration files, Strict compiler options, Modules and type imports |
| [Enterprise scenarios](10-enterprise/README.md) | Typed API client, Generic table, Typed event bus, Permissions and state |

[Practice challenges](challenges/README.md)

## Local setup

Requires Node.js 20+ and npm. Uses TypeScript 5.9 as a reproducible teaching baseline, not a claim about the latest release.

```bash
git clone https://github.com/sivaprasad-a/typescript-interview-handbook.git
cd typescript-interview-handbook
npm install
npm run typecheck
npm run build
npm run demo
```

Run individual examples with node dist/<chapter>/<example>.js after building. Each chapter includes explanation, code, interview Q&A and a recall prompt. Negative tests use @ts-expect-error and must remain intentionally invalid.

## Study method

Recall → explain → code without looking → verify → repeat. Focus on why and trade-offs, not memorizing definitions alone.

## References

- [Official handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [Playground](https://www.typescriptlang.org/play)
