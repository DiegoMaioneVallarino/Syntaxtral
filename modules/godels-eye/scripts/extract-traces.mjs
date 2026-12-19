import {readFileSync,writeFileSync,readdirSync,mkdtempSync,rmSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),cwd=resolve(process.argv[2]||'.');
const run=args=>spawnSync('lake',['env','lean',...args],{cwd,encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024,windowsHide:true});
const version=run(['--version']);
if(version.status!==0){console.error('Lean/Lake no disponible:',version.error?.message||version.stderr);process.exit(1)}
const toolchain=readFileSync(join(cwd,'lean-toolchain'),'utf8'),manifest=readFileSync(join(cwd,'lake-manifest.json'),'utf8');
const hash=s=>createHash('sha256').update(s).digest('hex');
const temp=mkdtempSync(join(tmpdir(),'ge-trace-'));const results=[];
try{
 for(const file of readdirSync(join(root,'formal/baseline')).filter(f=>f.endsWith('.lean')).sort()){
  const id=file.slice(0,-5),source=readFileSync(join(root,'formal/baseline',file),'utf8');
  const instrumented=source.replace(/:= by([^\n]*)/,(_,tail)=>':= by\n  trace_state'+(tail.trim()?'\n  '+tail.trim():'' )).replace(/^(  )(simp|apply Finset\.sum_congr rfl|intro x hx|rw \[← Finset\.mul_sum.*)$/gm,(line)=>id==='demorgan'||id==='probability'?'  trace_state\n'+line:line);
  const checkpoints=instrumented.split('\n').flatMap((line,i)=>line.trim()==='trace_state'?[i+1]:[]);
  const path=join(temp,file);writeFileSync(path,instrumented);
  const r=run(['--json',path]);const messages=[];const unparsed=[];
  for(const line of (r.stdout||'').split(/\r?\n/).filter(Boolean)){try{messages.push(JSON.parse(line))}catch{unparsed.push(line)}}
  const states=checkpoints.map(line=>({line,messages:messages.filter(m=>m?.pos?.line===line&&m.severity==='information'&&typeof m.data==='string').map(m=>m.data)}));
  results.push({id,source,sourceSha256:hash(source),instrumented,instrumentedSha256:hash(instrumented),exitCode:r.status,states,diagnostics:messages,unparsed,stderr:r.stderr||'',error:r.error?.message||null});
  console.log(id,r.status,states.filter(s=>s.messages.length).length+'/'+states.length);
 }
 writeFileSync(join(root,'trace-report.json'),JSON.stringify({schema:'godels-eye/trace-run/1',createdAt:new Date().toISOString(),leanVersion:version.stdout.trim(),toolchain,manifest,results},null,2));
 if(results.some(r=>r.exitCode!==0))process.exitCode=1;
}finally{rmSync(temp,{recursive:true,force:true})}
