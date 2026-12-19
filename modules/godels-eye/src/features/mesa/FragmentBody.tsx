import {useState} from 'react'
import {Glyph} from '../../design/Grammar'
import {entities} from '../../design/grammar'
import type {Entity} from '../../design/grammar'
export type Fragment = {id:string;name:string;formula:string;code:string[];desc:string}
export function FragmentBody({fragment:f,selected,onSelect}:{fragment:Fragment;selected:string|null;onSelect:(e:Entity)=>void}){
 const [mode,setMode]=useState<'compact'|'source'|'structure'>('source')
 const [hover,setHover]=useState<string|null>(null)
 const es=entities[f.id]??[]; const hypotheses=es.filter(e=>e.kind==='hypothesis');const lemma=es.find(e=>e.kind==='lemma')!;const goal=es.find(e=>e.kind==='goal')!
 const glyph=(e:Entity)=><Glyph key={e.id} entity={e} selected={selected===e.id||hover===e.id} onSelect={()=>onSelect(e)}/>
 function sourceLine(line:string,j:number){
  const tokens=line.split(/(\b(?:add_le_add_right|add_le_add|hx|hy|h)\b)/g)
  return <div key={j}><em>{j+1}</em>{tokens.map((token,k)=>{const e=es.find(e=>e.kind==='lemma'?e.text===token:e.kind==='hypothesis'&&e.text.split(' : ')[0]===token);return e?<button key={k} className={'source-token '+(selected===e.id||hover===e.id?'linked':'')} onMouseEnter={()=>setHover(e.id)} onMouseLeave={()=>setHover(null)} onFocus={()=>setHover(e.id)} onBlur={()=>setHover(null)} onClick={()=>onSelect(e)}>{token}</button>:<span key={k}>{token}</span>})}</div>
 }
 if(!es.length)return <><div className="formula">{f.name}</div><pre>{f.code.map((line,i)=><div key={i}><em>{i+1}</em>{line}</div>)}</pre><div className="status">Segmento importado · sin elaborar</div></>
 return <><div className="formula">{f.formula}</div><div className="fragment-modes" aria-label="Representación del fragmento">{(['compact','source','structure'] as const).map((m,i)=><button key={m} aria-pressed={mode===m} onClick={()=>setMode(m)}>{['Compacta','Código','Estructura'][i]}</button>)}</div>{mode==='source'&&<pre>{f.code.map(sourceLine)}</pre>}{mode==='structure'&&<div className="proof-structure"><label>CONTEXTO Γ</label><div className="proof-row">{hypotheses.map(glyph)}</div><div className="proof-connector" aria-hidden="true">↓</div><label>APLICACIÓN · {f.id==='01'?'h, h':f.id==='02'?'h, y':'hx, hy'}</label><div className="proof-row">{glyph(lemma)}</div><div className="proof-connector" aria-hidden="true">↓</div><label>CONCLUSIÓN P</label><div className="proof-row">{glyph(goal)}</div><small>Esquema manual · no elaborado por Lean</small></div>}{mode!=='structure'&&<div className="entity-strip">{(mode==='compact'?[goal]:es).map(glyph)}</div>}<div className="status"><i/> Sin verificar · fixture</div></>
}
