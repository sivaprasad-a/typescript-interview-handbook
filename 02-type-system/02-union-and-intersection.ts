// Union and intersection
// Remember: Union means either member; intersection requires both contracts.
// Interview: What happens to conflicting intersection properties?
// Answer: They can become never; an intersection is not object spread.
export {};
type Id = string | number;
type Audited = { id: Id } & { createdAt: Date };
const row: Audited = { id: 1, createdAt: new Date(0) }; console.log(row);
