import {useRef,useState,useEffect} from 'react'
import type {PointerEvent} from 'react'
import type {Entity} from '../../design/grammar'
export function Tension({hypotheses,lemma,goal,onCommit}:{hypotheses:Entity[];lemma:Entity;goal:Entity;onCommit:(id:string,uses:number)=>void}){
 const [active,setActive]=useState<string|null>(null),[offset,setOffset]=useState(0)
 const drag=useRef<{id:string;x:number;time:number;distance:number;pointer:number}|null>(null)
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const root=useRef<SVGSVGElement>(null)
 function clear(){if(timer.current!==null)clearTimeout(timer.current);timer.current=null;drag.current=null;setActive(null);setOffset(0)}
 useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current)},[])
 function start(e:PointerEvent<SVGGElement>,id:string){if(e.button!==0||drag.current)return;e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);drag.current={id,x:e.clientX,time:performance.now(),distance:0,pointer:e.pointerId};timer.current=setTimeout(()=>setActive(id),300)}
 function move(e:PointerEvent<SVGGElement>){const d=drag.current;if(!d||d.pointer!==e.pointerId||performance.now()-d.time<300)return;const scale=300/(root.current?.getBoundingClientRect().width||300);d.distance=Math.max(-65,Math.min(65,(e.clientX-d.x)*scale));setOffset(d.distance)}
 const uses=hypotheses.length===1&&lemma.text==='add_le_add'?2:1
 return <div className="tension"><small>Mantén pulsada una hipótesis y tira lateralmente.</small><svg ref={root} viewBox="0 0 300 205" aria-label="Exploración de dependencias directas">
 {hypotheses.map((h,i)=>{const x=hypotheses.length===1?150:80+i*140;const a=active===h.id;const px=x+(a?offset:0);return <g key={h.id}><path d={`M${px} 48 Q${px} 80 150 100`} className={a?'tension-edge lit':'tension-edge'} fill="none"/><g role="button" tabIndex={0} aria-label={'Tensar '+h.text} className="tension-handle" onPointerDown={e=>start(e,h.id)} onPointerMove={move} onPointerUp={()=>{const d=drag.current;if(d?.id===h.id&&Math.abs(d.distance)>5)onCommit(h.id,uses);clear()}} onPointerCancel={clear} onLostPointerCapture={clear} onKeyDown={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();setActive(h.id);setOffset(35)}}} onKeyUp={e=>{if(e.key===' '||e.key==='Enter'){onCommit(h.id,uses);clear()}}} onBlur={clear}><rect x={px-63} y="16" width="126" height="32" rx="16" className={a?'tension-node lit':'tension-node'}/><text x={px} y="36" textAnchor="middle">{h.text}</text></g></g>})}
 <rect x="65" y="100" width="170" height="34" rx="4" className={active?'tension-node lit':'tension-node'}/><text x="150" y="121" textAnchor="middle">{lemma.text}</text><path d="M150 134 V163" className="tension-edge"/><rect x="40" y="163" width="220" height="30" rx="4" className="tension-node"/><text x="150" y="182" textAnchor="middle">{goal.text}</text></svg><small aria-live="polite">{active?`${uses} uso(s) directo(s) en la aplicación del lema`:'En reposo · dependencias de referencia, no verificadas'}</small></div>
}
