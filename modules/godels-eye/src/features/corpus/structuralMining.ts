import {readOperational} from './operationalSegmentation'
export function miningIndex(raw:unknown[]){
 if(!Array.isArray(raw)||raw.length>20)throw Error('Máximo 20 fuentes');
 const sources=raw.map(readOperational);const seen=new Set<string>();
 const entries=sources.flatMap((p,source)=>{const s=p.corpus.source.segmentation;const key=JSON.stringify([s.caseId,s.animation,s.revision]);if(seen.has(key))throw Error('Fuente duplicada: '+s.caseId);seen.add(key);const parents=new Set(p.units.map(u=>u.parent));return p.units.filter(u=>!parents.has(u.id)).sort((a,b)=>a.start-b.start||a.end-b.end).map(u=>({source,caseId:s.caseId,id:u.id,segmentId:u.segmentId,start:u.start,end:u.end,description:u.description,tokens:[...new Set(u.description.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu)??[])].sort()}))});
 if(entries.length>2000)throw Error('Máximo 2000 unidades terminales');
 return {schema:'godels-eye/mining-index/1',sources,entries,formalValidity:'not-verified',metric:'lexical-index'} as const
}
export function readMining(raw:unknown){const p=raw as ReturnType<typeof miningIndex>;if(p?.schema!=='godels-eye/mining-index/1')throw Error('Protocolo incompatible');return miningIndex(p.sources)}
export function searchMining<T extends {tokens:string[]}>(entries:readonly T[],query:string){const tokens=query.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu)??[];return entries.filter(e=>tokens.every(t=>e.tokens.includes(t)))}
