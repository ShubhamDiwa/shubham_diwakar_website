import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','owner.html','404.html','assets','portfolio'])await cp(file,'dist/'+file,{recursive:true});
await mkdir('cloudflare/generated',{recursive:true});
for(const name of await readdir('netlify/functions')){
 let source=await readFile('netlify/functions/'+name,'utf8');
 source=source.replaceAll("from '@netlify/blobs'","from '../store.mjs'").replaceAll("'../../assets/","'../../dist/assets/");
 if(source.includes('process.env.')){
  source="import { runtime } from '../store.mjs';\n"+source.replaceAll('process.env.','runtime.getStore().');
 }
 await writeFile('cloudflare/generated/'+name,source);
}
console.log('Cloudflare static assets and handlers prepared.');
