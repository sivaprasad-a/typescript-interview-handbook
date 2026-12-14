// Nullability
// Remember: Optional chaining handles nullish receivers; ?? defaults only for null or undefined.
// Interview: Why prefer ?? to || for defaults?
// Answer: It preserves valid falsy values such as zero and empty strings.
export {};
const user: { name?: string } = {}; console.log(user.name?.length ?? 0);
