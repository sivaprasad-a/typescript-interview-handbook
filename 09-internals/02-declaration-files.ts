// Declaration files
// Remember: A .d.ts describes existing runtime APIs; it does not provide implementations.
// Interview: What is declare used for?
// Answer: To describe a binding that exists elsewhere without emitting its implementation.
export {};
type ExternalLibrary = { version:string; run():void };
const mock:ExternalLibrary={version:'1',run(){console.log('mock')}}; mock.run();
