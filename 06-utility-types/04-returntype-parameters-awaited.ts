// ReturnType, Parameters, Awaited
// Remember: Derive types from functions and recursively unwrap promise-like results.
// Interview: Which overload does ReturnType inspect?
// Answer: The last signature of an overloaded function.
export {};
async function fetchCount(id:number){return id+1}
type Args=Parameters<typeof fetchCount>; type Value=Awaited<ReturnType<typeof fetchCount>>;
const args:Args=[2]; const value:Value=3; console.log(args,value);
