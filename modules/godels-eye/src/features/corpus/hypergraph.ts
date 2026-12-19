import {readInference} from './inferenceIR'
import type {Inference} from './inferenceIR'
export type Vertex={id:string;kind:'goal';state:number;goal:string;target:string}
export type Hyperedge={id:string;kind:'declared-transition';operation:Inference['operation'];inputs:string[];outputs:string[];reason:string}
export function buildHypergraph(raw:unknown[]){
 if(!Array.isArray(raw)||raw.length>100)throw Error('Máximo 100 transiciones')
 const transitions=raw.map(readInference), states:Inference['before'][]=[], keys=new Map<string,number>(), vertices:Vertex[]=[],edges:Hyperedge[]=[]
 function state(s:Inference['before']){const key=JSON.stringify(s);const old=keys.get(key);if(old!==undefined)return old;const n=states.length;states.push(s);keys.set(key,n);for(const g of s.goals)vertices.push({id:JSON.stringify([n,g.id]),kind:'goal',state:n,goal:g.id,target:g.target});return n}
 const seen=new Set<string>();for(const t of transitions){const key=JSON.stringify(t);if(seen.has(key))throw Error('Transición duplicada');seen.add(key);const a=state(t.before),b=state(t.after);edges.push({id:`e${edges.length}`,kind:'declared-transition',operation:t.operation,inputs:t.inputs.map(g=>JSON.stringify([a,g])),outputs:t.outputs.map(g=>JSON.stringify([b,g])),reason:t.reason})}
 return {schema:'godels-eye/hypergraph/1' as const,transitions,states,vertices,edges,formalValidity:'not-verified' as const}
}
export type Hypergraph=ReturnType<typeof buildHypergraph>
export function readHypergraph(raw:unknown){const p=raw as Hypergraph;if(!p||p.schema!=='godels-eye/hypergraph/1')throw Error('Esquema incompatible');return buildHypergraph(p.transitions)}
export function closure(g:Hypergraph,seeds:string[]){const valid=new Set(g.vertices.map(v=>v.id));if(seeds.some(s=>!valid.has(s)))throw Error('Nodo inexistente');const reached=new Set(seeds), fired=new Set<string>();let changed=true;while(changed){changed=false;for(const e of g.edges){if(!fired.has(e.id)&&e.inputs.every(x=>reached.has(x))){fired.add(e.id);for(const x of e.outputs)reached.add(x);changed=true}}}return {reached:[...reached],fired:[...fired]}}
