import {readHypergraph} from './hypergraph'
export type Arc=readonly [string,string]
export function motifs(arcs:readonly Arc[]){
 if(arcs.length>2000)throw Error('Máximo 2000 aristas proyectadas')
 const out=new Map<string,Set<string>>(),inc=new Map<string,Set<string>>();
 for(const [a,b] of arcs){if(a===b)continue;if(!out.has(a))out.set(a,new Set());if(!inc.has(b))inc.set(b,new Set());out.get(a)!.add(b);inc.get(b)!.add(a)}
 const result:{kind:string;nodes:string[]}[]=[];const seen=new Set<string>();
 function add(kind:string,nodes:string[]){if(new Set(nodes).size!==nodes.length)return;const k=JSON.stringify([kind,nodes]);if(seen.has(k))return;if(result.length>=50000)throw Error('Presupuesto de motivos excedido');seen.add(k);result.push({kind,nodes})}
 for(const [a,bs] of out){const b=[...bs].sort();for(let i=0;i<b.length;i++){for(const c of out.get(b[i])??[])add('chain',[a,b[i],c]);for(let j=i+1;j<b.length;j++){add('fork',[a,b[i],b[j]]);for(const d of out.get(b[i])??[])if(out.get(b[j])?.has(d))add('diamond',[a,b[i],b[j],d])}}}
 for(const [c,as] of inc){const a=[...as].sort();for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)add('join',[a[i],a[j],c])}
 return result
}
export function motifReport(raw:unknown[]){if(!Array.isArray(raw)||raw.length>20)throw Error('Máximo 20 fuentes');const sources=raw.map(readHypergraph);if(new Set(sources.map(s=>JSON.stringify(s))).size!==sources.length)throw Error('Fuente duplicada');const rows=sources.map((g,source)=>{const arcs:Arc[]=[];for(const e of g.edges)for(const a of e.inputs)for(const b of e.outputs){if(arcs.length>=2000)throw Error('Presupuesto de proyección excedido');arcs.push([a,b])}return {source,motifs:motifs(arcs)}});return {schema:'godels-eye/recurring-subgraphs/1' as const,sources,rows,formalValidity:'not-verified' as const,projection:'pairwise-non-induced' as const}}
export function readMotifs(raw:unknown){const p=raw as ReturnType<typeof motifReport>;if(p?.schema!=='godels-eye/recurring-subgraphs/1')throw Error('Esquema incompatible');return motifReport(p.sources)}
