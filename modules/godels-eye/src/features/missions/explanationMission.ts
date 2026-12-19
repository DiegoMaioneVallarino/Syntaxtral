import {readScientificMission} from './scientificRegistry'
import {readResearcher} from '../profile/researcherIdentity'
import {baseline} from '../corpus/baseline'
import {importSegmentation,exportSegmentation} from '../corpus/segmentation'
export function explanationDraft(mission:unknown,author:unknown,segmentation:unknown,segmentId:string,explanation:string,limits:string,challenge:string){
 const m=readScientificMission(mission),a=readResearcher(author),s=importSegmentation(segmentation),source=baseline.find(b=>b.id===s.caseId),segment=s.segments.find(x=>x.id===segmentId)
 if(m.kind!=='explanation'||m.status!=='open'||!source||!segment)throw Error('Selecciona una misión abierta y un segmento del corpus')
 if([explanation,limits,challenge].some(v=>typeof v!=='string'||!v.trim()||v.length>4000))throw Error('Completa explicación, límites y reto de comprensión')
 return {schema:'godels-eye/explanation-mission/1' as const,mission:m,author:a,source,segmentation:exportSegmentation(s),segmentId,explanation:explanation.trim(),limits:limits.trim(),challenge:challenge.trim(),formalValidity:'not-verified' as const,review:'pending' as const,learning:'not-measured' as const}
}
export function readExplanationMission(raw:unknown){const p=raw as ReturnType<typeof explanationDraft>;if(!p||p.schema!=='godels-eye/explanation-mission/1')throw Error('Paquete incompatible');const r=explanationDraft(p.mission,p.author,p.segmentation,p.segmentId,p.explanation,p.limits,p.challenge);if(JSON.stringify(r.source)!==JSON.stringify(p.source))throw Error('Fuente incompatible');return r}
