import {readLedger,mergeLedger} from './contributionLedger'
import {readResearcher} from './researcherIdentity'
export const ledgerKey='godels-eye/ledger/1'
export const emptyLedger={schema:ledgerKey,entries:[]}
export function makeExchange(sender:unknown,ledger:unknown){return {schema:'godels-eye/exchange/1' as const,sender:readResearcher(sender),ledger:readLedger(ledger),assurance:'self-declared' as const}}
export function readExchange(raw:unknown){const p=raw as ReturnType<typeof makeExchange>;if(!p||p.schema!=='godels-eye/exchange/1')throw Error('Intercambio incompatible');return makeExchange(p.sender,p.ledger)}
export function previewExchange(local:unknown,raw:unknown){const current=readLedger(local),packet=readExchange(raw),merged=mergeLedger(current,packet.ledger);const ids=new Set(current.entries.map(e=>e.id));return {packet,merged,added:merged.entries.filter(e=>!ids.has(e.id)),duplicates:packet.ledger.entries.filter(e=>ids.has(e.id)).length}}
