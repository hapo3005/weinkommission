import {mkdir,writeFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const assets=[
 ['Piesport2.jpg','mosel.jpg',1920],
 ['Piesport2.jpg','mosel-small.jpg',960],
 ['Wine grapes Mosel 2018 (1).jpg','grapes.jpg',640],
 ['Stainless steel vinification tanks.jpg','cellar.jpg',640],
 ['Beige wavy slate seamless stone surface texture.jpg','slate.jpg',640]
];
await mkdir('public/media',{recursive:true});
for(const [file,out,width] of assets){
 const path='public/media/'+out;
 try{if((await stat(path)).size>5000)continue;}catch{}
 const name=file.replaceAll(' ','_');
 const hash=createHash('md5').update(name).digest('hex');
 const encoded=encodeURIComponent(name);
 const url='https://upload.wikimedia.org/wikipedia/commons/thumb/'+hash[0]+'/'+hash.slice(0,2)+'/'+encoded+'/'+width+'px-'+encoded;
 try{
  const response=await fetch(url,{headers:{'User-Agent':'WeinkommissionPornWebsite/1.0 (https://github.com/hapo3005/weinkommission; public site image preparation)'},signal:AbortSignal.timeout(12000)});
  if(!response.ok)throw Error('HTTP '+response.status);
  const bytes=Buffer.from(await response.arrayBuffer());
  if(bytes.length<5000||bytes.length>3000000||bytes[0]!==255||bytes[1]!==216)throw Error('invalid JPEG');
  await writeFile(path,bytes);console.log('Prepared '+out+' '+bytes.length+' bytes');
 }catch(e){console.warn('Optional media unavailable: '+out+' — '+e.message+'. Solid-color fallback will be rendered.');}
}