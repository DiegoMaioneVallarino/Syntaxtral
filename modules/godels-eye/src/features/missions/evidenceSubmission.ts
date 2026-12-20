import {readFormalization} from './formalization'
import {readCorrespondenceMission} from './correspondenceMission'
import {readExplanationMission} from './explanationMission'
import {readIsolatedReport} from './isolatedLean'
export async function buildSubmission(raw:unknown,claim:string,limits:string,report?:unknown){
 const p=raw as {schema?:string}; const candidate=p?.schema==='godels-eye/formalization/1'?readFormalization(raw):p?.schema==='godels-eye/correspondence-mission/1'?readCorrespondenceMission(raw):p?.schema==='godels-eye/explanation-mission/1'?readExplanationMission(raw):null
 if(!candidate)throw Error('Tipo de candidato incompatible')
 if([claim,limits].some(x=>typeof x!=='string'||!x.trim()||x.length>4000))throw Error('Completa afirmación y límites')
 const execution=report==null?null:await readIsolatedReport(report)
 if(execution&&(candidate.schema!=='godels-eye/formalization/1'||execution.source!==candidate.source))throw Error('El informe no corresponde a la fuente exacta del candidato')
 const payload={candidate,claim:claim.trim(),limits:limits.trim(),execution}
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(payload)))),b=>b.toString(16).padStart(2,'0')).join('')
 return {schema:'godels-eye/submission/1' as const,id:hash,...payload,assessment:{formalValidity:'not-verified',review:'pending',novelty:'not-assessed',relevance:'not-assessed',provenance:'self-declared'}}
}
export async function readSubmission(raw:unknown){const p=raw as Awaited<ReturnType<typeof buildSubmission>>;if(p?.schema!=='godels-eye/submission/1')throw Error('Paquete incompatible');const r=await buildSubmission(p.candidate,p.claim,p.limits,p.execution);if(r.id!==p.id)throw Error('Contenido modificado');return r}
