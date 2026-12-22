// Time never depends on frame count. Position is a foot point, yaw zero looks down -Z.
const stepTime=1/120,keys=new Set(),mobs=[],bolts=[],ashes=[],p={},gesture=[],navDirs=[]
let sim=0,mode='menu',contactWait=0,shake=0,signal='',signalT=0,winTime=0,streak=0,chainT=0,hits=0,defeated=0,healed=0,flash=0,flicker=0,foe=null,autoFocus=false,threat=0,nextRing=0,activeBell=false
const heldGuards=new Set()
const controls={sens:.00182,motion:1,difficulty:1,duelist:false}
const combatants=[
 [1,-.38,6.85,'duel'],[2,-5.43,-4.64,'vault'],[4,6.25,-8.32,'rush'],[5,18.75,-1.69,'ember'],[8,-18.54,-8.44,'frost'],[7,-18.2,-22.41,'heavy'],[6,15.92,-21.38,'vault'],[10,-3.422,-19.09,'frost'],[11,2.61,-26.44,'ember'],[3,-1.54,-32.82,'heavy'],[9,0,-41.37,'champion']]
const initial=()=>({guardStamp:-10,bufferedGuard:null,targetAt:-1,petals:false,groveCD:0,snare:null,hookCD:0,hookEnd:-9,hookSeen:false,starAt:-9,ride:null,tideCD:0,returnAt:-9,lastReturn:-9,counterMark:null,guide:0,guideX:0,guideY:0,clash:0,trueClash:false,residual:null,residualAt:-3,residualAmount:0,flame:false,frost:false,flameAt:-10,frostAt:-10,fireHits:0,trailAt:0,bounced:false,spring:0,springSide:0,slideLatch:false,skid:0,slidePose:0,dashPulse:0,lateral:0,weight:0,pull:null,pullCD:0,padX:0,padY:0,padRun:false,x:0,z:13.6,y:.22,yaw:0,pitch:.065,vx:0,vz:0,vy:0,ground:true,takeoff:0,jumps:0,grace:.102,jumpBuffer:0,moveX:0,moveZ:-1,dashX:0,dashZ:-1,dash:0,dashCD:0,slide:0,slideCD:0,duck:0,dip:0,attack:null,queue:null,guard:0,hold:false,parry:0,parryCD:0,drawing:false,traceX:0,traceY:0,swayX:0,swayY:0,stepAt:0,stride:0,moving:0,run:0,hp:200,focus:0,endurance:100,immune:0,combo:0,comboT:0,castCD:0,lastDmg:-9,impact:0,wave:false,bellCD:0,hitStop:0})

// The two chassis use the same boot, cuirass, face, sheath and blade geometry.
// Each rival retains independent transforms, cloth buffers, colors and headgear.
const lowParts=new WeakMap(),suitTemplates=new Map(),armorBatches=new Map()
function outfit(side){
 if(!suitTemplates.has(side)){
   const template=warrior(side)
   const reduced=warrior(side,distantForge),small=[]
   reduced.root.traverse(q=>{if(q.isMesh)small.push(q.geometry)})
   let part=0
   template.root.traverse(q=>{if(q.isMesh)lowParts.set(q.geometry,small[part++])})
   scene.remove(template.root,template.trail,reduced.root,reduced.trail)
   template.crown=template.head.userData.crown
   delete template.head.userData.crown
   suitTemplates.set(side,template)
 }
 const source=suitTemplates.get(side),root=source.root.clone(true),objects=new Map(),nodes=[]
 source.root.traverse(n=>nodes.push(n))
 let i=0
 root.traverse(n=>{
   objects.set(nodes[i++],n)
   if(n.isSprite)n.material=n.material.clone()
 })
 const f={id:side,root,light:source.light,lamp:source.lamp.clone(),trail:source.trail.clone()}
 f.trail.material=source.trail.material.clone()
 for(let name of ['waist','torso','head','hip','sword'])f[name]=objects.get(source[name])
 f.head.userData.crown=objects.get(source.crown)
 for(let name of ['arms','legs'])f[name]=source[name].map(row=>row.map(x=>objects.get(x)||x))
 f.lines=source.lines.map(o=>objects.get(o))
 for(let line of f.lines)line.geometry=line.geometry.clone()
 scene.add(root)
 return f
}
// Pack rigid plates of a single material into one draw. Each point has a single
// rigid joint, so the existing arm/leg IK and separate cloth stay unchanged.
const optimizedPlateMaterials=new WeakSet()
function rigidPlateShader(material){
 if(optimizedPlateMaterials.has(material))return
 optimizedPlateMaterials.add(material)
 const compile=material.onBeforeCompile.bind(material)
 const id=material.customProgramCacheKey()+'-single-joint'
 material.customProgramCacheKey=()=>id
 material.onBeforeCompile=(shader,renderer)=>{
   compile(shader,renderer)
   // These plates never interpolate between bones. Read just one joint
   // and keep the original rigid local position available for the weave.
   shader.vertexShader=shader.vertexShader
    .replace('#include <skinbase_vertex>',`
     #ifdef USE_SKINNING
      mat4 poseMatrix=getBoneMatrix(skinIndex.x);
     #endif
    `)
    .replace('#include <skinnormal_vertex>',`
     #ifdef USE_SKINNING
      mat3 frame=mat3(poseMatrix);
      objectNormal=frame*(objectNormal/vec3(dot(frame[0],frame[0]),dot(frame[1],frame[1]),dot(frame[2],frame[2])));
     #endif
    `)
    .replace('#include <skinning_vertex>',`
     #ifdef USE_SKINNING
      transformed=(poseMatrix*vec4(transformed,1.)).xyz;
     #endif
    `)
 }
}
function packRig(f){
 const groups=new Map(),bones=[],id=new T.Matrix4()
 f.root.traverseVisible(o=>{
  if(!o.isMesh||f.lines.includes(o))return
  if(!groups.has(o.material))groups.set(o.material,[])
  groups.get(o.material).push(o)
 })
 f.actor=group();f.actor.add(f.root)
 const batches=[];f.details=[]
 for(let [m,list] of groups){
   if(list.length<2){
    let q=list[0],g=lowParts.get(q.geometry)
    if(g)f.details.push([q,q.geometry,g])
    continue
   }
   const index=bones.length
   bones.push(...list)
   const packed=(far)=>{
   const src=list.map(o=>far&&lowParts.get(o.geometry)||o.geometry)
   const key=(far?"S":"L")+index+':'+list.map(o=>o.geometry.id).join('-')
   if(!armorBatches.has(key)){
    const g=mergeGeometries(src)
    const N=g.attributes.position.count,indices=new Uint16Array(N*4),weights=new Uint8Array(N*4)
    let cursor=0
    list.forEach((o,j)=>{
      for(let v=0;v<src[j].attributes.position.count;v++){
       indices[cursor]=index+j;weights[cursor]=255;cursor+=4
      }
    })
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
    g.setAttribute('skinWeight',new T.Uint8BufferAttribute(weights,4,true))
    armorBatches.set(key,g)
   }
   return armorBatches.get(key)
   }
   for(let o of list)o.visible=false
   rigidPlateShader(m)
   const body=new T.SkinnedMesh(packed(false),m)
   f.details.push([body,body.geometry,packed(true)])
   body.receiveShadow=true;body.frustumCulled=false;body.matrixAutoUpdate=false
   batches.push(body)
   f.actor.add(body)
 }
 if(batches.length){
   const skin=new T.Skeleton(bones,bones.map(()=>id))
   for(let b of batches)b.bind(skin,id)
 }
 f.actor.matrixAutoUpdate=false
}

