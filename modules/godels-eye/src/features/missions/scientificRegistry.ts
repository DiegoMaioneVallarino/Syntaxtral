import {readResearcher} from '../profile/researcherIdentity'
import type {ResearcherIdentity} from '../profile/researcherIdentity'
export const missionKinds=['formalization','correspondence','explanation','exploration'] as const
export type MissionKind=typeof missionKinds[number]
export type ScientificMission={id:string;createdAt:string;author:ResearcherIdentity;kind:MissionKind;question:string;scope:string;criterion:string;budget:string;status:'open'|'archived';formalValidity:'not-verified'}
export const registryKey='godels-eye/scientific-missions/1'
export function readScientificMission(raw:unknown):ScientificMission{
 const p=raw as ScientificMission
 if(!p||typeof p.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(p.id)||typeof p.createdAt!=='string'||!Number.isFinite(Date.parse(p.createdAt))||!missionKinds.includes(p.kind)||!['open','archived'].includes(p.status))throw Error('Misión inválida')
 const fields=[p.question,p.scope,p.criterion,p.budget];if(fields.some(x=>typeof x!=='string'||!x.trim()||x.length>4000))throw Error('Completa pregunta, alcance, criterio y límite')
 return {id:p.id,createdAt:new Date(p.createdAt).toISOString(),author:readResearcher(p.author),kind:p.kind,question:p.question.trim(),scope:p.scope.trim(),criterion:p.criterion.trim(),budget:p.budget.trim(),status:p.status,formalValidity:'not-verified'}
}
export function createScientificMission(author:ResearcherIdentity,kind:MissionKind,question:string,scope:string,criterion:string,budget:string){return readScientificMission({id:crypto.randomUUID(),createdAt:new Date().toISOString(),author,kind,question,scope,criterion,budget,status:'open'})}
export function readScientificRegistry(raw:unknown){const p=raw as {schema:string;missions:unknown[]};if(!p||p.schema!==registryKey||!Array.isArray(p.missions)||p.missions.length>1000)throw Error('Registro incompatible');const missions=p.missions.map(readScientificMission);if(new Set(missions.map(m=>m.id)).size!==missions.length)throw Error('Identificadores duplicados');return {schema:registryKey,missions}}
export function mergeScientificRegistry(a:ScientificMission[],b:ScientificMission[]){const map=new Map(a.map(m=>[m.id,m]));for(const m of b){const old=map.get(m.id);if(old&&JSON.stringify(old)!==JSON.stringify(m))throw Error('Conflicto de misión: '+m.id);map.set(m.id,m)}return readScientificRegistry({schema:registryKey,missions:[...map.values()]}).missions}
