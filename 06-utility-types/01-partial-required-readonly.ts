// Partial, Required, Readonly
// Remember: Change property modifiers; these built-ins are shallow.
// Interview: Is Readonly deep?
// Answer: No; nested objects retain their original mutability.
export {};
type User={id:number;name?:string};
const patch:Partial<User>={name:'Ada'}; const full:Required<User>={id:1,name:'Ada'}; const read:Readonly<User>=full; console.log(patch,read);
