import {mkdir,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const sources=JSON.parse(await readFile(new URL('../docs/design-skill-sources.json',import.meta.url),'utf8'));
await mkdir('.design-skills',{recursive:true});
for(const s of sources){
 const dest='.design-skills/'+s.repo.split('/').pop();
 if(!/^[a-zA-Z0-9._/-]+$/.test(s.repo)||!/^[a-f0-9]{40}$/.test(s.ref))throw Error('Invalid pinned source');
 await mkdir(dest,{recursive:true});
 function git(...args){const result=spawnSync('git',['-C',dest,...args],{stdio:'inherit'});if(result.status!==0)throw Error('git '+args[0]+' failed: '+s.name);}
 git('init','--quiet');
 git('fetch','--depth=1','https://github.com/'+s.repo+'.git',s.ref);
 git('checkout','--detach','FETCH_HEAD');
 console.log(s.name+' downloaded at '+s.ref+'; no upstream code executed.');
}
