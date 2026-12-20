import {readFingerprints} from './operationalFingerprints'
export type Column={left:number|null;right:number|null;kind:'match'|'change'|'gap'|'unknown'}
export function align(a:readonly (string|null)[],b:readonly (string|null)[]){
 if(a.length>2000||b.length>2000)throw Error('Límite de 2000 unidades por secuencia');
 const d=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
 const cost=(i:number,j:number)=>a[i]!==null&&a[i]===b[j]?0:1;
 for(let i=0;i<=a.length;i++)d[i][0]=i;for(let j=0;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+cost(i-1,j-1));
 const columns:Column[]=[];let i=a.length,j=b.length;
 while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+cost(i-1,j-1)){i--;j--;columns.push({left:i,right:j,kind:a[i]===null||b[j]===null?'unknown':a[i]===b[j]?'match':'change'})}else if(i&&d[i][j]===d[i-1][j]+1){columns.push({left:--i,right:null,kind:'gap'})}else{columns.push({left:null,right:--j,kind:'gap'})}}
 columns.reverse();return {cost:d[a.length][b.length],columns,matches:columns.filter(c=>c.kind==='match').length,unknown:columns.filter(c=>c.kind==='unknown').length};
}
export function alignmentReport(raw:unknown,left:number,right:number){const source=readFingerprints(raw);if(!Number.isInteger(left)||!Number.isInteger(right)||left===right||!source.rows[left]||!source.rows[right])throw Error('Selecciona dos fuentes distintas');return {schema:'godels-eye/sequence-alignment/1',source,left,right,result:align(source.rows[left].sequence,source.rows[right].sequence),formalValidity:'not-verified',metric:'global-unit-cost-unknown-penalty'} as const}
export function readAlignment(raw:unknown){const p=raw as ReturnType<typeof alignmentReport>;if(p?.schema!=='godels-eye/sequence-alignment/1')throw Error('Protocolo incompatible');return alignmentReport(p.source,p.left,p.right)}
