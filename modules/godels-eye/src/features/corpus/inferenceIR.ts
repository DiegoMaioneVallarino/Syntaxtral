import {readState,compareStates} from './proofState'
export const operations=['apply','rewrite','introduce','split','close','other'] as const
export type Operation=typeof operations[number]
export function buildInference(input:{before:unknown;after:unknown;operation:Operation;arguments:string;reason:string;inputs:string[];outputs:string[]}){
 const before=readState(input.before),after=readState(input.after)
 if(!operations.includes(input.operation)||typeof input.arguments!=='string'||typeof input.reason!=='string'||!input.reason.trim())throw Error('Operación o justificación inválida')
 function refs(ids:string[],valid:string[]){if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!valid.includes(id)))throw Error('Referencia de objetivo inválida');return [...ids]}
 const inputs=refs(input.inputs,before.goals.map(g=>g.id)),outputs=refs(input.outputs,after.goals.map(g=>g.id))
 if(!inputs.length)throw Error('Selecciona al menos un objetivo de entrada')
 return {schema:'godels-eye/inference/1' as const,before,after,operation:input.operation,arguments:input.arguments,reason:input.reason.trim(),inputs,outputs,delta:compareStates(before,after),formalValidity:'not-verified' as const,origin:'manual' as const}
}
export type Inference=ReturnType<typeof buildInference>
export function readInference(raw:unknown){const p=raw as Inference;if(!p||p.schema!=='godels-eye/inference/1')throw Error('Esquema incompatible');return buildInference(p)}
