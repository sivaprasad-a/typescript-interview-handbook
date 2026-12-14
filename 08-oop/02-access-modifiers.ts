// Access modifiers
// Remember: private/protected restrict TypeScript access; JavaScript # fields enforce runtime privacy.
// Interview: Is TypeScript private runtime private?
// Answer: Not by itself; use ECMAScript #private fields for runtime enforcement.
export {};
class Account { #balance=0; constructor(public readonly id:string){} deposit(amount:number){this.#balance+=amount} get balance(){return this.#balance} }
const a=new Account('A'); a.deposit(10); console.log(a.balance);
