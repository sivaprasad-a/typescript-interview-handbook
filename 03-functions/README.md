# Functions

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Overloads

**Remember:** Declare multiple call signatures followed by a compatible implementation.

```ts
function format(x: string): string;
function format(x: number): string;
function format(x: string | number): string { return String(x); }
console.log(format(42));
```

[Runnable example](01-overloads.ts)

<details><summary>When prefer a union parameter?</summary>

When the return type and behavior do not need distinct overloads.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Rest and optional parameters

**Remember:** Rest parameters capture multiple arguments; optional parameters may be omitted.

```ts
function sum(...values: number[]): number { return values.reduce((a,b)=>a+b,0); }
function greet(name = 'Guest') { return `Hello ${name}`; }
console.log(sum(1,2), greet());
```

[Runnable example](02-rest-and-optional-parameters.ts)

<details><summary>What is the difference between optional and default parameters?</summary>

Both permit omission; a default supplies a value for undefined.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Callbacks and variance

**Remember:** With strictFunctionTypes, function-property parameters are checked contravariantly; methods are an exception.

```ts
type Animal = { name: string }; type Dog = Animal & { bark(): void };
const handleAnimal = (a: Animal) => console.log(a.name);
const handleDog: (d: Dog) => void = handleAnimal;
handleDog({name:'Rex',bark(){}});
```

[Runnable example](03-callbacks-and-variance.ts)

<details><summary>Why is a dog-only handler unsafe for all animals?</summary>

The caller could pass an animal without bark.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Async functions

**Remember:** Async functions return promises; errors cross the boundary as rejected promises.

```ts
async function load(): Promise<number> { return 42; }
void load().then(console.log);
```

[Runnable example](04-async-functions.ts)

<details><summary>What type should caught errors have?</summary>

unknown; narrow using instanceof Error or a safe predicate.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

