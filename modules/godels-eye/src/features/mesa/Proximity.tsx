import {entities} from '../../design/grammar'
import {correspondences} from './proximity'
import type {Pair} from './proximity'
export function Proximity({pair,onCompare}:{pair:Pair;onCompare:()=>void}){
 const matches=correspondences(entities[pair.a]??[],entities[pair.b]??[])
 return <div className="proximity-panel"><label>ACERCAR · {pair.a} ↔ {pair.b}</label><div className="proximity-meter"><i style={{width:`${pair.strength*100}%`}}/></div>{matches.length?matches.map(({a,b})=><div key={a.id+b.id} className="proximity-match"><span>{a.text}</span><span>↔</span><span>{b.text}</span></div>):<p>Sin correspondencias de referencia detectadas.</p>}<small>Coincidencias textuales tipadas · no equivalencia formal</small><button className="outline" onClick={onCompare}>Alinear fichas</button></div>
}
