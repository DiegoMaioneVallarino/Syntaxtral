import {parseTrace} from './trace'
import type {TraceReport} from './trace'
import {baseline} from './baseline'
import {identify} from './identity'
export async function buildProofIR(report:TraceReport,id:string){
 const checked=parseTrace(JSON.stringify(report));const b=baseline.find(x=>x.id===id),r=checked.results.find(x=>x.id===id)
 if(!b||!r||r.source!==b.source)throw Error('Fuente experimental incompatible')
 const source=await identify({system:'Lean',revision:JSON.stringify([checked.leanVersion,checked.toolchain,checked.manifest]),locator:b.declaration,kind:'declaration',content:r.source})
 const instrumented=await identify({system:'Lean',revision:source.source.revision,locator:b.declaration+'#instrumented',kind:'declaration',content:r.instrumented})
 if(source.contentHash!==r.sourceSha256||instrumented.contentHash!==r.instrumentedSha256)throw Error('Huellas de fuente incompatibles')
 const nodes=r.states.map((s,i)=>({id:`checkpoint:${i}`,kind:'checkpoint' as const,line:s.line,messages:[...s.messages],capture:s.messages.some(m=>m.trim())?'observed':'missing'}))
 const edges=nodes.slice(1).map((n,i)=>({from:nodes[i].id,to:n.id,kind:'report-order' as const}))
 return {schema:'godels-eye/proof-ir/1' as const,source,instrumented,nodes,edges,execution:r.exitCode===0&&!r.error?'reported-success':'not-successful',formalValidity:'not-verified' as const,report:{...checked,results:[r]}}
}
export type ProofIR=Awaited<ReturnType<typeof buildProofIR>>
export async function readProofIR(raw:unknown){const p=raw as ProofIR;if(!p||p.schema!=='godels-eye/proof-ir/1'||p.report?.results?.length!==1)throw Error('IR incompatible');return buildProofIR(p.report,p.report.results[0].id)}
