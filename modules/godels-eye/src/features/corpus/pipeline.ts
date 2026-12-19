import {readLeanPacket} from './leanAdapter'
export type Parameters={lens:'type'|'value'|'both';prefix:string}
async function digest(value:unknown){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(value)));return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')}
export async function runPipeline(raw:unknown,parameters:Parameters){
 if(!parameters||!['type','value','both'].includes(parameters.lens)||typeof parameters.prefix!=='string'||parameters.prefix.length>256)throw Error('Parámetros inválidos')
 const p={lens:parameters.lens,prefix:parameters.prefix};const packet=await readLeanPacket(raw)
 const input={schema:packet.schema,id:packet.id,evidence:packet.evidence}
 const inputHash=await digest(input)
 const result={constants:packet.constants.filter(c=>c.name.startsWith(p.prefix)&&(p.lens==='type'?c.inType:p.lens==='value'?c.inValue:c.inType&&c.inValue)),checkpoints:packet.ir.nodes.length,execution:packet.ir.execution,dependencyStatus:packet.dependencyStatus}
 const recipe={algorithm:'constant-projection/1',parameters:p};const resultHash=await digest(result)
 return {schema:'godels-eye/pipeline/1' as const,input,recipe,inputHash,result,resultHash,runId:await digest([inputHash,recipe,resultHash]),formalValidity:'not-verified' as const}
}
export type PipelineRun=Awaited<ReturnType<typeof runPipeline>>
export async function replayPipeline(raw:unknown){const r=raw as PipelineRun;if(!r||r.schema!=='godels-eye/pipeline/1'||r.recipe?.algorithm!=='constant-projection/1')throw Error('Receta incompatible');const next=await runPipeline(r.input,r.recipe.parameters);if(r.inputHash!==next.inputHash||r.resultHash!==next.resultHash||r.runId!==next.runId||JSON.stringify(r.result)!==JSON.stringify(next.result))throw Error('Reproducción no coincide');return next}
