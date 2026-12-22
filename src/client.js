const gameCanvas=R.domElement,mark=$('marks'),ink=mark.getContext('2d')
let lastTime=0,bank=0,frames=0,hiddenHud=false,lastMood=0,track=0,slideInfo=0,pointerFallback=false,locked=false,camBase=.22,elapsed=0
let pointerTouch={},lastXY=null
let optionsKey='halflight.shrinefall.1'
function saveOptions(){
 controls.sens=Number($('sensitivity').value)*.001;controls.motion=$('still').checked?.177:1;controls.difficulty=$('casual').checked?.55:1;controls.duelist=$('duelist').checked
 if(economy!==$('light').checked||nativeRes!==$('native').checked){economy=$('light').checked;nativeRes=$('native').checked;resize()}
 muted=!$('audio').checked
 if(master)master.gain.setTargetAtTime(muted?0:.52,ctx.currentTime,.017)
 try{localStorage.setItem(optionsKey,JSON.stringify([controls.sens,controls.motion,controls.difficulty,economy,muted,nativeRes,controls.duelist]))}catch{}
}
try{
 let [s,m,d,e,a,n,hard]=JSON.parse(localStorage.getItem(optionsKey)||'[]')
 $('sensitivity').value=s?1000*s:1.82;$('still').checked=m<1;$('casual').checked=d<1;$('audio').checked=!a;$('light').checked=e??economy;$('native').checked=!!n;$('duelist').checked=!!hard
}catch{}
saveOptions()
for(let o of document.querySelectorAll('input'))o.oninput=saveOptions
function music(){
 if(!ctx||ctx.state!=='running')return
 if(!bed&&anthem){
  bed=ctx.createBufferSource();bed.buffer=anthem;bed.loop=true;bedVolume=ctx.createGain()
  bedVolume.gain.value=.028;bed.connect(bedVolume);bedVolume.connect(master);bed.start()
  const wind=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),vca=ctx.createGain()
  wind.buffer=noise;wind.loop=true;bp.type='lowpass';bp.frequency.value=291;vca.gain.value=.221
  wind.connect(bp);bp.connect(vca);vca.connect(master);wind.start()
 }
 const danger=mobs.some(e=>e.hp&&e.alert&&distTo(e)<8.6)
 if(ctx.currentTime>lastMood){
  lastMood=ctx.currentTime+.19
  if(bedVolume)bedVolume.gain.setTargetAtTime(winTime?.35:danger?.64:.413,ctx.currentTime,.512)
  if(ctx.currentTime>track){
   let a=pick([97.99,130.81,146.83,195.99])
   if(!danger||!bed){bow(a,2.4,.046,-.46);bow(a*1.5,2.7,.062,.36,.076)}
   if(!bed)drum(a*.61,danger?.381:.141)
   track=ctx.currentTime+(bed?6.76:1.03)
  }
 }
}
function dimMusic(){if(ctx?.state==='running')ctx.suspend().catch(()=>{})}
function activate(){
 if(!window.ready)return
 if(mode==='dead'){restart();camBase=p.y}
 if(mode==='menu'){p.yaw=0;p.pitch=.066}
 mode='play';lastTime=performance.now();bank=0;lastXY=null
 formGuide.closeGuide();$('home').hidden=true;$('frame').hidden=false;$('touch').hidden=!touch
 if(!touch){
   pointerFallback=false
   try{const r=gameCanvas.requestPointerLock();r?.catch(()=>{pointerFallback=true;notice('Move to look   ·   Click to cut')})}catch{pointerFallback=true}
 }
 audioStart();if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 if(sim<.01){tone('triangle',281,627,.081,.271);gust(710,1491,.352,.289,.48)}
}
function exitControl(){
 if(mode==='play')mode='pause'
 keys.clear();clearGuardInput();gesture.length=0;pointerTouch={};p.drawing=false;p.padX=p.padY=0;p.padRun=false
 $('touch').hidden=true;$('frame').hidden=true;$('home').hidden=false
 if(document.pointerLockElement)document.exitPointerLock()
 let dead=mode==='dead'
 $('title').textContent=dead?'Fallen':winTime?'Dawn returns':'Shrinefall'
 $('mission').textContent=dead?defeated+' of '+mobs.length+' rivals defeated. The bell still waits.':winTime?'All eleven blades are at rest. Walk the island or start again.':'The Glass Sea waits for you.'
 $('go').textContent=dead?'Rise again':'Resume'
 $('retry').hidden=dead
 ink.clearRect(0,0,innerWidth,innerHeight)
 dimMusic()
}
$('go').onclick=activate
$('help').onclick=formGuide.toggle
$('retry').onclick=()=>{restart();p.padX=p.padY=0;camBase=p.y;activate()}
$('close').onclick=formGuide.closeGuide
document.addEventListener('pointerlockchange',()=>{
 let active=!!document.pointerLockElement
 if(locked&&!active&&mode==='play')exitControl()
 locked=active
})
addEventListener('blur',()=>{if(mode==='play')exitControl()})
addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')exitControl()})
window.oncontextmenu=e=>e.preventDefault()
addEventListener('keydown',e=>{
 if(e.repeat)return
 let k=e.code
 if(k==='KeyY'&&mode==='play'){heroOn17=!heroOn17;return}
 if(mode!=='play'){
  if(!$('manual').hidden){if(k==='Escape')formGuide.closeGuide();return}
  if(k==='Enter'&&e.target.tagName!=='BUTTON')activate()
  return
 }
 if(['Tab','Space','ControlLeft','ShiftLeft','KeyF'].includes(k))e.preventDefault()
 keys.add(k)
 if(k==='Escape'||k==='KeyP'){exitControl();return}
 if(k==='KeyM'){$('audio').checked=!$('audio').checked;saveOptions();notice(muted?'Sound off':'Sound on')}
 if(k==='KeyH')hiddenHud=!hiddenHud
 if(k==='KeyF')lockTarget()
 if(k==='BracketLeft'||k==='BracketRight')cycleTarget(k==='BracketRight'?1:-1)
 if(k==='KeyE')dash()
 if(k==='KeyB')ringBell()
 if(k==='KeyG')silkPull()
 if(k==='KeyT')castFang()
 if(k==='Space')jump()
 let a={KeyR:16,KeyQ:17,KeyX:18,KeyJ:1,Digit1:5,Digit2:12,Digit3:13,Digit4:14,KeyV:2,KeyZ:3}[k]
 if(a)requestStrike(a)
 if(k==='KeyK')holdGuard('key')
})
addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='KeyK')dropGuard('key')})
function beginDraw(){
 if(p.snare){p.snare.choice=1;return}
 if(p.ride){leaveCarp(true);return}
 if(p.hold){
   if(canReturnCut())requestStrike(1)
   return
 }
 gesture.length=0;p.traced=null;p.brushTime=sim;p.brushDist=0;p.drawing=true;p.traceX=p.traceY=0;gesture.push([0,0])
}
function drawPoint(dx,dy){
 const prev=gesture[gesture.length-1],px=prev[0]+dx,py=prev[1]+dy
 gesture.push([px,py])
 // One short breath of air on long strokes. Integrate actual travel so
 // a high-polling mouse never adds voices to the mix.
 p.brushDist+=hypot(dx,dy)
 if(p.brushDist>42&&sim-p.brushTime>.105){
   const h=sat(-py/192,-1,1),k=sat(p.brushDist/121)
   gust(797+214*h,421+171*h,.049+.066*k,.154,sat(.006*px,-.69,.69),.045,0,1.56)
   p.brushDist=0;p.brushTime=sim
 }
 if(gesture.length>512){
   for(let j=1;j<=256;j++)gesture[j]=gesture[j*2]
   gesture.length=257
 }
 p.traceX=sat(px/121,-1,1);p.traceY=sat(py/121,-1,1)
}
function readDraw(){
 const tip=gesture.at(-1)
 if(p.traced!==tip){p.chosen=readStroke(gesture,26);p.traced=tip}
 return p.chosen
}
function releaseDraw(){
 if(!p.drawing)return
 let k=readDraw()
 p.drawing=false;gesture.length=0;requestStrike(k)
}
function look(dx,dy){
 if(abs(dx)>700||abs(dy)>600)return
 p.yaw+=dx*controls.sens;p.pitch=sat(p.pitch-dy*controls.sens,-1.34,1.34)
 p.swayX=sat(p.swayX+dx*.004,-1,1);p.swayY=sat(p.swayY+dy*.004,-1,1)
}
addEventListener('wheel',e=>{
 if(mode!=='play'||touch||!autoFocus||!e.deltaY||e.ctrlKey)return
 e.preventDefault();cycleTarget(e.deltaY)
},{passive:false})
addEventListener('mousemove',e=>{
 if(mode!=='play'||touch)return
 if(p.drawing)drawPoint(e.movementX,e.movementY)
 else if(locked||pointerFallback)look(e.movementX,e.movementY)
})
addEventListener('mousedown',e=>{
 if(mode!=='play'||touch)return
 if(e.button===0)beginDraw()
 if(e.button===2)holdGuard('mouse')
 if(e.button===1)lockTarget()
})
addEventListener('mouseup',e=>{
 if(mode!=='play'||touch)return
 if(e.button===0)releaseDraw()
 if(e.button===2)dropGuard('mouse')
})
addEventListener('pointerdown',e=>{
 if(mode!=='play'||e.pointerType!=='touch')return
 let a=e.target.dataset.a
 let o=pointerTouch[e.pointerId]={a:a||(e.clientX<innerWidth*.42?'walk':'look'),x:e.clientX,y:e.clientY}
 if(a==='hook')castFang()
 if(a==='pull')silkPull();if(a==='ice')requestStrike(18);if(a==='focus')lockTarget();if(a==='bell')ringBell()
 if(a==='cut')beginDraw();if(a==='kick')requestStrike(16);if(a==='power')requestStrike(17)
 if(a==='guard')holdGuard(e.pointerId);if(a==='jump')jump();if(a==='dash')dash();if(a==='pause')exitControl()
})
addEventListener('pointermove',e=>{
 let u=pointerTouch[e.pointerId];if(!u)return
 let dx=e.clientX-u.x,dy=e.clientY-u.y
 if(u.a==='walk'){p.padX=sat(dx/36,-1,1);p.padY=sat(-dy/36,-1,1);p.padRun=hypot(dx,dy)>59}
 else{if(u.a==='look')look(dx*2.612,dy*2.612);if(u.a==='cut'&&p.drawing)drawPoint(dx,dy);u.x=e.clientX;u.y=e.clientY}
})
function endTouch(e){
 const u=pointerTouch[e.pointerId];if(!u)return
 if(u.a==='walk'){p.padX=p.padY=0;p.padRun=false}
 if(u.a==='guard')dropGuard(e.pointerId)
 if(u.a==='cut'){
   if(e.type==='pointercancel'){p.drawing=false;gesture.length=0}
   else releaseDraw()
 }
 delete pointerTouch[e.pointerId]
}
addEventListener('pointerup',endTouch);addEventListener('pointercancel',endTouch)
let marked=null,markLife=0,lossTime=-2
function overlay(){
 const W=innerWidth,H=innerHeight,x=W/2,y=H/2
 if(mark.width!==W||mark.height!==H){mark.width=W;mark.height=H}
 ink.clearRect(0,0,W,H)
 $('hud').hidden=hiddenHud
 $('mist').style.opacity=flash*1.47+sat(1-p.hp/49)*.394
 $('impact').style.opacity=flicker*2.41
 if(mode!=='play'||hiddenHud)return
 if(p.drawing&&gesture.length>1){
  brushCut(ink,gesture,x,y)
 }
 if(p.impact>0){
  ink.strokeStyle='#fff3c9';ink.lineWidth=2
  for(let a of sg)for(let b of sg){ink.beginPath();ink.moveTo(x+5*a,y+5*b);ink.lineTo(x+a*12,y+b*12);ink.stroke()}
 }
 if(flash>0){ink.beginPath();ink.arc(x,y,H*.138,threat-PI*.58,threat-PI*.42);ink.strokeStyle='rgba(255,98,57,'+sat(flash*5)+')';ink.lineWidth=4;ink.stroke()}
 if(keys.has('Tab'))fieldChart(W,H)
 const area=p.ride?'Above the Glass Sea':p.z< -37?'Hall of the Last Bell':p.z< -29?'The Ascent':p.x< -10?'Ashen Orchard':p.x>10?'Lantern Vale':p.z<2?'The Glass Sea':'Sunset Approach'
 $('district').textContent=area
 $('vital').textContent=Math.ceil(p.hp);$('health').style.transform='scaleX('+sat(p.hp/200)+')';$('stamina').style.transform='scaleX('+sat(p.endurance/100)+')'
 $('score').textContent=String(defeated).padStart(2,'0')+' / '+mobs.length
 $('charge').style.background='conic-gradient(#93fff6 '+p.focus+'%, #836745 0%)'
 $('stored').textContent=p.focus>=100?'Ready':Math.floor(p.focus)+'%'
 const preview=p.drawing&&gesture.length>4&&!keys.has('Tab')?styles[readDraw()][0]:''
 $('notice').classList.toggle('preview',!!preview)
 $('notice').textContent=preview||(signalT?signal:chainT&&streak>=2?streak+'   ×   chain':'')
 $('notice').style.opacity=preview?1:signalT?sat(signalT*6):sat(chainT*5)
 const dock=nearPier(),flight=p.ride,shrine=nearRelic(),wick=nearLantern(),near=!!wick||!!dock||!!flight||!!shrine||hypot(p.x,p.z+45.37)<4&&p.bellCD<=0
 $('bellButton').hidden=!near;$('bellButton').textContent=flight?'Land':dock?'Ride':shrine?'Bind':wick?'Wake':'Ring'
 if(touch)document.querySelector('[data-a="ice"]').textContent=phoenix.stage==='ready'?'Send':'Ice'
 const note=$('interact')
 note.classList.toggle('aloft',!!flight)
 note.classList.toggle('starLock',!!flight?.aim?.target)
 note.hidden=touch||!near||keys.has('Tab')
 if(flight){
   const label=flight.aim?.target?.f.name
   note.hidden=note.hidden||!!flight.drop||flight.age<1.964
   note.textContent='Click   ·   Starfall'+(label?' on '+label:'')+'     /     Space   ·   Land'
   $('target').hidden=true
 }else if(dock){
   note.textContent=p.tideCD?'Kohaku   ·   '+Math.ceil(p.tideCD)+'s':'B   ·   Ride the cloud koi'
 }else if(wick&&!shrine){
   note.textContent='B   ·   Wake Firecrest'
 }else if(near){
   note.textContent=shrine?'B   ·   '+shrine.title+'   /   '+(shrine.moon?'Frost Fan':'Sunfire'):winTime&&sim-winTime>=8.22?(vigil.goal?'B   ·   Call the eclipse':'B   ·   Call the dawn'):'B   ·   Ring the bell'
 }
 $('moonPower').hidden=!p.frost;$('dawnPower').hidden=!p.flame
 const held=phoenix.stage==='ready',cooling=phoenix.stage==='cool'
 const ember=$('birdPower')
 ember.hidden=!!flight||(!held&&!cooling)
 ember.classList.toggle('cooling',cooling)
 if(!ember.hidden){
   const line=cooling?'Lanterns  ·  '+Math.ceil(11-sim+phoenix.last)+'s':touch?'✧ Firecrest':'X  ·  Firecrest'
   if(ember.textContent!==line)ember.textContent=line
 }
 if(flight)return
 const snare=p.snare
 if(snare&&!touch&&!keys.has('Tab')){
    note.hidden=false
    note.textContent=snare.choice===1?'Twin fangs':snare.choice===2?'Cloud split':'Click   ·   Twin fangs     /     Space   ·   Cloud split'
 }
 if(phoenix.stage==='off'&&!p.hookSeen&&!touch&&!keys.has('Tab')&&!near&&!p.attack&&!p.drawing&&!p.hold&&!p.pull&&sim>1.17&&sim<9.36&&canHook(mobs[0])&&distTo(mobs[0])>3.74){
    note.hidden=false;note.textContent='T   ·   Dragon Hook'
 }
 if(!touch&&!keys.has('Tab')&&!near&&!snare&&!p.attack&&!p.pull){
   if(p.petals){
     note.hidden=false;note.textContent='Click   ·   Thousand petals'
   }else if(mapleEdge()){
     note.hidden=false;note.textContent='Shift + Space   ·   Petal vault'
   }
 }
 let e=autoFocus&&foe?foe:selectTarget(.912,12)
 combatCue(W,H,e)
 $('target').hidden=!e
 if(!e)marked=null
 if(e){
  if(e!==marked||markLife<e.hp||lossTime>sim){marked=e;markLife=e.hp;lossTime=sim}
  if(e.hp<markLife&&e.damagedAt>lossTime)lossTime=e.damagedAt
  const trail=lerp(markLife,e.hp,ss(.073,.435,sim-lossTime))
  if(sim-lossTime>.435)markLife=e.hp
  $('wound').style.transform='scaleX('+sat(trail/e.strength)+')'
  $('target').classList.toggle('lockedName',autoFocus)
  $('enemyHealth').textContent=Math.ceil(e.hp)
  $('enemyName').textContent=e.f.name+(e.state==='wind'?'   ✦':e.state==='guard'?'   ◈':'')
  $('enemyBar').style.transform='scaleX('+sat(e.hp/e.strength)+')'
 }
}


