// Strategy and dependency injection
// Remember: Inject an implementation of a contract instead of hard-coding dependencies.
// Interview: Why inject dependencies?
// Answer: It improves testability and separates policy from implementation.
export {};
interface Pricing {total(n:number):number}
class Checkout {constructor(private pricing:Pricing){} total(n:number){return this.pricing.total(n)}}
console.log(new Checkout({total:n=>n*0.9}).total(100));
