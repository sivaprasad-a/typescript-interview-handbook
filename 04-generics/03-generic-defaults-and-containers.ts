// Generic defaults and containers
// Remember: Default type arguments make reusable contracts convenient.
// Interview: When use a generic default?
// Answer: When a common or safe fallback type exists.
export {};
interface ApiResponse<T = unknown> { data:T; status:number }
const response: ApiResponse<string[]> = {data:['A'],status:200}; console.log(response);
