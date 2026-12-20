import {readOperational} from './operationalSegmentation'
import {lexicalComparison} from './observationComparison'
export function clusterDescriptions(descriptions:string[],threshold:number){
 if(!Number.isFinite(threshold)||threshold<=0||threshold>1||descriptions.length>300)throw Error('Umbral o tamaño inválido');
 const parent=descriptions.map((_,i)=>i);const root=(i:number):number=>parent[i]===i?i:(parent[i]=root(parent[i]));const edges:{a:number;b:number;score:number}[]=[];
 for(let a=0;a<descriptions.length;a++)for(let b=a+1;b<descriptions.length;b++){const score=lexicalComparison(descriptions[a],descriptions[b]).jaccard;if(score!==null&&score>=threshold){edges.push({a,b,score});parent[root(b)]=root(a)}}
 const groups=new Map<number,number[]>();descriptions.forEach((_,i)=>{const r=root(i);groups.set(r,[...(groups.get(r)??[]),i])});return {edges,groups:[...groups.values()]};
}
export function clusterOperations(raw:unknown[],threshold:number){if(!Array.isArray(raw)||raw.length>20)throw Error('Máximo 20 paquetes');const packets=raw.map(readOperational);const seen=new Set<string>();const units=packets.flatMap((p,packet)=>p.units.filter(u=>!p.units.some(v=>v.parent===u.id)).flatMap(u=>{const key=JSON.stringify([p.corpus.source.segmentation,u.segmentId,u.start,u.end,u.description]);if(seen.has(key))return [];seen.add(key);return [{packet,id:u.id,caseId:p.corpus.source.segmentation.caseId,description:u.description}]}));const result=clusterDescriptions(units.map(u=>u.description),threshold);return {schema:'godels-eye/operation-clustering/1',packets,threshold,units,...result,formalValidity:'not-verified',classification:'candidate'} as const}
export function readClustering(raw:unknown){const p=raw as ReturnType<typeof clusterOperations>;if(p?.schema!=='godels-eye/operation-clustering/1')throw Error('Protocolo incompatible');return clusterOperations(p.packets,p.threshold)}
