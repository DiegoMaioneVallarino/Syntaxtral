import {candidates} from './corpus'
import type {CandidateId} from './corpus'
export const kinds=['deductive','explanatory','presentation','uncertain'] as const
export type SegmentKind=typeof kinds[number]
export type Segment={id:string;start:number;end:number;kind:SegmentKind;description:string;before:string;after:string}
export type Segmentation={caseId:CandidateId;animation:string;revision:string;duration:number;segments:Segment[]}
export function validateSegmentation(s:Segmentation):Segmentation {
 if(!s||!candidates.some(c=>c[0]===s.caseId)||typeof s.animation!=='string'||!s.animation.trim()||typeof s.revision!=='string'||!s.revision.trim()||!Number.isFinite(s.duration)||s.duration<=0||!Array.isArray(s.segments))throw Error('Fuente, versión y duración positiva requeridas')
 const ids=new Set<string>(); const segments=s.segments.map(x=>{
 if(!x||typeof x.id!=='string'||!x.id.trim()||ids.has(x.id)||!Number.isFinite(x.start)||!Number.isFinite(x.end)||x.start<0||x.end<=x.start||x.end>s.duration||!kinds.includes(x.kind)||typeof x.description!=='string'||!x.description.trim()||typeof x.before!=='string'||typeof x.after!=='string')throw Error('Segmento inválido o duplicado');ids.add(x.id);return {...x}
 }).sort((a,b)=>a.start-b.start)
 for(let i=1;i<segments.length;i++)if(segments[i].start<segments[i-1].end)throw Error('Los segmentos no pueden solaparse en esta capa experimental')
 return {...s,segments}
}
export function metrics(s:Segmentation){const v=validateSegmentation(s);return {count:v.segments.length,durationCovered:v.segments.reduce((a,x)=>a+x.end-x.start,0),deductive:v.segments.filter(x=>x.kind==='deductive').length}}
export function exportSegmentation(s:Segmentation){return {schema:'godels-eye/animation-segmentation/1',alignment:'not-measured',annotation:validateSegmentation(s)}}
export function importSegmentation(raw:unknown){const r=raw as ReturnType<typeof exportSegmentation>;if(!r||r.schema!=='godels-eye/animation-segmentation/1'||r.alignment!=='not-measured')throw Error('Formato incompatible');return validateSegmentation(r.annotation)}
