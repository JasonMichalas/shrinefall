// Dragon Hook. The throw, the reel, and the decision about the follow-up
// all run on the combat clock. Rendering never decides whether it landed.
function canHook(e,reach=13.42,arc=.418){
 if(!e?.hp||e.state==='rift'||abs(angleTo(e))>arc)return false
 const d=distTo(e)
 if(d>reach||d<1.6||abs(e.y+e.air-p.y)>3.22)return false
 const elevation=atan2(e.y+e.air+1.328-p.y-1.6,d)
 return abs(elevation-p.pitch)<.663&&straight(p.x,p.z,e.x,e.z,.238,min(p.y,e.y)+1.085)
}
function hookTarget(){
 if(autoFocus&&canHook(foe))return foe
 let best=Infinity,other=null
 for(let e of mobs){
   if(!canHook(e))continue
   const score=abs(angleTo(e))+distTo(e)*.024
   if(score<best){best=score;other=e}
 }
 return other
}
function castFang(){
 if(mode!=='play'||p.pull||p.ride||p.snare||p.dash||p.slide||p.wave||p.attack||p.drawing)return
 if(p.hookCD>0){notice('Dragon Hook   ·   '+Math.ceil(p.hookCD)+'s',.426);return}
 if(p.endurance<23){notice('Recover stamina',.442);return}
 const e=hookTarget()
 if(!e){notice('Face a rival with a clear path',.83);return}
 const d=distTo(e)
 const landAt=.216+d*.018
 p.snare={e,age:0,landAt,end:landAt+.447+min(9,d)*.0123,choice:0,caught:false,anchor:false,rattle:0,wet:0}
 p.endurance-=23;p.hookCD=4.64;p.hookSeen=true
 p.hold=false;p.parry=p.guide=p.jumpBuffer=p.comboT=0;p.queue=null
 p.hookEnd=-9
 gesture.length=0
 gust(354,2894,.237,.302,-.46,.092)
 tone('triangle',331,896,.059,.209,.02)
 leafGust(.471)
}
function severHook(){
 if(!p.snare)return
 p.hookEnd=sim
 p.snare=null
}
function tug(e,s){
 // A guard or a heavy body becomes a fixed point. The same length of
 // chain then comes out of Kael's side of the gap.
 s.anchor=e.state==='guard'||e.role==='champion'||e.role==='heavy'
 s.caught=true
 if(!s.anchor){
   damageEnemy(e,14,22,0)
   if(e.hp<=0){severHook();return}
   e.stagger=s.end-s.age+.14;e.wait=.152
   e.vy=2.411;e.driftX=e.driftZ=0
 }else{
   e.alert=12
   splinter(e.x,e.y+1.298,e.z,0xffc460,16,.537)
   clang(true)
 }
 const who=s.anchor?p:e
 s.limit=max(0,distTo(e)-2.117)
 who.vx=who.vz=0
 tone('sine',318,97,.167,.241);drum(104,.314)
 gust(1637,247,.232,.419,-.28,.071)
}
function tearFree(){
 if(!p.snare)return
 severHook()
 notice('Chain released',.39)
 gust(2111,453,.144,.184,-.42)
}
function endFang(s){
 const e=s.e
 severHook()
 if(!e.hp||distTo(e)>3.46||abs(angleTo(e))>.988||!straight(p.x,p.z,e.x,e.z,.167,min(p.y,e.y)+1)){
   notice('Out of reach',.489);return
 }
 if(s.choice===2){
   const room=roofClearance(p.x,p.z)-p.y
   if(room<1.03||overhead(e.x,e.z,.428)-e.y-e.size*2.236<1.012){
     notice('Low ceiling',.432);return
   }
   p.ground=false;p.grace=0;p.jumpBuffer=0;p.jumps=1;p.vy=8.73;p.bounced=false
   p.immune=max(p.immune,.164)
   p.dip=.392
   requestStrike(23)
   gust(258,2333,.28,.491,-.54)
   drum(77,.556)
   return
 }
 if(s.choice===1){
   requestStrike(21)
   return
 }
 tone('triangle',532,296,.067,.175)
}
function hookTick(dt){
 const s=p.snare
 if(!s)return
 const e=s.e
 s.age+=dt
 if(!e.hp||e.state==='rift'||abs(angleTo(e))>1.317||distTo(e)>15.52||abs(p.y-e.y)>3.214||
    !straight(p.x,p.z,e.x,e.z,.176,min(p.y,e.y)+1.026)){tearFree();return}
 if(s.age>.097&&s.age<s.end-.102){
   s.rattle-=dt
   if(s.rattle<=0){
     s.rattle=.058+.011*sin(s.age*36)
     const f=1+.13*cos(s.age*48)
     tone('sine',1490*f,1347*f,.026,.067,0,.001)
     tone('sine',2323*f,1843*f,.011,.036,.014,.001)
     gust(3416,1186,.056,.055,-.45,.006)
   }
 }
 if(!s.caught&&s.age>=s.landAt){
   if(distTo(e)<1.041){tearFree();return}
   tug(e,s)
   if(!p.snare)return
 }
 if(!s.caught)return
 const u=sat((s.age-s.landAt)/(s.end-s.landAt))
 const reel=ss(.046,.839,u)
 const body=s.anchor?p:e
 const d=distTo(e)
 if(!s.anchor&&e.stagger>0)e.face+=turn(e.face,aimTo(e,p))*(1-exp(-8*dt))
 const len=min(max(0,d-1.981),max(0,d-2.117-s.limit*(1-reel)))
 if(len>.0002){
   const beforeX=body.x,beforeZ=body.z
   const f=min(len,dt*34)/max(.01,d)*(s.anchor?1:-1)
   shift(body,(e.x-p.x)*f,(e.z-p.z)*f,s.anchor?.362:.437)
   const cover=hypot(body.x-beforeX,body.z-beforeZ)
   if(cover<.048*min(len,dt*34)){tearFree();return}
   if(s.anchor&&p.ground)p.y=walkingHeight(p.x,p.z,p.y)
   else if(!s.anchor)e.y=land(e.x,e.z)
   s.wet-=cover
   if(s.wet<0){
     s.wet=.792
     if(body.y<0)ripple(body.x,body.z,.74)
     else if(body===e&&e.air<.22)splinter(e.x,e.y+.08,e.z,0xffcd6e,3,.373)
   }
 }
 if(u>=1)endFang(s)
}

