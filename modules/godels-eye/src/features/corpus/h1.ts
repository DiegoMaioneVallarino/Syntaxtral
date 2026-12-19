import {candidates} from './corpus'
import {baseline} from './baseline'
import {readSnapshot} from './synchronized'
import {readAnnotation,agreement} from './annotation'
import type {Annotation} from './annotation'
export function readPair(raw:string){
 const pair=JSON.parse(raw) as unknown[]
 if(!Array.isArray(pair)||pair.length!==2)throw Error('Se requieren dos anotaciones en un arreglo JSON')
 const a=pair[0] as Annotation;const s=a.source.segmentation;const b=baseline.find(x=>x.id===s.caseId)
 if(!b)throw Error('Caso desconocido')
 const snapshot=readSnapshot(JSON.stringify(a.source),s.caseId,b.source,s.animation,s.revision)
 if(snapshot.anchors.length)throw Error('La fuente debe estar ciega')
 const x=readAnnotation(JSON.stringify(pair[0]),snapshot),y=readAnnotation(JSON.stringify(pair[1]),snapshot)
 agreement(x,y)
 return {id:s.caseId,a:x,b:y}
}
export type Pair=ReturnType<typeof readPair>
export function report(pairs:Pair[]){
 const rows=candidates.map(([id,area,title])=>{
 const p=pairs.find(p=>p.id===id);if(!p)return {id,area,title,total:0,paired:0,matched:0,reverse:0,checkpoints:0,ready:false}
 const g=agreement(p.a,p.b),s=p.a.source;const eligible=s.segmentation.segments.filter(x=>x.kind!=='presentation');const ids=new Set(eligible.map(x=>x.id));const exact=g.rows.filter(r=>ids.has(r.id)&&r.exact&&p.a.anchors.some(a=>a.segmentId===r.id&&a.relation!=='intuition'));const lines=new Set(exact.flatMap(r=>p.a.anchors.find(a=>a.segmentId===r.id)!.lines));const checkpoints=new Set(s.trace.states.filter(x=>x.messages.some(m=>m.trim())).map(x=>x.line));return {id,area,title,total:eligible.length,paired:g.rows.filter(r=>ids.has(r.id)&&r.paired).length,matched:exact.length,reverse:lines.size,checkpoints:checkpoints.size,ready:eligible.length>0&&eligible.every(x=>g.rows.some(r=>r.id===x.id&&r.paired))&&s.trace.exitCode===0&&s.trace.error===null&&checkpoints.size>0}
 });const total=rows.reduce((n,r)=>n+r.total,0),matched=rows.reduce((n,r)=>n+r.matched,0),complete=rows.filter(r=>r.ready).length;const coverage=total?matched/total:null;return {schema:'godels-eye/h1-report/1',threshold:0.7,rows,total,matched,complete,coverage,proxy:complete===10?(coverage!>=0.7?'threshold-met':'threshold-not-met'):'insufficient-data',scientificVerdict:'not-evaluated',pairs}
}