const castPlaces=()=>combatants.map(([id,x,z,role],j)=>{
 const f=outfit(id%2)
 wear(f,id)
 fitDuelist(f,id)
 f.twin={visible:false}
 f.trail.visible=false
 f.root.traverse(o=>{if(o.isSprite){o.visible=false}if(o.isMesh)o.castShadow=false})
 packRig(f)
 const heel=mesh(scene,new T.PlaneGeometry(1.81,1.22),new T.MeshBasicMaterial({map:haze,color:0x100d17,transparent:true,opacity:.88,depthWrite:false}))
 heel.rotation.x=-PI/2;heel.castShadow=false
 let orb=glow(scene,roster[id][3],0,0,0,1.33,.81)
 const strength=role==='champion'?365:role==='heavy'?172:role==='duel'?97:120
 return {j,id,f,heel,orb,ox:x,oz:z,role,strength,reach:role==='heavy'?2.7:2.41,pace:roster[id][5],size:role==='champion'?1.142:role==='heavy'?1.078:.983}
})
function restart(){window.resetHero17?.();window.resetHunt18?.()
 clearGuardInput()
 resetVigil()
 anticipated=imprint=null;resetFirecrest()
 mapleArt.at=mapleArt.gone=-10
 for(const wake of currentWakes)wake.at=-10
 for(let g of lintelMusic){g.at=-9;g.thru=0;g.amp=0}
 Object.assign(p,initial());for(let wind of winds)wind.z=2;gesture.length=0;keys.clear();autoFocus=false;foe=null
 sim=0;nextRing=0;activeBell=false;contactWait=streak=flash=winTime=chainT=hits=defeated=healed=shake=flicker=threat=signalT=0
 for(let b of bolts)retireOrb(b)
 for(let r of ripples){scene.remove(r.o);r.o.geometry.dispose();r.o.material.dispose()}
 ripples.length=bolts.length=ashes.length=0
 gridTimer=0
 for(let e of mobs){
  const pos=keep(e.ox,e.oz,.46)
  if(!e.ribbon)e.ribbon=makeEdge(e)
  e.ribbon.count=0;e.ribbon.last=-2;e.ribbon.stamp=-1;e.ribbon.trail.visible=false
  Object.assign(e,{liftMark:-10,art:null,releasePose:null,gaitX:0,gaitZ:0,walk:0,lastFoot:-1,drawn:-3,pace:roster[e.id][5],reach:e.role==='heavy'?2.7:2.41,beat:0,cue:0,guardCD:0,pressure:0,damagedAt:-9,x:pos.x,z:pos.z,y:land(pos.x,pos.z),face:Math.PI,step:e.j*.89,air:0,vy:0,vx:0,vz:0,driftX:0,driftZ:0,hp:e.strength,dead:0,resist:0,phase:1,stagger:0,answer:0,deflection:0,staggerPose:0,swat:0,charge:0,state:'idle',age:0,kind:'cut',recovery:.6,wait:.75+.137*(e.j%3),pattern:0,attackN:0,alert:0,hurt:0,parry:0,previous:-1,repeat:0,swing:false,angry:false,seen:0,forced:0,wander:e.j,stun:0})
  e.f.root.visible=true;e.heel.visible=true;e.orb.visible=false
 }
 for(let s of spots)s.z=10
}
const distTo=(a,b=p)=>hypot(a.x-b.x,a.z-b.z), aimTo=(a,b)=>atan2(b.x-a.x,a.z-b.z),turn=(a,b)=>atan2(sin(b-a),cos(b-a)),angleTo=e=>turn(p.yaw,aimTo(p,e))
const damp=(a,b,k,dt)=>lerp(a,b,1-exp(-k*dt))
function shift(a,dx,dz,size){
 const n=max(1,Math.ceil(hypot(dx,dz)/.16))
 for(let i=0;i<n;i++){
   let point=keep(a.x+dx/n,a.z+dz/n,size,a.y)
   if(a===p&&(!p.ground||a.y>land(a.x,a.z)+.043)){
     const c=playerContact(a.x,a.z,point.x,point.z,a.y)
     if(c.x!==point.x||c.z!==point.z)point=keep(c.x,c.z,size,a.y)
     if(a.y>roofClearance(point.x,point.z)+.014)continue
   }
   a.x=point.x;a.z=point.z
 }
}
const cols=61,rows=73,cellCount=cols*rows,reachable=new Uint8Array(cellCount),pathCost=new Int32Array(cellCount),queue=new Int32Array(cellCount)
const cell=(x,z)=>sat(Math.round(x)+30,0,60)+cols*sat(Math.round(z)+51,0,72)
for(let z=-49;z<20;z++)for(let x=-28;x<=28;x++){
 let pt=keep(x,z,.573)
 if(hypot(pt.x-x,pt.z-z)<.001)reachable[cell(x,z)]=1
}
let gridTimer=0
function advanceGrid(){
 let start=cell(p.x,p.z),k=0,n=1
 if(!reachable[start]){
  let best=99
  for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){
    let idx=cell(p.x+dx,p.z+dz)
    if(reachable[idx]&&dx*dx+dz*dz<best){start=idx;best=dx*dx+dz*dz}
  }
 }
 pathCost.fill(100000);queue[0]=start;pathCost[start]=0
 while(k<n){
  const a=queue[k++]
  for(let j of [a-1,a+1,a-cols,a+cols]){
   if(!reachable[j]||pathCost[j]<=pathCost[a]+1)continue
   pathCost[j]=pathCost[a]+1;queue[n++]=j
  }
 }
}
function steer(e){
 let i0=cell(e.x,e.z),best=1e7,a=aimTo(e,p)
 for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){
  let b=i0+x+cols*z,m=b%cols-30,n=floor(b/cols)-51
  if(!reachable[b])continue
  let score=pathCost[b]+.38*hypot(m-e.x,n-e.z)
  if(score<best&&straight(e.x,e.z,m,n,.41,e.y+.16)){
   a=atan2(m-e.x,e.z-n);best=score
  }
 }
 return a
}
function notice(msg,time=.89){signal=msg;signalT=time}
const styles={
 1:['Crosscut',.354,[.42],34,2.88,1.118],2:['Stone splitter',.523,[.49],59,3.126,.817],
 3:['Rising tide',.481,[.438],44,2.853,.891],4:['Right sweep',.38,[.419],36,3.042,1.273],6:['Left thrust',.423,[.42],39,3.632,.715],
 5:['Night wheel',.777,[.227,.701],39,3.787,PI],8:['Flash point',.541,[.416],55,4.32,.725],9:['Heaven split',.691,[.217,.711],37,3.11,.98],
 10:['Tidal return',.667,[.228,.696],39,3.11,.848],11:['Viper fang',.571,[.196,.689],33,3.63,.917],12:['Three moons',.861,[.143,.461,.838],31,3.413,1.224],
 13:['Bell breaker',.674,[.473],84,3.322,1.121],14:['Sky vault',.769,[.393],63,3.732,1.26],15:['Comet fall',.58,[.511],68,3.521,PI],
 16:['Iron heel',.47,[.461],27,2.586,.911],17:['Eclipse sever',1.44,[.137,.355,.606,.868],62,6.2,PI],18:['Cold star',.465,[.4],50,16,.47],
 20:['Mirror draw',.533,[.319],48,3.83,.924],
 21:['Twin fangs',.726,[.237,.548],44,3.316,1.176],
 23:['Cloud split',.474,[.299],48,3.47,1.185],
 25:['Twin currents',.843,[.232,.662],49,3.612,1.171]
}
function canReturnCut(){
 const rival=p.counterMark
 return !!(p.ground&&rival?.hp&&rival.stun>.186&&distTo(rival)<=3.761&&abs(rival.y+rival.air-p.y)<2.57&&abs(angleTo(rival))<.868&&straight(p.x,p.z,rival.x,rival.z,.056,min(p.y,rival.y)+1.2))
}
function requestStrike(k=1){
 if(mode!=='play')return
 if(p.ride){leaveCarp(true);return}
 if(p.snare){p.snare.choice=1;return}
 if(p.pull){if(p.pull.age<.161)return;p.pull=null;p.vy=min(-.3,p.vy)}
 if(p.attack){if(p.attack.age>p.attack.duration*.24&&p.attack.kind!==17)p.queue={k,until:sim+.43};return}
 if(k===17&&p.focus<99){notice('Charge the eclipse with hits');return}
 if(k===18&&phoenix.stage==='rise'){notice('Firecrest awakens',.436);return}
 if(k===18&&p.castCD>0){notice('Cold star recharging',.41);return}
 let dir=[4,6,9,14].includes(k)?-1:1
 if(k===1&&canReturnCut()){
  k=20;p.comboT=0
  tone('sine',594,1061,.059,.213,.008)
  tone('triangle',465,628,.049,.309,.047)
 }
 if(k===1){
  if(!p.ground&&(p.vy<.94||p.petals))k=15
  else{
   if(!p.comboT)p.combo=0
   k=[1,4,2][p.combo++%3];dir=k===4?-1:1
   p.comboT=.86
  }
 }
 const [name,duration,times,damage,range,cone]=styles[k]
 if(k===14&&p.jumps<2){p.vy=5.28;p.jumps=p.ground?1:2;p.ground=false;p.grace=0}
 if(k===15){p.vy=p.petals?-9.87:-12;p.wave=true}
 if(k===18)p.castCD=2.54
 if(k===17){p.focus=0;p.immune=1.493;flicker=.251;drum(88,.714);bow(228,.972,.19,0)}
 if(k===5||k===12||k===13)drum(127,.48)
 const bird=k===18&&phoenix.stage==='ready'
 if(k>4||k===3)notice(bird?'Firecrest':p.petals&&k===15?'Thousand petals':name,min(duration+.15,1.28))
 p.attack={kind:k,name,bird,age:0,duration,times,damage,range,cone,index:0,dir}
 if(heroOn17&&!autoFocus&&k!==18&&k!==17){
   const near=selectTarget(.643,min(3.43,range+.21))
   if(near)p.attack.turnIn18=near
 }
 if(k===15){
    // Put the through pose on the landing. The ballistics are those of
    // playerTick. Small drops still need a few frames to lift the arm.
    const height=max(0,p.y-walkingHeight(p.x,p.z,p.y))
    const when=(p.vy+sqrt(p.vy*p.vy+38.84*height))/19.42
    p.attack.times=[sat((when+.005)/duration,.172,.661)]
 }
 p.drawing=false;p.hold=false;p.parry=0
 if(k!==16)swish({id:0},{type:k,strong:damage>47})
}
// Remember a held input through a committed cut. Releasing it must
// never leave a block queued, and a held button cannot re-arm a parry.
function clearGuardInput(){
 heldGuards.clear();p.hold=false;p.bufferedGuard=null;p.guardStamp=-10
}
function holdGuard(source){
 if(heldGuards.has(source))return
 heldGuards.add(source)
 if(heldGuards.size>1||p.ride)return
 p.drawing=false;gesture.length=0
 p.guardStamp=sim;p.bufferedGuard=p.attack
 guardOn()
}
function dropGuard(source){
 if(heldGuards.delete(source)&&!heldGuards.size)clearGuardInput()
}
function resumeGuard(){
 if(!heldGuards.size||p.hold||p.snare||p.pull||p.drawing||p.wave)return
 if(p.attack&&p.bufferedGuard!==p.attack)return
 guardOn(sim-p.guardStamp)
}
function guardOn(delay=0){
 if(p.ride)return
 if(mode!=='play'||p.drawing||p.attack?.kind===17||p.wave)return
 if(p.attack&&p.attack.age<p.attack.duration*.457)return
 severHook()
 releaseStance();p.attack=null;p.queue=null
 if(p.parryCD<=0&&delay<.247){p.parry=.247-delay;p.parryCD=.424-delay}
 p.guardStamp=-10;p.bufferedGuard=null
 p.hold=true;gust(542,231,.117,.164,.241)
}
function jump(){if(mode==='play'){if(p.ride)leaveCarp(false);else if(p.snare)p.snare.choice=2;else p.jumpBuffer=.139}}
function dash(){
 if(p.ride)return
 if(mode!=='play'||p.dashCD||p.attack?.kind===17||p.endurance<12)return
 severHook()
 p.slide=p.spring=0
 let [dx,dz]=intent()
 if(!(dx||dz)){dx=sin(p.yaw);dz=-cos(p.yaw)}
 anticipateStep(dx,dz)
 p.pull=null;p.wave=false;leafGust(.76);p.dashX=dx;p.dashZ=dz;p.dash=.193;p.dashCD=.545;p.immune=max(p.immune,.201);p.endurance-=12
 p.fireHits=0
 if(p.flame){
   p.trailAt=sim;waveBurst(p.x,p.y+.248,p.z,1.77,0xff6821)
   gust(1981,121,.38,.45,-.46)
 }
 releaseStance();p.attack=null;p.queue=null;gust(848,107,.523,.317,.55)
}
function selectTarget(arc=1.274,maxD=24){
 let score=1e6,target=null
 for(let e of mobs){
  if(!e.hp)continue
  const d=distTo(e),a=abs(angleTo(e)),k=d*.113+a*3.35
  if(d<=maxD&&a<=arc&&k<score&&straight(p.x,p.z,e.x,e.z,.04,min(p.y,e.y)+1.2)){score=k;target=e}
 }
 return target
}
function lockTarget(){
 if(p.ride)return
 if(autoFocus){autoFocus=false;return}
 foe=selectTarget(PI,32);autoFocus=!!foe
 if(!foe)notice('No fighter in sight',.543)
}
// Cycle in azimuth order, independent of how far the camera has turned
// since the last press. Fall back to front focus if there is no lock.
function cycleTarget(direction){
 if(p.ride||p.drawing||p.snare||!direction||sim-p.targetAt<.151)return
 p.targetAt=sim
 if(!autoFocus||!foe?.hp){
   foe=selectTarget(PI*.591,28);autoFocus=!!foe
   if(!foe)notice('No fighter in sight',.55)
   return
 }
 const available=mobs.filter(e=>e===foe||e.hp>0&&distTo(e)<=28&&straight(p.x,p.z,e.x,e.z,.04,min(p.y,e.y)+1.2))
 if(available.length<2)return
 available.sort((a,b)=>aimTo(p,a)-aimTo(p,b)||a.j-b.j)
 foe=available[(available.indexOf(foe)+(direction>0?1:-1)+available.length)%available.length]
 tone('sine',439,659,.045,.112)
}
function intent(){
 const x=+keys.has('KeyD')-keys.has('KeyA')+(p.padX||0),y=+keys.has('KeyW')-keys.has('KeyS')+(p.padY||0),d=max(1,hypot(x,y))
 return [(x*cos(p.yaw)+y*sin(p.yaw))/d,(x*sin(p.yaw)-y*cos(p.yaw))/d]
}
const emberFlight=v()
const partGeo=new T.OctahedronGeometry(1,0),particles=new T.InstancedMesh(partGeo,new T.MeshBasicMaterial({color:0xffffff}),470)
particles.frustumCulled=false;particles.count=0;scene.add(particles)
function splinter(x,y,z,color,n,force=1){
 for(let i=0;i<n;i++){
  const a=rand(0,TAU),w=rand(.31,3.9)*force
  ashes.push({x,y,z,spin:a,dx:w*sin(a),dz:w*cos(a),dy:rand(.216,4.9)*force,age:0,life:rand(.186,.713),w:rand(.011,.046)*force,h:rand(.053,.184)*force,c:col(i%4?color:0xfff0cc).multiplyScalar(2.28)})
 }
 if(ashes.length>470)ashes.splice(0,ashes.length-470)
}
function kill(e){shatter17.emit(e)
 e.state='dead';e.dead=.001;e.memorial=true;defeated++;p.hp=min(200,p.hp+19);p.focus=min(100,p.focus+9)
 splinter(e.x,e.y+1,e.z,e.f.light,68,1.466);drum(63,.77);tone('sine',228,138,.12,.33)
 if(foe===e){foe=null;autoFocus=false}
 notice(e.f.name+'   ·   Fallen',1.033)
 if(defeated===mobs.length)finishIsland()
}
function damageEnemy(e,n,k,force=1){
   if(e.role==='champion'&&!e.armed18&&e.hp>0){
     e.deflection=.73;notice('Meet Taro at the bell',.89)
     splinter(e.x,e.y+1.49,e.z,0xfbc873,11,.485);return
   }
 if(e.hp<=0)return
 if(e.state==='rift'&&e.age<1.69){
   splinter(e.x,e.y+1.41,e.z,0xff653b,7,.35)
   return
 }
 let heavy=[2,13,15,16,17,21,23].includes(k)
 // Committed champion and heavy blows have a brief armored finish. Parry or kick to break it.
 const braced=['heavy','champion'].includes(e.role)&&e.state==='wind'&&e.kind!=='cast'&&e.age>e.duration*.37&&!heavy
 if(braced){
    splinter(e.x,e.y+1.48,e.z,0xffd064,12,.54);e.parry=.1;clang(true)
    notice('Armored   ·   Parry',.387);return
 }
 if(k===18&&e.role==='champion'&&e.state==='idle'&&e.hp===e.strength){e.alert=15;e.state='guard';e.age=0;e.face=aimTo(e,p)}
 
 let blocked=!heavy&&e.state==='guard'&&e.stagger<=0&&abs(turn(e.face,aimTo(e,p)))<1.38
 if(blocked){
  clang(true);splinter(e.x,e.y+1.462,e.z,0xffba57,16);notice('Guarded   ·   Kick',.529);e.wait=.22;e.parry=.132;return
 }
 breakForm(e)
 const riposte=e.stun>0
 e.repeat=!heavy&&e.previous===k&&sim-e.seen<1.6?e.repeat+1:0
 e.previous=k
 e.pressure=sim-e.damagedAt<1.064?e.pressure+1:1
 e.damagedAt=sim
 e.hp=max(0,e.hp-Math.round(n*(riposte?1.52:1)));e.hurt=.174;e.alert=15;e.seen=sim;e.stun=0
 e.stagger=heavy?.51:.247;e.state='recover';e.age=0;e.wait=heavy?.364:.181
 if(controls.duelist&&e.pressure>=2&&!heavy&&!riposte&&e.guardCD<=0&&e.air<.184){
    // Remember an uninterrupted string of light hits. A held guard has
    // a fixed lifetime and can be kicked through even while sidestepping.
    e.stagger=.105;e.wait=.091;e.repeat=2
 }
 if(e.role==='champion'&&!heavy&&!riposte&&e.resist<=0&&e.hp<e.strength*.86){
   e.resist=3.65;e.repeat=2;e.stagger=.103;e.wait=.097
 }
 const a=aimTo(p,e)
 e.driftX=sin(a)*force;e.driftZ=-cos(a)*force
 if(k===3||k===14||k===15)e.vy=4.75
 if(k===23){e.vy=6.126;liftTrail(e);waveBurst(e.x,e.y+.133,e.z,1.73,0x78edff)}
 if(k===21&&p.attack?.index===1){
   splinter(e.x,e.y+1.141,e.z,0x79faff,25,1.163)
   drum(77,.39)
 }
 if(k!==17)p.focus=min(100,p.focus+(heavy?16:12))
 p.hitStop=.043;p.impact=.158;streak++;hits++;chainT=1.72;shake=max(shake,heavy?.196:.104)
 splinter(e.x-.237*sin(a),e.y+1.331+e.air,e.z+.237*cos(a),k===17||k===20?0x3fefff:0xff9f28,heavy?38:17)
 k===16?bootHit(true):clang(false,heavy)
 if(k===20&&riposte)reflectCut(e)
 if(!e.hp)kill(e)
 else if(riposte)notice(k===20?'Mirror draw':'Countercut')
 else if(!autoFocus)foe=e
 if(e.role==='champion'&&e.hp>0&&e.phase===1&&e.hp<=e.strength*.55){
  e.phase=2;e.state='rift';e.age=0;e.stun=e.stagger=e.vy=e.air=e.driftX=e.driftZ=0
  e.reach=2.78;e.pace=1.18
  notice('Rift   ·   Jump or guard',1.45)
  tone('sine',81,248,.26,1.04,0,.63);drum(53,.52)
  waveBurst(e.x,e.y+.08,e.z,1.53,0xffae34)
 }
}
function hitPlayer(e,n,ranged=false){
 if(p.ride||p.immune>0||p.hp<=0)return false
 const a=angleTo(e)
 if(abs(a)<1.746&&(p.parry>0||p.hold&&p.endurance>9)){
  const perfect=p.parry>0
  p.trueClash=perfect;p.clash=.192
  if(perfect){
    p.focus=min(100,p.focus+22);p.immune=.171;p.parry=0;p.endurance=min(100,p.endurance+17)
    p.returnAt=sim
    if(!ranged){breakForm(e);p.counterMark=e;e.stun=1.091;e.stagger=.742;e.state='recover';e.wait=.5;e.age=0}
    flicker=.14;notice(ranged?'Return to sender':'Perfect parry   ·   Cut now',.811)
    tone('sine',1297,978,.098,.252)
  }else{p.endurance=max(0,p.endurance-18);notice('Blocked',.359)}
  splinter(p.x+.821*sin(p.yaw),p.y+1.58,p.z-.821*cos(p.yaw),perfect?0x61fcff:0xffb636,22,.563)
  clang(true);p.impact=.09;return perfect
 }
 severHook()
 p.hp=max(0,p.hp-Math.round(controls.difficulty*n));p.immune=.461;p.lastDmg=sim;shake=.27;flash=.423;threat=a;streak=0
 if(!autoFocus)foe=e
 bootHit(true);gust(146,48,.493,.351,.591)
 if(!p.hp){mode='dead';exitControl()}
 return false
}
function retireOrb(b){
 scene.remove(b.o)
 boltForge[b.o.userData.kit].free.push(b.o)
}
function orbShot(e=null,wing=false){
 const player=!e,a=player?p:e,rot=player?p.yaw:aimTo(a,p),d=distTo(e||p),frost=player||e.role==='frost'
 let o=takeStar(frost),c=frost?0x48deff:0xff5423
 let target=player?selectTarget(.307,19):p
 let b={owner:e,player,birth:sim,life:2.81,x:a.x,y:a.y+1.367,z:a.z,spin:rot,pitch:player?p.pitch:0,o,c,target}
 if(target){b.spin=aimTo(a,target);b.pitch=atan2(target.y+1.18-b.y,distTo(a,target))}
 bolts.push(b);if(!wing)gust(731,1891,.411,.283,.23);return b
}
function resolveStrike(a){
 if(a.kind===25)currentStroke(a.index)
 if(a.kind===18){if(a.bird)launchBird();else frostFan();return}
 const shrine=nearRelic()
 if(shrine&&abs(angleTo(shrine))<min(a.cone,.764)&&distTo(shrine)<a.range+.46&&a.kind!==16)consecrate(shrine)
 if(p.y-land(p.x,p.z)<1.76&&(windPulse.value.z>.323||a.kind===15))leafGust(a.kind===17||a.kind===15?1.32:a.damage>40?.872:.637)
 if(a.index>0)swish({id:0},{type:a.kind,strong:a.damage>45,reverse:a.index%2===1})
 if(a.kind===5||a.kind===17||a.kind===15&&!a.bloom)waveBurst(p.x,p.y+.41,p.z,a.range,a.kind===15?0xffbe69:0x61eeff)
 let n=0
 for(let e of mobs){
  if(!e.hp)continue
  if(distTo(e)>a.range||abs(angleTo(e))>a.cone||abs(e.y+e.air-p.y)>2.57)continue
  if(!straight(p.x,p.z,e.x,e.z,.044,min(p.y,e.y)+1.065))continue
  damageEnemy(e,a.damage,a.kind,a.bloom?7.47:a.kind===25?(a.index?6.6:.26):a.kind===21?(a.index?9:.618):a.kind===23?.687:a.kind===16?13:a.kind===13?7.46:a.kind===20?8.23:a.kind===17?1.21:2.54);n++
 }
 if(!n&&a.kind===16)gust(297,98,.37,.196)
}
const ripples=[]
const riftFX=group()
for(let i=0;i<3;i++){
 const h=mesh(riftFX,new T.RingGeometry(i?.985:.919,1,112),new T.MeshBasicMaterial({color:i===1?0xffdf8c:0xff4821,transparent:true,opacity:.93,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
 h.rotation.x=-PI/2;h.castShadow=false;h.position.y=i*.123
}
riftFX.visible=false
function riftMove(e,d,line){
 const r=e.age
 if(r<.941){
   e.face+=turn(e.face,aimTo(e,p))*.105
   if(rand()<.38){let a=rand(0,TAU);splinter(e.x+cos(a),e.y+.1,e.z+sin(a),0xff8121,1,.71)}
   return
 }
 if(r<.954){drum(46,.91);gust(91,844,.653,.644)}
 let radius=.6+11*(r-.94)
 if(r<=1.664&&d<radius+.31&&d>radius-.66&&line&&p.y<e.y+.68&&e.swing!==2){
   e.swing=2;hitPlayer(e,29,true)
 }
 if(r>=1.8){e.state='recover';e.wait=.263;e.age=0;e.swing=false}
}
function waveBurst(x,y,z,radius,c){
 const m=new T.MeshBasicMaterial({transparent:true,opacity:.692,depthWrite:false,color:c,side:T.DoubleSide,blending:T.AdditiveBlending})
 const o=mesh(scene,new T.RingGeometry(.963,1,80),m,x,y,z)
 o.rotation.x=-PI/2;o.castShadow=false;ripples.push({o,age:0,radius})
}
function ringBell(){
 if(mode!=='play')return
 if(p.ride){leaveCarp(false);return}
 if(p.snare)return
 const pier=nearPier();if(pier){callCarp(pier);return}
 const shrine=nearRelic()
 if(shrine){consecrate(shrine);return}
 const wick=nearLantern();if(wick){wakeBird(wick);return}
 if(p.bellCD>0)return
 if(hypot(p.x,p.z+45.37)<4){
   p.bellCD=15;activeBell=true;nextRing=sim
   p.focus=100;p.hp=min(200,p.hp+61)
   waveBurst(0,3,-45,10,0xffc777)
   if(!winTime)notice('Sanctuary   ·   Eclipse charged',1.5)
   if(winTime&&sim-winTime>=8.22){
     p.bellCD=7
     changeSky(vigil.goal<.5?1:0,6.52)
     notice(vigil.goal?'Dawn returns':'The eclipse returns',2.073)
   }
   for(let f of [96,145,204,372])tone('sine',f*1.008,f,.184,3.8,.001,.025)
 }
}


// Silk pull. Every valid catch is the centre of a real, reachable gate.

// Pick up the normal of a nearby, visible solid. A spring is opt-in. The
// ordinary second Space remains a double jump away from ledges or at rest.
function springSurface(dx,dz){
 if(p.ground||p.bounced||p.wave||p.hold||p.pull||p.attack?.kind===17||p.endurance<13)return
 let best=1.061,normal=null
 for(let b of walls){
   if(b.kind==='lamp'||b.top<p.y+.68||b.r>3.32)continue
   let x=p.x-b.x,z=p.z-b.z
   if(abs(x)>b.r+.94||abs(z)>b.r+.94)continue
   let d=hypot(x,z),gap=d-b.r
   if(gap>.91||d<.002)continue
   x/=d;z/=d
   let approach=-(dx*x+dz*z)
   if(approach<.17)continue
   let rating=gap+(1-approach)*.26
   if(rating<best){best=rating;normal={x,z,approach,source:b}}
 }
 return normal
}
function wallSpring(w,dx,dz){
 const petals=w.source?.kind==='maple'&&canVault()
 let sx=dx+w.x*(w.approach+1.12),sz=dz+w.z*(w.approach+1.12)
 const speed=11.6/max(.001,hypot(sx,sz))
 p.vx=sx*speed;p.vz=sz*speed;p.vy=6.01
 p.jumpBuffer=p.grace=p.dash=p.slide=0
 p.spring=.362;p.springSide=(-w.x*cos(p.yaw)-w.z*sin(p.yaw))>=0?1:-1
 p.bounced=true;p.immune=max(p.immune,.142);p.endurance-=13
 releaseStance();p.attack=null;p.queue=null;p.drawing=false
 splinter(p.x-w.x*.38,p.y+.28,p.z-w.z*.38,0xffd385,19,.342)
 if(petals)beginPetals(w.source,w)
 leafGust(petals?1.31:.66);tone('sine',148,57,.23,.162);gust(661,228,.235,.284,.41*p.springSide)
 if(!petals)notice('Wall spring',.532)
}
// A brief impulse carries momentum through the jump without taking control
// of the view or disabling air steering.
function castOff(){
 let u=p.pull
 p.pull=null;p.jumpBuffer=0;p.spring=.211;p.springSide=0
 p.vx=u.dx*11.83;p.vz=u.dz*11.83;p.vy=5.24;p.jumps=2;p.grace=0
 p.immune=max(p.immune,.144)
 tone('sine',639,1433,.092,.146);gust(305,812,.312,.202)
 notice('Silk vault',.51)
}
function arcHeight(from,to,d,s){
 const end=land(to.x,to.z)+min(1.04,2.38*to.size-1.98)
 return lerp(from,end,s)+sin(PI*s)*min(1.41,.551+d*.069)
}
function clearPull(q,d){
 // The silk line passes above low stone lanterns only if the player's feet
 // will clear their nearest edge. Trees, rocks and columns still block it.
 const dx=q.x-p.x,dz=q.z-p.z,ux=dx/d,uz=dz/d
 for(const b of walls){
   let span=ux*(b.x-p.x)+uz*(b.z-p.z),r=b.r+.408
   if(span< -r||span>d+r)continue
   let side=(b.x-p.x)*uz-(b.z-p.z)*ux
   if(abs(side)>=r)continue
   let dl=sqrt(max(0,r*r-side*side))
   if(span+dl<0||span-dl>d)continue
   if(b.kind!=='lamp')return false
   let enter=arcHeight(p.y,q,d,sat((span-dl-.18)/d)),leave=arcHeight(p.y,q,d,sat((span+dl+.18)/d))
   if(min(enter,leave)<b.top+.075)return false
 }
 for(let i=1,n=Math.ceil(d/.256);i<=n;i++){
  const a=i/n
  if(arcHeight(p.y,q,d,a)>roofClearance(p.x+dx*a,p.z+dz*a))return false
 }
 return true
}

function silkTarget(){
 let best=.74,choice=null
 for(let q of perches){
   let d=distTo(q),az=turn(p.yaw,aimTo(p,q)),el=atan2(q.y-p.y-1.6,d)
   if(d<3.95||d>19.6||abs(az)>.436)continue
   const score=abs(az)+.42*abs(p.pitch-el)+.014*d
   if(score<best&&clearPull(q,d)){
     choice=q;best=score
   }
 }
 return choice
}
function silkPull(){
 if(p.ride||p.snare)return
 if(mode!=='play'||p.pull||p.attack?.kind===17||p.wave)return
 if(p.pullCD||p.endurance<16){notice('Silk recharging',.41);return}
 let gate=silkTarget()
 if(!gate){notice('Face a gate with a clear path');return}
 let d=distTo(gate),a=aimTo(p,gate)
 p.petals=false
 p.pull={gate,age:0,duration:.122+d/23.1,d,x:p.x,z:p.z,y:p.y,dx:sin(a),dz:-cos(a)}
 releaseStance();p.attack=p.queue=null;p.drawing=p.hold=false
 p.endurance-=16;p.pullCD=1.09+d/21
 p.ground=false;p.grace=0;p.dash=p.slide=p.vy=p.spring=0;p.jumps=1
 p.immune=.242;p.jumpBuffer=0;p.dip=0
 gust(404,1584,.44,.47);tone('triangle',643,872,.063,.151)
}
function movePull(dt){
 let u=p.pull,q=u.gate
 u.age+=dt
 let t=sat((u.age-.059)/(u.duration-.059)),s=t*t*(2-t)
 let x=u.x+(q.x-u.x)*s,z=u.z+(q.z-u.z)*s
 let h=land(x,z)
 let y=arcHeight(u.y,q,u.d,s)
 shift(p,x-p.x,z-p.z,.362);p.y=min(roofClearance(p.x,p.z),max(h+.032,y))
 p.vx=u.dx*11.74;p.vz=u.dz*11.74;p.moving=0;p.run=.821
 p.vy=-2.51
 if(t>=1||hypot(p.x-x,p.z-z)>.158){
   p.pull=null;tone('sine',811,331,.083,.237);gust(594,116,.244,.49)
 }
}
const silkMat=new T.MeshBasicMaterial({color:0x9ff9ff,transparent:true,opacity:.91,depthWrite:false}),silkLine=group()
for(let i=0;i<15;i++){
 let o=mesh(silkLine,new T.CylinderGeometry(.009,.009,1,6),i%4?silkMat:gilt)
 o.castShadow=false
}
silkLine.visible=false
function knitSilk(){
 let u=p.pull
 silkLine.visible=!!u
 if(!u)return
 // Match the projected gauntlet even with the two lenses at different FOVs.
 eye.updateMatrixWorld()
 let q=u.gate
 let anchor=left.localToWorld(v(.024,.199,-.043))
 let ratio=Math.tan(eye.fov*PI/360)/Math.tan(lens.fov*PI/360)
 anchor.x*=ratio;anchor.y*=ratio;anchor.applyMatrix4(eye.matrixWorld);if(heroOn17)anchor=fhero17.sword.localToWorld(v(-.12,.018,0))
 const end=v(q.x,q.y,q.z),alpha=ss(0,.086,u.age)*(1-ss(.76,.966,u.age/u.duration))
 let a=anchor.clone()
 for(let i=0;i<15;i++){
  const t=(i+1)/15
  let b=anchor.clone().lerp(end,t*alpha)
  b.y-=.12*sin(PI*t)*alpha
  b.x+=.052*sin(6*PI*t+u.age*13)*sin(PI*t)*alpha
  let line=silkLine.children[i],diff=b.clone().sub(a)
  line.position.copy(a).lerp(b,.5);line.scale.y=diff.length();line.quaternion.setFromUnitVectors(axis,diff.normalize())
  a=b
 }
}

function playerTick(dt){
 for(let name of ['groveCD','hookCD','tideCD','clash','spring','dash','dashCD','slide','slideCD','castCD','parry','parryCD','immune','jumpBuffer','pullCD','comboT','impact','bellCD'])p[name]=max(0,p[name]-dt)
 p.endurance=min(100,p.endurance+dt*(p.hold?5:p.run>.3?12:19.2))
 if(winTime)p.tideCD=0
 if(p.ride){flyCarp(dt);return}
 if(sim-p.lastDmg>10)p.hp=min(200,p.hp+dt*1.41)
 if(foe&&(!foe.hp||distTo(foe)>32)){foe=null;autoFocus=false}
 if(foe&&autoFocus){
  p.yaw+=turn(p.yaw,aimTo(p,foe))*(1-exp(-12*dt))
  p.pitch=damp(p.pitch,atan2(foe.y+foe.air-p.y-.235,max(1,distTo(foe))),8,dt)
 }
 if(p.snare)hookTick(dt)
 resumeGuard()
 p.guard=damp(p.guard,p.hold?1:0,26,dt)
 p.guide=damp(p.guide,p.drawing?1:0,p.drawing?28:41,dt)
 p.guideX=damp(p.guideX,p.traceX,36,dt)
 p.guideY=damp(p.guideY,p.traceY,36,dt)
 if(!autoFocus&&p.attack?.turnIn18?.hp){
   const swing=p.attack,offset=angleTo(swing.turnIn18)
   if(abs(offset)<.73&&swing.age<swing.duration*swing.times[0])
      p.yaw+=offset*(1-exp(-11*dt))
 }
 const [dx,dz]=intent(),moving=hypot(dx,dz),crouch=keys.has('KeyC')||keys.has('ControlLeft'),sprint=(keys.has('ShiftLeft')||keys.has('ShiftRight')||p.padRun)&&moving>.2&&!p.hold
 if(!crouch)p.slideLatch=false
 if(sprint&&crouch&&!p.snare&&!p.pull&&p.ground&&!p.slideLatch&&!p.slideCD&&p.endurance>12){
  p.slideLatch=true;leafGust(.883);p.skid=0
  if(p.y<0)gust(1637,412,.338,.45,.06,.052)
  else gust(716,301,.287,.342,.36,.077)
  p.slide=.51;p.slideCD=1.04;p.endurance-=12;p.immune=.214
  p.moveX=dx;p.moveZ=dz;gust(450,132,.36,.53,-.42)
 }
 p.duck=damp(p.duck,p.slide?1.18:crouch?1:0,15,dt)
 p.slidePose=damp(p.slidePose,p.slide?ss(0,.134,p.slide):0,23,dt)
 const impulse=p.dash?sin(PI*sat(p.dash/.193)):0
 p.dashPulse=damp(p.dashPulse,impulse,39,dt)
 const side=cos(p.yaw)*(p.dash?p.dashX:dx)+sin(p.yaw)*(p.dash?p.dashZ:dz)
 p.lateral=damp(p.lateral,side*(p.dash?1:.4),17,dt)
 p.weight=damp(p.weight,p.ground?0:sat(p.vy/7,-1,1),12,dt)
 if(p.pull){
   if(p.jumpBuffer&&p.pull.age>=.134)castOff()
   else {movePull(dt);return}
 }
 let speed=p.snare?2.173:p.hold?2.91:crouch?2.712:sprint?8.053:4.78
 p.run=damp(p.run,sprint&&!p.slide?1:0,8,dt)
 if(p.jumpBuffer&&p.spring<=0){
   const b=(keys.has('ShiftLeft')||keys.has('ShiftRight')||p.padRun)&&mapleEdge()
   if(b){
      const d=max(.001,distTo(b)),x=(p.x-b.x)/d,z=(p.z-b.z)/d
      const approach=-dx*x-dz*z
      // Jump away from a trunk even from a standstill. Tangential input
      // steers the rebound and the camera remains under player control.
      wallSpring({x,z,approach,source:b},dx,dz)
   }else if(sprint){
      const normal=springSurface(dx,dz)
      if(normal)wallSpring(normal,dx,dz)
   }
 }
 if(p.jumpBuffer&&(p.ground||p.grace>0||p.jumps<2)){
   const second=!(p.ground||p.grace>0)
   p.jumps=second?2:1;p.jumpBuffer=0;p.grace=0;p.ground=false;p.slide=0;p.vy=second?6.882:7.13
   if(second){p.wave=false;waveBurst(p.x,p.y+.1,p.z,1.66,0x68f7ff);splinter(p.x,p.y,p.z,0x4feeed,16,.516);tone('sine',228,501,.092,.218)}
   gust(356,832,.267,.233)
 }
 let accel=p.ground?(moving>0?12.4:16.5):p.spring?1.36:6.14
 p.vx=damp(p.vx,dx*speed,accel,dt);p.vz=damp(p.vz,dz*speed,accel,dt)
 let mx=p.vx,mz=p.vz
 if(p.slide){mx=p.moveX*(6+p.slide*9);mz=p.moveZ*(6+p.slide*9)}
 if(p.dash){mx=p.dashX*18;mz=p.dashZ*18}
 let a=p.attack
 if(a){
   a.age+=dt
   if(a.kind!==17&&a.kind!==18&&a.kind!==16&&(a.kind!==15||!p.ground)&&a.age<a.duration*.4){
    const vel=a.kind===21?.715:a.kind===23?.334:a.kind===8?11.05:a.kind===14?7.04:a.kind===6?5.16:a.kind===20?3.892:1.75
    mx+=vel*sin(p.yaw);mz-=vel*cos(p.yaw)
   }
   while(a.kind!==15&&a.index<a.times.length&&a.age>=a.times[a.index]*a.duration){resolveStrike(a);a.index++}
   if(a.age>=a.duration){
    p.attack=null
    if(p.queue&&sim<p.queue.until)requestStrike(p.queue.k)
    p.queue=null
   }
 }
 const oldX=p.x,oldZ=p.z
 shift(p,mx*dt,mz*dt,.362)
 const dist=hypot(p.x-oldX,p.z-oldZ),floorY=walkingHeight(p.x,p.z,p.y)
 p.moving=damp(p.moving,p.ground&&!p.slide?sat(dist/dt*.29):0,8,dt)
 p.stride+=dist*1.88*(p.ground&&!p.slide&&!p.dash?1:.08)
 if(p.ground&&p.y-floorY>.455){p.ground=false;p.jumps=1}
 if(p.ground){p.y=floorY;p.grace=.106}
 else{
  p.grace=max(0,p.grace-dt);p.vy-=19.42*dt;p.y+=p.vy*dt
  const headLimit=roofClearance(p.x,p.z)
  if(p.y>headLimit){
    p.y=headLimit
    if(p.vy>1.3){p.dip=max(p.dip,.24);tone('sine',148,59,.083,.086)}
    p.vy=min(0,p.vy)
  }
  if(p.y<=floorY){
    p.dip=sat(-p.vy*.12);p.vy=0;p.y=floorY;p.ground=true;p.jumps=0;p.bounced=false;p.spring=0
    if(p.wave){
       if(p.petals)fallOfPetals()
       else {resolveStrike({kind:15,index:0,damage:68,range:3.52,cone:PI});drum(88,.53)}
       p.wave=false
    }
    p.petals=false
    tone('sine',141,49,.229,.146);p.stepAt=0
  }
 }
 if(p.ground&&p.slide&&dist>.007){
   p.skid-=dist
   if(p.skid<=0){
    p.skid=.35
    const sx=p.x+.713*p.moveX,sz=p.z+.713*p.moveZ
    if(p.y<0){
     ripple(sx,sz,.728)
     if(p.slide>.153)gust(1672,804,.13,.115,sin(p.stride)*.3)
    }else if(p.slide>.113){
     splinter(sx+.217*p.moveZ,p.y+.043,sz-.217*p.moveX,0xffb562,2,.225)
     gust(1367,596,.07,.092,.17,.004)
    }
   }
 }
 if(p.ground&&!p.slide&&!p.dash){
   if(heroOn17){
      const pace=ss(2.38,7.88,dist/dt),s=step17,delta=dist*lerp(2.713,1.746,pace)
      const foot=(phase,sprint)=>floor((phase+1.332-.415*sprint)/PI)
      p.stepAt=dist>.0001&&dist<.36&&foot(s.phase+delta,damp(s.sprint,pace,10,dt))>foot(s.phase,s.sprint)?0:1
   }else p.stepAt-=dist
   if(p.stepAt<=0){
     let water=p.y<0
     if(water){ripple(p.x,p.z,1.09);gust(1368,323,.467,.36,.361)}
     tone('sine',water?176:129,42,.152,.135);gust(water?677:931,173,.224,.108,sin(p.stride)*.35,.007)
     p.stepAt=sprint?1.799:1.282
   }
 }
 p.dip*=exp(-10*dt);p.swayX*=exp(-10*dt);p.swayY*=exp(-10*dt)
}
function guardTick(e,dt){
 let d=distTo(e),aim=aimTo(e,p),line=straight(e.x,e.z,p.x,p.z,.125,min(p.y,e.y)+1.2)
 let mx=0,mz=0,ori=e.face
 if(e.hp===0){e.dead+=dt;return}
 if(sentinel18(e,dt))return
 // Ease out of a parry even when hit again or when the defender dies.
 e.answer=damp(e.answer,e.stun>0?ss(0,.35,e.stun):0,e.stun>0?18:12,dt)
 e.deflection=damp(e.deflection,e.state==='guard'?1:e.parry>0?.79:0,26,dt)
 const side=[3,4,9,13,14,20].includes(e.previous)?1:-1
 e.staggerPose=damp(e.staggerPose,e.hurt>0?ss(.0,.137,e.hurt):0,e.hurt>.117?37:16,dt)
 e.swat=damp(e.swat,e.staggerPose*side,26,dt)
 for(let k of ['guardCD','resist','stagger','wait','hurt','stun','parry','alert','forced'])e[k]=max(0,e[k]-dt)
 e.age+=dt
 if(e.air>0||e.vy){
  e.vy-=17*dt;e.air=max(0,e.air+e.vy*dt)
  if(!e.air)e.vy=0
 }
 const caster=e.role==='frost'||e.role==='ember',boss=e.role==='champion',brute=e.role==='heavy'
 if(e.armed18)e.alert=12
 if(e.state==='rift'){
  riftMove(e,d,line)
 }else if(e.stagger){
  e.state='recover';e.age=0
 }else if(e.state==='wind'){
  const speed=gatherForm(e,dt,aim)
  mx=sin(e.face)*speed;mz=-cos(e.face)*speed
 }else if(e.state==='attack'){
   if(!e.art){e.art=rivalForms.cut;e.beat=0;e.cue=0}
   const speed=playForm(e,d,aim,line)
   mx=sin(e.face)*speed;mz=-cos(e.face)*speed
 }else if(e.state==='recover'&&(e.wait>0||e.stun>0)){
  // Finish the recovery before deciding whether to defend or retaliate.
  e.face+=turn(e.face,aim)*(1-exp(-4.2*dt))
 }else if(e.state==='guard'&&e.age<.697){
    e.face+=turn(e.face,aim)*(1-exp(-7*dt))
    if(controls.duelist&&e.age<.521&&d<4.2){
       const cut=(e.j+e.pattern)%2?-1:1,pace=2.492*sin(PI*e.age/.521)*cut
       mx=cos(aim)*pace;mz=sin(aim)*pace
    }
 }else if(e.alert&&(!p.ride||p.y<3.36)){
  const chase=straight(e.x,e.z,p.x,p.z,.43,min(p.y,e.y)+.231)
  if(!chase&&e.forced<=0){e.route=steer(e);e.forced=.124}
  let direction=chase?aim:e.route??aim
  ori=d<4.96&&line?aim:direction
  e.face+=turn(e.face,ori)*(1-exp(-9*dt))
  const ranged=(caster||boss)&&line&&d>4.31&&d<(boss?9.32:8.92)&&e.rank18<2
  const gap=ranged?7.29:2.281
  if(e.state==='guard'){e.wait=.074;e.state='chase';e.age=0}
  const defend=e.pattern>0&&e.attackN!==e.pattern&&(boss?e.pattern%2===0:e.pattern%3===2)
  if(e.state==='recover'&&d<3.89&&!e.stun&&(defend||e.repeat>0&&e.previous!==17)){
   e.attackN=e.pattern;e.repeat=e.pressure=0;e.state='guard';e.age=0;e.guardCD=2.277;return
  }
  e.state='chase'
  const act=chooseForm(e,d,ranged)
  const dist=rivalForms[act].start||gap+.483
  if(allowStrike18(e,d,aim,ranged)&&(d<dist||ranged)&&abs(turn(e.face,aim))<.612&&!e.wait&&contactWait<=0&&line){
    readyForm(e,act)
  }else{
    ;[mx,mz]=approach18(e,chase,d,direction,gap,aim,line,dt)
  }
 }else{
  const a=sim*.613+e.j*2.801
  let dx=e.ox+1.79*sin(a)-e.x,dz=e.oz+.696*sin(a*1.37)-e.z
  const vel=min(.895,hypot(dx,dz))
  ori=atan2(dx,-dz)
  e.face+=turn(e.face,d<13&&line?aim:ori)*(1-exp(-4.336*dt))
  mx=sin(ori)*vel;mz=-cos(ori)*vel;e.state='idle'
 }
 for(let other of mobs){
  if(e===other||!other.hp)continue
  let l=distTo(e,other)
  if(l>1.526)continue
  let repel=5.52*(1.526-l)/max(.01,l)
  mx+=(e.x-other.x)*repel;mz+=(e.z-other.z)*repel
 }
 const accel=e.state==='chase'?9.18:e.state==='attack'?21:13
 e.vx=damp(e.vx,mx,accel,dt);e.vz=damp(e.vz,mz,accel,dt)
 const beforeX=e.x,beforeZ=e.z
 let dx=(e.vx+e.driftX)*dt,dz=(e.vz+e.driftZ)*dt
 shift(e,dx,dz,.437);e.driftX*=exp(-6.48*dt);e.driftZ*=exp(-6.48*dt)
 d=distTo(e)
 if(!p.ride&&d<1.129&&abs(p.y-e.y-e.air)<1.63){
  let a=aimTo(p,e),sep=max(.002,1.129-d)
  shift(e,sin(a)*sep*.624,-cos(a)*sep*.624,.437)
  shift(p,-sin(a)*sep*.399,cos(a)*sep*.399,.362)
 }
 e.y=land(e.x,e.z)
 const maxAir=max(0,overhead(e.x,e.z,.419)-e.y-e.size*2.236)
 if(e.air>maxAir){e.air=maxAir;e.vy=min(0,e.vy)}
 rivalFootwork(e,beforeX,beforeZ,dt)
}
function update(dt){
 sim+=dt;hunt18();vigilTick();for(let wind of winds)wind.z=min(3,wind.z+dt)
 for(let b of spots)b.z=min(b.z+dt,3)
 flash=max(0,flash-dt);signalT=max(0,signalT-dt);chainT=max(0,chainT-dt);flicker=max(0,flicker-dt)
 if(!chainT)streak=0;shake*=exp(-12*dt)
 gridTimer-=dt;if(gridTimer<0){advanceGrid();gridTimer=.286}
 const prevX=p.x,prevZ=p.z
 playerTick(dt)
 strideTick17(dt,prevX,prevZ)
 hearBells((p.x-prevX)/dt,(p.z-prevZ)/dt)
 birdTick(dt)
 if(p.dash&&p.flame)burnPath()
 const ratio=p.attack?.kind===17?.17:1
 contactWait=max(0,contactWait-dt*ratio)
 for(let e of mobs){guardTick(e,dt*(e.dead?max(.433,ratio):ratio));if(mode==='dead')break}
 for(let j=bolts.length-1;j>=0;j--){
  const b=bolts[j],vel=(b.player?21:8.83*ratio)*dt
  b.life-=dt
  if(winTime&&!b.player)b.life=0
  b.x+=sin(b.spin)*cos(b.pitch)*vel;b.z-=cos(b.spin)*cos(b.pitch)*vel;b.y+=sin(b.pitch)*vel
  const pos=keep(b.x,b.z,.078,b.y)
  if(b.y<land(b.x,b.z)||hypot(b.x-pos.x,b.z-pos.z)>.002)b.life=0
  if(b.life>0){
   if(b.player){
    for(let e of mobs)if(e.hp&&abs(b.y-e.y-e.air-1.09)<1.001&&distTo(b,e)<.631){
     if(b.volley?.has(e)){b.life=0;break}
     b.volley?.add(e)
     damageEnemy(e,b.owner?98:51,18,4.36);if(e.state==='recover')e.stagger=.594;b.life=0;break
    }
   }else if(p.attack?.kind===25&&distTo(b)<1.96&&abs(b.y-p.y-1.23)<1.05&&abs(angleTo(b))<1.244&&
      p.attack.times.some(f=>abs(f*p.attack.duration-p.attack.age)<.091)&&straight(p.x,p.z,b.x,b.z,.038,b.y)){
      // Only a passing edge deflects a star. Nothing shields the back.
      b.player=true;b.birth=sim;b.life=1.741;b.spin=aimTo(b,b.owner);b.pitch=atan2(b.owner.y+1.22-b.y,distTo(b,b.owner))
      splinter(b.x,b.y,b.z,b.c,19,.83);tone('triangle',599,1255,.084,.269);p.focus=min(p.focus+12,100)
      notice('Twin currents   ·   Return',.817)
   }else if(distTo(b)<.68&&abs(b.y-p.y-1)<1.016){
    if(hitPlayer(b.owner,18,true)){
      b.player=true;b.birth=sim;b.life=1.741;b.spin=aimTo(b,b.owner);b.pitch=atan2(b.owner.y+1.22-b.y,distTo(b,b.owner))
    }else b.life=0
   }
  }
  if(b.life<=0){splinter(b.x,b.y,b.z,b.c,16);retireOrb(b);bolts.splice(j,1)}
  else if(rand()<.43)splinter(b.x,b.y,b.z,b.c,1,.41)
 }
 for(let i=ashes.length-1;i>=0;i--){
  let q=ashes[i];q.age+=dt
  q.x+=q.dx*dt;q.dy-=12.8*dt;q.y+=q.dy*dt;q.z+=q.dz*dt
  if(q.age>q.life)ashes.splice(i,1)
 }
 for(let i=ripples.length-1;i>=0;i--){
  let r=ripples[i];r.age+=dt
  if(r.age>.38){scene.remove(r.o);r.o.geometry.dispose();r.o.material.dispose();ripples.splice(i,1)}
 }
}
function animateEnemy(e,t,mirror){
 const f=e.f,d=distTo(e)
 f.trail.visible=false;e.heel.visible=e.orb.visible=false
 f.actor.visible=false;e.casts=e.cameraVisible=e.reflected=false
 if(e.dead>=1.12)return
 bodySphere.center.set(e.x,e.y+1.079+e.air,e.z)
 bodySphere.radius=e.size*(e.state==='attack'?3.74:3.26)
 e.cameraVisible=mainSight.intersectsSphere(bodySphere)
 e.reflected=mirror&&d<=(economy?11:23)&&waterSight.intersectsSphere(bodySphere)
 e.casts=!economy&&d<16.62
 if(!e.cameraVisible&&!e.reflected&&!e.casts)return
 f.actor.visible=true
 f.root.visible=true
 const far=d>(f.far?15:16.5)
 if(far!==f.far){
  f.far=far
  for(const [o,a,b] of f.details)o.geometry=far?b:a
 }
 let wind=e.state==='rift'?ss(0,.82,e.age)*(1-ss(.87,1.056,e.age)):e.state==='wind'?ss(0,e.duration,e.age):0,
 atk=e.state==='attack',u=atk?sat(e.age/(e.art?.end||.58)):0,
 power=atk?sin(PI*u):0,hit=sat(e.stagger*2),guard=e.deflection
 const coil=wind+(atk?1-ss(0,.29,u):0),strike=ss(.08,.528,u)*(1-ss(.67,1,u)),fade=ss(.008,.916,e.dead)
 const speed=e.walk
 Object.assign(f,{step:e.step,vx:speed,x:0,y:e.air,reel:hit,fall:.716*ss(0,.446,e.dead),arc:.54+sin(t*3+e.j)*.072+1.53*coil-1.341*strike+guard*.799,
 lunge:power*.83,win:0,guard,land:0,lean:.18*power+speed*.048,bend:.27*hit,coil:coil*.493,twist:.76*power-.623*coil+guard*.32,
 sweep:coil*.62-strike*.91,poke:power*.77,attack:null,crouch:0,spin:0,flash:e.hurt,range:d,crumple:hit*.23,tumble:0,dash:0,flip:0})
 const edge=duelPose(e,f,t)
 f.feet=sg.map(k=>walkBoots18(e,k))
 if(e.state==='rift'){
   f.bend=.711*ss(.813,1,e.age)*(1-ss(1.34,1.71,e.age))
   f.arc=wind*2.08-.697*f.bend;f.crouch=f.bend;f.y=sin(PI*sat(e.age/.941))*.513
 }
 // A perfect parry knocks the blade off line and opens the chest. Let
 // the arm solver follow the grip as the counter turns the shoulders.
 const stay=1-ss(.071,.45,e.dead)
 const open=e.answer*stay,sway=e.swat*stay,shock=e.staggerPose*stay
 f.opened=open
 f.flinch=sway
 f.arc=lerp(f.arc,.167,open)+sway*.487-guard*.379
 f.sweep+=open*2.39+guard*2.31+sway*1.257
 f.twist+=open*.637+sway*.713
 f.bend+=shock*.286+open*.19
 f.crouch+=open*.169+shock*.104
 f.reel=lerp(f.reel,.453,open)
 f.lean-=open*.139
 f.feet[0].x-=open*.142
 f.feet[1].y+=shock*.087
 reelStance(e,f)
 if(e.dead){
   const fwd=ss(.048,.437,e.dead)
   f.arc=lerp(f.arc,-.442,fwd)
   f.sweep=lerp(f.sweep,2.447,fwd)
   f.twist=lerp(f.twist,.342,fwd)
   f.reel*=1-fwd;f.lean=.19*fwd;f.crouch=.135*fwd;f.bend=.233*fwd
   f.vx*=1-fwd;f.y*=1-ss(.001,.593,e.dead)
   f.flash*=1-ss(0,.144,e.dead)
 }
 settleForm(e,f)
 e.drawn=sim
 blendBody18(e,f,e.state==='attack');placeFeet(e,f)
 pose(f,t)
 animateVisage(e,f,t)
 f.root.rotation.y+=PI/2-e.face
 f.root.position.z=e.z-f.root.position.x*cos(e.face)
 f.root.position.x=e.x+f.root.position.x*sin(e.face)
 f.root.position.y+=e.y-.049*fade
 f.root.rotation.z-=.104*fade
 f.root.scale.setScalar(e.size*(1-.941*ss(.819,1.128,e.dead)))
 const onStair=e.z< -30&&e.z> -38
 e.heel.scale.y=onStair?.419:1
 e.heel.visible=true;e.heel.position.set(e.x,onStair?treadSurface(e.z)+.027:max(.014,e.y+.024),e.z);e.heel.material.opacity=(1-fade)*.862*(1-sat(e.air)*.687)
 f.root.updateMatrixWorld(true)
 sweepWake(e,edge)
 if(!e.dead&&(wind>.05||power>.1||e.hurt)){
  e.orb.visible=true
  f.sword.localToWorld(e.orb.position.set(1.54,.106,0))
  e.orb.material.color.set(e.kind==='cast'?(e.role==='frost'?0x5bcaff:0xff6a16):e.f.light)
  e.orb.material.opacity=ss(.53,1.29,e.orb.position.distanceTo(eye.position))*.73*(wind+.457*power+edge*.436+e.hurt*3);e.orb.scale.setScalar(.657+wind*.691+.41*power)
 }
}
function effectTick(){
 stepDouble(sim)
 const taro=mobs[mobs.length-1]
 riftFX.visible=taro.state==='rift'
 if(riftFX.visible){
   let r=taro.age
   riftFX.position.set(taro.x,taro.y+.074,taro.z)
   riftFX.scale.setScalar(1)
   for(let [i,m] of riftFX.children.entries()){
     let radius=r<.94?.6+(1-r/.94)*(.963+i*.321):.6+(r-.94)*11
     m.scale.setScalar(radius)
     m.material.opacity=(r<.94?.43:.931)*(1-ss(1.48,1.71,r))
   }
 }
 for(let [i,q] of ashes.entries()){
  D.position.set(q.x,q.y,q.z);D.quaternion.setFromUnitVectors(axis,emberFlight.set(q.dx,q.dy,q.dz).normalize());D.rotateY(q.spin+q.age*3.5)
  const k=1-q.age/q.life
  D.scale.set(q.w*k*.666,q.h*k*.68,q.w*k*.666);D.updateMatrix()
  particles.setMatrixAt(i,D.matrix);particles.setColorAt(i,q.c)
 }
 particles.count=ashes.length;particles.instanceMatrix.needsUpdate=true
 if(particles.instanceColor)particles.instanceColor.needsUpdate=true
 for(let b of bolts)turnStar(b)
 for(let r of ripples){r.o.scale.setScalar(r.radius*(1-(1-r.age/.38)**2));r.o.material.opacity=.66*(1-r.age/.38)}
 bell.rotation.x=activeBell?sin((sim-nextRing)*5)*.216*exp(-(sim-nextRing)*.83):0
}
mobs.push(...castPlaces());stepImage=forgeDouble();beginVigil();restart()

