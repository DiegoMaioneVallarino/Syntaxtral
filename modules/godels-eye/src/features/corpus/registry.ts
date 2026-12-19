import {readIdentity,compareIdentity} from './identity'
import type {ObjectIdentity} from './identity'
export type Entry={object:ObjectIdentity;parent:string|null;note:string}
export type Registry={schema:'godels-eye/registry/1';entries:Entry[]}
export const emptyRegistry:Registry={schema:'godels-eye/registry/1',entries:[]}
export async function append(r:Registry,raw:unknown,parent:string|null,note:string):Promise<Registry>{
 const object=await readIdentity(raw)
 if(typeof note!=='string'||!note.trim())throw Error('Describe la procedencia')
 if(r.entries.some(e=>e.object.id===object.id))throw Error('Registro duplicado')
 if(r.entries.some(e=>compareIdentity(e.object,object).sameLocator&&e.object.source.revision===object.source.revision))throw Error('Conflicto de contenido en la misma revisión')
 if(parent!==null){const p=r.entries.find(e=>e.object.id===parent);if(!p||!compareIdentity(p.object,object).sameLocator)throw Error('Predecesor incompatible')}
 return {...r,entries:[...r.entries,{object,parent,note:note.trim()}]}
}
export async function readRegistry(raw:unknown):Promise<Registry>{const r=raw as Registry;if(!r||r.schema!=='godels-eye/registry/1'||!Array.isArray(r.entries))throw Error('Registro incompatible');let out=emptyRegistry;for(const e of r.entries){if(!e)throw Error('Entrada inválida');out=await append(out,e.object,e.parent,e.note)}return out}
export function lineage(r:Registry,id:string){const result:Entry[]=[];const seen=new Set<string>();let next:string|null=id;while(next!==null){if(seen.has(next))throw Error('Ciclo');seen.add(next);const e:Entry|undefined=r.entries.find(x=>x.object.id===next);if(!e)throw Error('Referencia ausente');result.unshift(e);next=e.parent}return result}
