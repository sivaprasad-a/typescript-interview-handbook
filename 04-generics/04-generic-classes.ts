// Generic classes
// Remember: A class can maintain a consistent element type across operations.
// Interview: Can static members reference class type parameters?
// Answer: No; static members belong to the class, not a particular generic instance.
export {};
class Store<T> { private items:T[]=[]; add(x:T){this.items.push(x)} all():readonly T[]{return [...this.items]} }
const store=new Store<number>(); store.add(1); console.log(store.all());
