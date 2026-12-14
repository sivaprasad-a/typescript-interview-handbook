// Typed reducer: Use a discriminated union for counter actions.
export {};
type Action={type:'increment';by:number}|{type:'reset'};function reducer(s:number,a:Action){switch(a.type){case 'increment':return s+a.by;case 'reset':return 0;default: const impossible:never=a;return impossible}}
