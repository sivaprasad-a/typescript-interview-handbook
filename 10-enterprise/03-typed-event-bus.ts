// Typed event bus
// Remember: Use a map from event names to payloads; keep handlers isolated by key.
// Interview: How do independently deployed micro-frontends handle contracts?
// Answer: Version shared schemas and validate messages at runtime; compile-time types cannot guarantee deployed compatibility.
export {};
type Events={login:{id:number};logout:undefined};
type Listeners<E>={[K in keyof E]?: Set<(payload:E[K])=>void>};
class Bus<E>{private listeners:Listeners<E>={}; on<K extends keyof E>(key:K,fn:(payload:E[K])=>void){const set=this.listeners[key]??(this.listeners[key]=new Set());set.add(fn);return ()=>set.delete(fn)} emit<K extends keyof E>(key:K,payload:E[K]){this.listeners[key]?.forEach(fn=>fn(payload))}}
const bus=new Bus<Events>();const off=bus.on('login',x=>console.log(x.id));bus.emit('login',{id:1});off();
