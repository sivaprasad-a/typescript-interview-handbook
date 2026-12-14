// Permissions and state
// Remember: Model permissions as finite keys and use discriminated unions for workflows.
// Interview: Is frontend authorization sufficient?
// Answer: No. Backend authorization is mandatory; UI checks are for experience.
export {};
type Role='viewer'|'admin';type Permission='read'|'write';
const permissions:Record<Role,readonly Permission[]>={viewer:['read'],admin:['read','write']};
function can(role:Role,p:Permission){return permissions[role].includes(p)} console.log(can('viewer','write'));
