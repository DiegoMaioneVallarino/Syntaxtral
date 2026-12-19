import {spawn} from 'node:child_process';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
const [image,input,output]=process.argv.slice(2);
if(!image||!/^[-\w./:]+@sha256:[a-f0-9]{64}$/.test(image)||!input||!output)throw Error('Uso: node scripts/isolated-lean.mjs imagen@sha256:... candidato.lean informe.json');
const source=await readFile(input,'utf8');if(!source.trim()||Buffer.byteLength(source)>200000)throw Error('Fuente inválida');
const name='ge-lean-'+randomUUID();const dir=await mkdtemp(join(tmpdir(),'ge-lean-'));
try{
 await writeFile(join(dir,'Candidate.lean'),source,{mode:0o644});
 const args=['run','--rm','--name',name,'--pull=never','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--user=65534:65534','--memory=1024m','--memory-swap=1024m','--cpus=1','--pids-limit=64','--tmpfs=/tmp:rw,noexec,nosuid,nodev,size=64m','--mount',`type=bind,source=${dir},target=/candidate,readonly`,'--entrypoint','lean',image,'/candidate/Candidate.lean'];
 // The temporary directory must be traversable by the unprivileged container user.
 await (await import('node:fs/promises')).chmod(dir,0o755);
 const result=await new Promise(resolve=>{let log='',reason=null;const child=spawn('docker',args,{stdio:['ignore','pipe','pipe']});const stop=r=>{if(reason)return;reason=r;spawn('docker',['rm','-f',name],{stdio:'ignore'}).on('error',()=>{});child.kill();};const timer=setTimeout(()=>stop('timeout'),30000);const append=b=>{log+=b.toString();if(log.length>64000){log=log.slice(0,64000);stop('output-limit')}};child.stdout.on('data',append);child.stderr.on('data',append);child.on('error',e=>{reason='runner-error';log=String(e)});child.on('close',code=>{clearTimeout(timer);resolve({exitCode:code,reason,log})})});
 await writeFile(output,JSON.stringify({schema:'godels-eye/isolated-lean/1',image,source,sha256:createHash('sha256').update(source).digest('hex'),...result,formalValidity:'not-verified'},null,2));
}finally{await rm(dir,{recursive:true,force:true})}
