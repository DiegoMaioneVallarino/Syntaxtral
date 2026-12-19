export type Checkpoint={line:number;messages:string[]}
export type TraceResult={id:string;source:string;instrumented:string;exitCode:number|null;states:Checkpoint[];sourceSha256:string;instrumentedSha256:string;diagnostics:unknown[];stderr:string;unparsed:string[];error:string|null}
export type TraceReport={schema:'godels-eye/trace-run/1';leanVersion:string;toolchain:string;manifest:string;results:TraceResult[]}
const obj=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x)
const strings=(x:unknown):x is string[]=>Array.isArray(x)&&x.every(v=>typeof v==='string')
export function parseTrace(raw:string):TraceReport{
 const x:unknown=JSON.parse(raw)
 if(!obj(x)||x.schema!=='godels-eye/trace-run/1'||typeof x.leanVersion!=='string'||typeof x.toolchain!=='string'||typeof x.manifest!=='string'||!Array.isArray(x.results))throw Error('Formato de informe incompatible')
 const ids=new Set<string>()
 for(const r of x.results){if(!obj(r)||typeof r.id!=='string'||ids.has(r.id)||typeof r.source!=='string'||typeof r.instrumented!=='string'||typeof r.sourceSha256!=='string'||typeof r.instrumentedSha256!=='string'||!(r.exitCode===null||Number.isInteger(r.exitCode))||!Array.isArray(r.states)||!Array.isArray(r.diagnostics)||typeof r.stderr!=='string'||!strings(r.unparsed)||!(r.error===null||typeof r.error==='string'))throw Error('Resultado inválido');ids.add(r.id);for(const s of r.states){if(!obj(s)||typeof s.line!=='number'||!Number.isInteger(s.line)||s.line<1||r.instrumented.split('\n')[s.line-1]?.trim()!=='trace_state'||!strings(s.messages))throw Error('Checkpoint inválido')}}
 return x as TraceReport
}
export function matchingTrace(report:TraceReport|null,id:string,source:string){return report?.results.find(r=>r.id===id&&r.source===source)}
