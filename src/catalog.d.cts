import type {Progress} from './progress.cjs';
export type Vehicle={name:string;art:string;color:string;bg:string;purpose:string;look:string;parts:string[];see:string;category:string;build:string;fact?:string};
export const vehicles:Vehicle[];
export const categories:{id:string;label:string;description:string;icon:'hammer-outline'|'medical-outline'|'car-outline'|'boat-outline'}[];
export const words:{word:string;meaning:string;color:string}[];
export function quizProgress(p:Progress,category:string):string[];
