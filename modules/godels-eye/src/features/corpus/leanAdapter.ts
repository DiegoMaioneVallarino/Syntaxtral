import {buildProofIR} from './proofIR'
import {parseTrace} from './trace'
import {parseDependencies} from './dependencyReport'
export async function adaptLean(trace:unknown, dependencies:unknown,id:string){
 const t=parseTrace(JSON.stringify(trace));const ir=await buildProofIR(t,id)
 const d=dependencies as {leanVersion:string;toolchain:string;manifest:string;results:unknown[]}
 const results=parseDependencies(d)
 if(!t.leanVersion.trim()||!t.toolchain.trim()||!t.manifest.trim()||d.leanVersion!==t.leanVersion||d.toolchain!==t.toolchain||d.manifest!==t.manifest)throw Error('Entornos declarados incompatibles')
 const r=results.find(x=>x.id===id)
 if(!r||r.source!==ir.source.source.content||r.sha256!==ir.source.contentHash)throw Error('Dependencias de fuente incompatible')
 const constants=r.status==='extracted'?[...new Set([...r.type,...r.value])].sort().map(name=>({name,inType:r.type.includes(name),inValue:r.value.includes(name)})):[]
 return {schema:'godels-eye/lean-adapter/1' as const,id,ir,constants,dependencyStatus:r.status,environment:{leanVersion:t.leanVersion,toolchain:t.toolchain,manifest:t.manifest},formalValidity:'not-verified' as const,evidence:{trace:ir.report,dependencies:{schema:'godels-eye/dependencies/1',leanVersion:d.leanVersion,toolchain:d.toolchain,manifest:d.manifest,results:[r]}}}
}
export type LeanPacket=Awaited<ReturnType<typeof adaptLean>>
export async function readLeanPacket(raw:unknown){const p=raw as LeanPacket;if(!p||p.schema!=='godels-eye/lean-adapter/1'||!p.evidence)throw Error('Paquete incompatible');return adaptLean(p.evidence.trace,p.evidence.dependencies,p.id)}
