import {parseExpression} from './expressionIR'
export type Local={name:string;type:string}
export type Goal={id:string;context:Local[];target:string}
export type StateInput={label:string;goals:Goal[]}
export function buildState(input:StateInput){
 if(!input||typeof input.label!=='string'||!input.label.trim()||!Array.isArray(input.goals)||input.goals.length>100)throw Error('Estado incompatible')
 const ids=new Set<string>();const goals=input.goals.map(g=>{if(!g||typeof g.id!=='string'||!g.id.trim()||ids.has(g.id)||!Array.isArray(g.context)||g.context.length>100||typeof g.target!=='string')throw Error('Objetivo inválido');ids.add(g.id);const names=new Set<string>();const context=g.context.map(l=>{if(!l||typeof l.name!=='string'||! /^[A-Za-z_][A-Za-z_0-9]*$/.test(l.name)||names.has(l.name)||typeof l.type!=='string')throw Error('Declaración local inválida');names.add(l.name);return {name:l.name,type:l.type,syntax:parseExpression(l.type)}});return {id:g.id,context,target:g.target,syntax:parseExpression(g.target)}})
 return {schema:'godels-eye/proof-state/1' as const,label:input.label,goals,formalValidity:'not-verified' as const,origin:'manual' as const}
}
export type ProofState=ReturnType<typeof buildState>
export function readState(raw:unknown){const p=raw as ProofState;if(!p||p.schema!=='godels-eye/proof-state/1')throw Error('Esquema incompatible');return buildState(p)}
export function compareStates(a:ProofState,b:ProofState){const A=new Map(a.goals.map(g=>[g.id,g])),B=new Map(b.goals.map(g=>[g.id,g]));return {added:b.goals.filter(g=>!A.has(g.id)).map(g=>g.id),removed:a.goals.filter(g=>!B.has(g.id)).map(g=>g.id),changed:b.goals.filter(g=>A.has(g.id)&&JSON.stringify(A.get(g.id))!==JSON.stringify(g)).map(g=>g.id),unchanged:b.goals.filter(g=>JSON.stringify(A.get(g.id))===JSON.stringify(g)).map(g=>g.id)}}
