import {validateSegmentation} from './segmentation'
import {parseTrace} from './trace'
import {packageAnchors,validateAnchor} from './correspondence'
import type {Anchor} from './correspondence'
import type {Segmentation} from './segmentation'
import type {TraceResult} from './trace'
export type Snapshot=ReturnType<typeof packageAnchors>
export function readSnapshot(raw:string,id:string,source:string,animation:string,revision:string):Snapshot{
 const x=JSON.parse(raw) as Snapshot
 if(!x||x.schema!=='godels-eye/correspondence/1'||!Array.isArray(x.anchors))throw Error('Paquete incompatible')
 const s=validateSegmentation(x.segmentation)
 const t=parseTrace(JSON.stringify({schema:'godels-eye/trace-run/1',leanVersion:'',toolchain:'',manifest:'',results:[x.trace]})).results[0]
 if(s.caseId!==id||t.id!==id||t.source!==source||s.animation!==animation||s.revision!==revision)throw Error('Identidad de fuente incompatible')
 const seen=new Set<string>();const anchors=x.anchors.map(a=>{if(!a||!Array.isArray(a.lines)||typeof a.reason!=='string'||seen.has(a.segmentId))throw Error('Anclaje inválido o duplicado');seen.add(a.segmentId);return validateAnchor(a,s,t)})
 return packageAnchors(s,t,anchors)
}
export function segmentAt(s:Segmentation,time:number){return s.segments.find(x=>x.start<=time&&time<x.end)??null}
export function checkpointsFor(t:TraceResult,anchors:Anchor[],id:string){const lines=anchors.find(a=>a.segmentId===id)?.lines??[];return t.states.filter(x=>lines.includes(x.line))}
export function segmentsFor(s:Segmentation,anchors:Anchor[],line:number){return s.segments.filter(x=>anchors.some(a=>a.segmentId===x.id&&a.lines.includes(line)))}
