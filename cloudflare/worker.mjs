import admin from './generated/admin-data.mjs';
import {runtime} from './store.mjs';
import chat from './generated/break-room.mjs';
import confessions from './generated/confessions.mjs';
import leaderboard from './generated/leaderboard.mjs';
import radio from './generated/radio-playlists.mjs';
import social from './generated/social-games.mjs';
import tic from './generated/tic-online.mjs';
import typing from './generated/typing-race.mjs';
const handlers={'admin-data':admin,'break-room':chat,confessions,leaderboard,'radio-playlists':radio,'social-games':social,'tic-online':tic,'typing-race':typing};
export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(!path.startsWith('/.netlify/functions/'))return env.ASSETS.fetch(request);
  const handler=handlers[path.slice('/.netlify/functions/'.length)];
  if(!handler)return Response.json({error:'Not found'},{status:404});
  if(!env.DB)return Response.json({error:'Database setup pending.'},{status:503});
  return runtime.run(env,()=>handler(request));
 }
};
