// keyof, typeof, indexed access
// Remember: keyof extracts keys; type-position typeof captures a value type; indexed access selects a property type.
// Interview: How do you derive a union from an array?
// Answer: Use typeof array[number], often with as const.
export {};
const settings={port:3000,mode:'dark'};
type Settings=typeof settings; type Keys=keyof Settings; type Port=Settings['port'];
const port:Port=8080; console.log(port);
