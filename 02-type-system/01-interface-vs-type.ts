// Interface vs type
// Remember: Interfaces describe object contracts and can merge; aliases can also describe unions, primitives and mapped types.
// Interview: Can a type alias be reopened?
// Answer: No. Compatible interface declarations can merge.
export {};
interface User { id: number }
interface User { name: string }
type Entity = User & { active: boolean };
const user: Entity = { id: 1, name: 'Ada', active: true }; console.log(user);
