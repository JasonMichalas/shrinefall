// Camera, foot cycle and sword are driven by simulation state. No second player entity.
let heroOn17=true
const fhero17=outfit(0)
const walker17=(()=>{
 const f=fhero17
 wear(f,0);fitDuelist(f,0);f.twin={visible:false};f.trail.visible=false;f.player17=true
 f.root.traverse(o=>{if(o.isSprite)o.visible=false;if(o.isMesh)o.castShadow=false})
 packRig(f)
 for(let [o] of f.details)o.layers.enable(2)
 const e={j:19,id:0,f,walk:0,air:0,stagger:0,hurt:0,phase:1,answer:0,dead:0,size:1,cameraVisible:true}
 e.ribbon=makeEdge(e)
 e.heel=mesh(scene,new T.PlaneGeometry(1.81,1.22),new T.MeshBasicMaterial({map:haze,color:0x100d17,transparent:true,opacity:.88,depthWrite:false}))
 e.heel.rotation.x=-PI/2;e.heel.castShadow=false
 return e
})()
let step17
window.resetHero17=()=>{
 step17={phase:0,x:0,z:0,lift:0,ride:0,weight:0,tread:0,turn:0,side:0,raise:0,land:0,wasAir:false,cam:0,yaw:NaN,tilt:0,height:0,sprint:0}
 walker17.ribbon.count=0;shatter17.clear()
}
window.resetHero17()
function strideTick17(dt,ox,oz){
 const s=step17,d=p.ride,up=!p.ground&&!d
 const dx=p.x-ox,dz=p.z-oz,dist=hypot(dx,dz),a=sin(p.yaw),b=cos(p.yaw)
 const active=!up&&!d&&!p.slide&&!p.pull&&!p.dash&&dist<.36
 const v=active?dist/dt:0
 const sprint=ss(2.38,7.88,v)
 const threshold=max(.00001,dist)
 s.weight=damp(s.weight,ss(.03,2.42,v),17,dt)
 if(active&&v>.02){
   s.x=damp(s.x,(dx*a-dz*b)/threshold,17,dt);s.z=damp(s.z,(dz*a+dx*b)/threshold,17,dt)
   s.phase+=dist*lerp(2.713,1.746,sprint)
 }
 if(s.wasAir&&p.ground)s.land=.25
 s.land=max(0,s.land-dt);s.wasAir=up
 s.sprint=damp(s.sprint,sprint,10,dt)
 s.lift=damp(s.lift,up||d?.drop?1:0,14,dt)
 s.ride=damp(s.ride,d&&!d.drop?ss(.02,.85,d.age):0,8,dt)
 const tilt=.197-p.pitch*.818+(d?.073:0)
 if(!Number.isFinite(s.yaw)){s.yaw=p.yaw;s.height=p.y;s.tilt=tilt}
 s.yaw+=turn(s.yaw,p.yaw)*(1-exp(-dt*(d?15:22)))
 s.height=damp(s.height,p.y,d?.drop?24:d?13:p.ground?17:10,dt)
 s.tilt=damp(s.tilt,tilt,16,dt)
 // Shift sideways only while squaring up to an opponent, so the blade and target stay visible.
 let close=0
 if(!d&&!window.filmLens)for(const e of mobs){
    if(!e.hp)continue
    const dist=distTo(e)
    if(dist>5.85)continue
    const within=1-ss(3.21,5.85,dist)
    close=max(close,within*(1-ss(.44,.906,abs(angleTo(e)))))
 }
 s.side=damp(s.side,close,5.8,dt)
 s.turn=damp(s.turn,sat(turn(s.yaw,p.yaw)*1.77,-.32,.32),9,dt)
}
function stride17(t,dt){
 const e=walker17,f=e.f,s=step17
 if(!Number.isFinite(s.yaw)||mode==='menu'||mode==='lab'){
  s.yaw=p.yaw;s.height=p.y;s.tilt=.197-p.pitch*.818;s.cam=0
 }
 f.actor.visible=heroOn17&&!window.worldOnly17
 e.heel.visible=f.trail.visible=false
 if(!f.actor.visible)return
 let a=p.attack,k=a?.kind,u=a?sat(a.age/a.duration):0
 let wind=0,strike=0,follow=0,bloom=0,arc=0,spin=0
 if(a){
  const n=a.times.length
  for(let i=0;i<n;i++){
   const h=a.times[i],l=i?(a.times[i-1]+h)*.5:0,r=i+1<n?(a.times[i+1]+h)*.5:1
   const prep=ss(l,lerp(l,h,.73),u)*(1-ss(lerp(l,h,.69),h,u))
   const pass=ss(lerp(l,h,.58),h,u)*(1-ss(lerp(h,r,.19),r,u))
   const out=ss(lerp(l,h,.86),lerp(h,r,.31),u)*(1-ss(lerp(h,r,.33),r,u))
   wind+=prep;strike+=pass;follow+=out
   const d=(i%2===0?1:-1)*([1,4,13,15,17].includes(k)?1:-1)
   arc+=d*(.66*prep-.63*out)+([13,15].includes(k)?.59*prep:0)
   bloom+=d*(.77*prep-.84*out)
  }
  if(k===17||k===12)spin=2*PI*ss(.02,.89,u)*(k===12?1:-1)
 }
 const guard=p.guard||0,step=s.phase,walk=s.weight,run=s.sprint,air=s.lift,ride=s.ride
 const rush=ss(0,.14,p.dashPulse||0)
 Object.assign(e,{x:p.x,y:p.y,z:p.z,face:p.yaw,air,walk,state:a?'attack':'idle',art:a,kind:'cut',age:a?.age||0,pattern:a})
 const reach=max(follow*.69,strike),swing=sin(PI*u)
 Object.assign(f,{step,vx:walk*3.23,x:0,y:.73*air,reel:0,fall:0,arc:.437+.082*sin(step)*walk+.028*sin(2.81*t)-.41*run+arc*(1-.65*guard)+.69*guard+.42*air,
  lunge:.81*reach,win:0,guard,land:s.land,lean:.19*reach+.32*run+.102*walk+.26*ride,bend:.17*wind+.2*rush,coil:.47*wind+.09*ride,
  twist:-.27+.54*guard-.63*bloom+.18*run,sweep:-.93+.49*guard+1.57*bloom+.61*strike,poke:.73*strike,attack:a?{type:k===17?5:k,age:a.age,d:a.duration}:null,
  crouch:min(1,p.duck+.252*ride+.083*walk+.15*air+.23*rush),spin,flash:.38*strike,range:2,crumple:0,tumble:0,dash:p.dash,flip:0,opened:0,flinch:0})
 f.feet=sg.map(sign=>{
   let raise=max(0,sign*cos(step)),stride=sign*sin(step)*(.401+.171*run)
   if(!window.filmLens){
     // During support, local foot velocity cancels root motion. Return it on
     // a cubic swing with equal velocity at the two ends of the contact arc.
     const phase=turn(sign>0?PI:0,step),duration=1.332-.415*run
     const rate=lerp(2.713,1.746,run),range=duration/rate
     const ang=abs(phase),u=sat((ang-duration)/(PI-duration))
     const length=2*(PI-duration)/rate
     if(ang<=duration){stride=-phase/rate;raise=0}
     else {
       const t=phase>0?u*.5:1-.5*u
       stride=range*(2*t*t*(3-2*t)-1)-length*t*(1-t)*(1-2*t)
       raise=sin(PI*t)
     }
   }
   return {x:lerp(sign*(.289+.146*ride+.064*guard),stride*s.x+sign*.046,walk),y:walk*raise*raise*(.202+.237*run),z:sign*(.056+.031*ride-.051*walk)+stride*s.z*.72*walk}
 })
 blendBody18(s,f,!!a);if(!p.ride)placeFeet(e,f)
 pose(f,t)
 f.root.rotation.y+=PI/2-e.face
 f.root.position.z=e.z-f.root.position.x*cos(e.face)
 f.root.position.x=e.x+f.root.position.x*sin(e.face)
 f.root.position.y+=p.y-f.y+ride*.003
 f.torso.rotation.x+=s.turn*.49+(p.ride?.roll||0)*.316;f.root.updateMatrixWorld(true)
 sweepWake(e,max(strike,follow,swing*.39))
 if(!p.ride){
   const ground=walkingHeight(p.x,p.z,p.y)
   e.heel.visible=ground>=-.01
   e.heel.scale.y=p.z< -30&&p.z> -38?.48:1
   e.heel.position.set(p.x,ground+.036,p.z);e.heel.material.opacity=.88/(1+abs(p.y-ground))
 }
 // Shoulder boom, a little extra room when sprinting or airborne.
 const yaw=s.yaw,right=cos(yaw),front=sin(yaw),tilt=sat(s.tilt,-.731,1.18)
 const dist=4.79+1.021*ride+.319*run+.373*air+(!window.filmLens?.32-1.446*s.side:0)
 const side=1.41-.68*ride+(!window.filmLens?s.side*1.217:0)
 const dx=right*side-front*dist*cos(tilt),dz=front*side+right*dist*cos(tilt),dy=dist*sin(tilt)
 const pivotY=s.height+1.22-.45*p.duck
 let length=1
 if(!window.filmLens){
  const q=dx*dx+dz*dz
  if(dy>0&&!p.ride){
   for(let i=1;i<=9;i++){
    const u=i/9,roof=overhead(p.x+dx*u,p.z+dz*u,.24)
    if(roof<pivotY+dy*u+.14&&roof>pivotY+.09)length=min(length,max(.12,(roof-.17-pivotY)/dy))
   }
  }
  for(const w of walls){
   if(w.top<min(pivotY,pivotY+dy)-.14)continue
   const x=w.x-p.x,z=w.z-p.z,proj=x*dx+z*dz
   if(proj<=0)continue
   const d=proj*proj-q*(x*x+z*z-(w.r+.206)**2)
   if(d<=0)continue
   const hit=max(.085,(proj-sqrt(d))/q)
   if(hit<length&&pivotY+dy*hit<w.top+.12)length=hit
  }
  s.cam=s.cam?min(length,damp(s.cam,length,6.51,dt)):length;length=s.cam
  // During a retreat, clear the helm of a rival between the player and camera.
  let extra=0
  if(!p.ride)for(const enemy of mobs){
    if(!enemy.hp||abs(p.y-enemy.y)>2)continue
    const x=enemy.x-p.x,z=enemy.z-p.z,part=(x*dx+z*dz)/q
    if(part<.08||part>length+.09)continue
    const away=hypot(x-dx*part,z-dz*part)
    extra=max(extra,(1-ss(.19,1.32,away))*ss(.08,.31,part)*2.12)
  }
  s.raise=damp(s.raise,extra,8.2,dt)
 }
 eye.position.set(p.x+dx*length,pivotY+dy*length+s.raise*length,p.z+dz*length)
 eye.position.y=max(eye.position.y,land(eye.position.x,eye.position.z)+.37)
 const aimYaw=yaw-Math.atan2(side,dist*cos(tilt)+lerp(4.982,1.702,s.side))
 const roll=eye.rotation.z*.42-.039*(p.ride?.roll||0)
 eye.rotation.set(-atan2(eye.position.y-pivotY,max(.25,dist*length*cos(tilt)))+.018+controls.motion*shake*.011*sin(t*49),-aimYaw,roll,'YXZ')
 eye.fov=1.39*s.raise+max(54.5,Math.atan(.635/eye.aspect)*360/PI)+run*3.18+ride*6.04+(p.dashPulse||0)*3.35-guard*2.7
 if(!window.filmLens&&length<.67){
  // If the player backs right into a wall, lift above the shoulders and keep both boots in view.
  const blend=1-ss(.12,.67,length)
  const over=overhead(p.x,p.z,.47)
  const lift=min(3.64,max(.04,over-eye.position.y-.29))
  eye.position.y+=lift*blend
  const toHero=v(p.x+front*.38,pivotY-.14,p.z-right*.38)
  const start=eye.quaternion.clone()
  eye.lookAt(toHero);eye.quaternion.slerp(start,1-blend)
  eye.fov+=blend*12
 }
}

