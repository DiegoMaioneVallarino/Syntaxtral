import {candidates} from './corpus'
import {readAlignment} from './sequenceAlignment'
export type Mapping={column:number;interpretation:string;condition:string}
export function crossDomain(raw:unknown,mappings:Mapping[],claim:string,limits:string){
 const source=readAlignment(raw);const cases=[source.left,source.right].map(i=>source.source.index.sources[i].corpus.source.segmentation.caseId);const areas=cases.map(id=>candidates.find(c=>c[0]===id)?.[1]);if(!areas[0]||!areas[1]||areas[0]===areas[1])throw Error('Selecciona dominios distintos del corpus');
 const valid=(s:unknown)=>typeof s==='string'&&s.trim().length>0&&s.length<=4000;
 if(!valid(claim)||!valid(limits)||!Array.isArray(mappings)||!mappings.length||mappings.length>2000)throw Error('Documenta la hipótesis, límites y correspondencias');
 const seen=new Set<number>();const links=mappings.map(m=>{if(!m||!Number.isInteger(m.column)||seen.has(m.column)||!valid(m.interpretation)||!valid(m.condition))throw Error('Correspondencia inválida');const c=source.result.columns[m.column];if(!c||c.kind!=='match'||c.left===null||c.right===null)throw Error('Solo coincidencias conocidas');seen.add(m.column);const entries=source.source.index.entries;return {column:m.column,interpretation:m.interpretation,condition:m.condition,left:entries.filter(e=>e.source===source.left)[c.left],right:entries.filter(e=>e.source===source.right)[c.right]}});
 return {schema:'godels-eye/cross-domain/1',source,areas,cases,mappings:links,claim,limits,review:'pending',formalValidity:'not-verified',novelty:'not-assessed'} as const;
}
export function readCrossDomain(raw:unknown){const p=raw as ReturnType<typeof crossDomain>;if(p?.schema!=='godels-eye/cross-domain/1')throw Error('Protocolo incompatible');return crossDomain(p.source,p.mappings,p.claim,p.limits)}
