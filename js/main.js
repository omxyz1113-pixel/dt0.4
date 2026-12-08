let state='title',vt=0,bear=0,intro=0,cd=10;const cpos=new T.Vector3(),clook=new T.Vector3(),W1=new T.Vector3(),W2=new T.Vector3();const clk=new T.Clock();
function reset(){Object.assign(PL,{hp:100,st:100,atk:-1,dg:0,dcd:0,inv:0,dead:false,yaw:0,pit:.36,kx:0,kz:0,face:Math.PI,shake:0,draw:false,dr:0,cmb:0,cw:0,q:false,sw:null,ult:0,blT:9});PL.pos.set(0,0,28);dragonReset();vt=0}
function begin(){AU.init();reset();intro=3.4;show('card',1);setTimeout(()=>show('card',0),3300);AR.forEach(a=>{a.life=0;a.m.visible=false});UW.on=false;uwM.visible=false;state='play';show('title',0);show('end',0);show('hud',1);document.body.className='play';AU.sfx('roar')}
function finish(win){state='over';$('et').textContent=win?'The dragon has fallen':'You have fallen';show('end',1);show('hud',0);document.body.className=''}
$('go').onclick=begin;$('again').onclick=begin;
function loop(){requestAnimationFrame(loop);let dt=Math.min(clk.getDelta(),.05);if(HS>0){HS-=dt;dt*=.08}const t=clk.elapsedTime;if(intro>0)intro-=dt;const play=state==='play'&&intro<=0;
if(play)updatePlayer(dt);updateBow(dt);updateRig(dt,t);updateShock(dt);updateUW(dt);
updateDragon(dt,t,play);
const fh=updateFx(dt,t,DR.bf&&DR.fireT>0&&!DR.dead,DR.aim);
if(play){
if(!DR.dead&&DR.st==='swoop'&&DV.set(PL.pos.x,PL.pos.y+1,PL.pos.z).distanceTo(PP[0])<3.6&&PL.inv<=0){hurtPlayer(18);const dx=PL.pos.x-DR.pos.x,dz=PL.pos.z-DR.pos.z,l=Math.hypot(dx,dz)||1;PL.kx=dx/l*14;PL.kz=dz/l*14;DR.st='climb';DR.t=0}
if(fh&&PL.fcd<=0){hurtPlayer(7);PL.fcd=.35}
AU.tense=DR.hp<DMAX/2?1:DR.st==='circle'?.2:.7;hud();$('hurt').style.opacity=Math.max(0,PL.inv-.15)*1.4;
if(PL.dead)finish(false);else if(DR.landed){vt+=dt;if(vt>1.5)finish(true)}}
PL.shake=Math.max(0,PL.shake-dt*1.5);
if(state==='title'){cam.position.set(Math.sin(t*.1)*6,6+Math.sin(t*.13)*.8,20);cam.lookAt(0,17,-55);cpos.copy(cam.position);clook.set(0,24,-50)}
else if(state==='over'){const q=PL.dead?PL.pos:DR.pos,rr=PL.dead?12:26;W1.set(q.x+Math.sin(t*.35)*rr,q.y+(PL.dead?5:12),q.z+Math.cos(t*.35)*rr);cpos.lerp(W1,1-Math.exp(-dt*2));clook.lerp(q,1-Math.exp(-dt*3));cam.position.copy(cpos);cam.lookAt(clook)}
else if(intro>0){W1.set(DR.pos.x+Math.sin(t*.6)*20,Math.max(4,DR.pos.y-10),DR.pos.z+26);cpos.lerp(W1,1-Math.exp(-dt*3));clook.lerp(DR.pos,1-Math.exp(-dt*4));cam.position.copy(cpos);cam.lookAt(clook)}
else{const dxz=Math.hypot(DR.pos.x-PL.pos.x,DR.pos.z-PL.pos.z);
if(dxz>10&&!drag&&!DR.dead){const b=Math.atan2(PL.pos.x-DR.pos.x,PL.pos.z-DR.pos.z);bear+=Math.atan2(Math.sin(b-bear),Math.cos(b-bear))*Math.min(1,dt*2);PL.yaw+=Math.atan2(Math.sin(bear-PL.yaw),Math.cos(bear-PL.yaw))*Math.min(1,dt*1.2)}else bear=PL.yaw;
cd+=((PL.draw?6.5:10+Math.min(6,dxz*.1))-(PL.atk>=0?1:0)-cd)*(1-Math.exp(-dt*4));const rx=Math.cos(PL.yaw)*1.3,rz=-Math.sin(PL.yaw)*1.3,cp=Math.cos(PL.pit),dist=cd,tx=PL.pos.x,ty=PL.pos.y+2,tz=PL.pos.z;
W1.set(tx+rx+Math.sin(PL.yaw)*cp*dist,Math.max(PL.pos.y+1.5,ty+Math.sin(PL.pit)*dist),tz+rz+Math.cos(PL.yaw)*cp*dist);cpos.lerp(W1,1-Math.exp(-dt*8));
W2.set(tx+rx+(DR.pos.x-tx)*.2,ty+1+Math.min(4,(DR.pos.y-ty)*.08),tz+rz+(DR.pos.z-tz)*.2);clook.lerp(W2,1-Math.exp(-dt*5));
const s=PL.shake*.12;cam.position.set(cpos.x+Math.sin(t*47)*s,cpos.y+Math.sin(t*53)*s,cpos.z);cam.lookAt(clook);const tf=60+rg.k*8+(PL.dg>0?12:0)-(PL.draw?12:0)-(PL.atk>=0?3:0);cam.fov+=(tf-cam.fov)*(1-Math.exp(-dt*6));cam.updateProjectionMatrix()}
post(t)}
rs();hud();loop();const ld=$('l');ld.style.opacity=0;setTimeout(()=>ld.remove(),900);
