// Strict compiler options
// Remember: strict enables a family of checks; noUncheckedIndexedAccess and exactOptionalPropertyTypes are additional choices.
// Interview: Does transpilation imply type checking?
// Answer: No. Tools may strip types only; run tsc --noEmit independently.
export {};
const names=['Ada']; const first=names[0]; if(first!==undefined) console.log(first.toUpperCase());
