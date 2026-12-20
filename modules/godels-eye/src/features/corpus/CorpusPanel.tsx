import {StructuralDistancePanel} from "./StructuralDistancePanel"
import {SequenceAlignmentPanel} from "./SequenceAlignmentPanel"
import {FingerprintPanel} from "./FingerprintPanel"
import {StructuralMiningPanel} from "./StructuralMiningPanel"
import {LearningEvaluationPanel} from "./LearningEvaluationPanel"
import {ReconstructionPanel} from "./ReconstructionPanel"
import {DiscoverPanel} from "./DiscoverPanel"
import {MathematicalInstrumentsPanel} from "./MathematicalInstrumentsPanel"
import {SemanticAnimationPanel} from "./SemanticAnimationPanel"
import {H2GatePanel} from "./H2GatePanel"
import {PrimitiveCoveragePanel} from "./PrimitiveCoveragePanel"
import {PrimitiveCompositionPanel} from "./PrimitiveCompositionPanel"
import {OperationContractPanel} from "./OperationContractPanel"
import {OperationalSemanticsPanel} from "./OperationalSemanticsPanel"
import {PrimitiveCandidatePanel} from "./PrimitiveCandidatePanel"
import {OperationClusteringPanel} from "./OperationClusteringPanel"
import {ObservationComparisonPanel} from "./ObservationComparisonPanel"
import {OperationalSegmentationPanel} from "./OperationalSegmentationPanel"
import {PrimitiveCorpusPanel} from "./PrimitiveCorpusPanel"
import {ValidationGatePanel} from "./ValidationGatePanel"
import {MathExplainerBridgePanel} from "./MathExplainerBridgePanel"
import {PipelinePanel} from "./PipelinePanel"
import {LeanAdapterPanel} from "./LeanAdapterPanel"
import {HypergraphPanel} from "./HypergraphPanel"
import {InferencePanel} from "./InferencePanel"
import {ProofStatePanel} from "./ProofStatePanel"
import {ExpressionPanel} from "./ExpressionPanel"
import {ProofIRPanel} from "./ProofIRPanel"
import {RegistryPanel} from "./RegistryPanel"
import {IdentityPanel} from "./IdentityPanel"
import {EvidencePanel} from "./EvidencePanel"
import {H1Panel} from "./H1Panel"
import {ComparisonPanel} from "./ComparisonPanel"
import {AnnotationPanel} from "./AnnotationPanel"
import {SynchronizedPanel} from "./SynchronizedPanel"
import {CorrespondencePanel} from "./CorrespondencePanel"
import {SegmentationPanel} from "./SegmentationPanel"
import {DependencyPanel} from "./DependencyPanel"
import {TracePanel} from "./TracePanel"
import {BaselinePanel} from "./BaselinePanel"
import {useState} from 'react'
import {candidates,emptySource,corpusManifest,sourceCount} from './corpus'
import type {CandidateId,Sources,SourceRef} from './corpus'
export function CorpusPanel(){
 const [id,setId]=useState<CandidateId>(candidates[0][0]);const [sources,setSources]=useState<Sources>({});const item=candidates.find(c=>c[0]===id)!;const source=sources[id]??emptySource;
 function edit(key:keyof SourceRef,value:string){setSources(old=>({...old,[id]:{...emptySource,...old[id],[key]:value}}))}
 function save(){const url=URL.createObjectURL(new Blob([JSON.stringify(corpusManifest(sources),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='h1-corpus.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <section className="corpus-panel"><label>ETAPA I / H1</label><h2>Corpus experimental</h2><p>10 candidatos provisionales · {sourceCount(sources)} referencias de animación registradas · correspondencia sin medir</p><div className="corpus-grid">{candidates.map(([key,area,title],i)=><button key={key} aria-pressed={id===key} onClick={()=>setId(key)}><small>{String(i+1).padStart(2,'0')} / {area}</small><strong>{title}</strong><small>{sources[key]?.animation.trim()&&sources[key]?.revision.trim()?'Referencia declarada':'Fuente pendiente'}</small></button>)}</div><div className="corpus-detail"><label>{item[1]}</label><h3>{item[2]}</h3><p>{item[3]}</p><p>Etiqueta exploratoria: {item[4]}</p>{([['animation','Ruta o identificador de animación'],['revision','Versión o commit de animación'],['lean','Referencia Lean candidata'],['notes','Notas y criterios de selección']] as const).map(([key,label])=><label key={key}>{label}<input value={source[key]} onChange={e=>edit(key,e.target.value)}/></label>)}<BaselinePanel id={id}/><TracePanel id={id}/><DependencyPanel id={id}/><H1Panel/><EvidencePanel/><IdentityPanel key={id} id={id}/><RegistryPanel/><ProofIRPanel key={id} id={id}/><ExpressionPanel/><ProofStatePanel/><InferencePanel/><HypergraphPanel/><LeanAdapterPanel key={id} id={id}/><MathExplainerBridgePanel/><PipelinePanel/><ValidationGatePanel/><PrimitiveCorpusPanel/><OperationalSegmentationPanel/><ObservationComparisonPanel/><PrimitiveCandidatePanel/><OperationalSemanticsPanel/><OperationContractPanel/><PrimitiveCompositionPanel/><PrimitiveCoveragePanel/><H2GatePanel/><SemanticAnimationPanel/><MathematicalInstrumentsPanel/><DiscoverPanel/><ReconstructionPanel/><LearningEvaluationPanel/><StructuralMiningPanel/><FingerprintPanel/><SequenceAlignmentPanel/><StructuralDistancePanel/><OperationClusteringPanel/><ComparisonPanel/><SegmentationPanel id={id} source={source}/><CorrespondencePanel key={JSON.stringify([id,source.animation,source.revision])} id={id} source={source}/><SynchronizedPanel key={JSON.stringify([id,source.animation,source.revision])} id={id} source={source}/><AnnotationPanel key={JSON.stringify([id,source.animation,source.revision])} id={id} source={source}/><p>Referencias declaradas por el usuario, no comprobadas. No se ha verificado ninguna prueba ni medido H1.</p><button className="outline" onClick={save}>Exportar manifiesto del corpus</button><small>Datos de sesión: exportar antes de salir del laboratorio.</small></div></section>
}
