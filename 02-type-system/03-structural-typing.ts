// Structural typing
// Remember: Compatibility is determined primarily by shape, not declared name.
// Interview: Why can a variable with extra properties pass while a fresh literal fails?
// Answer: Fresh object literals undergo excess-property checking; ordinary assignment uses structural compatibility.
export {};
interface Point { x: number }
const point3d = { x: 1, y: 2 }; const point: Point = point3d; console.log(point.x);
