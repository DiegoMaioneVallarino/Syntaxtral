import {progression} from './progression'
import type {Mission} from '../missions/mission'
import type {ResearchEvent} from '../timeline/timeline'
export function ProgressionPanel({missions,events}:{missions:Mission[];events:ResearchEvent[]}){
 const p=progression(missions,events);
 return <section className="researcher-progression"><label>RECORRIDO DEL INVESTIGADOR</label><p>Hitos de actividad local, no niveles de competencia ni resultados científicos.</p><div className="researcher-metrics"><div><strong>{p.days}</strong><small>Días UTC con actividad</small></div><div><strong>{p.areas}</strong><small>Espacios visitados con actividad registrada</small></div></div><div className="researcher-instruments">{p.milestones.map(m=><div key={m.id}><strong>{m.done?'✓':'○'} {m.label}</strong><small>{m.detail}</small><small>{m.done?'Actividad registrada':'Pendiente'}</small></div>)}</div><label>PROGRESO CIENTÍFICO</label><p>H1–H7: sin evaluar. Las actividades locales no acreditan descubrimientos, novedad ni validez formal.</p></section>
}
