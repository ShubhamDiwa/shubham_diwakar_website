import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const host=document.getElementById('interactiveDesk');
host.innerHTML=`<div class="office3d-stage"><canvas aria-label="360 degree office. Drag to look around. Use the buttons below to enter your desk." tabindex="0"></canvas><div class="office3d-heading"><span>YOUR WORKSPACE / LIVE</span><h1>Welcome to your office.</h1><p id="office3dStatus" role="status">Preparing your workspace…</p></div><div class="office3d-controls"><button class="btn" id="office3dReplay">Replay entrance</button><button class="btn" id="office3dSeat">Sit at my desk</button><button class="btn" id="office3dOrbit">Explore 360°</button></div><div class="office3d-apps" hidden><a href="#office-tools"><b>01 / PLAN YOUR DAY</b>My Desk ↗</a><a href="#study-mode"><b>02 / FOCUS</b>Study Mode ↗</a><a href="#radio"><b>03 / TUNE IN</b>Corporate Radio ↗</a><a href="#break-room"><b>04 / CONNECT</b>Chat Room ↗</a><a href="#games"><b>05 / TAKE A BREAK</b>Office Games ↗</a></div></div>`;
const canvas=host.querySelector('canvas'), status=document.getElementById('office3dStatus'), apps=host.querySelector('.office3d-apps');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
try {
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene();scene.background=new THREE.Color('#101b20');scene.fog=new THREE.Fog('#101b20',15,40);
const camera=new THREE.PerspectiveCamera(55,1,.1,100);camera.position.set(0,1.7,10);
const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=1.3;controls.maxDistance=14;controls.maxPolarAngle=Math.PI*.48;controls.target.set(0,1.2,0);controls.enabled=false;
scene.add(new THREE.HemisphereLight('#cfecff','#252d21',2));
const sun=new THREE.DirectionalLight('#fff0cf',3);sun.position.set(-5,9,3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-12;sun.shadow.camera.right=12;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-12;scene.add(sun);
const green=new THREE.PointLight('#caff39',8,6);green.position.set(0,2,-1.8);scene.add(green);
function box(w,h,d,x,y,z,color,rough=.7){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:rough,metalness:rough<.5?.5:.05}));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh;}
function cyl(r,h,x,y,z,color){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),new THREE.MeshStandardMaterial({color}));mesh.position.set(x,y,z);mesh.castShadow=true;scene.add(mesh);return mesh;}
box(17,.15,22,0,-.1,0,'#48524c');
for(let x=-8;x<=8;x+=1)box(.018,.01,22,x,0,0,'#697168');
box(17,5,.2,0,2.5,-8,'#1d302d');box(.2,5,22,-8.5,2.5,0,'#243b39');box(.2,5,22,8.5,2.5,0,'#243b39');
// Glazed wall, city skyline and window mullions.
box(13,3.6,.1,0,2.8,-7.84,'#466c75',.25);
for(let x=-7;x<=7;x+=1.1){const height=1.4+Math.abs(Math.sin(x*8))*2.4;box(.8,height,.8,x,height/2,-8.5,'#162e3b');for(let y=.5;y<height;y+=.45)box(.4,.08,.02,x,y,-8.05,'#aac6a8');}
for(let x=-6;x<=6;x+=3)box(.07,4,.15,x,2.8,-7.7,'#101e23');box(13,.08,.15,0,2.5,-7.7,'#101e23');
// Desks and furniture are true 3D meshes, visible from every side.
function desk(x,z){box(3.6,.12,1.65,x,1.12,z,'#8b785b',.45);for(const dx of [-1.5,1.5])for(const dz of [-.6,.6])box(.09,1.1,.09,x+dx,.55,z+dz,'#202b29');box(1.1,.72,.09,x,1.7,z-.35,'#17221f',.3);box(.08,.27,.08,x,1.28,z-.35,'#57635d');box(.5,.035,.27,x,1.16,z-.3,'#263832');box(.8,.035,.28,x,1.2,z+.35,'#26312b');for(let k=0;k<10;k++)box(.035,.01,.19,x-.33+k*.07,1.223,z+.35,'#687564');}
desk(0,-2);desk(-5,-4.8);desk(5,-4.8);
function chair(x,z){box(.85,.12,.8,x,.65,z,'#202b2c');box(.85,.95,.14,x,1.1,z+.35,'#273d3a');cyl(.05,.55,x,.32,z,'#6e7a74');for(const angle of [0,Math.PI/2,Math.PI/4,-Math.PI/4]){const leg=box(.95,.06,.06,x,.12,z,'#26352f');leg.rotation.y=angle;}}
chair(0,-.35);chair(-5,-3.2);chair(5,-3.2);
// Screen with a live role and clock texture.
const screenCanvas=document.createElement('canvas');screenCanvas.width=768;screenCanvas.height=450;const ctx=screenCanvas.getContext('2d');const texture=new THREE.CanvasTexture(screenCanvas);const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.02,.63),new THREE.MeshBasicMaterial({map:texture}));screen.position.set(0,1.7,-1.948);scene.add(screen);
function drawScreen(){ctx.fillStyle='#0d1e18';ctx.fillRect(0,0,768,450);ctx.fillStyle='#caff39';ctx.font='bold 36px monospace';ctx.fillText('CORPORATE MAZDOOR',40,70);ctx.fillStyle='#c9d7ce';ctx.font='26px monospace';ctx.fillText(document.getElementById('introTeam').value,40,145);ctx.fillText(new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST',40,205);ctx.fillStyle='#caff39';ctx.font='23px monospace';ctx.fillText('> YOUR WORKSPACE IS READY_',40,330);texture.needsUpdate=true;}
drawScreen();setInterval(drawScreen,30000);
// Desk props, coffee and plants.
cyl(.12,.2,1.25,1.28,-1.6,'#d7ded0');cyl(.09,.009,1.25,1.385,-1.6,'#382619');box(.18,.025,.35,-1.2,1.21,-1.7,'#101b1e');box(.14,.005,.28,-1.2,1.226,-1.7,'#a7d945');
for(const x of [-7,7]){cyl(.32,.6,x,.3,-6,'#a08a68');for(let i=0;i<8;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.25,8,8),new THREE.MeshStandardMaterial({color:i%2?'#638653':'#3c6649'}));leaf.scale.set(.6,2.5,.7);leaf.position.set(x+Math.sin(i)*.25,1+i*.08,-6+Math.cos(i)*.25);leaf.rotation.z=Math.sin(i)*.6;scene.add(leaf);}}
// Ceiling light strips.
for(const x of [-4,0,4]){const light=box(2,.04,.2,x,4.7,-2,'#f5f3df');light.material.emissive.set('#f5f3df');light.material.emissiveIntensity=2;}
let travel, seated=false;
function journey(replay=false){document.getElementById('office3dSeat').hidden=false;document.getElementById('office3dReplay').hidden=true;apps.hidden=true;seated=false;controls.enabled=false;const start=replay?new THREE.Vector3(0,1.7,9):camera.position.clone();camera.position.copy(start);travel={start,time:performance.now(),duration:reduced.matches?0:6500};status.textContent='Entering the office… walking to your desk.';}
function sit(){travel=null;seated=true;camera.position.set(0,1.6,-.55);controls.target.set(0,1.65,-2.3);controls.update();controls.enabled=true;controls.minDistance=.6;apps.hidden=false;document.getElementById('office3dSeat').hidden=true;document.getElementById('office3dReplay').hidden=false;status.textContent='Pick a mode below · Drag to look around.';}
window.addEventListener('office-punch-in',()=>{drawScreen();journey(true);});
document.getElementById('office3dReplay').onclick=()=>journey(true);document.getElementById('office3dSeat').onclick=sit;
document.getElementById('office3dOrbit').onclick=()=>{travel=null;document.getElementById('office3dSeat').hidden=false;document.getElementById('office3dReplay').hidden=true;camera.position.set(6,4,5);controls.target.set(0,1,-2);controls.enabled=true;controls.minDistance=1.3;controls.update();apps.hidden=false;status.textContent='360° office view · Drag to orbit. Scroll or pinch to zoom. Sit at my desk to return.';};
new ResizeObserver(()=>{const rect=canvas.parentElement.getBoundingClientRect();renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();}).observe(canvas.parentElement);
let visible=true;new IntersectionObserver(([entry])=>visible=entry.isIntersecting,{rootMargin:'100px'}).observe(host);
renderer.setAnimationLoop(now=>{if(!visible||document.hidden)return;if(travel){const t=Math.min(1,(now-travel.time)/Math.max(1,travel.duration));const smooth=t*t*(3-2*t);camera.position.lerpVectors(travel.start,new THREE.Vector3(0,1.6,-.55),smooth);if(!reduced.matches)camera.position.y+=Math.sin(t*Math.PI*20)*.018*(1-t);camera.lookAt(0,1.65,-2.3);if(t===1)sit();}else controls.update();renderer.render(scene,camera);});
status.textContent='Punch in to begin your office entrance.';
} catch(error){status.textContent='3D is unavailable on this device. Your workspace shortcuts are ready below.';apps.hidden=false;host.querySelector('.office3d-controls').hidden=true;canvas.hidden=true;}

