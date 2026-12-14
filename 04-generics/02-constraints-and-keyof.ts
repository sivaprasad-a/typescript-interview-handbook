// Constraints and keyof
// Remember: Constrain a key to the keys of an object, then use indexed access for the exact result.
// Interview: Explain T[K].
// Answer: It is the property type of T for key K.
export {};
function getProperty<T,K extends keyof T>(obj:T,key:K):T[K] { return obj[key]; }
const user = {id:1,name:'Ada'}; console.log(getProperty(user,'name'));
// @ts-expect-error Invalid key
if(false) getProperty(user,'salary');
