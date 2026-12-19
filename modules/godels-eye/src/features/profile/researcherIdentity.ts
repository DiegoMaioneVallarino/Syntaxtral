export type ResearcherIdentity={schema:'godels-eye/researcher/1';id:string;alias:string;createdAt:string;assurance:'local-self-declared'}
export function readResearcher(raw:unknown):ResearcherIdentity{
 const p=raw as ResearcherIdentity
 if(!p||p.schema!=='godels-eye/researcher/1'||typeof p.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(p.id)||typeof p.alias!=='string'||!p.alias.trim()||p.alias.trim().length>60||typeof p.createdAt!=='string'||!Number.isFinite(Date.parse(p.createdAt)))throw Error('Identidad local inválida')
 return {schema:'godels-eye/researcher/1',id:p.id,alias:p.alias.trim(),createdAt:new Date(p.createdAt).toISOString(),assurance:'local-self-declared'}
}
export function createResearcher(alias:string){return readResearcher({schema:'godels-eye/researcher/1',id:crypto.randomUUID(),alias,createdAt:new Date().toISOString()})}
export const researcherKey='godels-eye/researcher/1'
