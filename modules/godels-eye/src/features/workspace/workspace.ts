type Fragment={id:string;name:string;formula:string;code:string[];desc:string}
import type {Camera,Point} from '../../renderer/canvas'
import type {ResearchEvent} from '../timeline/timeline'
export type Workspace={fragments:Fragment[];camera:Camera;open:string[];positions:Point[];selected:string;multi:string[];groups:string[][];trail:ResearchEvent[]}
export const key='godels-eye/workspace/1'
export function readWorkspace(raw:string):Workspace {
 const p=JSON.parse(raw);const w=p.data as Workspace
 const fail=()=>{throw Error('Workspace incompatible')};const str=(x:unknown)=>typeof x==='string';const point=(x:Point)=>!!x&&Number.isFinite(x.x)&&Number.isFinite(x.y)
 if(p.schema!==key||!w||!Array.isArray(w.fragments)||!w.fragments.length||!w.fragments.every(f=>f&&[f.id,f.name,f.formula,f.desc].every(str)&&Array.isArray(f.code)&&f.code.every(str)))fail()
 const ids=new Set(w.fragments.map(f=>f.id));if(ids.size!==w.fragments.length||!['01','02','03'].every(id=>ids.has(id)))fail()
 if(!Array.isArray(w.open)||w.open.length<2||new Set(w.open).size!==w.open.length||!w.open.every(id=>ids.has(id))||!ids.has(w.selected)||!Array.isArray(w.positions)||w.positions.length!==w.open.length||!w.positions.every(point)||!point(w.camera)||!Number.isFinite(w.camera.zoom)||w.camera.zoom<.25||w.camera.zoom>2.5)fail()
 const subset=(a:string[])=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(id=>w.open.includes(id));if(!subset(w.multi)||!Array.isArray(w.groups)||!w.groups.every(subset)||new Set(w.groups.flat()).size!==w.groups.flat().length)fail()
 if(!Array.isArray(w.trail)||!w.trail.every((e,i)=>e&&Number.isSafeInteger(e.id)&&e.id>0&&(i===0||e.id>w.trail[i-1].id)&&[e.at,e.message,e.area].every(str)))fail()
 return w
}
export function serializeWorkspace(w:Workspace){const raw=JSON.stringify({schema:key,data:w});readWorkspace(raw);return raw}
