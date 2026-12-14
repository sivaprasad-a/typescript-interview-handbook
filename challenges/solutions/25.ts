// Exhaustiveness: Model success/error and handle both.
export {};
type Result={ok:true;data:string}|{ok:false;error:string}; function show(r:Result){return r.ok?r.data:r.error}
