import {Discovery} from './Discovery'
import {useEffect,useState} from 'react'
import type {Mission} from './mission'
import {instrumentLabels} from './mission'
import {advance} from './execution'
import type {Run} from './execution'
export function Execution({mission:m,onTrace}:{mission:Mission;onTrace:(s:string)=>void}){
 const [run,R]=useState<Run|null>(null);const [generation,G]=useState(0)
 useEffect(()=>{if(run?.status!=='running')return;const timer=window.setTimeout(()=>{const next=advance(m,run);R(next);onTrace(`Misión ${m.id.slice(0,8)} · ${next.steps.length}/${m.instruments.length} · ${next.status}`)},250);return ()=>window.clearTimeout(timer)},[run,m,onTrace])
 return <section className="execution-panel"><div className="execution-actions"><button disabled={run?.status==='running'||run?.status==='paused'} onClick={()=>{G(n=>n+1);R({status:'running',steps:[]});onTrace('Misión iniciada · motor local')}}>Ejecutar</button><button disabled={run?.status!=='running'&&run?.status!=='paused'} onClick={()=>R(r=>r?{...r,status:r.status==='paused'?'running':'paused'}:r)}>{run?.status==='paused'?'Continuar':'Pausar'}</button><button disabled={run?.status!=='running'&&run?.status!=='paused'} onClick={()=>{R(r=>r?{...r,status:'cancelled'}:r);onTrace('Misión cancelada')}}>Cancelar</button></div><small role="status">{run?.status??'En espera'} · {run?.steps.length??0}/{m.instruments.length} · Motor determinista</small><progress max={m.instruments.length} value={run?.steps.length??0}/><div className="execution-steps">{m.instruments.map((t,i)=><div key={t} className={run?.steps[i]?'execution-done':run?.status==='running'&&i===run.steps.length?'execution-active':''}><strong>{instrumentLabels[t]}</strong><small>{run?.steps[i]?`${run.steps[i].findings.length} resultados candidatos`:run?.status==='running'&&i===run.steps.length?'En ejecución':'Pendiente'}</small></div>)}</div>{run?.error&&<p>{run.error}</p>}{run&&<Discovery key={generation} mission={m} steps={run.steps} onTrace={onTrace}/>}<small>Coincidencias textuales, no demostraciones verificadas. Sin llamadas a IA.</small></section>
}