function reelStance(e,f){
 const s=p.snare
 if(!s||s.e!==e||!s.caught||s.anchor)return
 const u=(s.age-s.landAt)/(s.end-s.landAt)
 const drag=ss(0,.27,u)*(1-ss(.69,1,u))
 f.lean+=.399*drag;f.twist+=.478*drag;f.bend-=.267*drag
 f.reel=lerp(f.reel,-.119,drag)
 f.crouch+=.127*drag;f.sweep+=1.366*drag
 f.arc=lerp(f.arc,-.676,drag)
 f.feet[0].x-=.371*drag;f.feet[1].y+=.19*drag
}

// A sickle forged in layers. The handle sits in the curled left fingers.
// Build once and share the geometry between the thrown and held parts.
function makeFang(){
 const root=group(left)
 const gold=mat(0xe4ac51,.31,.52),jade=mat(0x0b6771,.35,.419)
 const bevel=mat(0xc0d9eb,.234,.562),titanium=mat(0x344765,.271,.461)
 const gem=lit(0x75fff9,2.11)
 rod(root,blackHide,v(-.212,0,0),v(.27,0,0),.024,.019,20)
 rod(root,jade,v(-.172,0,0),v(.199,0,0),.026,.022,20)
 for(let i=0;i<16;i++){
   let x=i*.0213-.15
   const a=rod(root,inkCloth,v(x-.008,0,0),v(x+.008,0,0),.027,.027,14)
   a.rotateX(.275)
   if(i%4===0)rod(root,gold,v(x+.008,0,0),v(x+.011,0,0),.0272,.0272,16)
 }
 for(let sign of sg){
   for(let j=0;j<9;j++){
     let x=j*.0359-.128
     let stone=box(root,gold,x,0,.0271*sign,.011,.011,.002,.001)
     stone.rotation.z=PI*.25
   }
 }
 ring(root,gold,-.219,0,0,.037,.008)
 ring(root,titanium,-.219,0,0,.025,.004)
 for(let x of [-.186,.182,.199,.221]){
   rod(root,gold,v(x,0,0),v(x+.013,0,0),.033,.035,16)
 }
 const curve=[[.212,.033],[.271,.077],[.32,.075],[.377,.028],[.39,-.044],[.375,-.107],[.326,-.19],[.24,-.26],[.108,-.317],[-.021,-.327],[.036,-.311],[.119,-.265],[.174,-.218],[.204,-.16],[.212,-.087]]
 bladeShape(root,bevel,curve,.011)
 const core=[[.22,.025],[.281,.072],[.325,.061],[.368,.019],[.379,-.04],[.356,-.114],[.312,-.182],[.245,-.247],[.121,-.305],[.036,-.318],[.156,-.268],[.224,-.205],[.257,-.141],[.246,-.076]]
 bladeShape(root,titanium,core,.018)
 for(let side of sg){
   const w=.014*side
   const fluke=bladeShape(root,jade,[[.294,-.026],[.342,-.037],[.331,-.109],[.293,-.164],[.219,-.225],[.279,-.148]],.002)
   fluke.position.z=w
   const border=[v(.237,.039,w),v(.321,.052,w),v(.363,-.026,w),v(.324,-.138,w),v(.25,-.221,w),v(.153,-.287,w),v(.045,-.315,w)]
   tube(root,gold,border,.0034,31)
   tube(root,gem,[v(.268,-.092,w),v(.274,-.151,w),v(.217,-.227,w),v(.133,-.281,w)],.0021,21)
   for(let i=0;i<7;i++){
     let f=i/7
     let d=mesh(root,new T.OctahedronGeometry(),i%3?gold:gem,.329-.082*f*f,-.055-f*.15,w*1.35)
     d.scale.set(.008,.015,.003);d.rotation.z=-f
   }
   // The jaws hold a luminous pearl under a pair of fluted horns.
   let snout=bladeShape(root,gold,[[.189,-.023],[.249,-.063],[.32,-.055],[.35,-.021],[.32,-.023],[.367,.017],[.348,.033],[.313,.027],[.279,.054],[.192,.031]],.014)
   snout.position.z=side*.018
   let cheek=bladeShape(root,inkCloth,[[.204,.001],[.268,-.036],[.298,-.028],[.279,-.013],[.319,.008],[.263,.033]],.01)
   cheek.position.z=side*.033
   let horn=bladeShape(root,gold,[[.26,.017],[.218,.08],[.1,.112],[.184,.062],[.174,.043],[.121,.066],[.186,.006]],.012)
   horn.position.z=side*.029
   tube(root,brass,[v(.279,.021,.046*side),v(.233,.049,.043*side),v(.192,.075,.039*side),v(.119,.105,.032*side)],.0046,13)
   let eyelet=ball(root,gem,.275,.001,.043*side,.026,.008,.004)
   eyelet.rotation.z=-.233
   ball(root,titanium,.279,.001,.047*side,.003,.008,.0029)
   ball(root,gold,.34,.016,.03*side,.007,.007,.005)
   for(let i=0;i<3;i++){
     let k=i*.019
     let slat=bladeShape(root,i===1?jade:gold,[[.156-k,-.051],[.213-k,.014],[.237-k,.024],[.221-k,-.017]],.006)
     slat.position.z=side*(.033+i*.002)
   }
 }
 ball(root,gem,.325,-.021,0,.026,.025,.026)
 merge(root)
 root.traverse(o=>{o.castShadow=o.receiveShadow=false})
 root.position.set(.007,.088,-.054);root.rotation.set(.099,.197,-.217)
 const fly=root.clone()
 scene.add(fly)
 // A real drum on the outer side of the glove. Five inlaid stones
 // extinguish on launch and refill as the line winds back in.
 const anchor=group(left,.069,.021,.054)
 rod(anchor,inkCloth,v(0,0,-.041),v(0,0,.006),.032,.029,16)
 rod(anchor,gold,v(0,0,-.031),v(0,0,-.022),.035,.035,16)
 rod(anchor,jade,v(0,0,-.021),v(0,0,-.008),.027,.031,20)
 rod(anchor,inkCloth,v(0,0,0),v(0,0,.009),.023,.022,20)
 const chargedStones=[]
 for(let i=0;i<5;i++){
   const a=TAU*i/5
   let stone=mesh(anchor,new T.OctahedronGeometry(),gem,.014*sin(a),.014*cos(a),.011)
   stone.scale.set(.0045,.0073,.0033)
   stone.rotation.z=-a
   stone.userData.dynamic=true
   chargedStones.push(stone)
 }
 ring(anchor,brass,0,0,.011,.025,.0036)
 ring(anchor,jade,0,0,.003,.018,.006)
 ring(anchor,gold,0,0,.01,.006,.0016)
 for(let i=0;i<4;i++){
   const a=TAU*i/4
   ball(anchor,gold,.027*sin(a),.027*cos(a), .011,.0056,.0056,.0047)
 }
 merge(anchor)
 const g=new T.TorusGeometry(.026,.0085,6,16)
 // Elongate the straight sides while keeping the wire cross section round.
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i)
   pos.setX(i,x+sat(x*92,-1,1)*.025)
 }
 g.computeVertexNormals()
 const metal=mat(0xffffff,.246,.446,{emissive:0x09121b})
 const links=new T.InstancedMesh(g,metal,197)
 links.castShadow=links.receiveShadow=false
 links.frustumCulled=false
 links.count=0
 for(let i=0;i<197;i++)links.setColorAt(i,col([0xffc87e,0x59748f,0x8cceeb,0xe29d3d,0x8ba9bf,0x607599][i%6]))
 const bead=new T.InstancedMesh(new T.CylinderGeometry(.012,.012,1,7,1,true).rotateZ(-PI/2),
   new T.MeshBasicMaterial({color:0xffffff}),197)
 bead.frustumCulled=bead.castShadow=bead.receiveShadow=false
 bead.count=0
 const filament=glow(scene,0x68f9ff,0,0,0,.367,.437)
 const colors=[col(0x91faff),col(0xffc867),col(0x97eaff)]
 const thread=col(0)
 scene.add(links,bead)
 const spark=glow(fly,0x43f5ff,.305,.011,0,.598,.498)
 root.visible=links.visible=fly.visible=false
 return {root,fly,links,anchor,chargedStones,spark,bead,filament,colors,thread,stamp:new T.Object3D()}
}
const talon=makeFang()


