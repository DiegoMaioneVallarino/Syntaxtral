import type {Mission} from '../missions/mission'
import type {ResearchEvent} from '../timeline/timeline'
export function progression(missions:readonly Mission[],events:readonly ResearchEvent[]){
 const unique=new Map(missions.map(m=>[m.id,m]));
 const tools=new Set([...unique.values()].flatMap(m=>m.instruments));
 const days=new Set(events.map(e=>e.at.slice(0,10)));
 const areas=new Set(events.map(e=>e.area));
 return {days:days.size,areas:areas.size, milestones:[
 {id:'scope',label:'Delimitar una investigación',done:unique.size>0,detail:'Preparar una misión con fuentes.'},
 {id:'tools',label:'Diversificar instrumentos',done:tools.size>=2,detail:'Planificar al menos dos instrumentos distintos.'},
 {id:'trace',label:'Conservar un rastro',done:events.length>0,detail:'Registrar actividad de investigación.'},
 {id:'review',label:'Documentar una revisión',done:events.some(e=>e.message.startsWith('Revisión documentada ')),detail:'Registrar una justificación; no implica validez formal.'}
 ]};
}
