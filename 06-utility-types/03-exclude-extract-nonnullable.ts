// Exclude, Extract, NonNullable
// Remember: Filter union members by assignability.
// Interview: Pick versus Extract?
// Answer: Pick selects object keys; Extract filters union members.
export {};
type Status='idle'|'loading'|'success'|'error'; type Final=Exclude<Status,'idle'|'loading'>;
const status:Final='success'; console.log(status);
