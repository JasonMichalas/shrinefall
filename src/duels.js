// Every move has a clock shared by the feet, wrists, sound and contact tests.
// Beat times start at the end of the wind-up. No animation depends on fps.
function form(wind,end,reach,travel,hits,options={}){
 return {wind,end,reach,travel,hits, ...options}
}
const rivalForms={
 // hit time, damage, path through the guard
 1:form(.625,.59,2.77,.57,[[.212,19,'down']],{lean:.37}),
 2:form(.668,.79,2.79,1.959,[[.409,21,'back']],{air:.681,spin:-1,start:4.29}),
 3:form(.906,.81,2.957,.72,[[.351,29,'hammer']],{slam:1,lean:.614}),
 4:form(.512,1.088,2.67,.67,[[.183,11,'jab'],[.47,11,'jab'],[.789,13,'jab']],{lean:.214}),
 5:form(.743,.626,2.791,1.74,[[.286,19,'jab']],{back:.874}),
 6:form(.697,1.272,2.847,1.117,[[.271,15,'back'],[.849,15,'high']],{spin:1}),
 7:form(.924,.844,3.019,1.851,[[.442,29,'hammer']],{air:.742,slam:1,lean:.47,start:4.16}),
 8:form(.739,1.19,2.747,.84,[[.263,13,'low'],[.809,16,'rise']]),
 9:form(.549,.693,2.848,1.896,[[.247,25,'jab']],{start:4.09,flash:true}),
 10:form(.692,.754,3.041,1.061,[[.359,22,'jab']],{spin:1,start:3.251}),
 11:form(.731,1.177,2.698,1.42,[[.298,14,'back'],[.825,15,'down']],{air:.71,start:3.784}),
 kick:form(.495,.73,2.39,.562,[[.338,14,'foot']],{label:'Iron heel'}),
 cut:form(.621,.575,2.689,.61,[[.207,19,'back']],{label:'Crosscut'}),
 sweep:form(.668,.727,2.749,.72,[[.324,18,'high']],{label:'High wheel',spin:1}),
 cast:form(.856,.55,0,0,[[.18,0,'star']],{label:'Star cast'})
}
function chooseForm(e,d,ranged){
 if(ranged)return 'cast'
 if(!e.pattern||e.pattern%2===0||d>2.91||e.kind==='cast')return e.id
 if(e.pattern%6===1&&d<2.573)return 'kick'
 if(e.pattern%6===3)return 'sweep'
 return 'cut'
}
function readyForm(e,action){
 const form=rivalForms[action]
 e.art=form;e.kind=action;e.state='wind';e.age=0;e.pattern++
 e.beat=0;e.cue=0;e.launched=false;e.swing=false
 e.duration=form.wind*(e.role==='champion'&&e.phase===2?.788:1)
 e.duration*=controls.duelist?.911:1
 // Never accelerate the impacts, even in the optional harder mode.
 const last=form.hits[form.hits.length-1][0]
 contactWait=e.duration+last+(controls.duelist?.142:.265)
 gust(242,670,.216,e.duration,.22,.094)
 tone('triangle',123+e.id*6,151+e.id*7,.063,.21)
 if(form.air)tone('sine',222,491,.076,.31)
 if(form.slam)drum(79,.352)
}
function gatherForm(e,dt,aim){
 const art=e.art,t=e.age/e.duration,left=e.duration-e.age
 if(t<.68)e.face+=turn(e.face,aim)*(1-exp(-11*dt))
 let pace=0
 if(art.back&&t<.67)pace=-art.back*sin(PI*t/.67)*PI/(1.34*e.duration)
 if(art.air&&!e.launched&&left<=art.air-art.hits[0][0]-(art.slam?0:.103)){
   e.launched=true
   // Leave the ground late, arriving at impact as the blade descends.
   const flight=left+art.hits[0][0]+(art.slam?0:.103)
   e.vy=8.5*flight
   if(e.y<.01)ripple(e.x,e.z,.65)
   gust(315,1386,.312,.238,.137)
 }
 if(left<=0){
   e.state='attack';e.age=0
 }
 return pace
}
function playForm(e,d,aim,line){
 const art=e.art,t=e.age
 const beat=art.hits[e.beat]
 const [hit,damage,move]=beat||[9,0,'']
 let speed=0
 if(beat&&move!=='star'){
   // An evasive sidestep after a commitment has started can evade every
   // remaining stroke. There is no late rotation to follow the player.
   const runup=e.beat?min(.194,(hit-art.hits[e.beat-1][0])*.65):hit
   const u=sat(1+(t-hit)/runup)
   const travel=art.travel*(e.beat?.255:1)
   const halt=(move==='foot'?1.72:move==='jab'?2.52:move==='hammer'?2.215:2.312)*e.size
   speed=min(travel*PI*.5*sin(PI*u)/runup,max(0,(d-halt)*13.2))
   if(e.cue===e.beat&&t>=hit-.102){
     if(art.flash){
       gust(2101,131,.321,.28,.563)
       splinter(e.x,e.y+.348,e.z,e.f.light,18,.511)
     }
     e.cue++
     if(move==='foot')gust(781,125,.396,.226)
     else swish(e.f,{strong:!!art.slam,type:move==='jab'?6:move==='rise'?3:1,reverse:move==='back'})
   }
 }
 if(beat&&t>=hit){
   e.beat++;e.swing=true
   if(move==='star')orbShot(e)
   else{
     if(art.slam){
       drum(52,.67)
       if(e.y<.01)ripple(e.x,e.z,1.631)
       splinter(e.x+sin(e.face)*.72,e.y+.19,e.z-cos(e.face)*.72,e.f.light,18,.776)
     }
     const height=p.y-e.y-e.air
     const clear=move==='high'&&p.duck>.75 || move==='low'&&height>.57
     const arc=move==='jab'?.538:move==='hammer'?.737:move==='foot'?.763:1.092
     if(!confirmStep(e)&&!clear&&line&&abs(turn(e.face,aim))<arc&&d<art.reach&&abs(height)<1.513){
        hitPlayer(e,damage)
     }
   }
 }
 if(t>=art.end&&e.state==='attack'){
   e.tired18=sim+(e.role==='champion'?.24:.736);e.turn18*=-1;e.state='recover';e.age=0;e.wait=(art.slam?.818:e.id===9?.302:.528)*(controls.duelist?.757:1)
 }
 return speed
}

