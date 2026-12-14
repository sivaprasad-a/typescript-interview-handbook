// Decorators
// Remember: Standard decorators can observe or replace class elements; legacy decorators use a different model.
// Interview: Are standard and legacy decorators interchangeable?
// Answer: No. Their signatures and metadata behavior differ; framework configuration matters.
export {};
function logged<This,A extends unknown[],R>(method:(this:This,...args:A)=>R,context:ClassMethodDecoratorContext<This,(this:This,...args:A)=>R>){return function(this:This,...args:A):R{console.log(String(context.name));return method.apply(this,args)}}
class Service {@logged run(){return 42}} console.log(new Service().run());
