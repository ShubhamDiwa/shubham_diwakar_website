// Pure race rules, shared by the canvas and local checks.
export const ROAD = {width:360,height:540,lanes:3,carWidth:48,carHeight:82,playerY:424};
export function createRace(){return {lane:1,cars:[],distance:0,passed:0,elapsed:0,spawnIn:.8,over:false,score:0};}
export function steer(race,delta){if(!race.over)race.lane=Math.max(0,Math.min(2,race.lane+delta));}
export function overlaps(a,b){return a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;}
export function stepRace(race,dt,random=Math.random){
 if(race.over)return;
 const speed=Math.min(390,170+race.elapsed*3);
 race.elapsed+=dt;race.distance+=speed*dt;race.spawnIn-=dt;
 for(const car of race.cars){car.y+=speed*dt;}
 const player={left:race.lane*100+56,right:race.lane*100+104,top:ROAD.playerY,bottom:ROAD.playerY+ROAD.carHeight};
 for(const car of race.cars){if(overlaps(player,{left:car.lane*100+58,right:car.lane*100+102,top:car.y+4,bottom:car.y+ROAD.carHeight-4})){race.over=true;break;}}
 race.cars=race.cars.filter(car=>{if(car.y>ROAD.height+20){race.passed++;return false;}return true;});
 if(race.spawnIn<=0&&!race.over){
  const lane=Math.floor(random()*3);race.cars.push({lane,y:-100,color:Math.floor(random()*3)});
  if(race.elapsed>12&&random()<.3){race.cars.push({lane:(lane+1+Math.floor(random()*2))%3,y:-100,color:Math.floor(random()*3)});}
  race.spawnIn=Math.max(1.05,1.7-race.elapsed*.008)+random()*.25;
 }
 race.score=Math.min(100000,Math.floor(race.distance/12)+race.passed*10);
 if(race.score===100000)race.over=true;
}
