// satisfies
// Remember: Validate assignability while retaining the expression's resulting inferred type, subject to contextual typing.
// Interview: How does satisfies differ from annotation?
// Answer: An annotation sets the variable type; satisfies checks the expression without replacing its resulting type.
export {};
const routes={home:'/',users:'/users'} as const satisfies Record<string, `/${string}`>;
const path:'/users'=routes.users; console.log(path);
