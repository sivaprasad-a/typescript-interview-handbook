// Literal types and enums
// Remember: Literal unions represent finite values without emitting an enum object.
// Interview: When prefer unions to enums?
// Answer: When modeling string values such as API statuses without an extra runtime object.
export {};
type Role = 'admin' | 'user';
enum Direction { Up = 'UP', Down = 'DOWN' }
const role: Role = 'admin'; console.log(role, Direction.Up);
