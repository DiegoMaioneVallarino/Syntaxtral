import {baseline} from './baseline'
import type {CandidateId} from './corpus'
export function BaselinePanel({id}:{id:CandidateId}){
 const item=baseline.find(b=>b.id===id)!
 function download(){const url=URL.createObjectURL(new Blob([item.source],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=id+'.lean';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <section><h3>Base formal Lean</h3><p>{item.declaration} · Borrador sin verificar</p><p>{item.scope==='partial-model'?'Modelo parcial: no demuestra todavía el enunciado completo del corpus.':'Enunciado candidato: requiere revisión de equivalencia y ejecución Lean.'}</p><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{item.source}</pre><button className="outline" onClick={download}>Exportar fuente Lean</button><p>Ejecutar scripts/check-baseline.mjs en un entorno Mathlib fijado. La aceptación local no acredita correspondencia visual ni política de axiomas.</p></section>
}
