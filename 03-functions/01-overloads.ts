// Overloads
// Remember: Declare multiple call signatures followed by a compatible implementation.
// Interview: When prefer a union parameter?
// Answer: When the return type and behavior do not need distinct overloads.
export {};
function format(x: string): string;
function format(x: number): string;
function format(x: string | number): string { return String(x); }
console.log(format(42));
