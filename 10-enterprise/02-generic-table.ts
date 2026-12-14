// Generic table
// Remember: Tie each column to the row type; use a renderer callback for heterogeneous cells.
// Interview: Why use a factory for columns?
// Answer: It preserves each key-to-value relationship before storing heterogeneous columns.
export {};
type Column<T>={title:string;render:(row:T)=>string};
function column<T,K extends keyof T>(key:K,title:string,format:(v:T[K])=>string):Column<T>{return {title,render:row=>format(row[key])}}
type User={id:number;name:string}; const c=column<User,'id'>('id','ID',n=>n.toFixed(0)); console.log(c.render({id:1,name:'Ada'}));
