const scene=document.getElementById('radioDance'),audio=document.getElementById('radioAudio');
scene.classList.add('radio-studio');
scene.innerHTML=`<div class="studio-top"><span>CM / SOUND SYSTEM</span><span class="studio-lamp" id="studioLamp">OFF AIR</span></div><div class="studio-face" aria-hidden="true"><div class="studio-speaker"><i></i></div><div class="studio-tuner"><span>INTERNET RADIO</span><div class="tuning-scale"><i></i></div><div class="studio-bars">${Array.from({length:18},(_,i)=>`<i style="--bar:${i};--height:${18+(i*17)%50}px"></i>`).join('')}</div></div><div class="studio-speaker"><i></i></div></div><div class="studio-bottom"><span id="studioSource">YOUR OFFICE. YOUR SOUND.</span><span id="danceStatus" role="status">Press play to tune in</span></div>`;
const status=document.getElementById('danceStatus'),lamp=document.getElementById('studioLamp'),source=document.getElementById('studioSource');let onlinePlaying=false,buffering=false;
function update(){const playing=onlinePlaying||(!audio.paused&&!audio.ended&&!audio.error&&!buffering);scene.classList.toggle('is-playing',playing);lamp.textContent=playing?'ON AIR':'OFF AIR';status.textContent=playing?'Less meetings. More music.':buffering?'Tuning in…':'Press play to tune in';}
for(const event of ['play','pause','ended','emptied','error'])audio.addEventListener(event,update);
audio.addEventListener('waiting',()=>{buffering=true;update();});audio.addEventListener('playing',()=>{buffering=false;update();});audio.addEventListener('emptied',()=>{buffering=false;update();});
const stations=[
 {title:'MixiFy Hindi Hits',author:'MixiFy · Hindi Hits',source:'https://server.mixify.in/listen/new_hits/radio.mp3',live:true,group:'Hindi & Bollywood'},
 {title:'MixiFy 90s Hits',author:'MixiFy · 90s Bollywood',source:'https://server.mixify.in/listen/listen/radio.mp3',live:true,group:'Hindi & Bollywood'},
 {title:'MixiFy Evergreen',author:'MixiFy · Evergreen Hindi',source:'https://server.mixify.in/listen/evergreen/radio.mp3',live:true,group:'Hindi & Bollywood'},
 {title:'Mirchi Hindi',author:'Directory-listed Mirchi Hindi feed',source:'https://eu8.fastcast4u.com/proxy/clyedupq/stream',live:true,group:'Other FM feeds'},
 {title:'BIG FM',author:'Directory-listed BIG FM feed',source:'https://stream-14.zeno.fm/r2gn1pgm4qruv',live:true,group:'Other FM feeds'},
 {title:'Bollywood Classics',author:'Radio Retro Bollywood',source:'https://stream.zeno.fm/g372rxef798uv',live:true,group:'Hindi & Bollywood'},
 {title:'Main Mix',author:'Radio Paradise',source:'https://stream.radioparadise.com/mp3-128',live:true,group:'International'},
 {title:'Mellow Mix',author:'Radio Paradise',source:'https://stream.radioparadise.com/mellow-128',live:true,group:'International'},
 {title:'Rock Mix',author:'Radio Paradise',source:'https://stream.radioparadise.com/rock-128',live:true,group:'International'}
];
const stationRoot=document.getElementById('radioLiveStations');stationRoot.innerHTML='<div class="live-station-heading"><strong>LIVE RADIO</strong><span>Hindi, Bollywood & international</span></div>';
for(const category of ['Hindi & Bollywood','Other FM feeds','International']){const group=document.createElement('div');group.className='live-station-picks';group.setAttribute('role','group');group.setAttribute('aria-label',category+' stations');const heading=document.createElement('p');heading.className='live-station-category';heading.textContent=category;stationRoot.append(heading,group);stations.forEach((station,index)=>{if(station.group!==category)return;const button=document.createElement('button');button.type='button';button.className='btn';button.textContent=station.title;button.setAttribute('aria-pressed','false');button.onclick=()=>{const selectedGroup=stations.filter(item=>item.group===station.group);window.loadPlaylist(selectedGroup,'Live radio',false);window.selectRadio(selectedGroup.findIndex(item=>item.source===station.source));};group.append(button);});}
const note=document.createElement('p');note.className='live-station-note';note.textContent='Hindi / Bollywood first. Previous / Next stays in your chosen group. Other FM feeds are directory-listed and may include regional-language programmes. Live broadcasts cannot be skipped or rewound.';stationRoot.append(note);
const picks=stationRoot;
document.addEventListener('radio:track-change',event=>{source.textContent=event.detail.live?event.detail.title.toUpperCase()+' / LIVE RADIO':'YOUR OFFICE. YOUR SOUND.';picks.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(event.detail.live&&event.detail.title===button.textContent)));});
document.addEventListener('radio:online-play',()=>{source.textContent='YOUTUBE / YOUR PLAYLIST';picks.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed','false'));});
document.addEventListener('radio:online-stop',()=>{onlinePlaying=false;update();});
window.addEventListener('message',event=>{const iframe=document.querySelector('#radioEmbedPlayer iframe');if(!iframe||event.source!==iframe.contentWindow||!['https://www.youtube.com','https://www.youtube-nocookie.com'].includes(event.origin))return;let data=event.data;try{if(typeof data==='string')data=JSON.parse(data);}catch{return;}const state=data?.event==='onStateChange'?data.info:data?.info?.playerState;if(typeof state==='number'){onlinePlaying=state===1;update();}});
const playerHost=document.getElementById('radioEmbedPlayer');new MutationObserver(()=>{const iframe=playerHost.querySelector('iframe');onlinePlaying=false;update();if(iframe)iframe.onload=()=>{iframe.contentWindow.postMessage(JSON.stringify({event:'listening',id:'office-studio'}),'https://www.youtube.com');iframe.contentWindow.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange']}),'https://www.youtube.com');};}).observe(playerHost,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});update();

// Avoid a second player covering the main radio controls while they are visible.
const mini=document.querySelector('.player');
const mainTargets=[document.querySelector('.radio-controls'),document.getElementById('radioEmbedPlayer')];
const visibleTargets=new Set();
const miniObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)visibleTargets.add(entry.target);else visibleTargets.delete(entry.target);}mini.classList.toggle('main-player-visible',visibleTargets.size>0);},{rootMargin:'-120px 0px 0px 0px',threshold:0});
mainTargets.filter(Boolean).forEach(target=>miniObserver.observe(target));
