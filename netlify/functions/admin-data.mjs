import {createHash,timingSafeEqual,randomUUID} from 'node:crypto';
import {getStore} from '@netlify/blobs';
import {games} from './leaderboard.mjs';
const digest=value=>createHash('sha256').update(value).digest();
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export function adminData(openStore,secret=()=>process.env.BREAK_ROOM_MOD_KEY){return async request=>{
 if(request.method!=='POST')return json({error:'Use POST.'},405);
 if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Invalid origin.'},403);
 const raw=await request.text();if(raw.length>3000)return json({error:'Request too large.'},413);
 let body;try{body=JSON.parse(raw);}catch{return json({error:'Invalid request.'},400);}
 if(!body||typeof body!=='object'||Array.isArray(body))return json({error:'Invalid request.'},400);
 const configured=secret();if(!configured)return json({error:'Owner controls are not configured. Add BREAK_ROOM_MOD_KEY as a runtime secret.'},503);
 if(typeof body.key!=='string'||body.key.length>256||!timingSafeEqual(digest(body.key),digest(configured)))return json({error:'Invalid owner key.'},403);
 const {target,action,game,etag,id}=body;
 if(!['chat','confessions','leaderboard'].includes(target)||!['list','remove','clear'].includes(action))return json({error:'Choose a valid action.'},400);
 if(target==='leaderboard'&&!games.includes(game))return json({error:'Choose a game.'},400);
 const name={chat:'break-room',confessions:'office-confessions',leaderboard:'office-leaderboard'}[target],key=target==='chat'?'room':target==='confessions'?'board':game;
 try{
 const store=openStore(name);const saved=await store.getWithMetadata(key,{type:'json'});
 const data=saved?.data??(target==='chat'?{members:{},messages:[],muted:{}}:[]);
 const rows=target==='chat'?data.messages??[]:data;
 const visible=target==='chat'?rows.filter(row=>Date.now()-row.at<3600000):target==='confessions'?rows.filter(row=>!row.removed):rows;
 if(action==='list')return json({etag:saved?.etag??null,rows:visible.map((row,index)=>({id:target==='leaderboard'?String(index):row.id,name:row.nickname||row.name||'Anonymous',text:row.text||'',role:row.role||'',score:row.score,at:row.at}))});
 if(!saved)return json({ok:true,removed:0});
 if(typeof etag!=='string'||etag!==saved.etag)return json({error:'Data changed. Refresh the list before removing anything.'},409);
 if(action==='remove'&&typeof id!=='string')return json({error:'Choose an item.'},400);
 let removed=0;
 function remove(row,index){const match=action==='clear'||(target==='leaderboard'?String(index)===id:row.id===id);if(match)removed++;return !match;}
 let updated;
 if(target==='chat')updated={...data,messages:rows.filter(remove)};
 else if(target==='confessions')updated=rows.map((row,index)=>remove(row,index)?row:{...row,removed:true});
 else updated=rows.filter(remove);
 if(!removed)return json({error:'Item no longer exists.'},404);
 // Keep a recoverable snapshot before changing public data. No hard deletes.
 const backup=await store.setJSON('admin-backup-'+randomUUID(),{at:Date.now(),key,data});
 if(!backup.modified)return json({error:'Could not save recovery snapshot.'},503);
 const result=await store.setJSON(key,updated,{onlyIfMatch:saved.etag});
 if(!result.modified)return json({error:'Data changed. Refresh and try again.'},409);
 return json({ok:true,removed});
 }catch{return json({error:'Owner data controls temporarily unavailable.'},503);}
};}
export default adminData(name=>getStore({name,consistency:'strong'}));
