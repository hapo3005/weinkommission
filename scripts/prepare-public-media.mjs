import {mkdir,writeFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const assets=[
 ['Piesport2.jpg','mosel.jpg',1920],
 ['Piesport2.jpg','mosel-small.jpg',960],
 ['Wine grapes Mosel 2018 (1).jpg','grapes.jpg',640],
 ['Wine grapes Mosel 2018 (1).jpg','grower-grapes.jpg',960],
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
 const root='https://upload.wikimedia.org/wikipedia/commons/';
 const suffix=hash[0]+'/'+hash.slice(0,2)+'/'+encoded;
 const urls=[...new Set([width,960,640,480].map(w=>root+'thumb/'+suffix+'/'+w+'px-'+encoded).concat(root+suffix))];
 let prepared=false;
 for(const url of urls){try{
  const response=await fetch(url,{headers:{'User-Agent':'WeinkommissionPornWebsite/1.0 (https://github.com/hapo3005/weinkommission; public site image preparation)'},signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error('HTTP '+response.status);
  const bytes=Buffer.from(await response.arrayBuffer());
  if(bytes.length<5000||bytes.length>3000000||bytes[0]!==255||bytes[1]!==216)throw Error('invalid JPEG');
  await writeFile(path,bytes);console.log('Prepared '+out+' '+bytes.length+' bytes');prepared=true;break;
 }catch(e){console.warn('Media attempt failed: '+out+' — '+e.message);}}
 if(!prepared)console.warn('Optional media unavailable: '+out+'. Solid-color fallback will be rendered.');
}