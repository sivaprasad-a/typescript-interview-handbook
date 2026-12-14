// Abstract classes and interfaces
// Remember: Interfaces specify contracts; abstract classes can share state and implementation.
// Interview: When choose composition?
// Answer: When behaviors vary independently and inheritance would create tight coupling.
export {};
interface Payable {pay(amount:number):string}
abstract class Payment implements Payable { abstract pay(amount:number):string; protected format(n:number){return n.toFixed(2)} }
class Card extends Payment {pay(n:number){return 'Paid '+this.format(n)}} console.log(new Card().pay(10));
