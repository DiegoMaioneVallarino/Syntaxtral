import type {Snapshot} from './synchronized'
import {validateAnchor} from './correspondence'
import type {Anchor} from './correspondence'
export type Annotation={reviewer:string;source:Snapshot;anchors:Anchor[]}
export function blindSource(s:Snapshot):Snapshot{return {...s,anchors:[]}}
export function readAnnotation(raw:string,s:Snapshot):Annotation{
 const a=JSON.parse(raw) as Annotation
 if(!a||typeof a.reviewer!=='string'||!a.reviewer.trim()||JSON.stringify(a.source)!==JSON.stringify(blindSource(s))||!Array.isArray(a.anchors))throw Error('Identidad o fuente incompatible')
 const seen=new Set<string>();return {reviewer:a.reviewer.trim(),source:blindSource(s),anchors:a.anchors.map(x=>{if(seen.has(x.segmentId))throw Error('Duplicado');seen.add(x.segmentId);return validateAnchor(x,s.segmentation,s.trace)})}
}
export function agreement(a:Annotation,b:Annotation){
 if(a.reviewer===b.reviewer||JSON.stringify(a.source)!==JSON.stringify(b.source))throw Error('Se requieren dos identidades distintas y la misma fuente')
 const rows=a.source.segmentation.segments.map(s=>{const x=a.anchors.find(v=>v.segmentId===s.id),y=b.anchors.find(v=>v.segmentId===s.id);return {id:s.id,paired:!!x&&!!y,category:!!x&&!!y&&x.relation===y.relation,exact:!!x&&!!y&&x.relation===y.relation&&JSON.stringify(x.lines)===JSON.stringify(y.lines)}})
 const paired=rows.filter(r=>r.paired).length;return {rows,paired,total:rows.length,category:paired?rows.filter(r=>r.category).length/paired:null,exact:paired?rows.filter(r=>r.exact).length/paired:null}
}
