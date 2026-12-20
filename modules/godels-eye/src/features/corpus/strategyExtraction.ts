import {readCrossDomain} from './crossDomain'
export type StrategyStep={column:number;action:string;effect:string}
export type StrategyDraft={name:string;goal:string;obstacle:string;invariant:string;conditions:string;limits:string;steps:StrategyStep[]}
export function validateDraft(d:StrategyDraft,columns:readonly number[]){
 const valid=(s:unknown)=>typeof s==='string'&&s.trim().length>0&&s.length<=4000;
 if(!d||![d.name,d.goal,d.obstacle,d.invariant,d.conditions,d.limits].every(valid)||!Array.isArray(d.steps)||!d.steps.length||d.steps.length>2000)throw Error('Completa la estrategia y sus límites');
 const seen=new Set<number>();for(const s of d.steps){if(!s||!columns.includes(s.column)||seen.has(s.column)||!valid(s.action)||!valid(s.effect))throw Error('Paso inválido o duplicado');seen.add(s.column)}
 return {name:d.name,goal:d.goal,obstacle:d.obstacle,invariant:d.invariant,conditions:d.conditions,limits:d.limits,steps:d.steps.map(s=>({column:s.column,action:s.action,effect:s.effect}))};
}
export function extractStrategy(raw:unknown,draft:StrategyDraft){const source=readCrossDomain(raw);const strategy=validateDraft(draft,source.mappings.map(m=>m.column));return {schema:'godels-eye/strategy-extraction/1',source,strategy,evidence:strategy.steps.map(s=>source.mappings.find(m=>m.column===s.column)!),formalValidity:'not-verified',transfer:'not-tested',review:'pending'} as const}
export function readStrategy(raw:unknown){const p=raw as ReturnType<typeof extractStrategy>;if(p?.schema!=='godels-eye/strategy-extraction/1')throw Error('Protocolo incompatible');return extractStrategy(p.source,p.strategy)}
