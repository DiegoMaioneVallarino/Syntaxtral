import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),cwd=resolve(process.argv[2]||'.');
const run=args=>spawnSync('lake',['env','lean',...args],{cwd,encoding:'utf8',timeout:120000,maxBuffer:16*1024*1024,windowsHide:true});
const version=run(['--version']);if(version.status!==0)throw Error('Lean/Lake no disponible');
const toolchain=readFileSync(resolve(cwd,'lean-toolchain'),'utf8'),manifest=readFileSync(resolve(cwd,'lake-manifest.json'),'utf8');
const catalog=JSON.parse(readFileSync(resolve(root,'src/features/corpus/baseline.ts'),'utf8').replace(/^export const baseline = /,'').replace(/ as const\s*$/,''));
const temp=mkdtempSync(resolve(tmpdir(),'ge-deps-'));const results=[];
try{for(const item of catalog){const source=readFileSync(resolve(root,'formal/baseline',item.id+'.lean'),'utf8');if(source!==item.source)throw Error('Fuente distinta del catálogo: '+item.id);
const probe=source+`\nopen Lean Elab Command in\nrun_cmd do\n  let env ← getEnv\n  let some ci := env.find? \`${item.declaration} | throwError "missing declaration"\n  for n in ci.type.getUsedConstants do\n    logInfo m!"GE_TYPE:{n}"\n  if let some v := ci.value? then\n    for n in v.getUsedConstants do\n      logInfo m!"GE_VALUE:{n}"\n  logInfo "GE_DONE"\n`;
const path=resolve(temp,'Probe.lean');writeFileSync(path,probe);const r=run([path]);const diagnostics=[r.stdout,r.stderr,r.error?.message].filter(Boolean).join('\n');const ok=r.status===0&&diagnostics.includes('GE_DONE');const names=tag=>[...new Set([...diagnostics.matchAll(new RegExp('GE_'+tag+':([^\\s]+)','g'))].map(m=>m[1]))].sort();results.push({id:item.id,source,sha256:createHash('sha256').update(source).digest('hex'),status:ok?'extracted':'failed',type:ok?names('TYPE'):[],value:ok?names('VALUE'):[],diagnostics});console.log(item.id,results.at(-1).status);
}}finally{rmSync(temp,{recursive:true,force:true})}
writeFileSync(resolve(root,'dependency-report.json'),JSON.stringify({schema:'godels-eye/dependencies/1',leanVersion:version.stdout.trim(),toolchain,manifest,results},null,2));if(results.some(r=>r.status==='failed'))process.exitCode=1;
