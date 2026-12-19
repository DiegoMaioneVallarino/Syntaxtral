import {baseline} from './baseline'
export type DependencyResult={id:string;source:string;sha256:string;status:'extracted'|'failed';type:string[];value:string[];diagnostics:string}
export function parseDependencies(input:unknown):DependencyResult[]{
 const r=input as {schema?:string;results?:DependencyResult[]}|null
 if(!r||r.schema!=='godels-eye/dependencies/1'||!Array.isArray(r.results))throw Error('Informe incompatible')
 const seen=new Set<string>();for(const e of r.results){if(!e||seen.has(e.id)||!baseline.some(b=>b.id===e.id&&b.source===e.source)||!['extracted','failed'].includes(e.status)||!Array.isArray(e.type)||!Array.isArray(e.value)||![...e.type,...e.value].every(n=>typeof n==='string'&&n.length>0)||typeof e.diagnostics!=='string'||typeof e.sha256!=='string'||!/^[a-f0-9]{64}$/.test(e.sha256))throw Error('Resultado inválido o fuente distinta');seen.add(e.id)}return r.results
}
export function sharedConstants(a:DependencyResult,b:DependencyResult){if(a.status!=='extracted'||b.status!=='extracted')return [];const other=new Set(b.value);return [...new Set(a.value)].filter(n=>other.has(n)).sort()}
