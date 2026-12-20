import {readFingerprints} from './operationalFingerprints'
import {align} from './sequenceAlignment'
export function distances(a:readonly (string|null)[],b:readonly (string|null)[]){
 const known=(s:readonly (string|null)[])=>s.filter((x):x is string=>x!==null);
 const x=known(a),y=known(b),keys=[...new Set([...x,...y])];
 const counts=(s:string[])=>{const m=new Map<string,number>();for(const v of s)m.set(v,(m.get(v)??0)+1);return m};const u=counts(x),v=counts(y);
 const frequency=x.length&&y.length?Math.min(1,keys.reduce((sum,k)=>sum+Math.abs((u.get(k)??0)/x.length-(v.get(k)??0)/y.length),0)/2):null;
 return {sequence:a.length&&b.length?align(a,b).cost/Math.max(a.length,b.length):null,frequency,coverage:[a.length?x.length/a.length:null,b.length?y.length/b.length:null]};
}
export function distanceReport(raw:unknown,reference:number){const source=readFingerprints(raw);if(!Number.isInteger(reference)||!source.rows[reference])throw Error('Referencia inválida');return {schema:'godels-eye/structural-distance/1',source,reference,rows:source.rows.filter(r=>r.source!==reference).map(r=>({source:r.source,...distances(source.rows[reference].sequence,r.sequence)})),formalValidity:'not-verified'} as const}
export function readDistance(raw:unknown){const p=raw as ReturnType<typeof distanceReport>;if(p?.schema!=='godels-eye/structural-distance/1')throw Error('Protocolo incompatible');return distanceReport(p.source,p.reference)}
