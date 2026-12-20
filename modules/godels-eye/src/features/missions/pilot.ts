import {readResearcher} from '../profile/researcherIdentity'
import {readSubmission} from './evidenceSubmission'
export const arms=['human','ai','human-ai'] as const
export type Arm=typeof arms[number]
export function pilotProtocol(task:string,criterion:string,minutes:number,tokens:number){
 if([task,criterion].some(x=>typeof x!=='string'||!x.trim()||x.length>4000)||!Number.isInteger(minutes)||minutes<1||minutes>480||!Number.isInteger(tokens)||tokens<1||tokens>1000000)throw Error('Protocolo inválido')
 return {task:task.trim(),criterion:criterion.trim(),minutes,tokens}
}
export type Protocol=ReturnType<typeof pilotProtocol>
export async function pilotReport(protocol:Protocol,raw:unknown[]){
 const p=pilotProtocol(protocol.task,protocol.criterion,protocol.minutes,protocol.tokens)
 if(!Array.isArray(raw)||raw.length>100)throw Error('Máximo 100 sesiones')
 const sessions=await Promise.all(raw.map(async x=>{const s=x as {id:string;arm:Arm;operator:unknown;minutes:number;tokens:number;outcome:string;submission?:unknown};if(!s||typeof s.id!=='string'||!s.id.trim()||!arms.includes(s.arm)||!Number.isFinite(s.minutes)||s.minutes<0||!Number.isInteger(s.tokens)||s.tokens<0||!['candidate','negative','inconclusive'].includes(s.outcome)|| (s.arm==='human'&&s.tokens!==0))throw Error('Sesión inválida');const submission=s.submission==null?null:await readSubmission(s.submission);if(s.outcome==='candidate'&&!submission)throw Error('Adjunta candidato');return {id:s.id,arm:s.arm,operator:readResearcher(s.operator),minutes:s.minutes,tokens:s.tokens,outcome:s.outcome,submission,withinBudget:s.minutes<=p.minutes&&s.tokens<=(s.arm==='human'?0:p.tokens)}}))
 if(new Set(sessions.map(s=>s.id)).size!==sessions.length)throw Error('Sesiones duplicadas')
 const metrics=arms.map(arm=>{const rows=sessions.filter(s=>s.arm===arm);return {arm,sessions:rows.length,withinBudget:rows.filter(s=>s.withinBudget).length,candidates:rows.filter(s=>s.outcome==='candidate').length,negative:rows.filter(s=>s.outcome==='negative').length,inconclusive:rows.filter(s=>s.outcome==='inconclusive').length,uniqueCandidates:new Set(rows.filter(s=>s.outcome==='candidate').map(s=>s.submission!.id)).size}})
 return {schema:'godels-eye/pilot/1' as const,protocol:p,sessions,metrics,hypothesis:'H7',verdict:'not-evaluated',assurance:'self-declared'}
}
export async function readPilot(raw:unknown){const r=raw as Awaited<ReturnType<typeof pilotReport>>;if(r?.schema!=='godels-eye/pilot/1')throw Error('Informe incompatible');return pilotReport(r.protocol,r.sessions)}
