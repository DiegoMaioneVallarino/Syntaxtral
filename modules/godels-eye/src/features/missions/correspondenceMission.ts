import {readScientificMission} from './scientificRegistry'
import {readResearcher} from '../profile/researcherIdentity'
import {baseline} from '../corpus/baseline'
export const relationKinds=['analogy','shared-invariant','strategy-transfer','equivalence-candidate'] as const
export type RelationKind=typeof relationKinds[number]
export function correspondenceDraft(mission:unknown,author:unknown,leftId:string,rightId:string,kind:RelationKind,mapping:string,limits:string){
 const m=readScientificMission(mission),a=readResearcher(author),left=baseline.find(b=>b.id===leftId),right=baseline.find(b=>b.id===rightId)
 if(m.kind!=='correspondence'||m.status!=='open'||!left||!right||leftId===rightId)throw Error('Selecciona una misión abierta y dos casos distintos')
 if(!relationKinds.includes(kind)||[mapping,limits].some(v=>typeof v!=='string'||!v.trim()||v.length>4000))throw Error('Describe la relación y sus límites')
 return {schema:'godels-eye/correspondence-mission/1' as const,mission:m,author:a,left,right,kind,mapping:mapping.trim(),limits:limits.trim(),formalValidity:'not-verified' as const,review:'pending' as const}
}
export function readCorrespondenceMission(raw:unknown){const p=raw as ReturnType<typeof correspondenceDraft>;if(!p||p.schema!=='godels-eye/correspondence-mission/1'||!p.left||!p.right)throw Error('Paquete incompatible');const r=correspondenceDraft(p.mission,p.author,p.left.id,p.right.id,p.kind,p.mapping,p.limits);if(JSON.stringify(r.left)!==JSON.stringify(p.left)||JSON.stringify(r.right)!==JSON.stringify(p.right))throw Error('Fuentes incompatibles');return r}