// The same head changes from the view rig to the real world mid-throw.
// Project both ends through the two lenses so the departing chain stays
// seated in the wrist spool even when the field of view changes.
function fangArm(t,k,f){
 const {root}=talon
 const s=p.snare,fight=k===21||k===23
 const past=sim-p.hookEnd
 const after=p.hookEnd>=0?1-ss(.0,.203,past):0
 const deploy=s?ss(.0,.118,s.age):after
 let pose=deploy,angle=0
 const branch=fight?1-ss(.718,1,f):0
 root.visible=false
 if(fight)pose=branch
 const ready=1-p.hookCD/4.64
 for(let j=0;j<5;j++)talon.chargedStones[j].visible=ready>=(j+1)/5
 if(pose<=.001)return
 const pull=s?ss(.13,.74,s.age/s.end):1
 const open=s?ss(.098,.242,s.age)*(1-ss(.52,.891,s.age/s.end)):0
 const leave=s?ss(.056,.234,s.age):1
 let x=lerp(-.356,-.168,leave)-.149*pull
 let y=lerp(-.126,-.037,leave)-.155*pull
 let z=lerp(-.547,-.739,leave)+.173*pull
 let rx=-.369+.263*pull,ry=-.296+.474*pull,rz=-.17-.33*open+.163*pull
 if(fight){
   if(k===21){
     // The leading blade crosses first. Follow it with the point of the
     // sickle coming up from the left as the right arm leaves the frame.
     const gather=ss(0,.281,f),contact=ss(.325,.591,f),follow=ss(.569,.832,f)
     x+=-.079*gather+.341*contact-.271*follow
     y+=-.068*gather+.269*contact-.162*follow
     z+=-.056*gather-.134*contact+.176*follow
     rx+=-.419*gather+.13*contact
     ry+=.179*gather+.553*contact-.677*follow
     rz+=-.913*gather+1.236*contact-.677*follow
     angle=-.067*gather+.253*contact-.237*follow
   }else{
     const lift=ss(.035,.41,f),lower=ss(.427,.813,f)
     x+=.062*lift-.173*lower;y+=.176*lift-.193*lower;z+=-.174*lift+.192*lower
     rx+=.211*lift;ry+=.596*lift-.673*lower;rz+=-.54*lift+.43*lower
   }
 }
 left.position.lerp(v(x,y,z),pose)
 left.rotation.set(lerp(left.rotation.x,rx,pose),lerp(left.rotation.y,ry,pose),lerp(left.rotation.z,rz,pose))
 for(let i=0;i<4;i++){
    const [a,b,c]=mudra[i]
    a.rotation.x=lerp(a.rotation.x,-1.046+open*.96,pose)
    a.rotation.z=lerp(a.rotation.z,(1.5-i)*(.018+.189*open),pose)
    b.rotation.x=lerp(b.rotation.x,-1.32+open*1.17,pose)
    c.rotation.x=lerp(c.rotation.x,-.74+.606*open,pose)
 }
 thumbJoint.rotation.x=lerp(thumbJoint.rotation.x,-.985+.817*open,pose)
 thumbJoint.rotation.z=lerp(thumbJoint.rotation.z,.316*(1-open),pose)
 root.visible=!s||s.age<.139
 root.rotation.set(PI-.301,.039+angle,-.158+angle)
 root.scale.setScalar(max(.001,pose))
}
const hookRibbon=(()=>{
 const pos=[],uv=[],index=[],points=[]
 for(let j=0;j<16;j++){
   pos.push(0,0,0,0,0,0)
   uv.push(j/15,0,j/15,1)
   if(j)index.push(2*j-2,2*j-1,2*j,2*j-1,2*j+1,2*j)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(index)
 const mat=new T.ShaderMaterial({
   side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 st; void main(){float a=pow(1.-st.x,1.46);gl_FragColor=vec4(mix(vec3(.972,.38,.093),vec3(1.,.956,.642),st.y),a*(.169+.65*pow(st.y,5.)));}'
 })
 const meshTrail=mesh(view,geom,mat)
 meshTrail.visible=false;meshTrail.frustumCulled=false
 return function(t,a){
   meshTrail.visible=false
   if(a?.kind!==21&&a?.kind!==23){points.length=0;return}
   if(points[0]?.a!==a)points.length=0
   if(t!==points[0]?.t){
     let base=talon.root.localToWorld(v(.238,-.043,.0)),end=talon.root.localToWorld(v(.108,-.317,0))
     points.unshift({t,a,base,end})
   }
   while(points.length>2&&t-points.at(-2).t>.094)points.pop()
   if(points.length<2||t-points[1].t>.098)return
   const f=a.age/a.duration
   if(a.kind===21?(f<.366||f>.741):(f<.178||f>.583))return
   let i=0
   for(let j=0;j<16;j++){
     let mark=t-j*.006
     while(i<points.length-1&&points[i+1].t>mark)i++
     let lead=points[i],tail=points[i+1]||lead,u=sat((lead.t-mark)/(lead.t-tail.t||1))
     const aa=lead.base.clone().lerp(tail.base,u),bb=lead.end.clone().lerp(tail.end,u)
     geom.attributes.position.setXYZ(j*2,aa.x,aa.y,aa.z)
     geom.attributes.position.setXYZ(j*2+1,bb.x,bb.y,bb.z)
   }
   geom.attributes.position.needsUpdate=true
   meshTrail.visible=true
 }
})()
function chainFrame(t){
 const {root,fly,links,anchor,spark,stamp,filament,bead,colors,thread}=talon
 liftFrame()
 hookRibbon(t,p.attack)
 const s=p.snare
 fly.visible=links.visible=bead.visible=filament.visible=false
 if(!s||s.age<.139)return
 eye.updateMatrixWorld()
 const ratio=Math.tan(eye.fov*PI/360)/Math.tan(lens.fov*PI/360)
 function toWorld(q){
   let u=q.localToWorld(v())
   u.x*=ratio;u.y*=ratio
   return u.applyMatrix4(eye.matrixWorld)
 }
 const hand=heroOn17?fhero17.sword.localToWorld(v(-.14,.02,0)):toWorld(root),base=heroOn17?hand.clone():toWorld(anchor)
 const e=s.e,aim=aimTo(p,e)
 let target=v(e.x-.296*sin(aim),e.y+1.231*e.size+e.air,e.z+.296*cos(aim))
 const launch=ss(.139,s.landAt,s.age),recover=ss(s.end-.148,s.end,s.age)
 const out=launch*(1-recover)
 const fling=sin(PI*launch)*(.889+.0371*distTo(e))
 fly.visible=true
 fly.position.copy(hand).lerp(target,out)
 fly.position.x-=cos(aim)*fling*.468
 fly.position.z-=sin(aim)*fling*.468
 fly.position.y+=fling*.453+.244*sin(recover*PI)
 fly.scale.setScalar(1+.211*out)
 const rest=eye.quaternion.clone().multiply(root.getWorldQuaternion(new T.Quaternion()))
 const swivel=eye.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(v(0,1,0),-.27))
 swivel.multiply(new T.Quaternion().setFromAxisAngle(v(0,0,1),.681))
 fly.quaternion.copy(rest).slerp(swivel,ss(0,.81,out))
 fly.rotateZ(-TAU*(launch-recover))
 spark.material.opacity=.338+.287*ss(.811,1,out)
 const tip=fly.localToWorld(v(-.219,0,0))
 const straightLine=tip.clone().sub(base),distance=straightLine.length()
 if(distance<.071||out<.039)return
 const n=min(links.instanceMatrix.count,max(1,Math.round(distance/.092)))
 links.count=bead.count=n;links.visible=bead.visible=filament.visible=true
 const tint=colors[s.choice||+s.anchor]
 const flashAt=1-ss(-.042,.382,s.age-s.landAt)
 filament.material.color.copy(tint);filament.material.opacity=.517*out
 spark.material.color.copy(tint)
 const bright=floor(flashAt*(n-1))
 const slack=min(.286,.048*distance)*(.4+.6*(1-ss(.0,.127,s.age-s.landAt)))
 const block=stamp
 let previous=base
 for(let j=0;j<n;j++){
   const u=(j+1)/n,curve=sin(PI*u)
   const next=base.clone().lerp(tip,u)
   next.y-=slack*curve*(.789+.392*sin(u*8.112+t*22))
   next.x+=curve*cos(aim)*(.116*fling+.023*sin(17*u+t*24))
   next.z+=curve*sin(aim)*(.116*fling+.023*sin(17*u+t*24))
   const tangent=next.clone().sub(previous),length=tangent.length()
   block.position.copy(previous).lerp(next,.5)
   block.scale.set(length/.092,1,1)
   block.quaternion.setFromUnitVectors(sideAxis,tangent.normalize())
   block.rotateX(.148+t*2+.147*u+PI*.5*(j%2))
   block.updateMatrix()
   links.setMatrixAt(j,block.matrix)
   if(j===bright)filament.position.copy(block.position)
   const heat=1-ss(.01,.111,abs(u-flashAt))
   const wire=(.707+heat*.793)*ss(0,.177,out)
   block.scale.set(length*1.076,wire,wire)
   block.updateMatrix()
   bead.setMatrixAt(j,block.matrix)
   thread.copy(tint).multiplyScalar(.726+heat*2.7+.177*sin(9*u+24*t))
   bead.setColorAt(j,thread)
   previous=next
 }
 links.instanceMatrix.needsUpdate=bead.instanceMatrix.needsUpdate=bead.instanceColor.needsUpdate=true
}


