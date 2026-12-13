import {ROAD,createRace,steer,stepRace,raceDifficulty} from './traffic-racer-engine.mjs';
const root=document.getElementById('traffic-racer'), canvas=document.getElementById('racerBoard'), ctx=canvas.getContext('2d');
const start=document.getElementById('racerStart'),pause=document.getElementById('racerPause'),status=document.getElementById('racerStatus'),score=document.getElementById('racerScore');
let race=createRace(),running=false,paused=false,last=0,frame,submitted=false;
function drawCar(lane,y,color){const x=lane*100+56;ctx.fillStyle='#080b0c';ctx.fillRect(x-4,y+12,56,18);ctx.fillRect(x-4,y+54,56,18);ctx.fillStyle=color;ctx.fillRect(x,y,48,82);ctx.fillStyle='#a6dcdf';ctx.fillRect(x+6,y+17,36,18);ctx.fillStyle='#192d32';ctx.fillRect(x+6,y+52,36,16);ctx.fillStyle='#fff3ab';ctx.fillRect(x+3,y+3,10,5);ctx.fillRect(x+35,y+3,10,5);}
function draw(){
 ctx.fillStyle='#13251c';ctx.fillRect(0,0,360,540);ctx.fillStyle='#252c31';ctx.fillRect(30,0,300,540);
 ctx.fillStyle='#b7c7b1';ctx.fillRect(27,0,3,540);ctx.fillRect(330,0,3,540);
 ctx.fillStyle='#d4ddc2';for(const x of [130,230])for(let y=-60;y<540;y+=90)ctx.fillRect(x-2,y+race.distance%90,4,42);
 for(const car of race.cars)drawCar(car.lane,car.y,['#ef7b5b','#86a3ed','#e8bd65'][car.color]);
 drawCar(race.lane,ROAD.playerY,'#caff39');
 if(!running||paused){ctx.fillStyle='#05100bbd';ctx.fillRect(30,190,300,122);ctx.textAlign='center';ctx.fillStyle='#eaf2df';ctx.font='bold 24px system-ui';ctx.fillText(paused?'PAUSED':race.over?'RACE OVER':'TRAFFIC RACER',180,235);ctx.font='13px system-ui';ctx.fillText(race.over?'Score '+race.score:'Swipe or use arrow keys',180,270);}
 score.textContent='Score '+race.score+' · '+Math.round(raceDifficulty(race.elapsed).speed/2)+' km/h · Level '+raceDifficulty(race.elapsed).level;
}
function showMobileRoad(){if(matchMedia('(max-width:760px)').matches)canvas.scrollIntoView({block:'center',behavior:'auto'});}
function finish(){running=false;pause.disabled=true;start.disabled=false;start.textContent='Race again';status.textContent='Race finished. Score '+race.score+' · Check the leaderboard for your personal best.';if(!submitted){submitted=true;window.dispatchEvent(new CustomEvent('office-result',{detail:{game:'Traffic Racer',score:race.score}}));}draw();}
function loop(time){if(!running||paused)return;const elapsed=last?Math.min((time-last)/1000,.1):0;last=time;let remaining=elapsed;while(remaining>0&&!race.over){const dt=Math.min(remaining,1/120);stepRace(race,dt);remaining-=dt;}if(race.over){finish();return;}draw();frame=requestAnimationFrame(loop);}
start.onclick=()=>{cancelAnimationFrame(frame);race=createRace();running=true;paused=false;submitted=false;last=0;start.disabled=true;pause.disabled=false;pause.textContent='Pause';status.textContent='Race on! Dodge traffic. Every passed car earns bonus points.';canvas.focus({preventScroll:true});showMobileRoad();draw();frame=requestAnimationFrame(loop);};
function setPaused(value){if(!running)return;paused=value;pause.textContent=paused?'Resume':'Pause';cancelAnimationFrame(frame);if(paused){status.textContent='Paused. Resume when you’re ready.';draw();}else{last=0;showMobileRoad();status.textContent='Race on! Dodge traffic.';frame=requestAnimationFrame(loop);}}
pause.onclick=()=>setPaused(!paused);
root.addEventListener('keydown',event=>{if(event.target.matches('input,textarea,select')||event.ctrlKey||event.metaKey||event.altKey)return;if(['ArrowLeft','ArrowRight','a','d','A','D'].includes(event.key)&&running&&!paused){event.preventDefault();steer(race,['ArrowLeft','a','A'].includes(event.key)?-1:1);draw();}});
root.querySelectorAll('[data-racer]').forEach(button=>button.onclick=()=>{if(running&&!paused){steer(race,Number(button.dataset.racer));draw();}});
let swipe;
canvas.addEventListener('pointerdown',event=>{if(event.isPrimary)swipe={x:event.clientX,y:event.clientY};});
canvas.addEventListener('pointerup',event=>{if(!swipe)return;const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;swipe=null;if(running&&!paused&&Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)){steer(race,dx>0?1:-1);draw();}});
canvas.addEventListener('pointercancel',()=>swipe=null);
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPaused(true);});
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)setPaused(true);},{threshold:0}).observe(root);
document.getElementById('racerLeaderboard').onclick=()=>{const select=document.getElementById('leaderboardGame');select.value='Traffic Racer';select.dispatchEvent(new Event('change'));location.hash='game-leaderboard';};
draw();
