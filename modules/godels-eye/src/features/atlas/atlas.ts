import type {LibraryEntry} from '../library/index'
export function buildAtlas(entries:LibraryEntry[]){
 const groups=new Map<string,LibraryEntry[]>();for(const e of entries){const key=e.kind;const g=groups.get(key)??[];g.push(e);groups.set(key,g)}
 const regions=[...groups].sort(([a],[b])=>a.localeCompare(b)).map(([kind,items],i)=>({kind,items:items.sort((a,b)=>a.id.localeCompare(b.id)),x:180+(i%3)*360,y:160+Math.floor(i/3)*320}));
 const points=regions.flatMap(r=>r.items.map((entry,i)=>{const radius=12*Math.sqrt(i);const angle=i*2.399963229728653;return {entry,x:r.x+radius*Math.cos(angle),y:r.y+radius*Math.sin(angle)}}));return {regions,points}
}
export function related(a:LibraryEntry,b:LibraryEntry){return a.id!==b.id&&!!a.fingerprint&&a.fingerprint===b.fingerprint}
