export type BuilderProfile={nickname:string;interests:string[];badge:string;activity:string};
export type Progress={heard:string[];words:string[];found:Record<string,number[]>;quiz:string[];vehicle:string;materials:string[];built:boolean;muted:boolean;slow:boolean;calm:boolean;favorites:string[];profile:BuilderProfile|null;quizGroups:Record<string,string[]>;theme:'light'|'dark'|'system';adventure:{reviewed:string[];matched:string[]}};
export function emptyProgress():Progress;
export function toggle<T>(list:T[],key:T):T[];
export function stars(p:Progress):number;
export function restore(raw:unknown):Progress;
