import {readLeanPacket} from './leanAdapter'
import {replayPipeline} from './pipeline'
import {readBridge} from './mathExplainerBridge'
import {baseline} from './baseline'
export async function validateCase(lean:unknown,pipeline?:unknown,bridge?:unknown){
 const p=await readLeanPacket(lean)
 const identity=JSON.stringify(p.evidence)
 const run=pipeline===undefined?null:await replayPipeline(pipeline)
 const b=bridge===undefined?null:await readBridge(bridge)
 if(run&&JSON.stringify(run.input.evidence)!==identity)throw Error('Experimento de otra fuente')
 if(b&&JSON.stringify(b.evidence.lean.evidence)!==identity)throw Error('Puente de otra fuente')
 const observed=p.ir.nodes.filter(n=>n.capture==='observed').length
 return {id:p.id,documentary:'consistent',structural:p.ir.execution==='reported-success'&&p.dependencyStatus==='extracted'&&observed>0?'observed':'incomplete',computational:run?'replayed':'pending',perceptual:b?'linked':'pending',formal:'not-verified',observed, evidence:{lean:p,pipeline:run,bridge:b}} as const
}
export type CaseValidation=Awaited<ReturnType<typeof validateCase>>
export function gateReport(cases:CaseValidation[]){
 if(new Set(cases.map(c=>c.id)).size!==cases.length)throw Error('Casos duplicados')
 return {schema:'godels-eye/validation-gate/1',cases,baseline:baseline.map(b=>({id:b.id,status:cases.find(c=>c.id===b.id)?.structural??'missing'})),replayed:cases.filter(c=>c.computational==='replayed').length,linked:cases.filter(c=>c.perceptual==='linked').length,externalCorpusValidated:0,scientificGate:'not-evaluated',formalValidity:'not-verified'}
}
