import {readLeanPacket} from './leanAdapter'
import {readSnapshot} from './synchronized'
import {validateSegmentation} from './segmentation'
import type {Snapshot} from './synchronized'
export async function buildBridge(lean:unknown, correspondence:unknown){
 const packet=await readLeanPacket(lean)
 const raw=correspondence as Snapshot
 const s=validateSegmentation(raw.segmentation)
 const snapshot=readSnapshot(JSON.stringify(raw),packet.id,packet.ir.source.source.content,s.animation,s.revision)
 const trace=packet.ir.report.results[0]
 if(JSON.stringify(snapshot.trace)!==JSON.stringify(trace))throw Error('La traza de correspondencia no coincide con la evidencia Lean')
 const links=snapshot.segmentation.segments.map(segment=>{const anchor=snapshot.anchors.find(a=>a.segmentId===segment.id);return {segment,anchor:anchor??null,checkpoints:anchor?packet.ir.nodes.filter(n=>anchor.lines.includes(n.line)).map(n=>n.id):[]}})
 return {schema:'godels-eye/math-explainer-bridge/1' as const,evidence:{lean:{schema:packet.schema,id:packet.id,evidence:packet.evidence},correspondence:snapshot},links,formalValidity:'not-verified' as const,review:'pending' as const}
}
export type Bridge=Awaited<ReturnType<typeof buildBridge>>
export async function readBridge(raw:unknown){const b=raw as Bridge;if(!b||b.schema!=='godels-eye/math-explainer-bridge/1'||!b.evidence)throw Error('Puente incompatible');return buildBridge(b.evidence.lean,b.evidence.correspondence)}
