// Assertions and const
// Remember: as asserts a type without runtime checks; as const preserves literals and makes literal properties readonly.
// Interview: Does as convert a number to a string?
// Answer: No; use String(value) for conversion.
export {};
const config = { mode: 'dark', retries: 3 } as const;
const input = documentPlaceholder();
function documentPlaceholder(): unknown { return 'hello'; }
if (typeof input === 'string') console.log(input.length, config.mode);
