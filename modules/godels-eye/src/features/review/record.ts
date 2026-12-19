import type {Mission,Instrument} from '../missions/mission'
import type {Finding} from '../missions/execution'
import {evidence} from '../missions/discovery'
export type Verdict='supported'|'unclear'|'rejected'
export function reviewRecord(mission:Mission,instrument:Instrument,finding:Finding,verdict:Verdict,note:string,createdAt:string){
 const ev=evidence(mission,finding)
 if(!note.trim()||!ev.entries.length||ev.missing.length)throw new Error('Se requiere justificación y fuentes completas')
 return {schema:1,kind:'local-human-review',createdAt,missionId:mission.id,originPublicationId:mission.originPublicationId??null,instrument,finding:{...finding,ids:[...finding.ids]},sources:ev.entries.map(e=>({...e,code:[...e.code],tokens:[...e.tokens]})),review:{verdict,note:note.trim(),author:'local-unidentified',independent:false},formalValidity:'not-verified',novelty:'not-assessed',relevance:'not-assessed',signature:null} as const
}
