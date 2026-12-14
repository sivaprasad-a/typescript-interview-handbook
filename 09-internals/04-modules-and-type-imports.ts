// Modules and type imports
// Remember: import type makes type-only dependencies explicit; module resolution must match the runtime or bundler.
// Interview: When use bundler vs NodeNext resolution?
// Answer: Use bundler for bundler-managed imports; NodeNext for Node ESM/CJS semantics.
export {};
export type Config={port:number};
export const config:Config={port:3000}; console.log(config);