// Main eye and shallow-water reflection share the same world pose.
R.info.autoReset=false
const start=performance.now()
let renderMark=0,shadowX=Infinity,shadowZ=Infinity
eye.layers.enable(1)
R.shadowMap.autoUpdate=false
// Cache the static garden shadow. Moving actors use separate contact shadows.
function sunFollow(){
 if(abs(p.x-shadowX)<4&&abs(p.z-shadowZ)<4)return
 shadowX=Math.round(p.x/5)*5;shadowZ=Math.round(p.z/5)*5
 sun.position.set(shadowX-21,27,shadowZ-37);sun.target.position.set(shadowX,0,shadowZ-3.1)
 R.shadowMap.needsUpdate=true
}
const mainSight=new T.Frustum(),waterSight=new T.Frustum(),bodySphere=new T.Sphere(),clipPlanes=new T.Matrix4()
scene.matrixAutoUpdate=false
scene.matrixWorldAutoUpdate=false
function paint(t){
 R.info.reset();eye.updateMatrixWorld()
 let f=eye.getWorldDirection(v())
 mainSight.setFromProjectionMatrix(clipPlanes.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse))
 const mirror=!economy||frames%2===0||mode==='lab'

 if(mirror){
  mir.copy(eye);mir.layers.set(0);mir.layers.enable(3);mir.position.y*=-1;mir.up.set(0,-1,0);mir.lookAt(mir.position.x+f.x,mir.position.y-f.y,mir.position.z+f.z);mir.updateMatrixWorld()
  proj.multiplyMatrices(mir.projectionMatrix,mir.matrixWorldInverse)
  waterSight.setFromProjectionMatrix(proj)
 }
 for(let e of mobs)animateEnemy(e,t,mirror)
 scene.updateMatrixWorld()
 loosenArmor()
 soleLight()
 duelingLight.paint()
 if(mirror){
  sea.visible=false;field.visible=false;sky.position.copy(mir.position);sky.updateMatrixWorld()
  R.setRenderTarget(reflection)
  for(let e of mobs){
    e.f.actor.visible=e.reflected
    if(e.reflected&&!e.f.far)for(let [part,,small] of e.f.details)part.geometry=small
  }
  for(const leaves of canopyBatches)leaves.geometry=rippleLeaf
  R.render(scene,mir)
  for(let e of mobs)if(e.reflected&&!e.f.far)for(let [part,full] of e.f.details)part.geometry=full
  for(const leaves of canopyBatches)leaves.geometry=mapleGeo

  sea.visible=true;field.visible=true;R.setRenderTarget(null);R.shadowMap.autoUpdate=false
 }
 for(let e of mobs)e.f.actor.visible=e.cameraVisible
 sky.position.copy(eye.position);sky.updateMatrixWorld();R.render(scene,eye)
 R.autoClear=false;R.clearDepth();if(!heroOn17)R.render(view,lens);R.autoClear=true
}
function draw(t,dt=.016){
 const m=controls.motion
 camBase=p.ground?damp(camBase,p.y,18,dt):p.y
 const aim=p.yaw, bob=p.moving*sin(p.stride*2)*.026
 eye.position.set(p.x,camBase+1.681-.681*p.duck+m*(bob+.009*cos(t*2.7)-.143*p.dip),p.z)
 if(!p.ride)eye.position.y=min(eye.position.y,overhead(p.x,p.z)-.145)
 eye.rotation.set(p.pitch+m*(shake*.023*sin(t*49)+.0017*cos(p.stride*2)*p.moving),-aim,m*(-p.swayX*.057-.036*p.slidePose-.027*p.lateral-.026*p.springSide*sin(PI*sat(p.spring/.362))+.017*shake*sin(t*31)+.002* sin(p.stride)*p.moving),'YXZ')
 eye.fov=max(68,Math.atan(.826/eye.aspect)*360/PI)+m*(p.run*5.7+7.86*p.dashPulse+3.12*p.slidePose+2.55*sin(PI*sat(p.spring/.362))-6*p.guard)
 stride17(t,dt);eye.updateProjectionMatrix()
 sea.material.uniforms.actors.value.set(p.x,p.z)
 sunFollow()
 eclipse.value=(p.attack?.kind===17?.86:.011)+flicker
 effectTick();weaponFrame(p,t);birdFrame(t);paintPetals(t);knitSilk();chainFrame(t);weather(t);ritualFrame(t);vigilFrame(t);tideFrame(t)
 shatter17.render();paint(t);overlay();frames++
}
scene.add(sun.target)
function loop(t){
 let delta=sat((t-lastTime)/1000,0,.104);lastTime=t;elapsed+=delta
 if(mode==='play'){
   bank+=delta
   while(bank>=stepTime){
    if(mode==='play')update(stepTime)
    bank-=stepTime
   }
   draw(sim,delta);music()
 }else if(mode==='menu'&&t-renderMark>38){
   let a=elapsed*.241
   p.yaw=-.103+.038*sin(a);p.pitch=.086+.007*sin(a*1.67)
   for(let e of mobs)e.face=aimTo(e,p)+.091*sin(a)
   draw(elapsed,delta);renderMark=t
 }
 requestAnimationFrame(loop)
}
function details(){
 return {mode,sim,defeated,hits,hp:p.hp,focus:p.focus,foes:mobs.map(e=>[e.f.name,e.hp,e.state,+distTo(e).toFixed(2)]),pos:[p.x,p.y,p.z,p.yaw,p.pitch],lock:locked,draws:R.info.render.calls,tris:R.info.render.triangles}
}
if(Q.has('test')){
 Object.assign(window,{details,lab:{p,mobs,get playerRig(){return fhero17},bodyState:()=>step17,treeShrines,mapleEdge,mapleArt,plantLayers,firecrest,phoenix,nearLantern,markerLamps,callingEmber,flareRibbon,lintelMusic,chimeBrass,chimeTongues,chimeNotes,talon,hookTarget,castFang,canHook,koiPier,shoal,nearPier,crownClearance,leaveCarp,fromSky,openSky,tideLandings,vigil,memorialInlay,treadSurface,stepImage,animateEnemy,readyForm,controls,win:()=>winTime,grip,blade,left,bracers,tipRay,guardRay,bladeWake,mudra,canReturnCut,beginDraw,shrines,nearRelic,perches,overhead,walkingHeight,walls,clearPull,silkTarget,silkPull,reachable,advanceGrid,pathCost,cell,aimTo,steer,bolts,ripples,lockTarget,cycleTarget,activeTarget:()=>autoFocus?foe:null,currentWakes,drawPoint,orbShot,releaseDraw,look,dash,jump,keys,draw,step:update,readStroke,land,keep,straight,activate,requestStrike,guardOn,ringBell,selectTarget,restart,pose,R,scene,view,eye,sim:()=>sim},testFrame(x=0,z=13.6,yaw=0,pitch=.064){
  mode='lab';restart();$('home').hidden=true;$('frame').hidden=true;Object.assign(p,{x,z,yaw,pitch,y:land(x,z)});camBase=p.y
  for(let e of mobs)e.face=aimTo(e,p)
  draw(1);return [R.info.render.triangles,R.info.render.calls]
 }})
}
Promise.all(requests).then(async()=>{
 for(let e of mobs)e.face=aimTo(e,p)
 if(touch)$('mission').textContent='Drag left to run and right to look. Tap Cut or draw a move.'
 // Batch the material programs for both color spaces before the first
 // draw. The water reflection uses a linear target and separate variants.
 // The browser can compile them together instead of stalling per draw.
 R.compile(scene,eye)
 R.compile(view,lens)
 R.setRenderTarget(reflection)
 try{R.compile(scene,mir)}finally{R.setRenderTarget(null)}
 draw(.01)
 window.ready=true
 $('load').hidden=true
 lastTime=performance.now();requestAnimationFrame(loop)
}).catch(e=>{console.error(e);$('load').textContent='Unable to open the island. Reload the local file.'})


