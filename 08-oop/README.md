# OOP and patterns

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Abstract classes and interfaces

**Remember:** Interfaces specify contracts; abstract classes can share state and implementation.

```ts
interface Payable {pay(amount:number):string}
abstract class Payment implements Payable { abstract pay(amount:number):string; protected format(n:number){return n.toFixed(2)} }
class Card extends Payment {pay(n:number){return 'Paid '+this.format(n)}} console.log(new Card().pay(10));
```

[Runnable example](01-abstract-classes-and-interfaces.ts)

<details><summary>When choose composition?</summary>

When behaviors vary independently and inheritance would create tight coupling.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Access modifiers

**Remember:** private/protected restrict TypeScript access; JavaScript # fields enforce runtime privacy.

```ts
class Account { #balance=0; constructor(public readonly id:string){} deposit(amount:number){this.#balance+=amount} get balance(){return this.#balance} }
const a=new Account('A'); a.deposit(10); console.log(a.balance);
```

[Runnable example](02-access-modifiers.ts)

<details><summary>Is TypeScript private runtime private?</summary>

Not by itself; use ECMAScript #private fields for runtime enforcement.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Strategy and dependency injection

**Remember:** Inject an implementation of a contract instead of hard-coding dependencies.

```ts
interface Pricing {total(n:number):number}
class Checkout {constructor(private pricing:Pricing){} total(n:number){return this.pricing.total(n)}}
console.log(new Checkout({total:n=>n*0.9}).total(100));
```

[Runnable example](03-strategy-and-dependency-injection.ts)

<details><summary>Why inject dependencies?</summary>

It improves testability and separates policy from implementation.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Decorators

**Remember:** Standard decorators can observe or replace class elements; legacy decorators use a different model.

```ts
function logged<This,A extends unknown[],R>(method:(this:This,...args:A)=>R,context:ClassMethodDecoratorContext<This,(this:This,...args:A)=>R>){return function(this:This,...args:A):R{console.log(String(context.name));return method.apply(this,args)}}
class Service {@logged run(){return 42}} console.log(new Service().run());
```

[Runnable example](04-decorators.ts)

<details><summary>Are standard and legacy decorators interchangeable?</summary>

No. Their signatures and metadata behavior differ; framework configuration matters.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

