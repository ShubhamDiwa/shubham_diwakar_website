export const SIZE={width:360,height:500};
export function makeBricks(level){return Array.from({length:30},(_,i)=>({x:22+(i%6)*53,y:50+Math.floor(i/6)*25,w:46,h:17,alive:true,color:Math.floor(i/6)}));}
export function createBreaker(){return {paddle:138,paddleWidth:84,x:180,y:447,vx:90,vy:-230,level:1,lives:3,score:0,bricks:makeBricks(1),launched:false,over:false};}
export function movePaddle(s,x){s.paddle=Math.max(0,Math.min(360-s.paddleWidth,x-s.paddleWidth/2));if(!s.launched){s.x=s.paddle+s.paddleWidth/2;}}
export function launch(s){if(!s.over)s.launched=true;}
export function stepBreaker(s,dt){
 if(s.over||!s.launched)return;
 const oldX=s.x,oldY=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;
 if(s.x<7){s.x=7;s.vx=Math.abs(s.vx);}if(s.x>353){s.x=353;s.vx=-Math.abs(s.vx);}if(s.y<7){s.y=7;s.vy=Math.abs(s.vy);}
 if(s.vy>0&&oldY<=453&&s.y>=453&&s.x+7>=s.paddle&&s.x-7<=s.paddle+s.paddleWidth){s.y=452;const hit=Math.max(-1,Math.min(1,(s.x-(s.paddle+s.paddleWidth/2))/(s.paddleWidth/2)));const speed=Math.min(420,245+s.level*22);s.vx=hit*speed*.8;s.vy=-Math.sqrt(speed*speed-s.vx*s.vx);}
 for(const b of s.bricks){if(b.alive&&s.x+7>b.x&&s.x-7<b.x+b.w&&s.y+7>b.y&&s.y-7<b.y+b.h){b.alive=false;s.score+=10;if(oldY+7<=b.y){s.y=b.y-7;s.vy=-Math.abs(s.vy);}else if(oldY-7>=b.y+b.h){s.y=b.y+b.h+7;s.vy=Math.abs(s.vy);}else if(oldX<b.x){s.x=b.x-7;s.vx=-Math.abs(s.vx);}else{s.x=b.x+b.w+7;s.vx=Math.abs(s.vx);}break;}}
 if(s.y>512){s.lives--;s.launched=false;s.x=s.paddle+s.paddleWidth/2;s.y=447;s.vx=90;s.vy=-(230+s.level*15);if(!s.lives)s.over=true;}
 if(s.bricks.every(b=>!b.alive)){s.score+=100;s.level++;s.bricks=makeBricks(s.level);s.paddleWidth=Math.max(56,84-s.level*3);s.launched=false;s.y=447;s.x=s.paddle+s.paddleWidth/2;s.vx=90;s.vy=-Math.min(380,230+s.level*15);}
 if(s.score>=100000){s.score=100000;s.over=true;}
}
