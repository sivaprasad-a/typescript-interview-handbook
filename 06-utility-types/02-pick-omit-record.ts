// Pick, Omit, Record
// Remember: Select or remove keys; construct dictionaries with known key and value types.
// Interview: Does Omit remove fields at runtime?
// Answer: No. Explicitly transform the object before serializing.
export {};
type User={id:number;name:string;password:string};
type PublicUser=Omit<User,'password'>; const u:PublicUser={id:1,name:'Ada'};
const labels:Record<'admin'|'user',string>={admin:'Administrator',user:'Member'}; console.log(u,labels);
