// Generic repository: Create a repository with typed IDs.
export {};
class Repository<T extends {id:string}>{private data=new Map<string,T>();save(x:T){this.data.set(x.id,x)}get(id:string){return this.data.get(id)}}
