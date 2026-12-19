export const candidates = [
 ['odd-sum','Aritmética','Suma de impares','∑ (2k−1), k=1…n = n²','Construcción incremental'],
 ['difference','Álgebra','Diferencia de cuadrados','a²−b² = (a−b)(a+b)','Factorización'],
 ['pythagoras','Geometría','Teorema de Pitágoras','a²+b²=c² (triángulo rectángulo)','Descomposición de áreas'],
 ['sqrt-two','Teoría de números','Irracionalidad de √2','√2 ∉ ℚ','Contradicción'],
 ['pascal','Combinatoria','Identidad de Pascal','C(n+1,k+1)=C(n,k)+C(n,k+1)','Partición de casos'],
 ['handshake','Grafos','Lema del apretón de manos','∑ deg(v)=2|E| (grafo finito simple no dirigido)','Doble conteo'],
 ['demorgan','Conjuntos','Ley de De Morgan','(A∪B)ᶜ=Aᶜ∩Bᶜ','Equivalencia lógica'],
 ['identity','Grupos','Unicidad del neutro','e y f neutros bilaterales ⇒ e=f','Identidad'],
 ['limit','Análisis','Unicidad del límite','xₙ→a y xₙ→b ⇒ a=b (en ℝ)','Desigualdad triangular'],
 ['probability','Probabilidad','Probabilidad total','P(A)=∑ P(A∩Bᵢ), partición finita','Aditividad']
] as const
export type CandidateId=typeof candidates[number][0]
export type SourceRef={animation:string;revision:string;lean:string;notes:string}
export type Sources=Partial<Record<CandidateId,SourceRef>>
export const emptySource:SourceRef={animation:'',revision:'',lean:'',notes:''}
export function corpusManifest(sources:Sources){return {schema:'godels-eye/corpus-selection/1',hypothesis:'H1',status:'not-evaluated',cases:candidates.map(([id,area,title,statement,strategy])=>({id,area,title,statement,strategyCandidate:strategy,source:{...emptySource,...sources[id]},formalValidity:'not-verified',alignment:'not-measured'}))}}
export function sourceCount(sources:Sources){return candidates.filter(([id])=>Boolean(sources[id]?.animation.trim()&&sources[id]?.revision.trim())).length}