// Negative local time is a wind-up. All poses approach the ready stance
// smoothly at the outer endpoints and the exact strike line on each beat.
function duelPose(e,f,t){
 const a=e.art,pre=e.state==='wind',s=pre?e.age-e.duration:e.age
 f.pierce=f.plunge=f.chamber=f.drive=0
 if(!a||(!pre&&e.state!=='attack'))return 0
 let j=0
 while(j<a.hits.length-1&&s>(a.hits[j][0]+a.hits[j+1][0])*.5)j++
 let [contact,,cut]=a.hits[j],rel=s-contact
 const last=a.hits.at(-1)[0]
 const ready=pre?ss(0,.847,e.age/e.duration):1-ss(last+.063,a.end,s)
 const step=sin(PI*ss(-.202,.202,rel))
 const motion=ss(-.177,.177,rel)
 const side=j%2===0?1:-1
 const first=a.hits[0][2]
 const active=ss(-.164,-.032,rel)*(1-ss(.061,.191,rel))
 const swing=1-ss(0,.16,s)
 const idle=.54+sin(t*3+e.j)*.072
 f.spin=f.flip=0
 f.arc=idle;f.twist=.01;f.sweep=0;f.crouch=0;f.lean=.043;f.lunge=0;f.poke=0;f.coil=0
 f.attack=pre?null:{type:cut==='foot'?16:cut==='star'?18:1,age:s,d:a.end}
 if(cut==='star'||cut==='foot'){
   f.arc=lerp(idle,1.15,ready);f.coil=.296*swing*ready
   f.sweep=ready*.981;f.twist=-.417*swing*ready
   f.crouch=.263*swing*ready
   return 0
 }
 const start=cut==='jab'?-.078:cut==='hammer'?1.94:cut==='down'?1.704:cut==='low'?-.286:cut==='rise'?-.618:.375
 const finish=cut==='jab'?.143:cut==='rise'?1.247:cut==='low'?-.14:cut==='high'?.265:cut==='hammer'?-.927:-.621
 const angle=cut==='low'?-.372:cut==='high'?.286:cut==='hammer'?-.187:.013
 let pitch=lerp(start,finish,motion)
 if(cut==='down'||cut==='hammer'||cut==='rise')pitch=rel<0?lerp(start,angle,ss(-.195,.044,rel)/ss(-.195,.044,0)):lerp(angle,finish,(ss(-.064,.176,rel)-ss(-.064,.176,0))/(1-ss(-.064,.176,0)))
 else pitch=lerp(pitch,angle,active)
 let shoulder=side*(motion*2-1)
 let wrist=shoulder*(cut==='back'||cut==='low'||cut==='high'?2.532:.741)
 if(cut==='rise')wrist=lerp(2.532,-1.318,motion)
 if(cut==='jab'){
    f.pierce=ready;f.plunge=ss(-.145,-.013,rel)*(1-ss(.024,.139,rel))
    f.chamber=ready*(1-f.plunge)*.651
    f.drive=f.plunge*.342
    shoulder=-side*(.583-.832*f.plunge);wrist=0
 }
 if(a.hits.length>1){
   // Fold returning strokes into the next guard without a one-frame snap.
   const k=j===0?1:j
   const between=(a.hits[k-1][0]+a.hits[k][0])*.5
   if(abs(s-between)<.081&&a.hits.length===2){
     const u=ss(between-.081,between+.081,s)
     pitch=lerp(first==='low'?-.14:-.621,first==='low'?-.618:(a.hits[1][2]==='high'?.375:1.704),u)
     wrist=lerp(2.532,a.hits[1][2]==='down'?.741:2.532,u)
   }
   if(a.hits.length===3){
     shoulder=-.53*cos(PI*(s-a.hits[0][0])/.303)*(1-1.42*f.plunge)
     pitch=.005+.136*sin(s*10.51)*(1-f.plunge)
   }
 }
 if(cut==='jab')pitch=lerp(pitch,-.146-.199*max(0,e.size-1),ss(0,.633,ready))
 if(first==='back'&&a.air&&j===0)pitch-=.161*active
 f.arc=lerp(idle,pitch,ready)
 f.sweep=wrist*ready
 f.twist=lerp(.01,shoulder*(a.slam?.324:.612),ready)
 f.lunge=step*(a.slam?.793:.647)
 f.coil=(a.slam?.482:.287)*(1-step)*ready
 f.poke=active*.761
 f.lean=.043+(a.lean||.23)*step
 f.crouch=(a.slam?.371:cut==='low'?.571:.214)*ready*(1-(cut==='low'?.35:.915)*step)
 if(first==='low')f.crouch=ready*(.557-.493*ss(a.hits[0][0]+.12,last+.01,s))
 if(a.flash){
   // A narrow lower guard accents Taro’s abrupt forward weight transfer.
   f.crouch+=ready*(1-step)*.41
   f.twist+=ready*(1-step)*.542
   f.lean+=step*.267
 }
 if(a.spin){
   // Rotate about the vertical axis through the hips. Finish the turn
   // before contact rather than striking with the fighter's back.
   let turn=0
   for(let [stamp] of a.hits)turn+=ss(stamp-.538,stamp-.016,s)
   f.spin=TAU*a.spin*turn
   f.sweep*=1-.571*abs(sin(f.spin*.5))
 }
 if(a.air){
   const landing=a.hits[0][0]+(a.slam?0:.103)
   f.land=pre?0:max(0,s-landing)
   f.crouch+=.142*ss(landing-.022,landing+.072,s)*(1-ss(landing+.072,landing+.236,s))
 }
 return active
}


