import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export function createClub(host){
 const scene=new THREE.Scene();scene.background=new THREE.Color('#07100f');scene.fog=new THREE.Fog('#07100f',12,35);
 const camera=new THREE.PerspectiveCamera(48,1,.1,60);camera.position.set(9,7,12);
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.domElement.setAttribute('aria-label','3D club with animated dancers and a DJ booth');renderer.domElement.style.touchAction='pan-y';host.replaceChildren(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1,0);controls.enableZoom=false;controls.enablePan=false;controls.minPolarAngle=.35;controls.maxPolarAngle=1.5;controls.update();
 scene.add(new THREE.HemisphereLight(0xcaffb0,0x13282e,3));const light=new THREE.DirectionalLight(0xcaff39,3);light.position.set(3,8,3);scene.add(light);
 const mat=color=>new THREE.MeshStandardMaterial({color,roughness:.6});
 function box(w,h,d,color,parent=scene,x=0,y=0,z=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));mesh.position.set(x,y,z);parent.add(mesh);return mesh;}
 box(15,.25,12,'#152722',scene,0,-.2,0);box(15,6,.2,'#102623',scene,0,2.8,-6);box(5,1.4,1.3,'#252f35',scene,0,.7,-4.3);
 for(let i=0;i<2;i++){box(1.2,2.8,1,'#182021',scene,i?4:-4,1.4,-4.5);for(let j=0;j<2;j++){const speaker=new THREE.Mesh(new THREE.CylinderGeometry(.37,.37,.08,24),mat('#56665b'));speaker.rotation.x=Math.PI/2;speaker.position.set(i?4:-4,.8+j*1.2,-3.95);scene.add(speaker);}}
 for(let x=-3;x<=3;x++)for(let z=-2;z<=3;z++)box(.92,.035,.92,(x+z)%2?'#263b50':'#43582a',scene,x,-.04,z);
 const dancers=[];for(let i=0;i<10;i++){const person=new THREE.Group();person.position.set((i%5-2)*1.5,0,Math.floor(i/5)*2-.2);scene.add(person);const color=['#caff39','#8cd4ef','#d19def','#e9c69d'][i%4];box(.5,.8,.3,color,person,0,1.25,0);const head=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),mat('#cfaa8b'));head.position.y=1.94;person.add(head);const arms=[];for(const side of [-1,1]){const pivot=new THREE.Group();pivot.position.set(side*.37,1.58,0);person.add(pivot);box(.16,.65,.16,color,pivot,0,-.27,0);arms.push(pivot);box(.18,.7,.2,'#364351',person,side*.16,.48,0);}dancers.push({person,arms,phase:i*.8});}
 const sign=document.createElement('canvas');sign.width=512;sign.height=100;const ctx=sign.getContext('2d');ctx.fillStyle='#caff39';ctx.font='bold 54px sans-serif';ctx.textAlign='center';ctx.fillText('THE 9–5 CLUB',256,70);const panel=new THREE.Mesh(new THREE.PlaneGeometry(5,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sign),transparent:true}));panel.position.set(0,3.5,-5.8);scene.add(panel);
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('office-reduced'),visible=true,time=0,last=0;
 function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(host);resize();
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(host);
 renderer.setAnimationLoop(now=>{const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(!visible||document.hidden)return;if(!paused&&!document.documentElement.classList.contains('office-reduced')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){time+=dt;for(const {person,arms,phase} of dancers){person.rotation.y=Math.sin(time*1.5+phase)*.3;person.position.y=Math.abs(Math.sin(time*3+phase))*.16;arms[0].rotation.z=Math.sin(time*3+phase)*.7-.5;arms[1].rotation.z=Math.sin(time*3+phase+1)*.7+.5;}}renderer.render(scene,camera);});
 return {get paused(){return paused;},toggle(){paused=!paused;}};
}
