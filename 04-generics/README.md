# Generics

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Generic identity

**Remember:** Type parameters preserve relationships between inputs and outputs.

```ts
function identity<T>(value:T):T { return value; }
console.log(identity('hello'), identity(42));
```

[Runnable example](01-generic-identity.ts)

<details><summary>Why not any?</summary>

Generics preserve type information instead of disabling checking.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Constraints and keyof

**Remember:** Constrain a key to the keys of an object, then use indexed access for the exact result.

```ts
function getProperty<T,K extends keyof T>(obj:T,key:K):T[K] { return obj[key]; }
const user = {id:1,name:'Ada'}; console.log(getProperty(user,'name'));
// @ts-expect-error Invalid key
if(false) getProperty(user,'salary');
```

[Runnable example](02-constraints-and-keyof.ts)

<details><summary>Explain T[K].</summary>

It is the property type of T for key K.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Generic defaults and containers

**Remember:** Default type arguments make reusable contracts convenient.

```ts
interface ApiResponse<T = unknown> { data:T; status:number }
const response: ApiResponse<string[]> = {data:['A'],status:200}; console.log(response);
```

[Runnable example](03-generic-defaults-and-containers.ts)

<details><summary>When use a generic default?</summary>

When a common or safe fallback type exists.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Generic classes

**Remember:** A class can maintain a consistent element type across operations.

```ts
class Store<T> { private items:T[]=[]; add(x:T){this.items.push(x)} all():readonly T[]{return [...this.items]} }
const store=new Store<number>(); store.add(1); console.log(store.all());
```

[Runnable example](04-generic-classes.ts)

<details><summary>Can static members reference class type parameters?</summary>

No; static members belong to the class, not a particular generic instance.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

