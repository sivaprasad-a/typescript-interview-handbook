# Enterprise scenarios

[Home](../README.md) · [Interview Q&A](../interview/questions.md)

## 1. Typed API client

**Remember:** The caller supplies a parser; generic typing alone cannot establish trust.

```ts
async function request<T>(url:string,parse:(x:unknown)=>T):Promise<T>{const response=await fetch(url);if(!response.ok)throw new Error(`HTTP ${response.status}`);const raw:unknown=await response.json();return parse(raw)}
function parseUser(x:unknown){if(typeof x==='object'&&x!==null&&'id' in x&&typeof x.id==='number')return {id:x.id};throw new Error('Invalid user')}
// Example: request('/api/users/1',parseUser)
console.log(parseUser({id:1}));
```

[Runnable example](01-typed-api-client.ts)

<details><summary>How do you model API failures?</summary>

Separate network, HTTP, parsing and domain errors; validate payloads.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 2. Generic table

**Remember:** Tie each column to the row type; use a renderer callback for heterogeneous cells.

```ts
type Column<T>={title:string;render:(row:T)=>string};
function column<T,K extends keyof T>(key:K,title:string,format:(v:T[K])=>string):Column<T>{return {title,render:row=>format(row[key])}}
type User={id:number;name:string}; const c=column<User,'id'>('id','ID',n=>n.toFixed(0)); console.log(c.render({id:1,name:'Ada'}));
```

[Runnable example](02-generic-table.ts)

<details><summary>Why use a factory for columns?</summary>

It preserves each key-to-value relationship before storing heterogeneous columns.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 3. Typed event bus

**Remember:** Use a map from event names to payloads; keep handlers isolated by key.

```ts
type Events={login:{id:number};logout:undefined};
type Listeners<E>={[K in keyof E]?: Set<(payload:E[K])=>void>};
class Bus<E>{private listeners:Listeners<E>={}; on<K extends keyof E>(key:K,fn:(payload:E[K])=>void){const set=this.listeners[key]??(this.listeners[key]=new Set());set.add(fn);return ()=>set.delete(fn)} emit<K extends keyof E>(key:K,payload:E[K]){this.listeners[key]?.forEach(fn=>fn(payload))}}
const bus=new Bus<Events>();const off=bus.on('login',x=>console.log(x.id));bus.emit('login',{id:1});off();
```

[Runnable example](03-typed-event-bus.ts)

<details><summary>How do independently deployed micro-frontends handle contracts?</summary>

Version shared schemas and validate messages at runtime; compile-time types cannot guarantee deployed compatibility.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

## 4. Permissions and state

**Remember:** Model permissions as finite keys and use discriminated unions for workflows.

```ts
type Role='viewer'|'admin';type Permission='read'|'write';
const permissions:Record<Role,readonly Permission[]>={viewer:['read'],admin:['read','write']};
function can(role:Role,p:Permission){return permissions[role].includes(p)} console.log(can('viewer','write'));
```

[Runnable example](04-permissions-and-state.ts)

<details><summary>Is frontend authorization sufficient?</summary>

No. Backend authorization is mandatory; UI checks are for experience.

</details>

**Recall exercise:** Close this example and recreate it. Explain what fails if the types are removed or changed.

