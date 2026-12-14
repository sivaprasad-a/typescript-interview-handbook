// Callbacks and variance
// Remember: With strictFunctionTypes, function-property parameters are checked contravariantly; methods are an exception.
// Interview: Why is a dog-only handler unsafe for all animals?
// Answer: The caller could pass an animal without bark.
export {};
type Animal = { name: string }; type Dog = Animal & { bark(): void };
const handleAnimal = (a: Animal) => console.log(a.name);
const handleDog: (d: Dog) => void = handleAnimal;
handleDog({name:'Rex',bark(){}});
