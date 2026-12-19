import {readPair,report} from './h1'
export type EvidencePacket={schema:'godels-eye/evidence/1';kind:'h1-observation';payload:ReturnType<typeof report>;assessment:{formal:'unverified';review:'agreement-only';novelty:'not-assessed';relevance:'not-assessed';provenance:'declared'}}
export function readH1(raw:string):EvidencePacket{
 const input=JSON.parse(raw)
 if(!input||input.schema!=='godels-eye/h1-report/1'||!Array.isArray(input.pairs))throw Error('Informe H1 incompatible')
 const pairs=input.pairs.map((p:any)=>readPair(JSON.stringify([p.a,p.b]))) as ReturnType<typeof readPair>[]
 if(new Set(pairs.map(p=>p.id)).size!==pairs.length)throw Error('Casos duplicados')
 return {schema:'godels-eye/evidence/1',kind:'h1-observation',payload:report(pairs),assessment:{formal:'unverified',review:'agreement-only',novelty:'not-assessed',relevance:'not-assessed',provenance:'declared'}}
}
export function readPacket(raw:string):EvidencePacket{
 const p=JSON.parse(raw)
 if(!p||p.schema!=='godels-eye/evidence/1'||p.kind!=='h1-observation')throw Error('Protocolo incompatible')
 return readH1(JSON.stringify(p.payload))
}
