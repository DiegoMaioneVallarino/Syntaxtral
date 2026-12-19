export type ObjectSource={system:string;revision:string;locator:string;kind:'declaration'|'expression'|'animation';content:string}
export type ObjectIdentity={schema:'godels-eye/object/1';source:ObjectSource;contentHash:string;id:string}
const kinds=['declaration','expression','animation']
export function validateSource(raw:unknown):ObjectSource{
 if(!raw||typeof raw!=='object')throw Error('Fuente inválida');const s=raw as ObjectSource
 if(![s.system,s.revision,s.locator,s.content].every(x=>typeof x==='string'&&x.trim().length>0)||!kinds.includes(s.kind))throw Error('Identidad incompleta')
 return {system:s.system,revision:s.revision,locator:s.locator,kind:s.kind,content:s.content}
}
async function hash(s:string){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')}
export async function identify(raw:unknown):Promise<ObjectIdentity>{const source=validateSource(raw);const contentHash=await hash(source.content);const id=await hash(JSON.stringify([source.system,source.revision,source.locator,source.kind,contentHash]));return {schema:'godels-eye/object/1',source,contentHash,id}}
export async function readIdentity(raw:unknown){const p=raw as ObjectIdentity;if(!p||p.schema!=='godels-eye/object/1')throw Error('Esquema incompatible');const expected=await identify(p.source);if(p.id!==expected.id||p.contentHash!==expected.contentHash)throw Error('Identidad alterada');return expected}
export function compareIdentity(a:ObjectIdentity,b:ObjectIdentity){return {sameRecord:a.id===b.id,sameContent:a.contentHash===b.contentHash,sameLocator:a.source.system===b.source.system&&a.source.locator===b.source.locator&&a.source.kind===b.source.kind,sameRevision:a.source.revision===b.source.revision,mathematicalEquivalence:'not-assessed' as const}}
