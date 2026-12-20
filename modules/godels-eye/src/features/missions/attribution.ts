import {readSubmission} from './evidenceSubmission'
import {readResearcher} from '../profile/researcherIdentity'
export type Submission=Awaited<ReturnType<typeof readSubmission>>
export const relationKinds=['extends','uses','replicates','challenges'] as const
export type Relation={from:string;to:string;kind:typeof relationKinds[number];reason:string;author:ReturnType<typeof readResearcher>}
export async function buildAttribution(raw:unknown[],links:unknown[]){
 if(!Array.isArray(raw)||raw.length>100||!Array.isArray(links)||links.length>500)throw Error('Límite del registro excedido')
 const submissions=await Promise.all(raw.map(readSubmission));const ids=new Set(submissions.map(s=>s.id));if(ids.size!==submissions.length)throw Error('Contribuciones duplicadas')
 const relations=links.map(x=>{const r=x as Relation;if(!r||!ids.has(r.from)||!ids.has(r.to)||r.from===r.to||!relationKinds.includes(r.kind)||typeof r.reason!=='string'||!r.reason.trim()||r.reason.length>4000)throw Error('Relación inválida');return {from:r.from,to:r.to,kind:r.kind,reason:r.reason.trim(),author:readResearcher(r.author)}})
 if(new Set(relations.map(r=>JSON.stringify([r.from,r.to,r.kind]))).size!==relations.length)throw Error('Relación duplicada')
 const visiting=new Set<string>(),done=new Set<string>();function visit(id:string){if(visiting.has(id))throw Error('Ciclo en genealogía de dependencias');if(done.has(id))return;visiting.add(id);for(const r of relations)if(r.from===id&&(r.kind==='extends'||r.kind==='uses'))visit(r.to);visiting.delete(id);done.add(id)};ids.forEach(visit)
 return {schema:'godels-eye/attribution/1' as const,submissions,relations,assurance:'self-declared' as const}
}
export type Attribution=Awaited<ReturnType<typeof buildAttribution>>
export async function readAttribution(raw:unknown){const p=raw as Attribution;if(p?.schema!=='godels-eye/attribution/1')throw Error('Registro incompatible');return buildAttribution(p.submissions,p.relations)}
export function ancestors(g:Attribution,id:string){const seen=new Set<string>();const walk=(x:string)=>{for(const r of g.relations)if(r.from===x&&(r.kind==='extends'||r.kind==='uses')&&!seen.has(r.to)){seen.add(r.to);walk(r.to)}};walk(id);return g.submissions.filter(s=>seen.has(s.id))}
