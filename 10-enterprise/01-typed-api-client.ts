// Typed API client
// Remember: The caller supplies a parser; generic typing alone cannot establish trust.
// Interview: How do you model API failures?
// Answer: Separate network, HTTP, parsing and domain errors; validate payloads.
export {};
async function request<T>(url:string,parse:(x:unknown)=>T):Promise<T>{const response=await fetch(url);if(!response.ok)throw new Error(`HTTP ${response.status}`);const raw:unknown=await response.json();return parse(raw)}
function parseUser(x:unknown){if(typeof x==='object'&&x!==null&&'id' in x&&typeof x.id==='number')return {id:x.id};throw new Error('Invalid user')}
// Example: request('/api/users/1',parseUser)
console.log(parseUser({id:1}));
