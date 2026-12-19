import {readScientificMission} from './scientificRegistry'
import {readResearcher} from '../profile/researcherIdentity'
import {baseline} from '../corpus/baseline'
export function formalizationDraft(mission:unknown,author:unknown,caseId:string,source:string,notes:string){
 const m=readScientificMission(mission), a=readResearcher(author), b=baseline.find(x=>x.id===caseId)
 if(m.kind!=='formalization'||m.status!=='open'||!b)throw Error('Selecciona una misión abierta de formalización y un caso del corpus')
 if(typeof source!=='string'||!source.trim()||source.length>200000||typeof notes!=='string'||!notes.trim()||notes.length>4000)throw Error('Código o justificación inválidos')
 return {schema:'godels-eye/formalization/1' as const,mission:m,author:a,baseline:b,source,notes:notes.trim(),formalValidity:'not-verified' as const}
}
export function readFormalization(raw:unknown){const p=raw as ReturnType<typeof formalizationDraft>;if(!p||p.schema!=='godels-eye/formalization/1'||!p.baseline)throw Error('Paquete incompatible');const r=formalizationDraft(p.mission,p.author,p.baseline.id,p.source,p.notes);if(JSON.stringify(r.baseline)!==JSON.stringify(p.baseline))throw Error('Referencia de corpus incompatible');return r}
