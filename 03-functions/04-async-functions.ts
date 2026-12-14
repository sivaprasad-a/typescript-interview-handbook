// Async functions
// Remember: Async functions return promises; errors cross the boundary as rejected promises.
// Interview: What type should caught errors have?
// Answer: unknown; narrow using instanceof Error or a safe predicate.
export {};
async function load(): Promise<number> { return 42; }
void load().then(console.log);