// A pair of narrow, rising arcs follows each lifted fighter. The rim is
// bright only on the leading edge and the center remains clear.
function liftTrail(e){
 e.liftMark=sim
 if(!e.liftEffect)e.liftEffect=forgeLift()
 e.liftEffect.o.visible=true
 splinter(e.x,e.y+.19,e.z,0x6cf8fe,29,.924)
 gust(313,2151,.213,.447,-.271)
 tone('sine',529,994,.089,.336,.009,.12)
}
function forgeLift(){
 const o=group(),P=[],U=[],I=[]
 for(let j=0;j<=41;j++){
   const t=j/41,u=1-t,theta=3.01*t
   for(let a of [0,1]){
     let r=.76+.461*u+.104*cos(PI*t)+a*.021
     P.push(r*cos(theta),t*2.39-.197*a*sin(PI*t),r*sin(theta))
     U.push(t,a)
   }
   if(j)I.push(2*j-2,2*j-1,2*j,2*j-1,2*j,2*j+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(P,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(U,2))
 g.setIndex(I)
 const m=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,
   uniforms:{beat:{value:0}},
   vertexShader:'varying vec2 st; void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`
    varying vec2 st;
    uniform float beat;
    void main(){
       float rim=1.-smoothstep(.0,.21,st.y);
       float head=1.-smoothstep(beat*3.1-.04,beat*3.1+.138,st.x);
       float tail=smoothstep(-.86+beat*1.96,-.671+beat*1.96,st.x);
       vec3 ink=mix(vec3(.038,.623,.889),vec3(.9,1.,1.),rim);
       gl_FragColor=vec4(ink,(.33*(1.-st.y)+.69*rim)*head*tail);
    }`
 })
 for(let i=0;i<2;i++){
   let wind=mesh(o,g,m)
   wind.rotation.y=PI*i;wind.castShadow=wind.receiveShadow=false
 }
 return {o,m}
}
function liftFrame(){
 for(let e of mobs){
   if(!e.liftEffect)continue
   const age=(sim-e.liftMark)/.519
   const {o,m}=e.liftEffect
   o.visible=age>=0&&age<1
   if(o.visible){
     m.uniforms.beat.value=age
     o.position.set(e.x,e.y+.286+e.air*.963,e.z);o.rotation.y=age*3.182-e.face
     o.scale.setScalar(.81+.347*age)
   }
 }
}

