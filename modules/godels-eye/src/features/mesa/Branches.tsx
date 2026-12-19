import {useState} from 'react'
import {fork,loadBranches} from './branches'
import type {Branch} from './branches'
import type {Entity} from '../../design/grammar'
import type {Fragment} from './FragmentBody'
import {fixtureEdges,detachImpact} from './dependencies'
export function Branches({fragment,hypotheses,lemma,goal,pending,onFork}:{fragment:Fragment;hypotheses:Entity[];lemma:Entity;goal:Entity;pending:string|null;onFork:(id:string)=>void}){
 const key='ge.branches.v1.'+fragment.id
 const [branches,setBranches]=useState(()=>loadBranches(key)),[selected,setSelected]=useState<string|null>(null),[error,setError]=useState('')
 const current=branches.find(b=>b.id===selected)??null
 const edges=fixtureEdges(hypotheses.map(h=>h.id),lemma.id,goal.id,hypotheses.length===1&&lemma.text==='add_le_add')
 function create(h:string){const b=fork(fragment.id,fragment.code,current,h,[...detachImpact(edges,h).keys()].filter(x=>x!==h),crypto.randomUUID(),new Date().toISOString());const next=[...branches,b];try{localStorage.setItem(key,JSON.stringify(next));setError('')}catch{setError('No se pudo guardar localmente; rama disponible durante esta sesión.')}setBranches(next);setSelected(b.id);onFork(b.id)}
 const available=hypotheses.filter(h=>!current?.removed.includes(h.id))
 return <section className="branches"><small>RAMAS EXPERIMENTALES · SIN VERIFICAR</small><div className="branch-tree"><button aria-pressed={!current} onClick={()=>setSelected(null)}>Original</button>{branches.map((b:Branch,i)=><button key={b.id} aria-pressed={selected===b.id} onClick={()=>setSelected(b.id)}>↳ Rama {i+1} · desde {b.parentId?'Rama '+(branches.findIndex(p=>p.id===b.parentId)+1):'Original'}</button>)}</div><div className="branch-compare"><div><label>ORIGINAL</label>{hypotheses.map(h=><p key={h.id}>{h.text}</p>)}<p>{goal.text}</p></div><div><label>{current?'VARIANTE':'SIN VARIANTE'}</label>{hypotheses.map(h=><p key={h.id} className={current?.removed.includes(h.id)?'removed':''}>{h.text}</p>)}<p>{goal.text}</p></div></div>{current&&<small>{current.affected.length} nodos alcanzados · código original intacto</small>}<div className="fragment-modes">{available.map(h=><button key={h.id} onClick={()=>create(h.id)}>{pending===h.id?'Guardar desprendimiento':'Bifurcar sin '+h.text.split(' : ')[0]}</button>)}</div>{error&&<small role="alert">{error}</small>}</section>
}
