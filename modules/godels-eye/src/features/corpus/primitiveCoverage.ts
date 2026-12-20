import {readCandidateRegistry} from './primitiveCandidates'
export function measureCoverage(total:number,sets:readonly (readonly number[])[]){
 if(!Number.isInteger(total)||total<0||total>300||sets.some(s=>s.some(i=>!Number.isInteger(i)||i<0||i>=total)))throw Error('Universo inválido');
 const counts=Array.from({length:total},()=>0);const unique=sets.map(s=>[...new Set(s)]);unique.forEach(s=>s.forEach(i=>counts[i]++));const covered=counts.filter(n=>n>0).length;
 return {total,covered,fraction:total?covered/total:null,uncovered:counts.flatMap((n,i)=>n===0?[i]:[]),overlap:counts.filter(n=>n>1).length,marginal:unique.map(s=>s.filter(i=>counts[i]===1).length)};
}
export function coverageReport(raw:unknown,selected:readonly string[]){const source=readCandidateRegistry(raw);const active=source.candidates.filter(c=>c.status==='candidate');if(!Array.isArray(selected)||new Set(selected).size!==selected.length||selected.some(id=>!active.some(c=>c.id===id)))throw Error('Selección inválida');const chosen=selected.map(id=>active.find(c=>c.id===id)!);const result=measureCoverage(source.source.units.length,chosen.map(c=>source.source.groups[c.group]));return {schema:'godels-eye/primitive-coverage/1',source,selected:[...selected],result,metric:'lexical-family-membership',hypothesis:'not-evaluated',formalValidity:'not-verified'} as const}
export function readCoverage(raw:unknown){const p=raw as ReturnType<typeof coverageReport>;if(p?.schema!=='godels-eye/primitive-coverage/1')throw Error('Protocolo incompatible');return coverageReport(p.source,p.selected)}