// A short silk-thin wake sampled from the actual sword matrix. Each rival
// gets private buffers. Never connect two attacks or two sides of a cut.
function makeEdge(e){
 const o=e.f.trail
 o.geometry=o.geometry.clone()
 o.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
 o.frustumCulled=false;o.visible=false;o.castShadow=false
 const path=[]
 for(let j=0;j<16;j++)path.push(0,j/15,1,j/15)
 o.geometry.setAttribute('ribbonUv',new T.Float32BufferAttribute(path,2))
 o.material=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,
   uniforms:{strength:{value:0},inkColor:{value:col(e.f.light)}},
   vertexShader:`
    attribute vec2 ribbonUv;
    varying vec2 at;
    varying float viewDepth;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mv;
      at=ribbonUv;viewDepth=-mv.z;
    }`,
   fragmentShader:`
    uniform vec3 inkColor;
    uniform float strength;
    varying vec2 at;
    varying float viewDepth;
    void main(){
      float r=at.x,t=at.y;
      float w=clamp(fwidth(r),.001,.13);
      float rim=1.-smoothstep(.006,.014+w,abs(r-.923+.11*t*t));
      float line=1.-smoothstep(.002,.008+w,abs(r-.852+.067*t));
      float edge=pow(smoothstep(.35,.913,r),2.)*(1.-smoothstep(.901,.997,r));
      float vein=max(rim*.82,line*.451);
      float alpha=(.046*r+.51*edge+vein)*strength;
      alpha*=pow(max(.0,1.-t),1.688)*smoothstep(.274,.981,viewDepth);
      gl_FragColor=vec4(inkColor*1.41+vec3(.43,.58,.59)*vein,alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 })
 scene.add(o)
 return {trail:o,pt:Array.from({length:16},()=>({a:v(),b:v(),at:-2})),last:-2,count:0,stamp:-1}
}
const hilt7=v(),tip7=v()
function sweepWake(e,weight){
 const r=e.ribbon,o=r.trail
 if(!window.ready&&!e.j){
   // Warm the effect once without drawing an extraneous slash.
   o.geometry.setDrawRange(0,0);o.visible=true;return
 }
 if(e.state!=='attack'||!e.art||e.kind==='kick'||e.kind==='cast'||e.dead||!e.cameraVisible||distTo(e)>12.5){
   r.count=0;return
 }
 const blade=e.f.sword
 hilt7.set(.631,.01,0).applyMatrix4(blade.matrixWorld)
 tip7.set(1.838,.179,0).applyMatrix4(blade.matrixWorld)
 // Keep an edge that passes the eye from filling the camera with color.
 const near=tip7.distanceTo(eye.position)
 weight*=ss(.422,1.14,near)
 let now=e.age
 if(r.stamp!==e.pattern||now<=r.last||now-r.last>.125)r.count=0
 r.last=now;r.stamp=e.pattern
 let slot=r.pt.pop()
 slot.a.copy(hilt7);slot.b.copy(tip7);slot.at=now
 r.pt.unshift(slot)
 r.count=min(16,r.count+1)
 if(r.count<2||weight<=.02)return
 const xyz=o.geometry.attributes.position
 const oldest=max(r.pt[r.count-1].at,now-.12)
 let j=0
 for(let i=0;i<16;i++){
   const tick=lerp(now,oldest,i/15)
   while(j<r.count-2&&r.pt[j+1].at>tick)j++
   let a=r.pt[j],b=r.pt[j+1],u=sat((a.at-tick)/max(.0001,a.at-b.at))
   hilt7.lerpVectors(a.a,b.a,u);tip7.lerpVectors(a.b,b.b,u)
   xyz.setXYZ(i*2,hilt7.x,hilt7.y,hilt7.z)
   xyz.setXYZ(i*2+1,tip7.x,tip7.y,tip7.z)
 }
 xyz.needsUpdate=true
 o.geometry.setDrawRange(0,Infinity)
 o.visible=true;o.material.uniforms.strength.value=weight*ss(.02,.076,now-oldest)
}


// The beats use the same local time as the wrist solver. The closing
// brass bar reaches its diamond at the moment the guard must close.
function combatCue(W,H,target){
 if(keys.has('Tab'))return
 ink.save()
 for(let e of mobs){
   if(!e.hp||!e.art||e.state!=='attack'&&e.state!=='wind')continue
   const age=e.state==='wind'?e.age-e.duration:e.age
   const next=e.art.hits[e.beat]
   if(!next)continue
   const until=next[0]-age
   const a=angleTo(e),color='#'+col(e.f.light).getHexString()
   const soon=until<.236
   if(abs(a)>1.026&&distTo(e)<13){
     const x=W*.5+min(.295*H,.417*W)*sin(a),y=H*.5-.251*H*cos(a)
     ink.save();ink.translate(x,y);ink.rotate(a)
     ink.fillStyle=soon?'#ffeb9c':'#f59432'
     ink.shadowColor='#220e05';ink.shadowBlur=6
     const w=max(6,H*.011)
     ink.beginPath();ink.moveTo(0,-w);ink.lineTo(w,w);ink.lineTo(0,.34*w);ink.lineTo(-w,w);ink.closePath()
     ink.fill();ink.restore()
   }
   if(e!==target||H<432)continue
   const lineTop=W<=620&&H>=W?max(100,H*.1345):H*.104
   const u=sat(H/825,.8,1.51),x=W/2,y=lineTop+max(39,42*u)
   ink.save();ink.translate(x,y);ink.scale(u,u)
   ink.fillStyle='rgba(16,12,23,.845)'
   ink.beginPath();ink.moveTo(-101,4);ink.lineTo(-93,-10);ink.lineTo(93,-10);ink.lineTo(101,4)
   ink.lineTo(90,16);ink.lineTo(-90,16);ink.closePath();ink.fill()
   ink.textAlign='center';ink.textBaseline='middle'
   ink.fillStyle=soon?'#fff5b4':'#fff5dd'
   ink.font='bold 12px Georgia'
   const title=e.art.label||roster[e.id][4]
   ink.fillText(title.toUpperCase(),0,.5,148)
   let reach=1-sat(until/.83)
   ink.fillStyle=soon?'#fff4c2':color
   ink.fillRect(-87,11,87*reach,1.8);ink.fillRect(87*(1-reach),11,87*reach,1.8)
   for(let j=0;j<e.art.hits.length;j++){
    ink.save();ink.translate(11*(j-(e.art.hits.length-1)/2),11.7);ink.rotate(.7854)
    ink.fillStyle=j<e.beat?'#835b41':j===e.beat?'#ffe9a9':color
    ink.fillRect(-2.844,-2.844,5.688,5.688);ink.restore()
   }
   ink.restore()
 }
 ink.restore()
}


// Preserve the last visible pose when a guard is interrupted. Blend the
// inputs to the two-bone solvers, so the fingers stay on the same hilt.
const recoveryAxes=['vx','arc','twist','reel','lunge','bend','lean','coil','guard',
 'sweep','poke','crouch','plunge','pierce','drive','chamber','opened','flinch']
function breakForm(e){
 if(!e.hp||!e.cameraVisible||!e.art||e.state!=='wind'&&e.state!=='attack')return
 const f=e.f
 if(!f.feet||typeof f.arc!=='number'||sim-e.drawn>.102)return
 const from={spin:turn(0,f.spin),attack:f.attack,feet:f.feet,at:sim}
 for(let k of recoveryAxes)from[k]=f[k]||0
 e.releasePose=from
}
function settleForm(e,f){
 f.unwind=1
 const a=e.releasePose
 if(!a)return
 const w=1-ss(0,e.stun?.146:.173,sim-a.at)
 if(w<=0){e.releasePose=null;return}
 for(let k of recoveryAxes)f[k]=lerp(f[k]||0,a[k],w)
 f.spin+=turn(f.spin,a.spin)*w
 for(let i=0;i<2;i++){
   let point=f.feet[i],start=a.feet[i]
   point.x=lerp(point.x,start.x,w);point.y=lerp(point.y,start.y,w);point.z=lerp(point.z,start.z,w)
 }
 if(a.attack){f.attack=a.attack;f.unwind=w}
}


// Project the actual displacement onto each rival's own forward and side
// axes. A retreat reverses the foot path and strafing plants a wider shoe.
function rivalFootwork(e,x,z,dt){
 const dx=e.x-x,dz=e.z-z,travel=hypot(dx,dz)
 const s=sin(e.face),c=cos(e.face),stride=min(4.08,travel/max(.0001,dt))
 const load=(1-ss(.012,.316,e.air))*(e.stagger>.07?.27:1)
 const gate=load*sat(stride/2.26)/max(.000001,travel)
 e.gaitX=damp(e.gaitX,gate*(s*dx-c*dz),22,dt)
 e.gaitZ=damp(e.gaitZ,gate*(c*dx+s*dz),22,dt)
 e.walk=damp(e.walk,load*stride,19,dt)
 const was=cos(e.step)
 e.step+=min(travel,4.766*dt)*2.744*load
 if(e.air<.061&&e.walk>.678&&was*cos(e.step)<=0&&sim-e.lastFoot>.154){
   e.lastFoot=sim
   const foot=sin(e.step)>0?.146:-.146
   const wet=e.y<0
   if(wet)ripple(e.x+foot*c,e.z+foot*s,.796)
   soleSound(e,wet)
 }
}
function soleSound(e,wet){
 if(!ctx||muted||sim<.35||distTo(e)>8.95||p.attack?.kind===17)return
 const d=distTo(e),n=ctx.currentTime
 const gain=ctx.createGain(),src=ctx.createBufferSource(),stereo=ctx.createStereoPanner()
 const filter=ctx.createBiquadFilter(),pan=sin(angleTo(e))
 const g=(1-ss(1.59,8.95,d))*(e.role==='heavy'?.131:.092)*sat(.616+e.walk*.16)
 stereo.pan.setValueAtTime(pan*.927,n)
 const end=wet?.166:.098
 filter.type='lowpass'
 filter.frequency.setValueAtTime((wet?2220:681)*(1-.041*d),n)
 filter.frequency.exponentialRampToValueAtTime(wet?597:182,n+end)
 gain.gain.setValueAtTime(.00001,n)
 gain.gain.linearRampToValueAtTime(max(.00014,g),n+.0087)
 gain.gain.exponentialRampToValueAtTime(.00001,n+end)
 src.buffer=noise;src.connect(filter);filter.connect(gain);gain.connect(stereo);stereo.connect(master)
 src.start(n,(e.j*.1709+sim*.413)%1.57);src.stop(n+end+.001)
}

