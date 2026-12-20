import {readStrategy} from './strategyExtraction'
import {candidates,type CandidateId} from './corpus'
export type TransferStep={column:number;action:string;condition:string;obligation:string;assessment:'open'|'plausible'|'blocked'}
export type TransferDraft={target:CandidateId;goal:string;mapping:string;invariant:string;limits:string;steps:TransferStep[]}
export function validateTransfer(d:TransferDraft,columns:readonly number[],excluded:readonly string[]){
 const valid=(s:unknown)=>typeof s==='string'&&s.trim().length>0&&s.length<=4000;
 if(!d||!candidates.some(c=>c[0]===d.target)||excluded.includes(d.target)||![d.goal,d.mapping,d.invariant,d.limits].every(valid)||!Array.isArray(d.steps)||d.steps.length!==columns.length)throw Error('Selecciona un tercer caso y documenta todos los pasos');
 const steps=d.steps.map((s,i)=>{if(!s||s.column!==columns[i]||![s.action,s.condition,s.obligation].every(valid)||!['open','plausible','blocked'].includes(s.assessment))throw Error('Paso inválido o fuera de orden');return {column:s.column,action:s.action,condition:s.condition,obligation:s.obligation,assessment:s.assessment}});
 return {target:d.target,goal:d.goal,mapping:d.mapping,invariant:d.invariant,limits:d.limits,steps};
}
export function transferStrategy(raw:unknown,draft:TransferDraft){const source=readStrategy(raw);const transfer=validateTransfer(draft,source.strategy.steps.map(s=>s.column),source.source.cases);return {schema:'godels-eye/strategy-transfer/1',source,transfer,counts:{open:transfer.steps.filter(s=>s.assessment==='open').length,plausible:transfer.steps.filter(s=>s.assessment==='plausible').length,blocked:transfer.steps.filter(s=>s.assessment==='blocked').length},formalValidity:'not-verified',hypothesis:'not-evaluated',review:'pending'} as const}
export function readTransfer(raw:unknown){const p=raw as ReturnType<typeof transferStrategy>;if(p?.schema!=='godels-eye/strategy-transfer/1')throw Error('Protocolo incompatible');return transferStrategy(p.source,p.transfer)}
