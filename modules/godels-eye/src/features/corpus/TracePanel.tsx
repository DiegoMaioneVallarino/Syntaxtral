import {useState} from 'react'
import {matchingTrace,parseTrace} from './trace'
import type {TraceReport} from './trace'
import {baseline} from './baseline'
import type {CandidateId} from './corpus'
export function TracePanel({id}:{id:CandidateId}){
 const [report,R]=useState<TraceReport|null>(null),[error,E]=useState(''),[selected,S]=useState(0)
 const source=baseline.find(b=>b.id===id)!.source,r=matchingTrace(report,id,source),active=r?.states[Math.min(selected,Math.max(0,r.states.length-1))]
 return <section><h3>Traza Lean · checkpoints experimentales</h3><p>Importar trace-report.json generado por scripts/extract-traces.mjs. Los datos importados no son certificados.</p><input type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>32*1024*1024)throw Error('Informe demasiado grande');R(parseTrace(await f.text()));E('');S(0)}catch(err){R(null);E(String(err))}}}/>{error&&<p role="alert">{error}</p>}{report&&<p>{report.leanVersion} · {r?'Fuente original coincidente':'Sin traza para esta fuente exacta'}</p>}{r&&<><p>Salida local declarada: {r.exitCode===0?'0':'no exitosa'} · {r.states.filter(s=>s.messages.length).length}/{r.states.length} checkpoints con mensajes</p><div className="corpus-grid">{r.states.map((s,i)=><button key={i} aria-pressed={active===s} onClick={()=>S(i)}>Checkpoint {i+1} · L{s.line}</button>)}</div>{active&&<pre style={{whiteSpace:'pre-wrap'}}>{active.messages.join('\n\n')||'Sin estado capturado; no inferir objetivo cerrado.'}</pre>}<details><summary>Fuente instrumentada</summary><pre style={{whiteSpace:'pre-wrap'}}>{r.instrumented}</pre></details><details><summary>Diagnósticos originales</summary><pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(r.diagnostics,null,2)}{r.stderr}{r.error}{r.unparsed.join('\n')}</pre></details></>}<p>Capturas puntuales de trace_state, no InfoTree completo ni pasos internos de tácticas. La ausencia de mensajes no demuestra éxito.</p></section>
}
