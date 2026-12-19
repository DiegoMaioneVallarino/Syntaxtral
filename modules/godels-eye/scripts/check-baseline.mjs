import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const cwd=resolve(process.argv[2]||'.');
const run=(cmd,args)=>spawnSync(cmd,args,{cwd,encoding:'utf8',timeout:120000,maxBuffer:4*1024*1024,windowsHide:true});
const read=p=>{try{return readFileSync(resolve(cwd,p),'utf8')}catch{return null}};
const version=run('lake',['env','lean','--version']);
const toolchain=read('lean-toolchain'),manifest=read('lake-manifest.json');
if(version.status!==0||!toolchain||!manifest){console.error('Se requiere un proyecto Lake con Mathlib, lean-toolchain y lake-manifest.json.');process.exit(1)}
const results=[];
for(const file of readdirSync(resolve(root,'formal/baseline')).filter(f=>f.endsWith('.lean')).sort()){
 const source=readFileSync(resolve(root,'formal/baseline',file));
 const r=run('lake',['env','lean',resolve(root,'formal/baseline',file)]);
 results.push({id:file.slice(0,-5),sha256:createHash('sha256').update(source).digest('hex'),status:r.status===0?'accepted-by-local-run':'not-accepted',exitCode:r.status,diagnostics:[r.stdout,r.stderr,r.error?.message].filter(Boolean).join('\n')});
 console.log(file,results.at(-1).status);
}
writeFileSync(resolve(root,'baseline-report.json'),JSON.stringify({schema:'godels-eye/baseline-run/1',createdAt:new Date().toISOString(),leanVersion:version.stdout.trim(),toolchain,manifest,results,trust:'local execution; axiom policy and statement correspondence require review'},null,2));
if(results.some(r=>r.exitCode!==0))process.exitCode=1;
