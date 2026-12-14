// Discriminated unions
// Remember: A common literal tag narrows each variant and prevents impossible states.
// Interview: How do you make a reducer exhaustive?
// Answer: Handle each tag and require never in the default branch.
export {};
type State<T> = { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; message: string };
function render(s: State<string>): string { switch(s.status) { case 'loading': return 'Loading'; case 'success': return s.data; case 'error': return s.message; default: return assertNever(s); } }
function assertNever(x: never): never { throw new Error(String(x)); }
console.log(render({status:'success',data:'Ready'}));
