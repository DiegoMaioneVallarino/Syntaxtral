import type {Segmentation} from './segmentation'
import type {TraceResult} from './trace'
export const relations=['expression','inference','inference-group','invariant','intuition'] as const
export type Relation=typeof relations[number]
export type Anchor={segmentId:string;lines:number[];relation:Relation;reason:string}
export function validateAnchor(a:Anchor,s:Segmentation,t:TraceResult):Anchor{
 if(s.caseId!==t.id||!s.segments.some(x=>x.id===a.segmentId)||!relations.includes(a.relation)||!a.reason.trim())throw Error('Correspondencia inválida')
 const lines=[...new Set(a.lines)].sort((a,b)=>a-b)
 if(a.relation==='intuition'?lines.length!==0:!lines.length||lines.some(l=>!t.states.some(x=>x.line===l&&x.messages.some(m=>m.trim()))))throw Error('Selecciona checkpoints con evidencia; intuición no requiere anclaje')
 return {...a,lines,reason:a.reason.trim()}
}
export function packageAnchors(s:Segmentation,t:TraceResult,anchors:Anchor[]){return {schema:'godels-eye/correspondence/1',segmentation:s,trace:t,anchors:anchors.map(a=>validateAnchor(a,s,t)),review:'pending',formalValidity:'not-verified',hypothesis:'not-evaluated'}}
