import {ancestors,readAttribution} from './attribution'
import type {Attribution} from './attribution'
export function summarizeReputation(g:Attribution){
 const rows=new Map<string,{id:string;aliases:Set<string>;submissions:number;kinds:Set<string>;directReuse:Set<string>;downstream:Set<string>;externalAuthors:Set<string>}>()
 for(const s of g.submissions){const a=s.candidate.author;let r=rows.get(a.id);if(!r){r={id:a.id,aliases:new Set(),submissions:0,kinds:new Set(),directReuse:new Set(),downstream:new Set(),externalAuthors:new Set()};rows.set(a.id,r)}r.aliases.add(a.alias);r.submissions++;r.kinds.add(s.candidate.schema)}
 const byId=new Map(g.submissions.map(s=>[s.id,s]))
 for(const l of g.relations){if(l.kind!=='uses'&&l.kind!=='extends')continue;const a=byId.get(l.to)!,b=byId.get(l.from)!;if(a.candidate.author.id!==b.candidate.author.id)rows.get(a.candidate.author.id)!.directReuse.add(b.id)}
 for(const s of g.submissions){for(const a of ancestors(g,s.id)){if(a.candidate.author.id===s.candidate.author.id)continue;const r=rows.get(a.candidate.author.id)!;r.downstream.add(s.id);r.externalAuthors.add(s.candidate.author.id)}}
 return [...rows.values()].sort((a,b)=>a.id.localeCompare(b.id)).map(r=>({id:r.id,aliases:[...r.aliases].sort(),submissions:r.submissions,kinds:[...r.kinds].sort(),directReuse:r.directReuse.size,downstream:r.downstream.size,externalAuthors:r.externalAuthors.size}))
}
export async function reputationReport(raw:unknown){const graph=await readAttribution(raw);return {schema:'godels-eye/reputation/1' as const,graph,profiles:summarizeReputation(graph),assurance:'self-declared' as const,formalValidity:'not-verified' as const}}
export async function readReputation(raw:unknown){const p=raw as Awaited<ReturnType<typeof reputationReport>>;if(p?.schema!=='godels-eye/reputation/1')throw Error('Informe incompatible');return reputationReport(p.graph)}
