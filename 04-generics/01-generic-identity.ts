// Generic identity
// Remember: Type parameters preserve relationships between inputs and outputs.
// Interview: Why not any?
// Answer: Generics preserve type information instead of disabling checking.
export {};
function identity<T>(value:T):T { return value; }
console.log(identity('hello'), identity(42));
